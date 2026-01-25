import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import userRoute from "./modules/users/user.route";
import authRoute from "./modules/auth/auth.route";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev')); // Logging middleware

app.use('/api/auth', authRoute)
app.use('/api/users', userRoute)



export default app;
