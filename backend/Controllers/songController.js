import songModel from "../Schemas/songSchema.js"


export const createSong = async (req, res) => {
    try {
        const {name, artist, released_date, producer} = req.body;

        const createdSong = await songModel.create({
            name, 
            artist, 
            released_date, 
            producer
        });

        if(!name || !artist || !released_date || !producer) {
            res.status(400).json({
                message: "All Fields Are Required"
            })
        };
        res.status(201).json({
            message: "Song  Created Successfully",
            createdSong
        })
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "Error Creating Song😔"
        });

        if(error.code === 11000) {
            res.status(409).json({
                message: error.message
            })
        }
    }
}

export const getSongs = async (req, res) => {
    try {
        const gotSongs = await songModel.find().populate("artist").populate("producer");

        res.status(200).json({
            message: "Legends Never Die",
            gotSongs
        })
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "Error Getting  Songs😔"
        });
    }
}

export const updateSong = async (req, res) => {
    try {
        const { _id } = req.params;
        const { name, artist, released_date, producer } = req.body;

        const updatedSong = await songModel.findByIdAndUpdate(_id, {
            name, 
            artist, 
            released_date, 
            producer
        },
        { returnDocument: 'after' });

        if(!_id) {
            res.status(400).json({
                message: "Id Not Found"
            })
        }

        res.status(200).json({
            message: "Song Updated Successfully",
            updatedSong
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}


export const deleteSong = async (req, res ) => {
    try {
        const { _id } = req.params;

        const deletedSong = await songModel.findByIdAndDelete(_id);

        if(!_id) {
            res.status(400).json({
                message: "Id Not Found"
            })
        }
        res.status(200).json({
            message: "Song Deleted Successfully",
            deletedSong
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}