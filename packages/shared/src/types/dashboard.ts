export interface DashboardKPIs {
  totalRevenue: number
  revenueGrowth: number
  totalOrders: number
  ordersGrowth: number
  avgTicket: number
  ticketGrowth: number
  conversionRate: number
  conversionGrowth: number
  newCustomers: number
  customersGrowth: number
}

export interface RevenueDataPoint {
  date: string
  revenue: number
  orders: number
}

export interface TopProduct {
  id: string
  name: string
  imageUrl: string
  sold: number
  revenue: number
}

export interface RecentActivity {
  id: string
  type: 'ORDER' | 'REVIEW' | 'USER' | 'PRODUCT'
  message: string
  createdAt: string
}
