//backendNode/controllers/authController.js
import User from "../models/User.js";

// ✅ Login controller
export const loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    // Match username (case-insensitive)
    const user = await User.findOne({ name: { $regex: new RegExp(`^${username}$`, "i") } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check password
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Success
    res.json({
      message: "Login successful",
      role: user.role,
      name: user.name,
      status: user.status,
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
};
