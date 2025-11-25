// backendNode/models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userId: { type: Number, unique: true },
  name: { type: String, required: true },
  role: { type: String, required: true },
  password: { type: String, required: true },
  status: { type: String, default: "Active" },
});

// Auto-increment userId before saving
userSchema.pre("save", async function (next) {
  if (this.isNew && !this.userId) {
    const lastUser = await this.constructor.findOne().sort({ userId: -1 }).exec();
    this.userId = lastUser ? lastUser.userId + 1 : 1;
  }
  next();
});

export default mongoose.model("User", userSchema);
