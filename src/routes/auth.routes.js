import express from "express";
import * as controller from "../controller/auth.controller.js";
import {
  authenticate,
  checkEmail,
  checkPasswordLogIn,
  checkPasswordSignUp,
  checkUsername,
} from "../middleware/auth.middleware.js";

export const router = express.Router();

router.post(
  "/register",
  checkEmail,
  checkPasswordSignUp,
  checkUsername,
  controller.createUser,
);

router.post("/login", checkEmail, checkPasswordLogIn, controller.logIn);
router.get("/me", authenticate, controller.getMe);
router.post("/logout", authenticate, controller.logOut);
