import type { Request, Response } from "express";
import { profileService } from "./profile.service.js";


const crateProfile = async (req: Request, res: Response) => {
    try {
        const result = await profileService.createProfileIntoDB(req.body)
        res.status(200).json({
            "success": true,
            "Massage": "profile crated successfully",
            data : result.rows[0]


        })
    } catch (error: any) {
        res.status(500).json({
            "success": false,
            "Massage": error?.massage,
            error: error

        })
    }

}

export const profileController = {
    crateProfile,
}