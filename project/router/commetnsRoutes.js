import express from 'express';
import { commentOnPost, deleteComment, updateComment } from '../controller/commentsController.js';
import { authentication } from '../Middleware/auth.js';

const router = express.Router();

router.post('/commentonpost/:postid', authentication, commentOnPost);
router.put('/updatecomment/:id', authentication, updateComment);
router.delete('/deletecomment/:id', authentication, deleteComment);

export default router;