import { depositFund } from "../Services/walletService.js";

export const handleDeposit = async (req, res) => {
  try {
    const { userId, amount } = req.body;

    const updatedUser = await depositFund(userId, amount);

    res.status(200).json({
      success: true,
      message: "successfuly deposited",
      balance: updatedUser.balance,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
