import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'

export async function validate(req: Request, res: Response) {
  const { code, orderValue } = req.body
  const coupon = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } })

  if (!coupon || !coupon.active) return res.status(404).json({ message: 'Cupom inválido' })
  if (coupon.expiresAt && coupon.expiresAt < new Date()) return res.status(400).json({ message: 'Cupom expirado' })
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) return res.status(400).json({ message: 'Cupom esgotado' })
  if (coupon.minOrderValue && orderValue < Number(coupon.minOrderValue)) {
    return res.status(400).json({
      message: `Pedido mínimo de R$ ${Number(coupon.minOrderValue).toFixed(2)} para este cupom`,
    })
  }

  const discount =
    coupon.type === 'PERCENTAGE'
      ? orderValue * (Number(coupon.value) / 100)
      : Number(coupon.value)

  return res.json({ coupon, discount })
}

export async function list(_req: Request, res: Response) {
  const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } })
  return res.json(coupons)
}

export async function create(req: Request, res: Response) {
  const coupon = await prisma.coupon.create({ data: req.body })
  return res.status(201).json(coupon)
}

export async function update(req: Request, res: Response) {
  const coupon = await prisma.coupon.update({ where: { id: req.params.id }, data: req.body })
  return res.json(coupon)
}

export async function remove(req: Request, res: Response) {
  await prisma.coupon.delete({ where: { id: req.params.id } })
  return res.json({ message: 'Cupom removido' })
}
