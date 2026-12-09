import mongoose from "mongoose";
const CheckOutSchema=new mongoose.Schema({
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
   status:{
            type: String,
            enum: ["pending", "accepted","rejected"]
        },
        Address:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "UserAddress",
            required: true
        },
        phoneNumber:{
            type: String,
            required: true
        }
        
    }]
}, { timestamps: true })