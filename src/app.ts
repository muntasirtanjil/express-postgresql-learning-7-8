import express, { type Application, type Request, type Response } from "express"
const app: Application = express();
import config from "./config/index.js";
import {  pool } from "./db/index.js";

app.use(express.json())
app.use(express.urlencoded())


app.get("/", (req: Request, res: Response) => {
    // res.send("this is my first express sever");
    // console.log(req)

    res.status(200).json({
        "success": true,
        "Massage": "this is root route ",
        "author": "softilo"
    })

})

app.post("/api/v1/users", async (req: Request, res: Response) => {
    try {
        // console.log(req.body)
        const { name, email, password, age } = req.body;
        // console.log(password)
        const result = await pool.query(`
    INSERT INTO users (name , email, password, age) VALUES
    ($1,$2,$3,$4) RETURNING *
    `, [name, email, password, age])
        // console.log(result)

        res.status(201).json({
            "success": true,
            "Massage": " user created successfully ",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "Massage": error?.massage,
            error: error

        })
    }
})

app.get("/api/v1/users", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
            SELECT * FROM users
            `)
        // console.log(result)

        res.status(200).json({
            "success": true,
            "Massage": " user retrived successfully ",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "Massage": error?.massage,
            error: error

        })
    }
})

// 

app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            SELECT * FROM users WHERE id =$1
            `, [id])
        // console.log(result)

         if (result.rowCount === 0) {
            res.status(404).json({
                "success": true,
                "Massage": " user not found",
                // data: result.rows[0]
            })
        }

        res.status(200).json({
            "success": true,
            "Massage": " get single user successfully",
            data: result.rows[0]
        })
    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "Massage": error?.massage,
            error: error

        })
    }
})

// 
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, password, age, is_Active } = req.body;
        const result = await pool.query(`
                UPDATE users 
                SET 
                name = COALESCE($1, name),
                password = COALESCE($2, password),
                age = COALESCE($3, age),
               
                is_Active = COALESCE($4, is_Active),
                 updated_at = NOW()
                WHERE id = $5 RETURNING *
    `, [name ?? null, password ?? null, age ?? null, is_Active ?? null, id])

        // console.log(result)
         if (result.rowCount === 0) {
            res.status(404).json({
                "success": true,
                "Massage": " user not found",
                // data: result.rows[0]
            })
        }
        res.status(200).json({
            "success": true,
            "Massage": " user updated successfully",
            data: result.rows[0]
        })

    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "Massage": error?.massage,
            error: error

        })
    }
})

app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`
            DELETE FROM users Where id =$1

            `, [id])

        // console.log(result)

        if (result.rowCount === 0) {
            res.status(404).json({
                "success": true,
                "Massage": " user not found",
                // data: result.rows[0]
            })
        }
        else {
            res.status(200).json({
                "success": true,
                "Massage": " user deleted successfully",
                // data: result.rows[0]
            })
        }




    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "Massage": error?.massage,
            error: error

        })
    }
})


export default app;