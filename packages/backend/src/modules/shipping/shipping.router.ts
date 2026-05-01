import { Router } from 'express'
import * as ctrl from './shipping.controller'

const router = Router()

router.get('/calculate/:cep', ctrl.calculate)
router.get('/address/:cep', ctrl.lookupAddress)

export default router
