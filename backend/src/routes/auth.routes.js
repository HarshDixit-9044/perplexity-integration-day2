import {Router} from "express";
import { registerController,verifyEmail,login,getMe,resendEmail } from "../controllers/auth.controller.js";
import { registerValidator,loginValidator } from "../validator/auth.validator.js";
import { authUser } from "../middleware/auth.middleware.js";

const authRouter=Router()

authRouter.post("/register",registerValidator,registerController)

authRouter.post("/login",loginValidator,login)

authRouter.post("/resend-email",resendEmail)

authRouter.get("/get-me",authUser,getMe)

authRouter.get("/verify-email",verifyEmail)

export default authRouter
