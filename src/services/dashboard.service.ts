import mongoose from 'mongoose';
import { FinancialRecord, RecordType } from '../models/financialRecord.model';

export const getDashboardTotalsService = async (userId: string) => {
  // Convert standard string to MongoDB native ObjectId representation for aggregation matching
  const objectId = new mongoose.Types.ObjectId(userId);

  // We utilize Promise.all() to run our Complex Aggregation completely in parallel 
  // with the Simple "Recent Transactions" fetch. Highly optimized for speed.
  const [pipelineResult, recentTransactions] = await Promise.all([
    
    // Aggregations run locally directly on the C++ MongoDB Engine 
    FinancialRecord.aggregate([
      { $match: { userId: objectId, isDeleted: false } }, // STRICT MATCH: Excluding deleted ones

      // The $facet stage lets us spin up parallel internal aggregation pipelines!
      {
        $facet: {
          
          // Pipeline A: Calculate Total Incomes & Expenses
          incomeExpenseTotals: [
            {
              $group: {
                _id: '$type', // Group by 'income' or 'expense'
                totalAmount: { $sum: '$amount' } // Add them up
              }
            }
          ],

          // Pipeline B: Calculate breakdown per Category
          categoryWise: [
            {
              $group: {
                _id: { type: '$type', category: '$category' }, // Group by tuple
                totalAmount: { $sum: '$amount' }
              }
            },
            {
              // Flatten output neatly removing internal Mongo UI references
              $project: {
                _id: 0,
                type: '$_id.type',
                category: '$_id.category',
                amount: '$totalAmount'
              }
            }
          ]
        }
      }
    ]),
    
    // Unrelated Query Task: Grab top 5 most recent records strictly ignoring deleted
    FinancialRecord.find({ userId: objectId, isDeleted: false })
      .sort({ date: -1 })
      .limit(5)
      .select('-__v')
  ]);

  const facetData = pipelineResult[0];

  let totalIncome = 0;
  let totalExpense = 0;

  // Process the facet map securely parsing the aggregates
  facetData.incomeExpenseTotals.forEach((t: { _id: string; totalAmount: number }) => {
    if (t._id === RecordType.Income) {
      totalIncome += t.totalAmount;
    } else if (t._id === RecordType.Expense) {
      totalExpense += t.totalAmount;
    }
  });

  // Calculate Net
  const netBalance = totalIncome - totalExpense;

  return {
    summary: {
      totalIncome,
      totalExpense,
      netBalance
    },
    categoryBreakdown: facetData.categoryWise,
    recentTransactions
  };
};
