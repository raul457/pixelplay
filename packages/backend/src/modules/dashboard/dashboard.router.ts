import { Router } from 'express'
import * as ctrl from './dashboard.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

router.get('/kpis', authenticate, requireAdmin, ctrl.kpis)
router.get('/revenue', authenticate, requireAdmin, ctrl.revenue)
router.get('/top-products', authenticate, requireAdmin, ctrl.topProducts)
router.get('/activity', authenticate, requireAdmin, ctrl.activity)
router.get('/orders-by-status', authenticate, requireAdmin, ctrl.ordersByStatus)

export default router
