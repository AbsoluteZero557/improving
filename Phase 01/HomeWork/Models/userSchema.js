import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  userId: { type: Number, required: true },
  name: { type: String, required: true },
  balance: { type: Number, default: 0 },
});

export const User = mongoose.model("User", userSchema);
