import { DataTypes, UUIDV4 } from "sequelize"


export const commentSchema = (sequelize) => {
    const Comments = sequelize.define('Comment', {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: UUIDV4
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            validator: {
                len: [100, 400]
            }
        },
        user_id: {
            type:DataTypes.UUID,
            references: {
                model: 'Users',
                key: 'id'
            }
        },
        post_id: {
            type: DataTypes.UUID,
            references: {
                model: "Posts",
                key: 'id'
            }
        }
    },{
        
        // indexes:[
        //     {
        //         name:"user_id_and_post_id",
        //         fields:['user_id','post_id'],
        //         using:"BTEE"
        //     }
        // ]
    }
)
    return Comments;
}