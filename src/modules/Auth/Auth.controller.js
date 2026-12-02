import jessonwebtoken from "jsonwebtoken";
import { User } from "../User/user.model.js";
const SignIn= (user)=>{
    return jessonwebtoken.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: '1h' });
     
}
const login=async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isCorrect = await user.isCorrectPassword(password)
    if(!isCorrect){
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = SignIn(user);
    return res.status(200).json({ message: 'Login successful', token });
}

export default login ;