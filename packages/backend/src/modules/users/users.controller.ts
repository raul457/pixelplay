import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import { AuthRequest } from '../../middleware/auth'

export async function profile(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, name: true, email: true, phone: true, role: true, tags: true, createdAt: true },
  })
  return res.json(user)
}

export async function updateProfile(req: AuthRequest, res: Response) {
  const { name, phone } = req.body
  const user = await prisma.user.update({
    where: { id: req.userId },
    data: { name, phone },
    select: { id: true, name: true, email: true, phone: true, role: true, tags: true },
  })
  return res.json(user)
}

export async function listAddresses(req: AuthRequest, res: Response) {
  const addresses = await prisma.address.findMany({ where: { userId: req.userId } })
  return res.json(addresses)
}

export async function addAddress(req: AuthRequest, res: Response) {
  if (req.body.isDefault) {
    await prisma.address.updateMany({ where: { userId: req.userId }, data: { isDefault: false } })
  }
  const address = await prisma.address.create({ data: { ...req.body, userId: req.userId! } })
  return res.status(201).json(address)
}

export async function updateAddress(req: AuthRequest, res: Response) {
  const address = await prisma.address.findFirst({ where: { id: req.params.id, userId: req.userId } })
  if (!address) return res.status(404).json({ message: 'Endereço não encontrado' })

  if (req.body.isDefault) {
    await prisma.address.updateMany({ where: { userId: req.userId }, data: { isDefault: false } })
  }
  const updated = await prisma.address.update({ where: { id: req.params.id }, data: req.body })
  return res.json(updated)
}

export async function deleteAddress(req: AuthRequest, res: Response) {
  await prisma.address.deleteMany({ where: { id: req.params.id, userId: req.userId } })
  return res.json({ message: 'Endereço removido' })
}

export async function adminList(req: Request, res: Response) {
  const { search, tags, page = 1, limit = 20 } = req.query as any
  const where: any = { role: 'CUSTOMER' }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
    ]
  }
  if (tags) where.tags = { hasSome: Array.isArray(tags) ? tags : [tags] }

  const skip = (Number(page) - 1) * Number(limit)
  const [data, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true, name: true, email: true, phone: true, role: true,
        tags: true, active: true, createdAt: true,
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.user.count({ where }),
  ])

  return res.json({ data, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) })
}

export async function adminDetail(req: Request, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    include: {
      addresses: true,
      orders: {
        select: { id: true, orderNumber: true, status: true, total: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
    },
  })
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' })
  const { password: _, ...safe } = user
  return res.json(safe)
}

export async function updateTags(req: Request, res: Response) {
  const { tags } = req.body
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { tags },
    select: { id: true, name: true, tags: true },
  })
  return res.json(user)
}

export async function deactivate(req: Request, res: Response) {
  await prisma.user.update({ where: { id: req.params.id }, data: { active: false } })
  return res.json({ message: 'Usuário desativado' })
}
