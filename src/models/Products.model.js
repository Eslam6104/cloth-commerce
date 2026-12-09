import mongoose from "mongoose";
const ProductSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    img: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: Object.mongoose.Types.ObjectId,
        required: true
    },
    NewArrival:{
        type: Boolean,
        default: false
    },
    BestSeller:{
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
        required: true
    },
},{ timestamps: true });
const Product = mongoose.model("Product", ProductSchema);
export default Product;