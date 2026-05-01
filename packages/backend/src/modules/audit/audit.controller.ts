import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'

export async function list(req: Request, res: Response) {
  const { entityType, page = 1, limit = 50 } = req.query as any

  const where: any = {}
  if (entityType) where.entityType = entityType

  const skip = (Number(page) - 1) * Number(limit)
  const [data, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.auditLog.count({ where }),
  ])

  return res.json({ data, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) })
}
