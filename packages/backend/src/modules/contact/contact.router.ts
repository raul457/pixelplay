import { Router } from 'express'
import { validate } from '../../middleware/validate'
import { contactSchema } from '@pixel-arena/shared'
import * as ctrl from './contact.controller'

const router = Router()

router.post('/', validate(contactSchema), ctrl.send)

export default router
