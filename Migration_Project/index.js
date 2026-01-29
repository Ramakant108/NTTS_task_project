const express= require('express');
const db=require('./models');
const { where } = require('sequelize');
const session = require('express-session');
const upload = require('./Middleware/upload.js');

const app=express();

app.use(express.json());
app.use(session({
    secret:"herejfjdfk",
    resave:false,
    saveUninitalized:false,
    cookie:{
        maxAge:1000*60*5,
        httpOnly:true
    }
}))

const users=[{username:"Ramakant",email:"ram@gmail.com"}]
app.get('/',async(req,res)=>{
    try {
        const user=await db.User.create(users[0]);
        if(!user){
            return res.status(400).json({message:"user not create "})
        }
        return res.status(200).json({message:"user created successfuly",user})
    } catch (error) {
        return res.status(500).json(error)
    }
})
app.get("/:id",async(req,res)=>{
    try {
        const {id}=req.params;
        const user=await db.User.findOne({
            where:{
                id:id
            }
        });
        return res.status(200).json({id:id,user})
    } catch (error) {
        return res.status(500).json(error)
    }
})


app.post('/upload/test',upload.single('profileFile'),async (req,res)=>{
    try {
        return res.json({message:"file uploaded successfuly",file:req.file.length===0});
    } catch (error) {
        return res.send(error)
    }
})


db.sequelize.authenticate().then(()=>{
    console.log("database connected successfuly ")
}).catch((error)=>{
    console.log(error)
})


app.listen(5000,()=>{
    console.log("sever runnig on port 5000")
});
