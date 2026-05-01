import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import { AuthRequest } from '../../middleware/auth'

export async function listByProduct(req: Request, res: Response) {
  const reviews = await prisma.review.findMany({
    where: { productId: req.params.productId, approved: true },
    include: { user: { select: { id: true, name: true } } },
    orderBy: { createdAt: 'desc' },
  })
  return res.json(reviews)
}

export async function create(req: AuthRequest, res: Response) {
  const { productId, rating, title, body } = req.body

  const existing = await prisma.review.findUnique({
    where: { productId_userId: { productId, userId: req.userId! } },
  })
  if (existing) return res.status(409).json({ message: 'Você já avaliou este produto' })

  const review = await prisma.review.create({
    data: { productId, userId: req.userId!, rating, title, body },
  })
  return res.status(201).json(review)
}

export async function approve(req: Request, res: Response) {
  const review = await prisma.review.update({
    where: { id: req.params.id },
    data: { approved: true },
  })

  // Update product rating
  const agg = await prisma.review.aggregate({
    where: { productId: review.productId, approved: true },
    _avg: { rating: true },
    _count: { rating: true },
  })
  await prisma.product.update({
    where: { id: review.productId },
    data: { avgRating: agg._avg.rating ?? 0, reviewCount: agg._count.rating },
  })

  return res.json(review)
}

export async function remove(req: Request, res: Response) {
  const review = await prisma.review.delete({ where: { id: req.params.id } })

  const agg = await prisma.review.aggregate({
    where: { productId: review.productId, approved: true },
    _avg: { rating: true },
    _count: { rating: true },
  })
  await prisma.product.update({
    where: { id: review.productId },
    data: { avgRating: agg._avg.rating ?? 0, reviewCount: agg._count.rating },
  })

  return res.json({ message: 'Avaliação removida' })
}

export async function adminList(req: Request, res: Response) {
  const { approved, page = 1, limit = 20 } = req.query as any
  const where: any = {}
  if (approved !== undefined) where.approved = approved === 'true'

  const skip = (Number(page) - 1) * Number(limit)
  const [data, total] = await Promise.all([
    prisma.review.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        product: { select: { id: true, name: true, slug: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.review.count({ where }),
  ])
  return res.json({ data, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) })
}
