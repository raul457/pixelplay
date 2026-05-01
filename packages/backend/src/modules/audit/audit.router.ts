import { Router } from 'express'
import * as ctrl from './audit.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

router.get('/', authenticate, requireAdmin, ctrl.list)

export default router
