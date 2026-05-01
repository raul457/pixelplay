import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { createOrderSchema, updateOrderStatusSchema } from '@pixel-arena/shared'
import * as ctrl from './orders.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

// Customer
router.post('/', authenticate, validate(createOrderSchema), ctrl.create)
router.get('/my', authenticate, ctrl.myOrders)
router.get('/my/:id', authenticate, ctrl.myOrderDetail)

// Admin
router.get('/', authenticate, requireAdmin, ctrl.adminList)
router.get('/:id', authenticate, requireAdmin, ctrl.adminDetail)
router.patch('/:id/status', authenticate, requireAdmin, validate(updateOrderStatusSchema), ctrl.updateStatus)
router.get('/export/csv', authenticate, requireAdmin, ctrl.exportCsv)

export default router
