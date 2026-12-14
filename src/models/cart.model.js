import mongoose from "mongoose";
const CartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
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
            default: 1,
            validate: {
                validator: Number.isInteger,
                message: "Quantity must be a positive integer"
            }
        },
        priceAtAddition: {
            type: Number,
            required: true,
            min: 0
        }
    }],
}, { timestamps: true });
const Cart = mongoose.model("Cart", CartSchema);
export default Cart;