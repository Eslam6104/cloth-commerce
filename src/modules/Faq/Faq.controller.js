import Faq from "../../models/Faq.model.js";
import AppError from "../../utils/AppError.util.js";

export const CreateFaq = async (req, res, next) => {
    try{
        const { question, answer } = req.body;
        const faq = await Faq.create({ question, answer });
        return res.status(201).json(faq);
    }
    catch (err) {
        return next(err);

    }
}
export const GetAllFaqs = async (req, res, next) => {
try{
        const faqs = await Faq.find({ IsActive: true });
        return res.status(200).json(faqs);
}
catch (err) {
    return next(err);
}
}
export const GetFaqById = async (req, res, next) => {
    try{
        const {id} = req.params;
        const faq = await Faq.findOne({ _id: id, IsActive: true });
        if (!faq) throw new AppError('FAQ not found', 404);
        return res.status(200).json(faq);
    }
    catch (err) {
        return next(err);

    }
}
export const UpdateFaqById = async (req, res, next) => {
    try{
        const {id} = req.params;
        const { question, answer } = req.body;
        const faq = await Faq.findByIdAndUpdate(id, { question, answer }, { new: true });
        if (!faq) throw new AppError('FAQ not found', 404);
        return res.status(200).json(faq);
    }
    catch (err) {
        return next(err);
    }
}
export const DeleteFaqById = async (req, res, next) => {
    try{
        const {id} = req.params;
        const faq = await Faq.findByIdAndUpdate(id, { IsActive: false }, { new: true });
        if (!faq) throw new AppError('FAQ not found', 404);
        return res.status(200).json(faq);
    }
    catch (err) {
        return next(err);
    }
}
