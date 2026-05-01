import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import { AuthRequest } from '../../middleware/auth'
import { sendMail } from '../../config/mailer'
import { ORDER_STATUS_LABELS } from '@pixel-arena/shared'

const ORDER_INCLUDE = {
  items: {
    include: {
      product: { select: { id: true, name: true, slug: true, images: { take: 1, orderBy: { order: 'asc' as const } } } },
      variant: true,
    },
  },
  shippingAddress: true,
  user: { select: { id: true, name: true, email: true, phone: true } },
}

function generateOrderNumber() {
  return `PA${Date.now()}`
}

export async function create(req: AuthRequest, res: Response) {
  const { items, shippingAddressId, paymentMethod, couponCode, notes, paymentData } = req.body

  // Validate address belongs to user
  const address = await prisma.address.findFirst({
    where: { id: shippingAddressId, userId: req.userId },
  })
  if (!address) return res.status(400).json({ message: 'Endereço inválido' })

  // Calculate totals
  let subtotal = 0
  const orderItems = []

  for (const item of items) {
    const product = await prisma.product.findUnique({
      where: { id: item.productId },
      select: { id: true, price: true, stock: true, name: true },
    })
    if (!product) return res.status(400).json({ message: `Produto ${item.productId} não encontrado` })
    if (product.stock < item.quantity) {
      return res.status(400).json({ message: `Estoque insuficiente para ${product.name}` })
    }

    const unitPrice = Number(product.price)
    const totalPrice = unitPrice * item.quantity
    subtotal += totalPrice
    orderItems.push({ productId: item.productId, variantId: item.variantId, quantity: item.quantity, unitPrice, totalPrice })
  }

  // Coupon
  let discount = 0
  if (couponCode) {
    const coupon = await prisma.coupon.findUnique({ where: { code: couponCode } })
    if (coupon && coupon.active && (!coupon.minOrderValue || subtotal >= Number(coupon.minOrderValue))) {
      discount = coupon.type === 'PERCENTAGE' ? subtotal * (Number(coupon.value) / 100) : Number(coupon.value)
      await prisma.coupon.update({ where: { code: couponCode }, data: { usedCount: { increment: 1 } } })
    }
  }

  const shippingCost = 350 // simplified — real logic in shipping module
  const total = subtotal - discount + shippingCost

  const order = await prisma.order.create({
    data: {
      orderNumber: generateOrderNumber(),
      userId: req.userId!,
      shippingAddressId,
      paymentMethod,
      couponCode,
      notes,
      subtotal,
      shippingCost,
      discount,
      total,
      items: { create: orderItems },
    },
    include: ORDER_INCLUDE,
  })

  // Deduct stock
  for (const item of items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: item.quantity } },
    })
  }

  // Send confirmation email (non-blocking)
  if (order.user.email) {
    sendMail({
      to: order.user.email,
      subject: `PixelArena — Pedido #${order.orderNumber} recebido!`,
      html: orderConfirmationEmail(order),
    }).catch(() => {})
  }

  return res.status(201).json(order)
}

export async function myOrders(req: AuthRequest, res: Response) {
  const orders = await prisma.order.findMany({
    where: { userId: req.userId },
    include: {
      items: {
        include: {
          product: { select: { id: true, name: true, images: { take: 1, orderBy: { order: 'asc' as const } } } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
  return res.json(orders)
}

export async function myOrderDetail(req: AuthRequest, res: Response) {
  const order = await prisma.order.findFirst({
    where: { id: req.params.id, userId: req.userId },
    include: ORDER_INCLUDE,
  })
  if (!order) return res.status(404).json({ message: 'Pedido não encontrado' })
  return res.json(order)
}

export async function adminList(req: Request, res: Response) {
  const { status, search, page = 1, limit = 20, startDate, endDate } = req.query as any

  const where: any = {}
  if (status) where.status = status
  if (search) {
    where.OR = [
      { orderNumber: { contains: search, mode: 'insensitive' } },
      { user: { name: { contains: search, mode: 'insensitive' } } },
      { user: { email: { contains: search, mode: 'insensitive' } } },
    ]
  }
  if (startDate || endDate) {
    where.createdAt = {}
    if (startDate) where.createdAt.gte = new Date(startDate)
    if (endDate) where.createdAt.lte = new Date(endDate)
  }

  const skip = (Number(page) - 1) * Number(limit)
  const [data, total] = await Promise.all([
    prisma.order.findMany({ where, include: ORDER_INCLUDE, orderBy: { createdAt: 'desc' }, skip, take: Number(limit) }),
    prisma.order.count({ where }),
  ])

  return res.json({ data, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) })
}

export async function adminDetail(req: Request, res: Response) {
  const order = await prisma.order.findUnique({ where: { id: req.params.id }, include: ORDER_INCLUDE })
  if (!order) return res.status(404).json({ message: 'Pedido não encontrado' })
  return res.json(order)
}

export async function updateStatus(req: Request, res: Response) {
  const { status, trackingCode, notes } = req.body
  const order = await prisma.order.update({
    where: { id: req.params.id },
    data: {
      status,
      ...(trackingCode && { trackingCode }),
      ...(status === 'PAYMENT_CONFIRMED' && { paymentStatus: 'APPROVED' }),
    },
    include: ORDER_INCLUDE,
  })

  if (order.user.email) {
    sendMail({
      to: order.user.email,
      subject: `PixelArena — Atualização do pedido #${order.orderNumber}`,
      html: orderStatusEmail(order, status),
    }).catch(() => {})
  }

  return res.json(order)
}

export async function exportCsv(req: Request, res: Response) {
  const orders = await prisma.order.findMany({
    include: { user: { select: { name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
    take: 1000,
  })

  const header = 'Número,Cliente,Email,Status,Total,Data\n'
  const rows = orders.map((o) =>
    `${o.orderNumber},"${o.user.name}",${o.user.email},${o.status},${Number(o.total).toFixed(2)},${o.createdAt.toISOString()}`
  )

  res.setHeader('Content-Type', 'text/csv; charset=utf-8')
  res.setHeader('Content-Disposition', 'attachment; filename=pedidos.csv')
  return res.send(header + rows.join('\n'))
}

function orderConfirmationEmail(order: any) {
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
      <h1 style="color:#FF6B35;">PixelArena</h1>
      <h2>Pedido #${order.orderNumber} confirmado!</h2>
      <p>Olá ${order.user.name}, recebemos seu pedido e já começamos a preparar sua máquina com muito carinho.</p>
      <p><strong>Total:</strong> R$ ${Number(order.total).toFixed(2).replace('.', ',')}</p>
      <p><strong>Forma de pagamento:</strong> ${order.paymentMethod}</p>
      <br><p>Equipe PixelArena 🎮</p>
    </div>
  `
}

function orderStatusEmail(order: any, status: string) {
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
      <h1 style="color:#FF6B35;">PixelArena</h1>
      <h2>Atualização do pedido #${order.orderNumber}</h2>
      <p>Olá ${order.user.name}, seu pedido foi atualizado para: <strong>${ORDER_STATUS_LABELS[status]}</strong></p>
      ${order.trackingCode ? `<p><strong>Código de rastreio:</strong> ${order.trackingCode}</p>` : ''}
      <br><p>Equipe PixelArena 🎮</p>
    </div>
  `
}
