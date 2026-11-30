import mongoose from "mongoose";
const  UserSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 3,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    AdressList:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserAddress",
        required: true
    }],
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }

})
const User = mongoose.model("User", UserSchema);
export default User;
// by session so one session for one user and one user can have many sessions so we will create a session model and store the session in the database and then we will use the session id to authenticate the user and then we will use the session id to authorize the user