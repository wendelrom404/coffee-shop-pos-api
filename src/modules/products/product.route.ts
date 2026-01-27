import express from "express";
import { getAllProducts, getProductById, createProduct } from "./product.controller";

const productRouter = express.Router();

productRouter.get("/", getAllProducts);
productRouter.post("/", createProduct);
productRouter.get("/:id", getProductById);

export default productRouter;