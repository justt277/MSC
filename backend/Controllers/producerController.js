import producerModel from "../Schemas/producerSchema.js"


export const createProducer = async (req, res) => {
    try {
        const {name, address, gender, email} = req.body;

        const createdProducer = await producerModel.create({
            name, 
            address, 
            gender,
            email
        });

        if(!name || !address ||  !gender || !email ) {
            res.status(400).json({
                message: "All Fields Are Required"
            })
        };
        res.status(201).json({
            message: "Artist  Created Successfully",
            createdProducer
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

export const getProducers = async (req, res) => {
    try {
        const gotProducers = await producerModel.find();

        res.status(200).json({
            message: "Legends Never Die",
            gotProducers
        })
    } catch(error) {
        console.log(error);
        res.status(500).json({
            message: "Error Getting  Artists😔"
        });
    }
}

export const updateProducer = async (req, res) => {
    try {
        const { _id } = req.params;
        const { name, address, gender, email } = req.body;

        const updatedProducer = await producerModel.findByIdAndUpdate(_id, {
            name, 
            address, 
            gender,
            email
        },
        { returnDocument: 'after' });

        if(!_id) {
            res.status(400).json({
                message: "Id Not Found"
            })
        }

        res.status(200).json({
            message: "Artist Updated Successfully",
            updatedProducer
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}


export const deleteProducer = async (req, res ) => {
    try {
        const { _id } = req.params;

        const deletedProducer = await producerModel.findByIdAndDelete(_id);

        if(!_id) {
            res.status(400).json({
                message: "Id Not Found"
            })
        }
        res.status(200).json({
            message: "Artist Deleted Successfully",
            deletedProducer
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}