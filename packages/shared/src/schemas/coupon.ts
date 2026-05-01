import { z } from 'zod'

export const createCouponSchema = z.object({
  code: z.string().min(3).max(20).toUpperCase(),
  type: z.enum(['PERCENTAGE', 'FIXED']),
  value: z.number().positive(),
  minOrderValue: z.number().min(0).optional(),
  maxUses: z.number().int().positive().optional(),
  active: z.boolean().default(true),
  expiresAt: z.string().datetime().optional(),
})

export const validateCouponSchema = z.object({
  code: z.string().min(1),
  orderValue: z.number().positive(),
})

export type CreateCouponInput = z.infer<typeof createCouponSchema>
export type ValidateCouponInput = z.infer<typeof validateCouponSchema>
