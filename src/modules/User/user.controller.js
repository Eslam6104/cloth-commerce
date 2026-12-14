import { User, emailRegex, passwordRegex, phoneNumberRegex } from "../../models/user.model.js";
import { Address } from "../../models/Address.model.js";

export const createUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Please provide name, email and password" });
        }
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ message: "Password must be at least 8 characters long and email must be valid" });
        }
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Please provide a valid email" });
        }
        if (name.length < 3) {
            return res.status(400).json({ message: "Name must be at least 3 characters long" });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: "thtis email is already exists" });
        }
        const user = await User.create({ name, email, password });
        res.status(201).json({
            success: true,
            message: "Account created successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch (err) {
        next(err);
    }

}
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.aggregate([
            { $project: { password: 0 } },
            {
                $lookup: {
                    from: Address.collection.name,
                    let: { userId: "$_id" },
                    pipeline: [
                        {
                            $match: {
                                isActive: true,
                                $expr: { $eq: ["$user", "$$userId"] }
                            }
                        },
                        { $project: { user: 1, label: 1, address: 1, isActive: 1 } }
                    ],
                    as: "addresses"
                }
            }
        ]);
        res.status(200).json({ success: true, message: "Users retrieved successfully", users });
    }
    catch (err) {
        next(err);
    }
}
export const getUser = async (req, res, next) => {
    try {
        const id = req.params.id || req.user?._id;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const { name, email, phoneNumber, AdressList, role, isActive } = user;
        res.status(200).json({ message: "User retrieved successfully", user: { name, email, phoneNumber, AdressList, role, isActive } });
    }
    catch (err) {
        next(err);
    }
}
export const updateUser = async (req, res, next) => {
    try {
        const { id }=user._id; 
        const { name, email, phoneNumber } = req.body;
        const updateData = {};
        if(name) updateData.name = name;
        if(email) updateData.email=email;
        if(phoneNumber) updateData.phoneNumber=phoneNumber
      if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "No fields to update" });
        }
        const user = await User.findByIdAndUpdate(id, updateData, { new: true });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User updated successfully", user });
    }
    catch (err) {
        next(err);
    }
}

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(id, { isActive: false ,name:null}, { new: true });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully", user });
    }
    catch (err) {
        next(err);
    }
}
