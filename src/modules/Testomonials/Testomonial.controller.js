import Testomonial from "../../models/Testomonial.model.js";
import AppError from "../../utils/AppError.util.js";
export const CreateTestomonial = async (req, res, next) => {
try{
    const { Rate, name, comment } = req.body;
    const newTestomonial = await Testomonial.create({ Rate, name, comment });
    res.status(201).json(newTestomonial);
}
catch (err) {
    next(err);

}
}
export const GetAllTestomonials = async (req, res, next) => {
    try{
        const testomonials = await Testomonial.find();
        res.status(200).json(testomonials);
    }
    catch (err) {
   next(err);
    }
}
export const GetTestomonialById = async (req, res, next) => {
    try{
        const {id} = req.params;
        const testomonial = await Testomonial.findById(id);
        if (!testomonial) throw new AppError('Testimonial not found', 404);
        res.status(200).json(testomonial);
    }
    catch (err) {
        next(err);
    }
}
export const UpdateTestomonial = async (req, res, next) => {
  const { id } = req.params;
  const { Rate, name, comment, status } = req.body;
  try {
    const testomonial = await Testomonial.findByIdAndUpdate(id, { Rate, name, comment, status }, { new: true });
    if (!testomonial) throw new AppError('Testimonial not found', 404);
    res.status(200).json(testomonial);
  } catch (err) {
    next(err);
  }
}
export const DeleteTestomonial = async (req, res, next) => {
    const { id } = req.params;
    try{
        const testomonial = await Testomonial.findByIdAndDelete(id);
        if (!testomonial) throw new AppError('Testimonial not found', 404);
        res.status(200).json(testomonial);
    }
    catch (err) {
        next(err);
    }
}
