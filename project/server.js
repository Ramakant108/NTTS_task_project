import express from 'express';
import dotenv from 'dotenv';
import { connection } from './connection/dbConnection.js';
import userRoutes from './router/userRoutes.js';
import postRoutes from './router/postRoutes.js'
import commentRoutes from './router/commetnsRoutes.js'
import client from './redis/redisConnection.js'
import { CustomError } from './utils/customError.js';
import createHttpError from 'http-errors';
import path from "path";
import * as fs from 'fs';
// import rateLimit from 'express-rate-limit';
import { generatePDF } from './utils/generatePdf.js';
import {rateLimit} from './utils/rateLimit.js'


import { fileURLToPath } from "url";
import RedisStore from 'rate-limit-redis';

// ES module replacements:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config()
const app = express();
const port = process.env.PORT || 5000
app.use(express.json({ limit: '1mb' }));
// let requestState={}

// app.use(rateLimit(3,600000,requestState))
app.use(rateLimit({
    windowMs:10*60*1000,
    max:10,
    store:new RedisStore({
        sendCommand:(...args)=>client.sendCommand(args)
    })
}))

app.get('/test/auth', async (req, res) => {

    const freq = Number(await client.get('freq')) || 1;
    let count = 1;
    if (freq > 3) {
        return res.status(200).send({ message: "limit over the 3" })
    } else {
        await client.set('freq', freq + 1);
    }

    for (let i = 0; i < 1999; i++) {
        count += i;
    }
    return res.status(200).send({ message: `the total count is ${count}`, count });
})

app.get("/api/test",(req,res)=>{
    res.json({message:"hi i a Ramakant"})
})

app.get("/api/generate_pdf", async (req, res) => {

    try {
        const downloadPath = path.join(__dirname, 'upload')
        console.log(downloadPath)
        const templetePath = path.join(__dirname, "templete", 'pdf.html');
        const templete = fs.readFileSync(templetePath, 'utf-8')

        const pdfPath = await generatePDF(templete, downloadPath)

        if (!pdfPath) {
            res.send("pdf not cratede try again");
        }
        res.status(200).json({
            message: "pdf created successfully",
            pdfPath: pdfPath
        });

    } catch (error) {
        console.error("API ERROR:", error);
        return res.status(500).json({ error: error.message });
    }

})
app.use("/user", userRoutes)
app.use("/post", postRoutes)
app.use('/comments', commentRoutes)
app.use(function (req, res, next) {
    next(createHttpError(404))
})
app.use(function (err, req, res, next) {
    if (err instanceof CustomError) {
        return res.status(err.statusCode).json({ statusCode: err.statusCode, message: err.message })
    }
    return res.status(err.statusCode || 500).json({ statusCode: err.statusCode || 500, message: err.message })
})
connection();

export default app;