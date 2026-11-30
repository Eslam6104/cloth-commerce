import express from 'express';
import dotenv from 'dotenv';
import DB from './src/config/db.js';
import ErrorHandler from './src/middlewares/error.middleware.js'
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
DB();
app.use(express.json());
app.get('/', (req, res) => {
  res.send('API is running...');
});
app.use(ErrorHandler);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});