import * as z from 'zod';

export const CreateProductDto = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  description: z.string().optional(),
  imageUrl: z.url('Invalid image URL').optional(),
  price: z.number().min(0, 'Price must be a positive number'),
  categoryId: z.cuid('Invalid category ID').length(25, 'Category ID must be 25 characters long'),
});

export type CreateProductType = z.infer<typeof CreateProductDto>;