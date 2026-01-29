
import { Post, User,Comments } from '../connection/dbConnection.js'
export const getPost = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "post id not present" })
        }
        const post = await Post.findAll({
            where: {
                id: id
            },
            include: [{
                model: User
            }, {
                model: Comments,
                include: [User]
            }]
        });
        return res.status(200).json({ post });
    } catch (error) {
        console.log(error);
        return res.status(500).json(error)
    }
}

export const createPost = async (req, res) => {
    try {
        const { title, description} = req.body;
        const {id}=req.user;
        console.log(description)
        if (!title || !description || !id) {
            return res.status(400).json({ message: "all filds are required" });
        }
        const post = await Post.create({ title, description, user_id:id });
        return res.status(200).json({ message: "Post created successfuly", post });
    } catch (error) {
        return res.status(500).json(error);
    }
}


export const updatePost = async (req, res) => {
    try {
        const { title, description } = req.body;
        const { id } = req.params;

        if (!title || !description) {
            return res.status(400).json({ message: "fild can not be empty" });
        }

        const post = await Post.findByPk(id);
        if (!post) {
            return res.status(400).json({ message: "post not present" });
        }
        post.title = title;
        post.description = description;

        await post.save();
        return res.status(200).json({ message: "user updated successfuly", post });
    } catch (error) {
        return res.status(500).json(error);
    }
}

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findByPk(id);
        if (!post) {
            return res.status(400).json({ message: "post not found for delete" })
        }

        await post.destroy();
        return res.status(200).json({ message: "post deleted successfuly", post })


    } catch (error) {
        return res.status(500).json(error)
    }
}