import express from 'express';
import dotenv from 'dotenv';
import connectDb from "./utils/connect.js"
import Users from './models/User.js';
import route from './routes/register.js';
import routes from './routes/goal.js';
import cors from 'cors';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json())
const port = 5000;

app.get("/", (req,res)=>{
    res.json({hey :"Jeev!"});
})

app.use("/api" , route);
app.use("/api" , routes);


app.listen(port , async (err)=>{
    if(err){
        console.log(err);
    }
    connectDb();
    console.log("Server is running on port " + port);
})