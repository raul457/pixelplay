import { api } from './api'
import type { Order, CreateOrderInput } from '@pixel-arena/shared'

export const ordersService = {
  create: (data: CreateOrderInput) =>
    api.post<Order>('/orders', data).then((r) => r.data),

  myOrders: () =>
    api.get<Order[]>('/orders/my').then((r) => r.data),

  myOrderDetail: (id: string) =>
    api.get<Order>(`/orders/my/${id}`).then((r) => r.data),

  adminList: (params?: Record<string, unknown>) =>
    api.get('/orders', { params }).then((r) => r.data),

  adminDetail: (id: string) =>
    api.get<Order>(`/orders/${id}`).then((r) => r.data),

  updateStatus: (id: string, data: { status: string; trackingCode?: string }) =>
    api.patch<Order>(`/orders/${id}/status`, data).then((r) => r.data),
}
