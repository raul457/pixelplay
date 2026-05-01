import { Router } from 'express'
import * as ctrl from './payment.controller'
import { authenticate } from '../../middleware/auth'

const router = Router()

router.post('/preference', authenticate, ctrl.createPreference)
router.post('/webhook', ctrl.webhook)
router.get('/status/:paymentId', authenticate, ctrl.checkStatus)

export default router
