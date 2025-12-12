import express from 'express';
import dotenv from 'dotenv';
import { initDB } from './config/db.js';
import transactionRoutes from './route/transactionRoute.js';
import rateLimiter from './middleware/rateLimitor.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(rateLimiter);

app.use('/api/transactions', transactionRoutes);

app.use('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
})

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is up and running on PORT:", PORT);
  });
});