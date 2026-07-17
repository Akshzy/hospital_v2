import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5005;

// Enable CORS for client development server
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

// Parsers for JSON and URL-encoded form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static images in public folder (if backend hosting them, but here client has them in public)
// We mount our API routes under /api
app.use('/api', apiRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`  SUNETHRI AYURVEDA SERVER RUNNING ON PORT ${PORT} `);
  console.log(`  Health Check: http://localhost:${PORT}/health   `);
  console.log(`  API Base:     http://localhost:${PORT}/api      `);
  console.log(`=================================================`);
});
