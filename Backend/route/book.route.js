import express from "express";
import { getBooks } from "../controller/book.controller.js";

const router = express.Router();

// 📦 Get all books route
router.get("/", getBooks);

export default router;
