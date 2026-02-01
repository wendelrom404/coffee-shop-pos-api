import express from "express";
import { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct } from "./product.controller";
import upload from "../../middlewares/multer.middleware";

const productRouter = express.Router();

productRouter.get("/", getAllProducts);
productRouter.post("/", upload.single("image"), createProduct);
productRouter.get("/:id", getProductById);
productRouter.patch("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

export default productRouter;