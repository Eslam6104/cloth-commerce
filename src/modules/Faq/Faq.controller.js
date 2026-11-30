import Faq from "./Faq.model.js";

export const CreateFaq = async (req, res) => {
    try{
        const { question, answer } = req.body;
        const faq = await Faq.create({ question, answer });
        return res.status(201).json(faq);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });

    }
}
export const GetAllFaqs = async (req, res) => {
try{
        const faqs = await Faq.find({ IsActive: true });
        return res.status(200).json(faqs);
}
catch (err) {
    return res.status(500).json({ message: err.message });
}
}
export const GetFaqById = async (req, res) => {
    try{
        const {id} = req.params;
        const faq = await Faq.findById(id, { IsActive: true });
        return res.status(200).json(faq);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });

    }
}
export const UpdateFaqById = async (req, res) => {
    try{
        const {id} = req.params;
        const { question, answer } = req.body;
        const faq = await Faq.findByIdAndUpdate(id, { question, answer }, { new: true });
        return res.status(200).json(faq);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
}
export const DeleteFaqById = async (req, res) => {
    try{
        const {id} = req.params;
        const faq = await Faq.findByIdAndUpdate(id, { IsActive: false }, { new: true });
        return res.status(200).json(faq);
    }
    catch (err) {
        return res.status(500).json({ message: err.message });
    }
}