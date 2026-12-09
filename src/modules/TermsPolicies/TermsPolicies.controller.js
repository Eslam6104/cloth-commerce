import { TermsPolicies} from "../../models/TermsPolicies.model.js";
// ? create new terms and policies
export const createTermsPolicies = async (req, res, next) => {
   try {
      const { title, content } = req.body;
      const NewTermsPolicies = await TermsPolicies.create({ title, content });
      res.status(201).json(NewTermsPolicies);
   } catch (err) {
      next(err);
   }
}
// ? get all terms and policies
export const GetTermsPolicies = async (req, res, next) => {
   try{
      const termsPolicies = await TermsPolicies.find({isActive: true});
      res.status(200).json(termsPolicies);

   }
   catch (err) {
      next(err);
   }
}
// ?get id
export const GetTermsPoliciesById = async (req, res, next) => {
   try{
      const { id } = req.params;
      const termsPolicies = await TermsPolicies.findById(id,{isActive: true});
      if (!termsPolicies) {
         return res.status(404).json({ message: "Terms and policies not found" });
      }
      res.status(200).json(termsPolicies);
   }
   catch (err) {
      next(err);
   }
}
// ? update terms and policies
export const UpdateTermsPolicies = async (req, res, next) => {
   try{
      const {id} = req.params;
      const { title, content } = req.body;
      const   updatedTermsPolicies = await TermsPolicies.findByIdAndUpdate(id,{ title, content }, { new: true });
      if (!updatedTermsPolicies) {
         return res.status(404).json({ message: "Terms and policies not found" });
      }
      res.status(200).json(updatedTermsPolicies);
   }
   catch(err){
      next(err);

   }
}
// ? delete terms and policies
export const DeleteTermsPolicies = async (req, res, next) => {
   try{
      const {id} = req.params;
      const deletedTermsPolicies = await TermsPolicies.findByIdAndUpdate(id,{isActive: false}, { new: true });
      if (!deletedTermsPolicies) {
         return res.status(404).json({ message: "Terms and policies not found" });
      }
      res.status(200).json(deletedTermsPolicies);
   }
   catch(err){
      next(err);
   }
}
