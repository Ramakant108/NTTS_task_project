import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import router from './router/auth.js';

const app= express();
app.use(cors());
dotenv.config()


app.use('/auth',router)



app.listen(3000,()=>{
    console.log("server listen on port 3000")
})