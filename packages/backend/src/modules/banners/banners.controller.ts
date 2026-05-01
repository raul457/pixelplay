import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'

export async function list(_req: Request, res: Response) {
  const banners = await prisma.banner.findMany({
    where: { active: true },
    orderBy: { position: 'asc' },
  })
  return res.json(banners)
}

export async function create(req: Request, res: Response) {
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl
  const banner = await prisma.banner.create({ data: { ...req.body, imageUrl } })
  return res.status(201).json(banner)
}

export async function update(req: Request, res: Response) {
  const banner = await prisma.banner.update({ where: { id: req.params.id }, data: req.body })
  return res.json(banner)
}

export async function remove(req: Request, res: Response) {
  await prisma.banner.delete({ where: { id: req.params.id } })
  return res.json({ message: 'Banner removido' })
}
