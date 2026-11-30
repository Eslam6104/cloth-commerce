import mongoose from "mongoose";
import { TermsOrPolicies } from "../../Enums/TermsPolicies.js";
const TermsPoliciesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});
const TermsPolicies = mongoose.model("TermsPolicies", TermsPoliciesSchema,TermsOrPolicies.TERMS);

export { TermsPolicies };