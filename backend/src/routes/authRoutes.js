import express from "express";
import { registerUser, getUsers, loginUser, getCurrentUser, logoutUser, googleLogin, deleteAccount } from "../controller/authController.js";
import jwtVerify from "../middleware/jwtChecker.js";
const authRouter = express.Router();

authRouter.get("/users", getUsers);
authRouter.get("/me", jwtVerify, getCurrentUser);
authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", jwtVerify, logoutUser);
authRouter.post("/google", googleLogin);
authRouter.delete("/account", jwtVerify, deleteAccount);

export default authRouter;