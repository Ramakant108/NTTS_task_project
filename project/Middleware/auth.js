
import jwt from "jsonwebtoken"
import { User } from "../connection/dbConnection.js";
export const authentication = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization || req.headers.Authorization;
        let token = authHeader && authHeader.split(" ")[1];
        console.log(token)
        if (!token) {
            return res.status(401).json({ message: "token not present" });
        }
        const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(payload.id)
        if (!payload.id) {
            return res.status(400).json({ message: "invalid token" });
        }
        req.user = payload;
        next();
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message })
    }
}