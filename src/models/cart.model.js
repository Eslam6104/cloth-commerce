import mongoose from "mongoose";
const CartSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    products: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
            default: 1
        }, price: {
            type: Number,
            required: true,
            min: 0
        }
    }],

}, { timestamps: true })
const Cart = mongoose.model("Cart", CartSchema);
export default Cart;