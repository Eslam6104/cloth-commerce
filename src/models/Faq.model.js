import mongoose from "mongoose";
const FaqSchema = new mongoose.Schema({
    question: {
        type: String,
        minlength: 10,
        trim: true,
        required: true
    },
    answer: {
        type: String,
        minlength: 10,
        trim: true,
        required: true
    },
    IsActive: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })
const Faq = mongoose.model("Faq", FaqSchema);
export default Faq;