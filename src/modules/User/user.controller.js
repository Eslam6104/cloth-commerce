import {User,emailRegex,passwordRegex,phoneNumberRegex} from "./user.model.js";

export const createUser = async (req, res) => {
try{
    const { name, email, password } = req.body;
    if(!name || !email || !password){
        return res.status(400).json({ message: "Please provide name, email and password" });
    }
    if(password.length < 8 && !passwordRegex.test(password)|| !emailRegex.test(email)){
        return res.status(400).json({ message: "Password must be at least 8 characters long and email must be valid" });
    }
    if(name.length < 3){
        return res.status(400).json({ message: "Name must be at least 3 characters long" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(409).json({ message: "thtis email is already exists" });
    }
const user =await User.create({ name, email, password });
    res.status(201).json({ message: "User created successfully", user });
}
catch (err) {
    res.status(500).json({ message: err.message });
}

}
export const getAllUsers = async (req, res) => {
    try{
        const users = await User.find();
        res.status(200).json({ message: "Users retrieved successfully", users });
    }
catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export const getUser = async (req, res) => {
    try{
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const { name, email, phoneNumber, AdressList, role, isActive } = user;
        res.status(200).json({ message: "User retrieved successfully", user: { name, email, phoneNumber, AdressList, role, isActive } });
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}
export const updateUser = async (req, res) => {
    try{
        const { id } = req.params;
        const { name, email, password , phoneNumber} = req.body;
        const AdressList = req.body.AdressList || [];
        const user = await User.findByIdAndUpdate(id, { name, email, password , phoneNumber, AdressList}, { new: true });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User updated successfully", user });
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const deleteUser = async (req, res) => {
    try{
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(id, { active: false }, { new: true });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully", user });
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}