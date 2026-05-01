import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../config/env'
import { prisma } from '../config/prisma'

export interface AuthRequest extends Request {
  userId?: string
  userRole?: string
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ message: 'Token ausente' })

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { sub: string; role: string }
    req.userId = payload.sub
    req.userRole = payload.role
    next()
  } catch {
    return res.status(401).json({ message: 'Token inválido ou expirado' })
  }
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (!['ADMIN', 'SUPER_ADMIN'].includes(req.userRole ?? '')) {
    return res.status(403).json({ message: 'Acesso negado' })
  }
  next()
}

export function optionalAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return next()
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { sub: string; role: string }
    req.userId = payload.sub
    req.userRole = payload.role
  } catch {}
  next()
}
