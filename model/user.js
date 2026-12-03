import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 100
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        maxlength: 100
    },
    role: {
        type:String,
        enum: ["User","Admin"],
        default: "User"
    }
    },{
    timestamps: true
    });

    const User = mongoose.model("User",userSchema);

    export default User;