import {  deleteUser, getAllUser, getUser, registerUser, updateUser } from "../controller/userController.js";
import express from 'express';
import { authentication } from "../Middleware/auth.js";
import { errorWrapper } from "../utils/errorwrapper.js";


const router=express.Router();

router.get('/alluser',getAllUser);
router.get('/getuser/:id',errorWrapper(getUser));
router.post('/registeruser',registerUser);
router.put('/updateuser',authentication,updateUser);
router.delete('/deleteuser',authentication,deleteUser);


export default router;