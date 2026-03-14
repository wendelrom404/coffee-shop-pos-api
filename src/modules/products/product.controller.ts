import { Request, Response } from "express";
import { productService } from "./product.service";
import { CreateProductDto } from "./product.dto";
import { BooleanEnum, SortOrder } from "../../enum/common.enum";
import { cuid2Schema } from "../../utils/validation";
import { uploadImage, deleteImage } from "../../utils/cloudinary";
import fs from "fs";
import { sanitizeForPublicId } from "../../utils/helper";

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
  // Use multer: req.file contains the uploaded file
  const { file } = req as any;
  if (!file) {
    return res.status(400).json({ message: "Image file is required" });
  }
  req.body.price = Number(req.body.price);
  // Validate other product data (excluding imageUrl)
  const parseResult = CreateProductDto.omit({ imageUrl: true }).safeParse(req.body);
  if (!parseResult.success) {
    // Clean up file if validation fails
    fs.unlink(file.path, () => {});
    return res.status(400).json({ message: "Invalid product data", errors: parseResult.error });
  }
  try {
      // Use sanitized product name as the image name in Cloudinary
      const productName = sanitizeForPublicId(parseResult.data.name);
      const imageUrl = await uploadImage(file.path, productName);
    // Always delete the local file after upload attempt
    fs.unlink(file.path, () => {});
    if (!imageUrl) {
      return res.status(500).json({ message: "Image upload failed" });
    }
    // Compose product data with Cloudinary image URL
    const productData = { ...parseResult.data, imageUrl };
    const newProduct = await productService.createProduct(productData);
    if (!newProduct) {
      return res.status(400).json({ message: "Invalid category ID" });
    }
    res.status(201).json({ data: newProduct, message: "Product created successfully" });
  } catch (error) {
    // Clean up file if an error occurs
    if (file && file.path) fs.unlink(file.path, () => {});
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const parseIdResult = cuid2Schema.safeParse(id);
  if (!parseIdResult.success) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  req.body.price = Number(req.body.price);
  const parseDataResult = CreateProductDto.partial().safeParse(req.body);
  if (!parseDataResult.success) {
    return res.status(400).json({ message: "Invalid product data" });
  }
  try {
    const updatedProduct = await productService.updateProduct(
      id.toString(),
      parseDataResult.data,
    );
    if (!updatedProduct) {
      return res.status(400).json({ message: "Invalid category ID" });
    }
    res
      .status(200)
      .json({ data: updatedProduct, message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const parseIdResult = cuid2Schema.safeParse(id);
  if (!parseIdResult.success) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  try {
    // 1. Get the product to retrieve the image public_id (from name)
    const product = await productService.getProductById(id.toString());
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    // 2. Sanitize the product name to get the public_id
    const publicId = sanitizeForPublicId(product.name);
    // 3. Delete the image from Cloudinary
    const cloudinaryPublicId = publicId ? `products/${publicId}` : undefined;
    try {
      await deleteImage(cloudinaryPublicId);
    } catch (cloudinaryError) {
      return res.status(500).json({ message: "Failed to delete image from Cloudinary" });
    }
    // 4. Delete the product from the database
    const deletedProduct = await productService.deleteProduct(id.toString());
    res.status(200).json({ data: deletedProduct, message: "Product and image deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};
