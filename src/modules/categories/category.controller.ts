import type { Request, Response } from "express";
import categoryService from "./category.service";
import { createCategoryDto } from "./category.dto";
import { cuid2Schema } from "../../utils/validation";
import { BooleanEnum, SortOrder } from "../../enum/common.enum";

// create a filter for latest updated categories, latest created, oldest created, and limited to 10 results
export const getAllCategories = async (req: Request, res: Response) => {
  const { latestUpdated, latestCreated, oldestCreated, limit } = req.query;
  let orderBy = {};
  let take = undefined;
  if (latestUpdated === BooleanEnum.TRUE) {
    orderBy = { updatedAt: SortOrder.DESC };
  } else if (latestCreated === BooleanEnum.TRUE) {
    orderBy = { createdAt: SortOrder.DESC };
  } else if (oldestCreated === BooleanEnum.TRUE) {
    orderBy = { createdAt: SortOrder.ASC };
  }
  if (limit) {
    take = Number(limit);
  }
  try {
    const categories = await categoryService.findMany({ orderBy, take });
    if (!categories || categories.length === 0) {
      return res
        .status(200)
        .json({ success: false, message: "No categories found", data: [] });
    }
    return res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  const parseResult = createCategoryDto.safeParse(req.body);
  if (!parseResult.success) {
    return res
      .status(400)
      .json({ message: "Invalid request data", errors: parseResult.error });
  }
  try {
    const newCategory = await categoryService.createCategory({
      name: parseResult.data.name,
      description: parseResult.data.description,
    });
    res.status(201).json({
      success: true,
      data: newCategory,
      message: "Category created successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getCategoryById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    // Validate CUID format
    const isNotValidId = !cuid2Schema.safeParse(id.toString()).success;
    if (isNotValidId) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid category ID" });
    }
    const category = await categoryService.findCategoryById(id.toString());
    if (!category) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found", data: [] });
    }
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const parseResult = createCategoryDto.partial().safeParse(req.body);
  if (!parseResult.success) {
    return res
      .status(400)
      .json({ message: "Invalid request data", errors: parseResult.error });
  }
  const isNotValidId = !cuid2Schema.safeParse(id.toString()).success;
  if (isNotValidId) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid category ID" });
  }
  try {
    const updatedCategory = await categoryService.updateCategory(
      id.toString(),
      parseResult.data,
    );
    if (!updatedCategory) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found", data: [] });
    }
    res.status(200).json({
      success: true,
      data: updatedCategory,
      message: "Category updated successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const isNotValidId = !cuid2Schema.safeParse(id.toString()).success;
  if (isNotValidId) {
    console.log("validating cuid");
    return res
      .status(400)
      .json({ success: false, message: "Invalid category ID" });
  }
  try {
    const deletedCategory = await categoryService.deleteCategory(id.toString());
    if (!deletedCategory) {
      return res
        .status(404)
        .json({ success: false, message: "Category not found", data: [] });
    }
    res.status(200).json({
      success: true,
      data: deletedCategory,
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
