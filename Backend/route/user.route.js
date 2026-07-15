import express from "express";
import { signup, login } from "../controller/user.controller.js";

const router = express.Router();

// 🛠️ Signup aur login ke routes
router.post("/signup", signup);
router.post("/login", login);

export default router;
