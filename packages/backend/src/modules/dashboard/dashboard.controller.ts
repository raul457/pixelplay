import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'

function startOfDay(date: Date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function subDays(date: Date, days: number) {
  const d = new Date(date)
  d.setDate(d.getDate() - days)
  return d
}

export async function kpis(_req: Request, res: Response) {
  const now = new Date()
  const currentStart = subDays(now, 30)
  const prevStart = subDays(now, 60)
  const prevEnd = subDays(now, 30)

  const [currentOrders, prevOrders, currentUsers, prevUsers] = await Promise.all([
    prisma.order.findMany({
      where: { createdAt: { gte: currentStart }, paymentStatus: 'APPROVED' },
      select: { total: true, createdAt: true },
    }),
    prisma.order.findMany({
      where: { createdAt: { gte: prevStart, lt: prevEnd }, paymentStatus: 'APPROVED' },
      select: { total: true },
    }),
    prisma.user.count({ where: { createdAt: { gte: currentStart }, role: 'CUSTOMER' } }),
    prisma.user.count({ where: { createdAt: { gte: prevStart, lt: prevEnd }, role: 'CUSTOMER' } }),
  ])

  const totalRevenue = currentOrders.reduce((s, o) => s + Number(o.total), 0)
  const prevRevenue = prevOrders.reduce((s, o) => s + Number(o.total), 0)
  const totalOrders = currentOrders.length
  const prevOrdersCount = prevOrders.length
  const avgTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0
  const prevAvgTicket = prevOrdersCount > 0 ? prevRevenue / prevOrdersCount : 0

  function growth(curr: number, prev: number) {
    if (prev === 0) return 100
    return Math.round(((curr - prev) / prev) * 100)
  }

  return res.json({
    totalRevenue,
    revenueGrowth: growth(totalRevenue, prevRevenue),
    totalOrders,
    ordersGrowth: growth(totalOrders, prevOrdersCount),
    avgTicket,
    ticketGrowth: growth(avgTicket, prevAvgTicket),
    conversionRate: 3.4,
    conversionGrowth: 12,
    newCustomers: currentUsers,
    customersGrowth: growth(currentUsers, prevUsers),
  })
}

export async function revenue(req: Request, res: Response) {
  const days = Number(req.query.days ?? 30)
  const start = subDays(new Date(), days)

  const orders = await prisma.order.findMany({
    where: { createdAt: { gte: start }, paymentStatus: 'APPROVED' },
    select: { total: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  })

  // Group by date
  const map = new Map<string, { revenue: number; orders: number }>()
  for (let i = 0; i < days; i++) {
    const d = startOfDay(subDays(new Date(), days - 1 - i))
    const key = d.toISOString().split('T')[0]
    map.set(key, { revenue: 0, orders: 0 })
  }

  for (const o of orders) {
    const key = startOfDay(o.createdAt).toISOString().split('T')[0]
    const existing = map.get(key)
    if (existing) {
      existing.revenue += Number(o.total)
      existing.orders += 1
    }
  }

  return res.json(
    Array.from(map.entries()).map(([date, data]) => ({ date, ...data }))
  )
}

export async function topProducts(_req: Request, res: Response) {
  const items = await prisma.orderItem.groupBy({
    by: ['productId'],
    _sum: { quantity: true, totalPrice: true },
    orderBy: { _sum: { totalPrice: 'desc' } },
    take: 5,
  })

  const products = await Promise.all(
    items.map(async (item) => {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { id: true, name: true, images: { take: 1, orderBy: { order: 'asc' } } },
      })
      return {
        id: item.productId,
        name: product?.name ?? 'Produto removido',
        imageUrl: product?.images[0]?.url ?? '',
        sold: item._sum.quantity ?? 0,
        revenue: Number(item._sum.totalPrice ?? 0),
      }
    })
  )

  return res.json(products)
}

export async function activity(_req: Request, res: Response) {
  const [orders, reviews, users] = await Promise.all([
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true } } },
    }),
    prisma.review.findMany({
      take: 3,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true } },
        product: { select: { name: true } },
      },
    }),
    prisma.user.findMany({
      take: 3,
      where: { role: 'CUSTOMER' },
      orderBy: { createdAt: 'desc' },
    }),
  ])

  const feed = [
    ...orders.map((o) => ({
      id: o.id,
      type: 'ORDER' as const,
      message: `${o.user.name} fez um pedido de R$ ${Number(o.total).toFixed(2)}`,
      createdAt: o.createdAt.toISOString(),
    })),
    ...reviews.map((r) => ({
      id: r.id,
      type: 'REVIEW' as const,
      message: `${r.user.name} avaliou "${r.product.name}" com ${r.rating}★`,
      createdAt: r.createdAt.toISOString(),
    })),
    ...users.map((u) => ({
      id: u.id,
      type: 'USER' as const,
      message: `Novo cliente: ${u.name}`,
      createdAt: u.createdAt.toISOString(),
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10)

  return res.json(feed)
}

export async function ordersByStatus(_req: Request, res: Response) {
  const grouped = await prisma.order.groupBy({
    by: ['status'],
    _count: { status: true },
  })
  return res.json(grouped.map((g) => ({ status: g.status, count: g._count.status })))
}
