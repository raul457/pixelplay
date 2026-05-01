import type { Product } from './product'
import type { Address } from './user'

export type OrderStatus =
  | 'PENDING'
  | 'PAYMENT_CONFIRMED'
  | 'IN_PRODUCTION'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED'

export type PaymentMethod = 'PIX' | 'CREDIT_CARD' | 'BOLETO'
export type PaymentStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  product?: Pick<Product, 'id' | 'name' | 'slug' | 'images'>
  variantId?: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  paymentId?: string
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  couponCode?: string
  shippingAddress: Address
  notes?: string
  estimatedDelivery?: string
  trackingCode?: string
  createdAt: string
  updatedAt: string
}

export interface OrderFilters {
  status?: OrderStatus
  paymentStatus?: PaymentStatus
  search?: string
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}
