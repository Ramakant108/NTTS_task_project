import { Sequelize } from "sequelize";
import { userSchema } from "../model/User.js";
import { postSchema } from "../model/Post.js";
import { commentSchema } from "../model/Comment.js";
import dotenv from 'dotenv'
dotenv.config()
export const sequelize = new Sequelize(process.env.DATABASE_NAME, process.env.DATABASE_USER, process.env.DATABASE_PASSWORD, {
    host: process.env.DATABASE_HOST || 'localhost',
    port: process.env.DATABASE_PORT || 5432,
    dialect: 'postgres'
});

export const User = userSchema(sequelize);
export const Post = postSchema(sequelize);
export const Comments = commentSchema(sequelize);

User.hasMany(Post, { foreignKey: 'user_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'user_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

Post.hasMany(Comments, { foreignKey: 'post_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Comments.belongsTo(Post, { foreignKey: 'post_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

User.hasMany(Comments, { foreignKey: 'user_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
Comments.belongsTo(User, { foreignKey: 'user_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' })




export const connection = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({force:true});
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}