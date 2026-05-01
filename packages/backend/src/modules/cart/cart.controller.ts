import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import { AuthRequest } from '../../middleware/auth'

async function buildCart(userId: string) {
  const items = await prisma.cartItem.findMany({
    where: { userId },
    include: {
      product: {
        select: {
          id: true, name: true, slug: true, price: true, stock: true,
          images: { take: 1, orderBy: { order: 'asc' } },
        },
      },
      variant: true,
    },
    orderBy: { createdAt: 'asc' },
  })

  const cartItems = items.map((item) => ({
    id: item.id,
    productId: item.productId,
    product: item.product,
    variantId: item.variantId,
    variant: item.variant,
    quantity: item.quantity,
    unitPrice: item.variant ? Number(item.variant.price) : Number(item.product.price),
  }))

  const subtotal = cartItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0)
  return { items: cartItems, subtotal, shippingCost: 0, discount: 0, total: subtotal }
}

export async function getCart(req: AuthRequest, res: Response) {
  return res.json(await buildCart(req.userId!))
}

export async function addItem(req: AuthRequest, res: Response) {
  const { productId, variantId, quantity = 1 } = req.body

  const product = await prisma.product.findUnique({ where: { id: productId } })
  if (!product || !product.active) return res.status(404).json({ message: 'Produto não encontrado' })

  const existing = await prisma.cartItem.findFirst({
    where: { userId: req.userId, productId, variantId: variantId ?? null },
  })

  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + quantity },
    })
  } else {
    await prisma.cartItem.create({
      data: { userId: req.userId!, productId, variantId, quantity },
    })
  }

  return res.json(await buildCart(req.userId!))
}

export async function updateItem(req: AuthRequest, res: Response) {
  const { quantity } = req.body
  if (quantity < 1) return res.status(400).json({ message: 'Quantidade inválida' })

  await prisma.cartItem.updateMany({
    where: { id: req.params.id, userId: req.userId },
    data: { quantity },
  })
  return res.json(await buildCart(req.userId!))
}

export async function removeItem(req: AuthRequest, res: Response) {
  await prisma.cartItem.deleteMany({ where: { id: req.params.id, userId: req.userId } })
  return res.json(await buildCart(req.userId!))
}

export async function clearCart(req: AuthRequest, res: Response) {
  await prisma.cartItem.deleteMany({ where: { userId: req.userId } })
  return res.json({ items: [], subtotal: 0, shippingCost: 0, discount: 0, total: 0 })
}
