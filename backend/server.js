import cors from "cors"
import express from "express"
import dotenv from "dotenv"
import chalk from "chalk"
import mongoose from "mongoose"
import artistRouter from "./Routers/artistRouter.js"
import songRouter from "./Routers/songRouter.js"
import producerRouter from "./Routers/produccerRouter.js"
import { register, login } from "./Controllers/userController.js"
import reportRouter from "./Routers/reportRouter.js"


dotenv.config();

const app = express();
const port = process.env.PORT || 5055;
const mongo_url = process.env.MONGO_URL;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(chalk.whiteBright.bgGreen(`REQUESTS: ${req.method} || ${req.url}`));
    next();
})

app.use('/artist', artistRouter)
app.use('/song', songRouter)
app.use('/producer', producerRouter)
app.use('/report', reportRouter)



//authentications
app.post('/register', register)
app.post('/login', login)


mongoose.connect(mongo_url)
.then(() => {
    console.log(chalk.cyanBright("Connected successfully🤞🫰"))
    app.listen(port, () => {
        console.log(chalk.greenBright(`Connected successfully to port:${port}😏`))
    })
})
.catch((Error) => {
    console.log(chalk.red(Error))
})
