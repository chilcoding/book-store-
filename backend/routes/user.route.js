import express, { Router } from "express";
import { login, logout, register } from "../controller/user.controller.js";

const userRouter = express.Router()

userRouter.post("/register",register)
userRouter.post("/login",login).get("/logout",logout)


export default userRouter