import express from "express";
import { getAllUsers } from "./user.controller";
import { authenticateToken } from "../../middlewares/auth.middleware";

const userRoute = express.Router();

// authenticate all user routes
userRoute.use(authenticateToken)

userRoute.get("/", getAllUsers);

export default userRoute;