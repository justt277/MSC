import mongoose from "mongoose";


const producerModel = new mongoose.Schema({
    name: {
        type: String,
        required:  true,

    },
    address: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female"],
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
}, { timestamps: true });

export default mongoose.model('Producer', producerModel)