import mongoose from "mongoose";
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
      trim: true,
      sparse: true,
      match: [/^\d{11}$/, "Please enter a valid phone number"]
  },
  isActive: {
      type: Boolean,
      default: true
  }
},{ timestamps: true });
 const Address = mongoose.model("Address", AddressSchema);
 export { Address };
