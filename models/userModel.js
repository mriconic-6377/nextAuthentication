import mongoose from "mongoose";
import { type } from "node:os";

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "please provide a username"],
        unique: true,
    },
    email: {
        type: String,
        required: [true, "please provide an email"],
        unique: true,
    },
    password: {
        type: String,
        required: [true, "please provide an password"],
        
    },
    isadmin:{
        type: Boolean,
        default: false,
    },
    isverified:{
         type: Boolean,
        default: false,
    },
    forgotPasswordToken: String,
    forgotPasswordTokenExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry: Date,
})

const User = mongoose.models.users || mongoose.model('users', userSchema);
export default User;