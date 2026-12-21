import express from "express";
import * as controller from "../controller/auth.controller.js"
import { authenticate, checkEmail, checkPassword, checkUsername } from "../middleware/auth.middleware.js";

export const router = express.Router();

router.post("/createuser", checkEmail,checkPassword,checkUsername, controller.createUser);


router.post("/login",  checkEmail, checkPassword, controller.logIn);
router.get("/me",authenticate, controller.getMe);