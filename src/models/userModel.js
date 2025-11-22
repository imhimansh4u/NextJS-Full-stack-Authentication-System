import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : [true,"Please Provide a username"],
        unique : true
    },
    email  : {
        type : String,
        required : [true, "Please Provide a email"],
        unique : true
    },
    password : {
        type: String,
        requred : [true,"Please Provide the Password"],
        unique : true
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    isAdmin: {
        type : Boolean,
        default : false,
    },
    forgotPasswordToken : String,
    forgotPasswordTokenExpiry : Date,
    verifyToken : String,
    verifyTokenExpiry : Date,
});

const User = mongoose.model.users || mongoose.model("users",userSchema);

export default User;