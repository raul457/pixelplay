import { z } from 'zod'

export const createReviewSchema = z.object({
  productId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(2).max(100),
  body: z.string().min(10).max(1000),
})

export type CreateReviewInput = z.infer<typeof createReviewSchema>
