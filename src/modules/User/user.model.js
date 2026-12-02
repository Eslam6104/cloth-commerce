import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { Address } from "../Addresses/Address.model.js";
const  UserSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 3,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true

    },
    password: {
        type: String,
        trim: true,
        required: true,
        minlength: 8,
        select: false
        // to prevent the password from being returned in the response
    },
    phoneNumber: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    AdressList:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Address",
        required: true
    }],
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }

},{ timestamps: true})

UserSchema.pre('save', async function() {
    if (!this.isModified("password")) return;
   this.password = await bcrypt.hash(this.password, 12);
});
UserSchema.methods.isCorrectPassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}

const User = mongoose.model("User", UserSchema);
export default User;
// by session so one session for one user and one user can have many sessions so we will create a session model and store the session in the database and then we will use the session id to authenticate the user and then we will use the session id to authorize the user