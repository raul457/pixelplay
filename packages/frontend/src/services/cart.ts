import { api } from './api'
import type { Cart } from '@pixel-arena/shared'

export const cartService = {
  get: () => api.get<Cart>('/cart').then((r) => r.data),

  addItem: (productId: string, quantity: number, variantId?: string) =>
    api.post<Cart>('/cart/items', { productId, quantity, variantId }).then((r) => r.data),

  updateItem: (id: string, quantity: number) =>
    api.put<Cart>(`/cart/items/${id}`, { quantity }).then((r) => r.data),

  removeItem: (id: string) =>
    api.delete<Cart>(`/cart/items/${id}`).then((r) => r.data),

  clear: () =>
    api.delete<Cart>('/cart').then((r) => r.data),
}
