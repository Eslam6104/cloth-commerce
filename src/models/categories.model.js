import mongoose from "mongoose";
const CategorySchema = new mongoose.Schema({
    img: {
        type: String,
        required: true
    },
    title: {
        type: String,
        minlength: 3,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    slug: {
       type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },  
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },

},{ timestamps: true });
const Category = mongoose.model("Category", CategorySchema);
export default Category;