import express from "express"
import dotenv from "dotenv"
import authRouter from "./routers/authRouter.js"
dotenv.config()

const app = express()
const PORT  = process.env.PORT || 7000;

app.use(express.json())
app.use("", authRouter)


app.listen(PORT, ()=>{
    console.log(`server listeing on http://localhost:${PORT}`);
})
