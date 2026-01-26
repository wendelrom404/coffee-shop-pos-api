import express from "express";
import { login, register, logout } from "./auth.controller";

const authRoute = express.Router();

authRoute.post("/login", login);
authRoute.post("/register", register);
authRoute.post("/logout", logout);

export default authRoute;
