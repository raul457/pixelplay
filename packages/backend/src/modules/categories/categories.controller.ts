import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import slugify from 'slugify'

export async function list(_req: Request, res: Response) {
  const categories = await prisma.category.findMany({
    where: { active: true },
    include: { _count: { select: { products: { where: { active: true } } } } },
    orderBy: { name: 'asc' },
  })
  return res.json(
    categories.map((c) => ({ ...c, productCount: c._count.products }))
  )
}

export async function getBySlug(req: Request, res: Response) {
  const category = await prisma.category.findUnique({
    where: { slug: req.params.slug },
    include: { _count: { select: { products: { where: { active: true } } } } },
  })
  if (!category) return res.status(404).json({ message: 'Categoria não encontrada' })
  return res.json({ ...category, productCount: category._count.products })
}

export async function create(req: Request, res: Response) {
  const { name, description, imageUrl } = req.body
  const slug = slugify(name, { lower: true, strict: true })
  const category = await prisma.category.create({ data: { name, slug, description, imageUrl } })
  return res.status(201).json(category)
}

export async function update(req: Request, res: Response) {
  const data: any = { ...req.body }
  if (data.name) data.slug = slugify(data.name, { lower: true, strict: true })
  const category = await prisma.category.update({ where: { id: req.params.id }, data })
  return res.json(category)
}

export async function remove(req: Request, res: Response) {
  await prisma.category.update({ where: { id: req.params.id }, data: { active: false } })
  return res.json({ message: 'Categoria removida' })
}
