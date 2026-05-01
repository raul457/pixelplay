import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { createReviewSchema } from '@pixel-arena/shared'
import * as ctrl from './reviews.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

router.get('/product/:productId', ctrl.listByProduct)
router.post('/', authenticate, validate(createReviewSchema), ctrl.create)
router.patch('/:id/approve', authenticate, requireAdmin, ctrl.approve)
router.delete('/:id', authenticate, requireAdmin, ctrl.remove)
router.get('/', authenticate, requireAdmin, ctrl.adminList)

export default router
