import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createForm, getForms } from "../controllers/formController.js";

const router = express.Router();

router.post("/add", authMiddleware, createForm);
router.get("/view", authMiddleware, getForms);

export default router;
