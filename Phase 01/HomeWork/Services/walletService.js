import mongoose from "mongoose";
import { User } from "../Models/userSchema.js";

export const depositFund = async (userId, amount) => {
  const session = await mongoose.startSession();
  let result;

  try {
    await session.withTransaction(async () => {
      const user = await User.findOneAndUpdate(
        { userId: userId },
        {
          $inc: { balance: amount },
        },
        { session, new: true },
      );

      if (!user) throw new Error("user not found!");

      result = user;
    });

    return result;
  } finally {
    session.endSession();
  }
};
