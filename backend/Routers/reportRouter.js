import { createReport, getReport } from "../Controllers/reportController.js";
import express from "express";

const reportRouter = express.Router();

reportRouter.post('/create', createReport)

reportRouter.get('/fetch', getReport)

export default reportRouter