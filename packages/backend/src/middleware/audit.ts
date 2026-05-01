import { Response, NextFunction } from 'express'
import { prisma } from '../config/prisma'
import { AuthRequest } from './auth'

export function auditLog(action: string, entityType: string) {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    res.on('finish', async () => {
      if (res.statusCode < 400) {
        try {
          await prisma.auditLog.create({
            data: {
              userId: req.userId,
              action: action as any,
              entityType,
              entityId: req.params.id,
              ipAddress: req.ip,
              userAgent: req.headers['user-agent'],
            },
          })
        } catch {}
      }
    })
    next()
  }
}
