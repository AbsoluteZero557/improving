import express from "express";
import { handleDeposit } from "../Controllers/wallerController.js";
import { createUser, getAllUser } from "../Controllers/userController.js";

export const router = express.Router();

router.post("/deposit", handleDeposit);

router.post("/create", createUser);

router.get("/users", getAllUser);
