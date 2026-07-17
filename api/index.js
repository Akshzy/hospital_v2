import express from 'express';
import cors from 'cors';
import apiRouter from '../server/routes.js';

const app = express();

// Enable CORS for frontend client
app.use(cors());

// Parsers for JSON and URL-encoded form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount the API router
app.use('/api', apiRouter);

// Fallback health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date(), serverless: true });
});

// Export Express app for Vercel Serverless Functions
export default app;
