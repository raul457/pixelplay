import { Request, Response, NextFunction } from 'express'
import { ZodSchema, ZodError } from 'zod'

export function validate(schema: ZodSchema, source: 'body' | 'query' | 'params' = 'body') {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source])
    if (!result.success) {
      return res.status(422).json({
        message: 'Dados inválidos',
        errors: result.error.flatten().fieldErrors,
      })
    }
    req[source] = result.data
    next()
  }
}
