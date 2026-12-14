import jessonwebtoken from "jsonwebtoken";
import { User } from "../../models/user.model.js";
import AppError from "../../utils/AppError.util.js";
const SignIn= (user)=>{
    if(!process.env.SECRET_KEY){
        throw new AppError("Authentication is not configured", 500);
    }
    return jessonwebtoken.sign(
        { id: user._id, role: user.role },
        process.env.SECRET_KEY,
        { expiresIn: process.env.EXPIRATION_TIME || '1h' });
     
}
const login=async (req, res, next) => {
try{
        const { email, password } = req.body;
        if (!email || !password) {
            throw new AppError('Email and password are required', 400);
        }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        throw new AppError('Invalid email or password', 401);
    }
    const isCorrect = await user.isCorrectPassword(password)
    if(!isCorrect){
        throw new AppError('Invalid email or password', 401);
    }
    if (!user.isActive) {
      throw new AppError('Account has been deactivated', 403);
    }
    const token = SignIn(user);
    return res.status(200).json({ message: 'Login successful', token });
}
catch(err){
    next(err);
}
}

export default login ;
