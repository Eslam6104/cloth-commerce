import { Address } from "./Address.model";
export const CreateAddress = async (req, res) => {
    try {
        const { label, address } = req.body;
        const newAddress = await Address.create({ label, address });
        res.status(201).json(newAddress);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export const GetAllUserAddresses = async (req, res) => {}