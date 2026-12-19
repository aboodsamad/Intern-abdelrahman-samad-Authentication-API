import express from "express";
import * as controller from "../controller/auth.controller.js"
import { checkEmail, checkPassword, checkUsername } from "../middleware/auth.middleware.js";

export const router = express.Router();

router.post("/createuser", checkEmail,checkPassword,checkUsername, controller.createUser);