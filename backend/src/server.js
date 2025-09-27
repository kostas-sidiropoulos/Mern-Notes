import express from 'express'
import cors from "cors"
import router from './routes/routes.js';
import { connectDB } from './config/db.js';
import dotenv from "dotenv"


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001

connectDB();

//midlware
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
}));

app.use("/api/notes", router);

app.listen(PORT, ()=>{
    console.log(`Server started on: ${PORT}`)
})

