import mongoose from "mongoose";
// address schema for storing individual addresses 
// when there is same address for multiple users, we can store it in the address collection and reference it in the user address collection
const AddressSchema = new mongoose.Schema([{
    address: {
        type: String,
        required: true}, 
   
}])
const UserAddressSchema = new mongoose .Schema({
    label: {
        type: String,
        required: true},
     address: {
        type: mongoose.Schema.Types.ObjectId,
         ref: "Address",
         required: true,
  }, isDefault: {
         type: Boolean,
         default: false,
  },
})
 const Address = mongoose.model("Address", AddressSchema);
 const UserAddress = mongoose.model("UserAddress", UserAddressSchema);
 export { Address, UserAddress };
