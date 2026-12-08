import express from 'express';
import { login } from '../modules/Auth/Auth.controller';
const LoginRouter = express.Router();

LoginRouter.post('/', login);
module.exports = LoginRouter;