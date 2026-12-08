import jwt from "jsonwebtoken";
import { User } from '../modules/User/user.model.js';
import AppError from '../utils/AppError.util.js';
export const authenticate = async (req, res, next) => {
try{
    const authHeader = req.headers.authorization;
if(!authHeader||!authHeader.startsWith('Bearer ')){
    throw new AppError('No token provided', 401);
}
const token = authHeader.split(' ')[1];

if (!process.env.SECRET_KEY) throw new AppError('Authentication is not configured', 500);
const decoded=jwt.verify(token,process.env.SECRET_KEY);
const user = await User.findById(decoded.id);
if(!user){
    throw new AppError('User not found', 401);
}
if(!user.isActive){
    throw new AppError('User is not active', 403);
}
req.user=user;
next();
}
catch(err) {
        return next(err);
}
}
