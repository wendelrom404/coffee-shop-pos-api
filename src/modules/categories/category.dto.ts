import * as z from "zod";

export const createCategoryDto = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  description: z.string().optional(),
});

export type FindCategoriesParamsType = {
  orderBy?: any;
  take?: number;
};

export type CreateCategorytype = z.infer<typeof createCategoryDto>;