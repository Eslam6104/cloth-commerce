import express from 'express';
import dotenv from 'dotenv';
import DB from './src/config/db.js';
import ErrorHandler from './src/middlewares/error.middleware.js'
import UserRouter from './src/routes/user.route.js';
import FaqRouter from './src/modules/Faq/route.js';
import TestimonialRouter from './src/routes/testomonial.route.js';
import login from './src/modules/Auth/Auth.controller.js'
import CategoryRouter from './src/routes/categories.route.js';
import ProductRouter from './src/routes/products.route.js';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.get('/', (req, res) => {
  res.send('API is running...');
});
app.post('/api/v1/login', login);
app.use('/api/v1/users', UserRouter);
app.use('/api/v1/categories', CategoryRouter);
app.use('/api/v1/faq', FaqRouter);
app.use('/api/v1/products', ProductRouter);
app.use('/api/v1/testimonials', TestimonialRouter);
app.use((req, res, next) => {
  const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  err.statusCode = 404;
  next(err);
});
app.use(ErrorHandler);
const startServer = async () => {
  try{
 await DB();
 app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
  }
  catch (error) {
    console.error('Error starting server:', error);
   
  }
}
startServer();
