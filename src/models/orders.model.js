import mongoose from "mongoose";
const OrderSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    products:[{
        product:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        quantity:{
            type: Number,
            required: true,
            min: 1,
            default: 1
        },
        price:{
            type: Number,
            required: true,
            min: 0
        }
    
    }],
    status:{
        type: String,
        enum: ["pending", "preparing","shipped", "delivered","rejected", "cancelledByUser","cancelledByAdmin","refunded"],
        default: "pending"
    },
    Address:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Address",
        required: true
    },
    deliveryAddress: {
        label: { type: String, required: true },
        address: { type: String, required: true }
    },
    phoneNumber: {
        type: String,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true,
        min: 0
    }
}, { timestamps: true })
const Order = mongoose.model("Order", OrderSchema);
export default Order;