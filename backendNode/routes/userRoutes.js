// routes/userRoutes.js
import express from "express";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";  // ✅ correct import

const router = express.Router();

// CRUD routes
router.get("/", getUsers);          // ✅ Fetch all users
router.post("/", addUser);          // ✅ Add new user
router.put("/:id", updateUser);     // ✅ Update user by ID
router.delete("/:id", deleteUser);  // ✅ Delete user by ID

export default router;
