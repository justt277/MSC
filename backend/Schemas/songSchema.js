import mongoose from "mongoose"


const songModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Artist",
        required: true
    },
    released_date: {
        type: Date,
        required: true
    },
    producer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Producer",
        required: true
    }
}, { timestamps: true });


export default mongoose.model('Song', songModel)