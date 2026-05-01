import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { createCouponSchema, validateCouponSchema } from '@pixel-arena/shared'
import * as ctrl from './coupons.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

router.post('/validate', validate(validateCouponSchema), ctrl.validate)
router.get('/', authenticate, requireAdmin, ctrl.list)
router.post('/', authenticate, requireAdmin, validate(createCouponSchema), ctrl.create)
router.put('/:id', authenticate, requireAdmin, ctrl.update)
router.delete('/:id', authenticate, requireAdmin, ctrl.remove)

export default router
