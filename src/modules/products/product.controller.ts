import { Request, Response } from "express";
import { productService } from "./product.service";
import { CreateProductDto } from "./product.dto";
import { BooleanEnum, SortOrder } from "../../enum/common.enum";
import { cuid2Schema } from "../../utils/validation";

export const getAllProducts = async (req: Request, res: Response) => {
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
    const products = await productService.getAllProducts({ orderBy, take });
    if (!products || products.length === 0) {
      return res
        .status(200)
        .json({ success: false, message: "No products found", data: [] });
    }
    res.status(200).json({ data: products });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const parseResult = cuid2Schema.safeParse(id);
  if (!parseResult.success) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  try {
    const product = await productService.getProductById(id.toString());
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ data: product });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  const parseResult = CreateProductDto.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ message: "Invalid product data" });
  }
  try {
    const newProduct = await productService.createProduct(parseResult.data);
    if (!newProduct) {
      return res.status(400).json({ message: "Invalid category ID" });
    }
    res
      .status(201)
      .json({ data: newProduct, message: "Product created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
