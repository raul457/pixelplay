import { Router } from 'express'
import * as ctrl from './cart.controller'
import { authenticate } from '../../middleware/auth'

const router = Router()

router.get('/', authenticate, ctrl.getCart)
router.post('/items', authenticate, ctrl.addItem)
router.put('/items/:id', authenticate, ctrl.updateItem)
router.delete('/items/:id', authenticate, ctrl.removeItem)
router.delete('/', authenticate, ctrl.clearCart)

export default router
