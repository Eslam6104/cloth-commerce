import Testomonial from "./Testomonial.model.js";
export const CreateTestomonial = async (req, res) => {
try{
    const { Rate, name, comment } = req.body;
    const newTestomonial = await Testomonial.create({ Rate, name, comment });
    res.status(201).json(newTestomonial);
}
catch (err) {
    res.status(500).json({ message: err.message });

}
}
export const GetAllTestomonials = async (req, res) => {
    try{
        const testomonials = await Testomonial.find();
        res.status(200).json(testomonials);
    }
    catch (err) {
   res.status(500).json({ message: err.message });
    }
}
export const GetTestomonialById = async (req, res) => {
    try{
        const {id} = req.params;
        const testomonial = await Testomonial.findById(id);
        res.status(200).json(testomonial);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}
export const UpdateTestomonial = async (req, res) => {
  const { id } = req.params;
  const { Rate, name, comment, status } = req.body;
  try {
    const testomonial = await Testomonial.findByIdAndUpdate(id, { Rate, name, comment, status }, { new: true });
    res.status(200).json(testomonial);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
export const DeleteTestomonial = async (req, res) => {
    const { id } = req.params;
    try{
        const testomonial = await Testomonial.findByIdAndDelete(id);
        res.status(200).json(testomonial);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}