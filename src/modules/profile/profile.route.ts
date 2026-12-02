import { Router } from "express";
import { profileController } from "./profile.controller.js";

const router = Router ();

router.post("/", profileController.crateProfile)

export const profileRoute = router;