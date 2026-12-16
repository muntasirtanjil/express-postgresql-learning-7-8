import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/index.js";
import { pool } from "../db/index.js";
const auth = async (req: Request, res: Response, next: NextFunction) => {
    // console.log(req.headers.authorization)

    // first check authorization 
    // verify token 
    // check user exist 
    // is the user active 


    const token = req.headers.authorization;
    if (!token) {
        res.status(401).json({
            "success": false,
            "Massage": " unauthorize user ",
        })
    }

    const decode = jwt.verify(token as string, config.JWT_SECRET) as JwtPayload;
    console.log(decode)

    const user = await pool.query(` 
        SELECT * FROM users WHERE email =$1
        `, [decode.email]);
    // console.log((await user).rows[0])


    if (user.rows[0].is_active) {
        res.status(403).json({
            "success": false,
            "Massage": " forbidden ",
        })
    }

    // console.log(req.body) { req : body : "", user : ""}
    req.user = decode;
    console.log(req)

console.log(req)
    next();

}

export default auth;