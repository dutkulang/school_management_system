import express from "express"
import {signup, resetPassword, login} from "../controllers/auth.js"
const authRouter = express.Router()

authRouter.post("/login", login)
authRouter.post("/signup", signup)
authRouter.post("/reset-password", resetPassword)

export default authRouter
