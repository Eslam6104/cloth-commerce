import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import cors from 'cors';
import DB from './src/config/db.js';
import ErrorHandler from './src/middlewares/error.middleware.js'
import UserRouter from './src/routes/user.route.js';
import FaqRouter from './src/modules/Faq/route.js';
import TestimonialRouter from './src/routes/testomonial.route.js';
import TermpolicyRouter from './src/routes/TermsPolicies.route.js';
import login from './src/modules/Auth/Auth.controller.js'
import CategoryRouter from './src/routes/categories.route.js';
import ProductRouter from './src/routes/products.route.js';
import CartRouter from './src/routes/cart.route.js';
import OrderRouter from './src/routes/orders.route.js';
import ReportsRouter from './src/routes/reports.route.js';
import ContactRouter from './src/routes/contact.route.js';
import AddressRouter from './src/routes/address.route.js';
const ORIGIN = process.env.ORIGIN || 'http://localhost:4200';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const serverDir = path.dirname(fileURLToPath(import.meta.url));
app.use(
  cors({
    origin: ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/seed-products', express.static(path.join(serverDir, 'seed-assets/products')));
app.get('/', (req, res) => {
  res.send('API is running...');
});
app.post('/api/v1/login', login);
app.use('/api/v1/users', UserRouter);
app.use('/api/v1/categories', CategoryRouter);
app.use('/api/v1/faq', FaqRouter);
app.use('/api/v1/products', ProductRouter);
app.use('/api/v1/cart', CartRouter);
app.use('/api/v1/testimonials', TestimonialRouter);
app.use('/api/v1/terms-policies', TermpolicyRouter);
app.use('/api/v1/orders', OrderRouter);
app.use('/api/v1/reports', ReportsRouter);
app.use('/api/v1/contact-us', ContactRouter);
app.use('/api/v1/addresses', AddressRouter);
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
