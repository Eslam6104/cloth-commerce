import mongoose from "mongoose";
const TermsPoliciesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending"
  }
  ,isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});
const TermsPolicies = mongoose.model("TermsPolicies", TermsPoliciesSchema);

export { TermsPolicies };