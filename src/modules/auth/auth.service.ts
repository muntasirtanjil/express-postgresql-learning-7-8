import bcrypt from "bcryptjs";
import { pool } from "../../db/index.js";
import jwt from "jsonwebtoken";
import { userController } from "../users/user.controller.js";
import config from "../../config/index.js";

const loginUserFromDB = async (payLoad: { email: string, password: string, }) => {

    // check if user exist 
    // check if the password match 
    // check tha user status 
    // if pass all then generate jwt token 

    const { email, password } = payLoad;
    const user = await pool.query(`
    SELECT * FROM  users WHERE email = $1
        `, [email]);

    // console.log(user.rows[0])
    if (user.rowCount === 0) {
        throw new Error(" invalid credential ")
    }
    const matchedPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!matchedPassword) {
        throw new Error(" invalid credential 0")
    }

    if (!user.rows[0].is_active) {
        throw new Error("user blocked ")
    }


    const jwtPayLoad = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
    }


    const accessToken = jwt.sign(jwtPayLoad, config.JWT_SECRET
          ,{ expiresIn: "1d" })
    return accessToken;
}



export const authService = {
    loginUserFromDB,
}