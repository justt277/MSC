import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import userModel from "../Schemas/userSchema.js"
import chalk from "chalk"


export const register = async (req, res ) => {
    try {
        const { username, password } = req.body;

        const hashedPassword = await bcrypt.hashSync(password, 10);

        const createdUser = await userModel.create({
            username, 
            password: hashedPassword
        })
        
        console.log(chalk.cyanBright(username))
        console.log(chalk.cyanBright(`password: ${password}: ${hashedPassword}`))

        if (!username || !password ) return ;

        res.status(201).json({
            message: `User Created Successfully ${username}`,
            createdUser
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        })
    }
}

export const login = async (req, res) => {
    try {
        const User = await userModel.findOne({username: req.body.username});

        const ismatch = await bcrypt.compare(req.body.password, User.password);

        if(!ismatch) {
            res.status(400).json({
                message: "Password Not Correct"
            })
        }

        const token = jwt.sign({
            user: User._id,
            username: User.username
          },
         process.env.SECRET_KEY,
         {expiresIn: '7d'}
       )

       res.status(200).json({
        message: "Login Successfully🟢🟢",
        token
       })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server Error, Try Again in Short Time🧧🧧"
        })
    }
}