import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { registerSchema, loginSchema } from '@pixel-arena/shared'
import * as ctrl from './auth.controller'
import { authenticate } from '../../middleware/auth'

const router = Router()

router.post('/register', validate(registerSchema), ctrl.register)
router.post('/login', validate(loginSchema), ctrl.login)
router.post('/refresh', ctrl.refresh)
router.post('/logout', authenticate, ctrl.logout)
router.get('/me', authenticate, ctrl.me)

export default router
