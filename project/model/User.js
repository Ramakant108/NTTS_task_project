import { DataTypes, UUIDV4 } from "sequelize"
import bcrypt from "bcryptjs";

export const userSchema = (sequelize) => {
    const User = sequelize.define('User', {
        id: {
            type: DataTypes.UUID,
            defaultValue: UUIDV4,
            primaryKey: true
        },
        userName: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            get(){
                const value=this.getDataValue('userName');
                return value?value.toUpperCase():null;
            },
            
        },
        email:{
            type:DataTypes.STRING,
            unique:true,
            allowNull:false,
            validate:{
                isEmail:true
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isLongEnough(value) {
                    if (!(String(value).length >= 8)) {
                        throw new Error("Password must be greater than 8 digit");
                    }
                }
            },
            set(value){
                this.setDataValue('password',this.getDataValue('userName')+ value);
            }
        }
    }, {
        timestamps: true
    }
    )

    User.addHook('beforeCreate',async (user)=>{
          const salt=10;
          user.password=await bcrypt.hash(user.password,salt)
    })

    User.addHook("beforeUpdate",async(user)=>{
        if(user.changed("password")){
            const salt=10;
            user.password=await bcrypt.hash(user.password,salt)
        }
    })

    return User;
}