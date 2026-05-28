import artistModel from "../Schemas/artistSchema.js"


export const createArtist = async (req, res) => {
    try {
        const {real_name, nickname, age, nationality, gender, genre} = req.body;

        const createdArt = await artistModel.create({
            real_name, 
            nickname, 
            age, 
            nationality, 
            gender, 
            genre
        });

        if(!real_name || !nickname || !age || !nationality || !gender || !genre) {
            res.status(400).json({
                message: "All Fields Are Required"
            })
        };
        res.status(201).json({
            message: "Artist  Created Successfully",
            createdArt
        })
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "Error Creating Artist😔"
        });

        if(error.code === 11000) {
            res.status(409).json({
                message: error.message
            })
        }
    }
}

export const getArtists = async (req, res) => {
    try {
        const getArts = await artistModel.find();

        res.status(200).json({
            message: "Legends Never Die",
            getArts
        })
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "Error Getting  Artists😔"
        });
    }
}

export const updateArtist = async (req, res) => {
    try {
        const { _id } = req.params;
        const { real_name, nickname, age, nationality, gender, genre } = req.body;

        const updateArt = await artistModel.findByIdAndUpdate(_id, {
            real_name, 
            nickname, 
            age, 
            nationality, 
            gender, 
            genre
        },
        { returnDocument: 'after' });

        if(!_id) {
            res.status(400).json({
                message: "Id Not Found"
            })
        }

        res.status(200).json({
            message: "Artist Updated Successfully",
            updateArt
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}


export const deleteArtist = async (req, res ) => {
    try {
        const { _id } = req.params;

        const deleteArt = await artistModel.findByIdAndDelete(_id);

        if(!_id) {
            res.status(400).json({
                message: "Id Not Found"
            })
        }
        res.status(200).json({
            message: "Artist Deleted Successfully",
            deleteArt
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}