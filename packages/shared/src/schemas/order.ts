import { z } from 'zod'

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        variantId: z.string().uuid().optional(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
  shippingAddressId: z.string().uuid(),
  paymentMethod: z.enum(['PIX', 'CREDIT_CARD', 'BOLETO']),
  couponCode: z.string().optional(),
  notes: z.string().optional(),
  paymentData: z.record(z.unknown()).optional(),
})

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    'PENDING',
    'PAYMENT_CONFIRMED',
    'IN_PRODUCTION',
    'SHIPPED',
    'DELIVERED',
    'CANCELLED',
    'REFUNDED',
  ]),
  trackingCode: z.string().optional(),
  notes: z.string().optional(),
})

export type CreateOrderInput = z.infer<typeof createOrderSchema>
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>
