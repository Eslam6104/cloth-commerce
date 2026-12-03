import mongoose from "mongoose";
import User from "../Users/User.model.js";
const AddressSchema = new mongoose .Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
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
  },phoneNumber: {
      type: String,
      required: true,
      trim: true
  },
  isActive: {
      type: Boolean,
      default: true
  }
},{ timestamps: true });
 const Address = mongoose.model("Address", AddressSchema);
 export { Address };
