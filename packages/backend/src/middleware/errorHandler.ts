import { Request, Response, NextFunction } from 'express'

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('[ERROR]', err.message)

  if (err.name === 'PrismaClientKnownRequestError') {
    return res.status(409).json({ message: 'Conflito de dados' })
  }

  return res.status(500).json({ message: 'Erro interno do servidor' })
}
