import mongoose, { mongo } from "mongoose";



const userModel = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        min: 8
    }
}, {timestamps: true})

export default mongoose.model('User', userModel)