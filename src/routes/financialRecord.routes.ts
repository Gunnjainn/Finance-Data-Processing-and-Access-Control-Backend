import { Router } from 'express';
import { 
  createRecord, 
  getRecords, 
  updateRecord, 
  deleteRecord 
} from '../controllers/financialRecord.controller';
import { protect } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createRecordSchema, updateRecordSchema, getRecordsSchema } from '../validations/record.validation';

const router = Router();

// Require completely verified authentication globally across every endpoint housed here
router.use(protect);

router.route('/')
  .post(validate(createRecordSchema), createRecord)
  .get(validate(getRecordsSchema), getRecords);

router.route('/:id')
  .put(validate(updateRecordSchema), updateRecord)
  .delete(deleteRecord);

export default router;
