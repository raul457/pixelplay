import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../config/prisma'
import { env } from '../../config/env'
import { AuthRequest } from '../../middleware/auth'

function generateTokens(userId: string, role: string) {
  const accessToken = jwt.sign({ sub: userId, role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as any,
  })
  const refreshToken = jwt.sign({ sub: userId }, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as any,
  })
  return { accessToken, refreshToken }
}

export async function register(req: Request, res: Response) {
  const { name, email, password, phone } = req.body

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return res.status(409).json({ message: 'E-mail já cadastrado' })

  const hashed = await bcrypt.hash(password, 12)
  const user = await prisma.user.create({
    data: { name, email, password: hashed, phone, tags: ['NEW'] },
    select: { id: true, name: true, email: true, role: true, tags: true },
  })

  const tokens = generateTokens(user.id, user.role)
  return res.status(201).json({ ...tokens, user })
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !user.active) return res.status(401).json({ message: 'Credenciais inválidas' })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(401).json({ message: 'Credenciais inválidas' })

  const tokens = generateTokens(user.id, user.role)
  const { password: _, ...userSafe } = user
  return res.json({ ...tokens, user: userSafe })
}

export async function refresh(req: Request, res: Response) {
  const { refreshToken } = req.body
  if (!refreshToken) return res.status(401).json({ message: 'Refresh token ausente' })

  try {
    const payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as { sub: string }
    const user = await prisma.user.findUnique({ where: { id: payload.sub } })
    if (!user) return res.status(401).json({ message: 'Usuário não encontrado' })

    const tokens = generateTokens(user.id, user.role)
    return res.json(tokens)
  } catch {
    return res.status(401).json({ message: 'Refresh token inválido' })
  }
}

export async function logout(_req: Request, res: Response) {
  return res.json({ message: 'Logout realizado com sucesso' })
}

export async function me(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: {
      id: true, name: true, email: true, phone: true,
      role: true, tags: true, createdAt: true,
      addresses: true,
    },
  })
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' })
  return res.json(user)
}
