import { Address } from "./Address.model";
export const CreateAddress = async (req, res) => {
    try {
        const userId = req.user._id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found need to login" });
        }
        const { label, address ,phoneNumber} = req.body;
        if(!label || !address|| !phoneNumber){
            return res.status(400).json({ message: "label address and phone number are required" });
        }
                const newAddress = await Address.create({ label, address, user: userId });
        res.status(201).json(newAddress);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export const GetAddresses = async (req, res) => {
    const userId = req.user._id;
    try {
   
        const addresses = await Address.find({ user: userId },{isActive:1,label:1,address:1,phoneNumber:1});
        res.status(200).json(addresses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export const updateAddress = async (req, res) => {
    const userId = req.user._id;
    const { id } = req.params;
    const { label, address ,phoneNumber} = req.body;
    try {
        const addressToUpdate = await Address.findOne({ _id: id, user: userId, isActive: true });
        if (!addressToUpdate) {
            return res.status(404).json({ message: "Address not found" });
        }
        const updatedAddress = await Address.findByIdAndUpdate(id, { label, address, phoneNumber }, { new: true });
        res.status(200).json(updatedAddress);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export const deleteAddress = async (req, res) => {
    const userId = req.user._id;
    const { id } = req.params;
    try {
        const addressToDelete = await Address.findOne({ _id: id, user: userId, isActive: true });
        if (!addressToDelete) {
            return res.status(404).json({ message: "Address not found" });
        }
        const deletedAddress = await Address.findByIdAndUpdate(id, { isActive: false }, { new: true });
        res.status(200).json(deletedAddress);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}