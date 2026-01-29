
import express from "express";
import { createPost, deletePost, getPost, updatePost } from "../controller/postController.js";
import { authentication } from "../Middleware/auth.js";

const router = express.Router();

router.get('/getpost/:id', authentication, getPost);
router.post('/createpost', authentication, createPost);
router.put('/updatepost/:id', authentication, updatePost);
router.delete('/deletepost/:id', authentication, deletePost);


export default router;