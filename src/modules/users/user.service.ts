import { Result } from "pg";
import { pool } from "../../db/index.js";
import type { IUser } from "./user.interface.js";
import bcrypt from "bcryptjs";



const createUserIntoDB = async (payLoad: IUser) => {
    const { name, email, password, age } = payLoad;

    const hashPassword = await bcrypt.hash(password, 10);
    // console.log(hashPassword)

    const result = await pool.query(`
    INSERT INTO users (name , email, password, age) VALUES
    ($1,$2,$3,$4) RETURNING *
    `, [name, email, hashPassword, age])

    delete result.rows[0].password;
    return result;
}




// get all users 
const AllUsersIntoDB = async () => {
    const result = await pool.query(`
            SELECT * FROM users
            `)
    // console.log(result)
    return result;
}

// get single user
const getSingleUserIntoDB = async (id: string) => {
    const result = await pool.query(`
            SELECT * FROM users WHERE id =$1
            `, [id])

    return result;

}

// update user

const updateUsersFIntoDB = async (payLoad: IUser, id: string) => {
    const { name, password, age, is_Active } = payLoad;

    const result = await pool.query(`
                UPDATE users 
                SET 
                name = COALESCE($1, name),
                password = COALESCE($2, password),
                age = COALESCE($3, age),
               
                is_Active = COALESCE($4, is_Active),
                 updated_at = NOW()
                WHERE id = $5 RETURNING *
    `, [name ?? null, password ?? null, age ?? null, is_Active ?? null, id]);

    return result;

}

const deleteUserIntoDB = async (id: string) => {
    const result = await pool.query(`
            DELETE FROM users Where id =$1

            `, [id])
    return result;

}

export const userService = {
    createUserIntoDB,
    AllUsersIntoDB,
    getSingleUserIntoDB,
    updateUsersFIntoDB,
    deleteUserIntoDB
}