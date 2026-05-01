import { Router } from 'express'
import * as ctrl from './banners.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'
import { upload } from '../../middleware/upload'

const router = Router()

router.get('/', ctrl.list)
router.post('/', authenticate, requireAdmin, upload.single('image'), ctrl.create)
router.put('/:id', authenticate, requireAdmin, ctrl.update)
router.delete('/:id', authenticate, requireAdmin, ctrl.remove)

export default router
