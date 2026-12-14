import { Address } from "../../models/Address.model.js";
import { User } from "../../models/user.model.js";
import AppError from "../../utils/AppError.util.js";
export const CreateAddress = async (req, res, next) => {
    try {
        const userId = req.user._id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found need to login" });
        }
        const { label, address } = req.body;
        if(!label || !address){
            throw new AppError("Label and address are required", 400);
        }
                const newAddress = await Address.create({ label, address, user: userId });
        res.status(201).json(newAddress);
    } catch (err) {
        next(err);
    }
}
export const GetAddresses = async (req, res, next) => {
    const userId = req.user._id;
    try {
   
        const addresses = await Address.find({ user: userId, isActive: true },{isActive:1,label:1,address:1,});
        res.status(200).json(addresses);
    } catch (err) {
        next(err);
    }
}
export const updateAddress = async (req, res, next) => {
    const userId = req.user._id;
    const { id } = req.params;
    const { label, address ,} = req.body;
    try {
        const addressToUpdate = await Address.findOne({ _id: id, user: userId, isActive: true });
        if (!addressToUpdate) {
            return res.status(404).json({ message: "Address not found" });
        }
        const updatedAddress = await Address.findByIdAndUpdate(id, { label, address,  }, { new: true });
        res.status(200).json(updatedAddress);
    } catch (err) {
        next(err);
    }
}
export const deleteAddress = async (req, res, next) => {
    const userId = req.user._id;
    const { id } = req.params;
    try {
        const addressToDelete = await Address.findOne({ _id: id, user: userId, isActive: true });
        const userOtherAdresses= await Address.findOne({$ne: id, user: userId, isActive: true})
        if (!addressToDelete) {
            return res.status(404).json({ message: "Address not found" });
        }
        if(addressToDelete && !userOtherAdresses){
            return res.status(400).json({ message: "Cannot delete the last active address" });
        }
        const deletedAddress = await Address.findByIdAndUpdate(id, { isActive: false }, { new: true });
        res.status(200).json(deletedAddress);
    } catch (err) {
        next(err);
    }
}
