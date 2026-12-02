import mongoose from "mongoose";
const AddressSchema = new mongoose .Schema({
    label: {
        type: String,
        required: true
    },
     address: {
        type:String,
         required: true,
         trim: true,
         isDefault: {
         type: Boolean,
         default: false,
         }
  },
},{ timestamps: true });
 const Address = mongoose.model("Address", AddressSchema);
 export { Address };
