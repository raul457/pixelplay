import { z } from 'zod'

export const productFiltersSchema = z.object({
  categoryId: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  search: z.string().optional(),
  sortBy: z
    .enum(['price_asc', 'price_desc', 'name_asc', 'newest', 'rating'])
    .optional(),
  featured: z.coerce.boolean().optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(12),
})

export const createProductSchema = z.object({
  name: z.string().min(2).max(200),
  description: z.string().min(10),
  shortDescription: z.string().max(300),
  price: z.number().positive(),
  comparePrice: z.number().positive().optional(),
  sku: z.string().min(1),
  stock: z.number().int().min(0),
  categoryId: z.string().uuid(),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  weight: z.number().positive().optional(),
})

export const updateProductSchema = createProductSchema.partial()

export type ProductFiltersInput = z.infer<typeof productFiltersSchema>
export type CreateProductInput = z.infer<typeof createProductSchema>
export type UpdateProductInput = z.infer<typeof updateProductSchema>
