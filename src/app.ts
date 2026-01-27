import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import userRoute from "./modules/users/user.route";
import authRoute from "./modules/auth/auth.route";
import categoryRouter from "./modules/categories/category.route";
import productRouter from "./modules/products/product.route";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/categories", categoryRouter);
app.use("/api/products", productRouter);

export default app;
