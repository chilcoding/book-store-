import express from "express";
import dotenv from "dotenv"
import { connectDB } from "./config/db.js";
import userRouter from "./route/user.route.js";


dotenv.config()
const app = express()
const port = process.env.PORT || 5000


app.use(express.json())

connectDB()


app.use("/user",userRouter)


app.listen(port,()=>{
    const localDate = new Date().toLocaleString()
    console.log(`Server is running at port number ${port} in ${localDate}`)
})