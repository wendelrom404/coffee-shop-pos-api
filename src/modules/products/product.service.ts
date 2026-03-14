import { prisma } from "../../lib/prisma";
import { CreateProductType } from "./product.dto";
import { FilterParamsType } from "../../type/common.type";

class ProductService {
  async getAllProducts({ orderBy, take }: FilterParamsType) {
    const products = await prisma.product.findMany({ orderBy, take });
    console.log('products: ', products);
    console.log("Products retrieved:", products.length);
    return products;
  }

  async getProductById(id: string) {
    return prisma.product.findUnique({ where: { id } });
  }

  async createProduct(data: CreateProductType) {
    if (data.categoryId) {
      const isValidCategory = await prisma.category.findUnique({
        where: { id: data.categoryId },
      });
      if (!isValidCategory) return null;
    }
    return prisma.product.create({ data });
  }

  async updateProduct(id: string, data: Partial<CreateProductType>) {
    if (data.categoryId) {
      const isValidCategory = await prisma.category.findUnique({
        where: { id: data.categoryId },
      });
      if (!isValidCategory) return null;
    }
    return prisma.product.update({ where: { id }, data });
  }
  
  async deleteProduct(id: string) {
    const isExisting = await prisma.product.findUnique({ where: { id } });
    if (!isExisting) return null;
    return prisma.product.delete({ where: { id } });
  }
}

export const productService = new ProductService();
