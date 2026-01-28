import express from "express";
import {createServer} from "node:http";

import {Server} from "socket.io";
import { ConnectToSocket } from "./src/controllers/socketManager.js";

import mongoose from "mongoose";


import cors from "cors";
import userRoutes from "./src/routes/user.routes.js"

const app=express();
const server=createServer(app);
// const io=new Server(server);
const io=ConnectToSocket(server);




app.set("port",(process.env.PORT || 8080));             // we had setted app for port
app.set(cors());
app.use(express.json({limit:"40kb",strict:true}));
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);

app.get("/hello",(req,res)=>{
    res.json({"Hi":"Namsate"});
})

const start=async()=>{
    const connectionDB=await mongoose.connect("mongodb+srv://rajsanjaykumartripathi_db_user:rst3003_db@cluster0.e3rzkkh.mongodb.net/?appName=Cluster0");            // database connected
    console.log(`Connected ${connectionDB.connection.host}`);
    server.listen(app.get("port"),()=>{                            // used app port
        console.log("Connection of 8080 Done!!");
    })
}

start();