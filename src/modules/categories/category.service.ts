import { prisma } from "../../lib/prisma";
import { CreateCategorytype, FindCategoriesParamsType } from "./category.dto";

class CategoryService {
  async findMany({ orderBy, take }: FindCategoriesParamsType) {
    return prisma.category.findMany({ orderBy, take });
  }

  async findCategoryById(id: string) {
    return prisma.category.findUnique({ where: { id } });
  }

  async createCategory(data: CreateCategorytype) {
    return prisma.category.create({ data });
  }

  async updateCategory(id: string, data: Partial<CreateCategorytype>) {
    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) return null;
    return prisma.category.update({
      where: { id },
      data,
    });
  }

  async deleteCategory(id: string) {
    const existing = await prisma.category.findUnique({ where: { id } });
    if (!existing) return null;
    return prisma.category.delete({ where: { id } });
  }
}

export default new CategoryService();
