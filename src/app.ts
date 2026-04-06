import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.routes';
import recordRoutes from './routes/financialRecord.routes';
import dashboardRoutes from './routes/dashboard.routes';

// Import Swagger Architecture
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './docs/swagger.json';

// Initialize the express app
const app: Application = express();

// Global Middleware
app.use(helmet()); // Basic security headers
app.use(cors()); // Allow Cross-Origin Resource Sharing
app.use(express.json()); // Parse incoming JSON payloads
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded payloads

// Application Routes
app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Health Check Route
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'API is running effectively' });
});

// Expose Interactive Visual API UI correctly formatted
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Important: Map Custom Global Error Handler after all app routes!
import { errorHandler } from './middleware/error.middleware';
app.use(errorHandler);

export default app;
