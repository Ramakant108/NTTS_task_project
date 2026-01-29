import { Comments } from "../connection/dbConnection.js";


export const commentOnPost = async (req, res) => {

    try {
        const { postid } = req.params;
        const { title } = req.body;
        const { id } = req.user;


        if (!postid || !title | !id) {
            return res.status(400).json({ message: 'all fild are required' });
        }

        const comment = await Comments.create({ title, user_id: id, post_id: postid });
        return res.status(201).json({ message: "you commented on post", comment });
    } catch (error) {
        return res.status(500).json(error);
    }

}

export const updateComment = async (req, res) => {

    try {
        const { id } = req.params;
        const { title } = req.body;


        const comment = await Comments.findByPk(id);
        if (!comment) {
            return res.status(404).json({ message: "comment not found" });
        }

        comment.title = title;
        await comment.save();
        return res.status(200).json({ message: "comment updated successfuly", comment });
    } catch (error) {
        return res.status(500).json(error);
    }

}

export const deleteComment = async (req, res) => {

    try {
        const { id } = req.params;

        const comment = await Comments.findByPk(id);
        if (!comment) {
            return res.status(404).json({ message: "comment not found for deletion" });
        }

        await comment.destroy();
        return res.status(200).json({ message: "comment deleted successfuly", comment });
    } catch (error) {
        return res.status(500).json(error);
    }
}

