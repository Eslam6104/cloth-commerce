import ContactUs from "../../models/ContactUs.model.js";
import AppError from "../../utils/AppError.util.js";
import CatchAsync from "../../utils/CatchAscync.util.js";

export const createContactMessage = CatchAsync(async (req, res) => {
    const { name, email, subject = "", message } = req.body;
    if (!name || !email || !message) {
        throw new AppError("Name, email, and message are required", 400);
    }
    const contact = await ContactUs.create({ name, email, subject, message });
    res.status(201).json({ message: "Message sent successfully", contact });
});

export const getAllContactMessages = CatchAsync(async (req, res) => {
    const messages = await ContactUs.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
});

export const markContactMessageRead = CatchAsync(async (req, res) => {
    const updated = await ContactUs.findByIdAndUpdate(
        req.params.id,
        { isRead: true },
        { new: true }
    );
    if (!updated) {
        throw new AppError("Message not found", 404);
    }
    res.status(200).json(updated);
});

export const deleteContactMessage = CatchAsync(async (req, res) => {
    const deleted = await ContactUs.findByIdAndDelete(req.params.id);
    if (!deleted) {
        throw new AppError("Message not found", 404);
    }
    res.status(200).json({ message: "Message deleted successfully" });
});
