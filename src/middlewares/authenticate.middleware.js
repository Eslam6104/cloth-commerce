import { jsonwebtoken } from 'jsonwebtoken';
import { User } from '../models/user.model.js';
export const authenticate = async (req, res, next) => {
const authHeader = req.headers.authorization;
if(!authHeader||!authHeader.startsWith('Bearer ')){
    return res.status(401).json({message:'No token provided'});
}
const token = authHeader.split(' ')[1];
const decoded=jsonWebtoken.verify(token,process.env.SECRET_KEY);
const user = await User.findById(decoded.id);
if(!user){
    return res.status(401).json({message:'User not found'});
}
req.user=user;
next();
}