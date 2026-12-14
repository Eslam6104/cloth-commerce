import mongoose from "mongoose";
const ProductSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    img: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: Number.isInteger,
            message: "Stock must be an integer"
        }
    },
    price: {
        type: Number,
        required: true,
        min: 0.1,
        validate: {
            validator: Number.isInteger,
            message: "Stock must be an integer"
        }
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    NewArrival: {
        type: Boolean,
        default: false
    },
    BestSeller: {
        type: Boolean,
        default: false
    },
    isActive: {
        type: Boolean,
        default: true
    },
    slug: {
        type: String,
        unique: true,
        required: true,
        trim: true
    },
}, { timestamps: true });
const Product = mongoose.model("Product", ProductSchema);
export default Product;