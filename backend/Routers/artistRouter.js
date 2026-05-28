import express from "express"
import { createArtist, getArtists, updateArtist, deleteArtist } from "../Controllers/artistController.js"


const artistRouter = express.Router();

artistRouter.post('/create', createArtist)
artistRouter.get('/fetch', getArtists)
artistRouter.patch('/patch/:_id', updateArtist)
artistRouter.put('/put/:_id', updateArtist)
artistRouter.delete('/remove/:_id', deleteArtist)

export default artistRouter;