import express from "express";
import { registerUser, getUsers } from "../controller/authController.js";
const authRouter = express.Router();

authRouter.get("/users", getUsers);
authRouter.post("/register", registerUser);

export default authRouter;