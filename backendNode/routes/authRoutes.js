//backendNode/routes/authRoutes.js
import express from "express";
import { loginUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", loginUser);

console.log("✅ Auth routes loaded"); // 👈 Add this

export default router;
