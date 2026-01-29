import express from 'express';
import cors from 'cors';
import redisClient from './config/redis.js';


const app = express();
const Port = 5000;

app.use(cors());
app.use(express.json());

app.post('/api/user', async(req,res)=>{
    const {id,name,email} = req.body;

    const result=await redisClient.setEx(String(id), 200, JSON.stringify({name,email}))
    console.log(result)

    res.status(201).send('User created');
})
app.get('/api/user/:id', async(req,res)=>{
    const {id} =req.params;
    const userdata =await redisClient.get(String(id));

    res.json(JSON.parse(userdata));
})

app.put('/api/user/:id', async(req,res)=>{
    const {id} = req.params;
    const {name,email} = req.body;
    await redisClient.setEx((String(id)),200,JSON.stringify({name,email}));
    res.send('User updated');
})
app.delete('/api/user/:id',async(req,res)=>{
    const {id} =req.params;
    await redisClient.del(String(id));
    res.send("User deleted");
})

app.listen(Port,()=>{
    console.log(`Server is running on http://localhost:${Port}`);
})