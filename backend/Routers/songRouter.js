import express from "express"
import { createSong , getSongs, updateSong, deleteSong } from "../Controllers/songController.js"


const songRouter = express.Router();

songRouter.post('/create', createSong )
songRouter.get('/fetch', getSongs)
songRouter.patch('/patch/:_id', updateSong)
songRouter.put('/put/:_id', updateSong)
songRouter.delete('/remove/:_id', deleteSong)

export default songRouter;