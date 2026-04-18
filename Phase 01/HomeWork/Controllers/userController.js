import { User } from "../Models/userSchema.js";

export const createUser = async (req, res) => {
  try {
    const { userId, name, balance } = req.body;

    const newUser = await User.create({ userId, name, balance });

    res.status(201).json({
      success: true,
      message: "suucess creating the user",
      data: newUser,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllUser = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      message: "suucess finding all the users",
      data: users,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
