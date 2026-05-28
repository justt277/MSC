import express from "express"
import { createProducer , getProducers, updateProducer, deleteProducer } from "../Controllers/producerController.js"


const producerRouter = express.Router();

producerRouter.post('/create', createProducer )
producerRouter.get('/fetch', getProducers)
producerRouter.patch('/patch/:_id', updateProducer)
producerRouter.put('/put/:_id', updateProducer)
producerRouter.delete('/remove/:_id', deleteProducer)

export default producerRouter;