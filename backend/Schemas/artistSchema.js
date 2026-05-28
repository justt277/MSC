import mongoose from "mongoose"


const artistModel = new mongoose.Schema({
    real_name: {
        type: String,
        required: true,
        unique: true
    },
    nickname: {
        type: String,
        required: true,
        unique: true
    },
    age : {
        type: Date,
        required: true
    },
    nationality: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female"],
        required: true
    },
    genre: {
        type: String,
        required: true
    }
}, { timestamps: true });

export default mongoose.model('Artist', artistModel);