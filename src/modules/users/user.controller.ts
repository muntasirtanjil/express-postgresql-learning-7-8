import type { Request, Response } from "express";
import { pool } from "../../db/index.js";
import { userService } from "./user.service.js";



// create users 

const createUser = async (req: Request, res: Response) => {
    try {

        const result = await userService.createUserIntoDB(req.body)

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
}

// get all users 

const getAllUser = async (req: Request, res: Response) => {
    try {

        const result = await userService.AllUsersIntoDB()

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
}

// get user by id 

const getSingleUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await userService.getSingleUserIntoDB(id as string)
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
}

// put single user
const updateUsers = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        // const { name, password, age, is_Active } = req.body;
        const result = await userService.updateUsersFIntoDB(req.body, id as string)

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
}

// delete user

const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        // console.log(result)
        const result = await userService.deleteUserIntoDB(id as string)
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
}

export const userController = {
    createUser,
    getAllUser,
    getSingleUser,
    updateUsers,
    deleteUser
};