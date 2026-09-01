import express from 'express';
import studentRoutes from './routes/studentRoutes.js';
import staffRoutes from './routes/staffRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js'
import cors from 'cors';

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import {connectDB} from './config/db.js';

dotenv.config();
await connectDB();

const app = express();
app.use(express.json());


// cors make backend to interact with front end without any problem of security and other issues. it is a middleware that allows cross-origin requests from different domains.

app.use(cors({
    origin: ["http://localhost:3000", "https://opay-h913gbpj4-tplaban.vercel.app/"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "X-API-KEY"],
    credentials: true
}));

app.use(express.json());

const authenicateApiKey = (req, res, next) => {
    const requiredApiKey = process.env.BACKEND_API_KEY;
    const apiKey = req.headers["x-api-key"];

    if(!apiKey || apiKey !== requiredApiKey){
        return res.status(403).json({error: 'Forbidden: Invalid API Key'});
    }

    next();
};

app.use('/api', authenicateApiKey);

app.use('/api', staffRoutes);
app.use('/api', studentRoutes);
app.use('/api', transactionRoutes);


app.listen(5000, ()=>{
    console.log ('server is running on port 5000')
});




