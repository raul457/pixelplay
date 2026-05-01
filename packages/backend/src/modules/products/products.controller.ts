import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import slugify from 'slugify'
import { env } from '../../config/env'

const PRODUCT_SELECT = {
  id: true, name: true, slug: true, description: true, shortDescription: true,
  price: true, comparePrice: true, sku: true, stock: true, featured: true,
  active: true, avgRating: true, reviewCount: true, createdAt: true, updatedAt: true,
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: { order: 'asc' as const } },
  variants: true,
}

export async function list(req: Request, res: Response) {
  const { categoryId, minPrice, maxPrice, search, sortBy, featured, page = 1, limit = 12 } = req.query as any

  const where: any = { active: true }
  if (categoryId) where.categoryId = categoryId
  if (featured !== undefined) where.featured = featured === 'true' || featured === true
  if (minPrice || maxPrice) {
    where.price = {}
    if (minPrice) where.price.gte = Number(minPrice)
    if (maxPrice) where.price.lte = Number(maxPrice)
  }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
      { shortDescription: { contains: search, mode: 'insensitive' } },
    ]
  }

  const orderBy: any = {
    price_asc: { price: 'asc' },
    price_desc: { price: 'desc' },
    name_asc: { name: 'asc' },
    newest: { createdAt: 'desc' },
    rating: { avgRating: 'desc' },
  }[sortBy as string] ?? { createdAt: 'desc' }

  const skip = (Number(page) - 1) * Number(limit)
  const [data, total] = await Promise.all([
    prisma.product.findMany({ where, orderBy, skip, take: Number(limit), select: PRODUCT_SELECT }),
    prisma.product.count({ where }),
  ])

  return res.json({
    data,
    total,
    page: Number(page),
    totalPages: Math.ceil(total / Number(limit)),
    limit: Number(limit),
  })
}

export async function featured(_req: Request, res: Response) {
  const data = await prisma.product.findMany({
    where: { active: true, featured: true },
    take: 8,
    orderBy: { createdAt: 'desc' },
    select: PRODUCT_SELECT,
  })
  return res.json(data)
}

export async function getBySlug(req: Request, res: Response) {
  const product = await prisma.product.findFirst({
    where: { slug: req.params.slug, active: true },
    select: {
      ...PRODUCT_SELECT,
      reviews: {
        where: { approved: true },
        include: { user: { select: { id: true, name: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
    },
  })
  if (!product) return res.status(404).json({ message: 'Produto não encontrado' })
  return res.json(product)
}

export async function create(req: Request, res: Response) {
  const slug = slugify(req.body.name, { lower: true, strict: true })
  const product = await prisma.product.create({
    data: { ...req.body, slug },
    select: PRODUCT_SELECT,
  })
  return res.status(201).json(product)
}

export async function update(req: Request, res: Response) {
  const data: any = { ...req.body }
  if (data.name) data.slug = slugify(data.name, { lower: true, strict: true })

  const product = await prisma.product.update({
    where: { id: req.params.id },
    data,
    select: PRODUCT_SELECT,
  })
  return res.json(product)
}

export async function remove(req: Request, res: Response) {
  await prisma.product.update({
    where: { id: req.params.id },
    data: { active: false },
  })
  return res.json({ message: 'Produto removido' })
}

export async function uploadImages(req: Request, res: Response) {
  const files = req.files as Express.Multer.File[]
  if (!files || files.length === 0) return res.status(400).json({ message: 'Nenhuma imagem enviada' })

  const existing = await prisma.productImage.count({ where: { productId: req.params.id } })

  const images = await prisma.$transaction(
    files.map((file, i) =>
      prisma.productImage.create({
        data: {
          productId: req.params.id,
          url: `/uploads/${file.filename}`,
          alt: req.body.alt ?? file.originalname,
          order: existing + i,
        },
      })
    )
  )
  return res.status(201).json(images)
}

export async function deleteImage(req: Request, res: Response) {
  await prisma.productImage.delete({ where: { id: req.params.imageId } })
  return res.json({ message: 'Imagem removida' })
}
