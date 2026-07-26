import dotenv from "dotenv";
dotenv.config();
import cors from 'cors';
import express from "express";
import aiRoutes from "./routes/ai.routes.js"


const app = express();

app.use(express.json())
app.use(cors());

app.get('/',(req,res)=>{
    res.send("hello world");
})

app.use('/ai',aiRoutes);

export default app;