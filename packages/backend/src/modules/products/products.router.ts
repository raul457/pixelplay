import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { productFiltersSchema, createProductSchema, updateProductSchema } from '@pixel-arena/shared'
import * as ctrl from './products.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'
import { upload } from '../../middleware/upload'
import { auditLog } from '../../middleware/audit'

const router = Router()

// Public
router.get('/', validate(productFiltersSchema, 'query'), ctrl.list)
router.get('/featured', ctrl.featured)
router.get('/:slug', ctrl.getBySlug)

// Admin
router.post(
  '/',
  authenticate, requireAdmin,
  validate(createProductSchema),
  auditLog('CREATE', 'Product'),
  ctrl.create
)
router.put(
  '/:id',
  authenticate, requireAdmin,
  validate(updateProductSchema),
  auditLog('UPDATE', 'Product'),
  ctrl.update
)
router.delete(
  '/:id',
  authenticate, requireAdmin,
  auditLog('DELETE', 'Product'),
  ctrl.remove
)
router.post(
  '/:id/images',
  authenticate, requireAdmin,
  upload.array('images', 10),
  ctrl.uploadImages
)
router.delete(
  '/:id/images/:imageId',
  authenticate, requireAdmin,
  ctrl.deleteImage
)

export default router
