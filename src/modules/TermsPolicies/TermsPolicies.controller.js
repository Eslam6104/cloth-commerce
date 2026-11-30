import { TermsPolicies} from "./TermsPolicies.model";
// ? create new terms and policies
export const createTermsPolicies = async (req, res) => {
   try {
      const { title, content } = req.body;
      const NewTermsPolicies = await TermsPolicies.create({ title, content });
      res.status(201).json(NewTermsPolicies);
   } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error creating terms and policies" });
   }
}
// ? get all terms and policies
export const GetTermsPolicies = async (req, res) => {
   try{
      const termsPolicies = await TermsPolicies.find({isActive: true});
      res.status(200).json(termsPolicies);

   }
   catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error retrieving terms and policies" });
   }
}
// ?get id
export const GetTermsPoliciesById = async (req, res) => {
   try{
      const { id } = req.params;
      const termsPolicies = await TermsPolicies.findById(id,{isActive: true});
      if (!termsPolicies) {
         return res.status(404).json({ message: "Terms and policies not found" });
      }
      res.status(200).json(termsPolicies);
   }
   catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error retrieving terms and policies" });
   }
}
// ? update terms and policies
export const UpdateTermsPolicies = async (req, res) => {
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
      console.error(err);
      res.status(500).json({ message: "Error updating terms and policies" });

   }
}
// ? delete terms and policies
export const DeleteTermsPolicies = async (req, res) => {
   try{
      const {id} = req.params;
      const deletedTermsPolicies = await TermsPolicies.findByIdAndUpdate(id,{isActive: false}, { new: true });
      if (!deletedTermsPolicies) {
         return res.status(404).json({ message: "Terms and policies not found" });
      }
      res.status(200).json(deletedTermsPolicies);
   }
   catch(err){
      console.error(err);
      res.status(500).json({ message: "Error deleting terms and policies" });
   }
}