import type { Product, ProductVariant } from './product'

export interface CartItem {
  id: string
  productId: string
  product: Pick<Product, 'id' | 'name' | 'slug' | 'price' | 'images' | 'stock'>
  variantId?: string
  variant?: ProductVariant
  quantity: number
  unitPrice: number
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  couponCode?: string
  couponDiscount?: number
}

export interface ShippingOption {
  id: string
  name: string
  price: number
  estimatedDays: number
}
