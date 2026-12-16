import { Router, type Request, type Response, } from "express";
import { userController } from "./user.controller.js";
import { pool } from "../../db/index.js";
import auth from "../../middleware/auth.js";
const router = Router();


//  /api/v1/users
router.post("/", userController.createUser);

router.get("/" , auth, userController.getAllUser);

router.get("/:id", userController.getSingleUser)

router.put("/:id", userController.updateUsers)

router.delete("/:id", userController.deleteUser)




export const userRouter = router;