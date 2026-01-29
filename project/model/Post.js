import { DataTypes, UUIDV4 } from "sequelize"



export const postSchema = (sequelize) => {
    const Post = sequelize.define('Post', {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: UUIDV4
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            validator: {
                len: [10, 200]
            }
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
            validator: {
                len: [100, 1000]
            }
        },
        user_id: {
            type: DataTypes.UUID,
            references: {
                model: "Users",
                key: "id"
            }
        }
    },
        {
            timestamps: true,
            
        }
    )
    // Post.addHook('beforeCreate',(user)=>{

    // })

    return Post;
}
