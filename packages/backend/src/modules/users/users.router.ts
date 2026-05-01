import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { addressSchema } from '@pixel-arena/shared'
import * as ctrl from './users.controller'
import { authenticate, requireAdmin } from '../../middleware/auth'

const router = Router()

// Customer routes
router.get('/profile', authenticate, ctrl.profile)
router.put('/profile', authenticate, ctrl.updateProfile)
router.get('/addresses', authenticate, ctrl.listAddresses)
router.post('/addresses', authenticate, validate(addressSchema), ctrl.addAddress)
router.put('/addresses/:id', authenticate, validate(addressSchema), ctrl.updateAddress)
router.delete('/addresses/:id', authenticate, ctrl.deleteAddress)

// Admin routes
router.get('/', authenticate, requireAdmin, ctrl.adminList)
router.get('/:id', authenticate, requireAdmin, ctrl.adminDetail)
router.patch('/:id/tags', authenticate, requireAdmin, ctrl.updateTags)
router.delete('/:id', authenticate, requireAdmin, ctrl.deactivate)

export default router
