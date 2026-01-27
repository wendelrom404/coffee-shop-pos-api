import express from "express";
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from "./category.controller";
import { authenticateToken } from "../../middlewares/auth.middleware";
import { authorizeRole } from "../../middlewares/role.middleware";

const categoryRouter = express.Router();

categoryRouter.use(authenticateToken);

categoryRouter.get("/", getAllCategories);
categoryRouter.post("/", authorizeRole(), createCategory);
categoryRouter.get("/:id", getCategoryById);
categoryRouter.patch("/:id", authorizeRole(), updateCategory);
categoryRouter.delete("/:id", authorizeRole(), deleteCategory);

export default categoryRouter;