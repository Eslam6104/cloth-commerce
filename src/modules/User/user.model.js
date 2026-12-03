import mongoose from "mongoose";
import bcrypt from "bcrypt";
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const emailRegex = /^\S+@\S+\.\S+$/;
const phoneNumberRegex = /^\d{11}$/;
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
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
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
        trim: true,
        unique: true,
        sparse: true,
        match: [/^\d{11}$/, "Please enter a valid phone number"]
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
    },
    isActive: {
        type: Boolean,
        default: true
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
export  {User, passwordRegex, emailRegex, phoneNumberRegex};
// by session so one session for one user and one user can have many sessions so we will create a session model and store the session in the database and then we will use the session id to authenticate the user and then we will use the session id to authorize the user