import express from "express";
import * as controller from "../controller/auth.controller.js";
import {
  authenticate,
  checkEmail,
  checkPassword,
  requireRole,
} from "../middleware/auth.middleware.js";

export const router = express.Router();

router.use(authenticate, requireRole("admin"));

router.get("/users", controller.listUsers);
