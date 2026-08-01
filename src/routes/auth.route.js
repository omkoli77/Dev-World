import { Router } from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { signup } from "../controller/auth.controller.js";
const router = Router();

router.route("/signup").post(asyncHandler(signup));

export default router;

