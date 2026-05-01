import { Router } from 'express'
import * as ctrl from './categories.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

router.get('/', ctrl.list)
router.get('/:slug', ctrl.getBySlug)
router.post('/', authenticate, requireAdmin, ctrl.create)
router.put('/:id', authenticate, requireAdmin, ctrl.update)
router.delete('/:id', authenticate, requireAdmin, ctrl.remove)

export default router
