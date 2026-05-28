import mongoose from "mongoose";


const reportModel = new mongoose.Schema({
    song: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song",
        required: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Artist",
        required: true
    },
    producer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Producer",
        required: true
    }
}, { timestamps : true })


export default mongoose.model('Report', reportModel)