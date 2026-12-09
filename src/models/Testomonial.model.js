import mongoose from "mongoose";
const TestomonialSchema = new mongoose.Schema({
Rate: {
    type: Number,
    required: true},
    name: {
    type: String,
    minlength: 3,
    required: true},
    comment: {
    type: String,
    minlength: 5,
    required: true},
    status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  }

}, { timestamps: true })
const Testomonial = mongoose.model("Testomonial", TestomonialSchema);
export default Testomonial;