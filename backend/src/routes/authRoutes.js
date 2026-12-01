import express from "express";
import { registerUser, getUsers, loginUser } from "../controller/authController.js";
const authRouter = express.Router();

authRouter.get("/users", getUsers);
authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);

export default authRouter;