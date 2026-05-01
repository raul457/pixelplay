import { api } from './api'
import type { DashboardKPIs, RevenueDataPoint, TopProduct, RecentActivity } from '@pixel-arena/shared'

export const dashboardService = {
  kpis: () => api.get<DashboardKPIs>('/dashboard/kpis').then((r) => r.data),
  revenue: (days?: number) => api.get<RevenueDataPoint[]>('/dashboard/revenue', { params: { days } }).then((r) => r.data),
  topProducts: () => api.get<TopProduct[]>('/dashboard/top-products').then((r) => r.data),
  activity: () => api.get<RecentActivity[]>('/dashboard/activity').then((r) => r.data),
  ordersByStatus: () => api.get<{ status: string; count: number }[]>('/dashboard/orders-by-status').then((r) => r.data),
}
