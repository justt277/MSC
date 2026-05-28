import reportModel from "../Schemas/report.Schema.js"


export const createReport = async (req, res) => {
    try{
        const {song, artist, producer} = req.body;

        const createReport = await reportModel.create({
            song, 
            artist, 
            producer
        })

        res.status(201).json({
            message: "Report Created Successfully",
            createReport
        })
    }catch(error){
        console.log(error)
    }
}

export const getReport  = async (req, res) => {
    try {
        const Report  = await reportModel.find().populate("song").populate("artist").populate("producer");

        res.status(200).json({
            message: "Report Made Successfully",
            Report
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}