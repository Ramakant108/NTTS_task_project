import { sequelize, User } from "../connection/dbConnection.js";
import jwt from 'jsonwebtoken';
import { sendmail } from "../mail/sendmail.js";
import { DataNotFoundError } from "../utils/customError.js";
import { json } from "sequelize";


export const registerUser = async (req, res) => {
    try {
        const { userName, email, password } = req.body;

        if (!userName || !email || !password) {
            return res.status(400).json({ message: "All fields are mandatory" });
        };
        const data = {}
        const result = await sequelize.transaction(async (t) => {
            const user = await User.findOne({
                where: {
                    userName: userName,
                    email: email
                },
                transaction: t
            })

            if (user) {
                return res.status(400).json({ message: "user already present" });
            }

            // let saltNO = 10;
            // let hashPassword = await bcrypt.hash(password, saltNO);

            const newUser = await User.create({ userName, email, password }, { transaction: t });
            // data.to = newUser.email;
            // data.subject = "Register successfuly";
            // data.message = `Hi ${newUser.userName} registered successfuly`;
            // t.afterCommit(async () => {
            //     try {
            //       await sendmail(data);
            //       console.log("mail sended")
            //     } catch (error) {
            //         console.log(error.message)
            //     }
              
            // })
            return newUser;
        })


        const token = jwt.sign({ id: result.id }, process.env.JWT_SECRET_KEY);

        return res.status(200).json({ message: "user created successfully", token, result });

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "server error", error });
    }

}

export const getUser = async (req, res) => {
  
        let { id } = req.params;

        const requestInfo = {
            method: req.method,
            url: req.url,
            path: req.path,
            protocol: req.protocol,
            hostname: req.hostname,
            ip: req.ip,
            headers: req.headers,
            query: req.query,
            params: req.params,
            body: req.body,
            cookies: req.cookies,
            baseUrl: req.baseUrl,
            originalUrl: req.originalUrl,
            secure: req.secure,
            xhr: req.xhr,
        }

        const user = await User.findByPk(id);

        if (!user) {
            throw new DataNotFoundError("User Not Found")
        }
        return res.status(200).json({ message: "User found ", requestInfo });

}

export const getAllUser = async (req, res) => {

    try {
        const users = await User.findAll();
        if (users.length == 0) {
            return res.status(404).json({ message: "users not present", users })
        }
        return res.status(200).json({ users });
    } catch (error) {
        return res.status(500).json({ message: "server error", error });
    }

}

export const updateUser = async (req, res) => {

    try {
        const result = await sequelize.transaction(async (t) => {
            let { id } = req.user;
            let { userName, email } = req.body;

            const user = await User.findByPk(id, { transaction: t });

            if (!user) {
                return res.status(400).json({ message: "user not found" });
            }

            user.userName = userName;
            user.email = email;

            await user.save({ transaction: t });
            return user;
        })

        return res.status(200).json({ message: "user updated successfully", result })

    } catch (error) {
        return res.status(500).json({ message: "server error", error });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.user;
        const user = await User.findByPk(id)

        if (!user) {
            return res.status(400).json({ message: "user not present for delete" });
        }
        await user.destroy();

        return res.status(200).json({ message: "User deleted successfully", user })

    } catch (error) {
        return res.status(500).json({ message: "server error", error });
    }

}
