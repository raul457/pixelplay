import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import path from 'path'
import { env } from './config/env'
import { errorHandler } from './middleware/errorHandler'

// Routers
import authRouter from './modules/auth/auth.router'
import productsRouter from './modules/products/products.router'
import categoriesRouter from './modules/categories/categories.router'
import ordersRouter from './modules/orders/orders.router'
import cartRouter from './modules/cart/cart.router'
import usersRouter from './modules/users/users.router'
import reviewsRouter from './modules/reviews/reviews.router'
import couponsRouter from './modules/coupons/coupons.router'
import bannersRouter from './modules/banners/banners.router'
import shippingRouter from './modules/shipping/shipping.router'
import paymentRouter from './modules/payment/payment.router'
import contactRouter from './modules/contact/contact.router'
import dashboardRouter from './modules/dashboard/dashboard.router'
import auditRouter from './modules/audit/audit.router'

const app = express()

app.set('trust proxy', 1)

// Security
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))

// CORS
app.use(
  cors({
    origin: [env.FRONTEND_URL, 'http://localhost:5173', 'http://localhost:4173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(compression())

// Logging
if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'))
}

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
})
app.use('/api/', limiter)

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Muitas tentativas de login. Tente novamente em 15 minutos.' },
})
app.use('/api/auth/login', authLimiter)
app.use('/api/auth/register', authLimiter)

// Static files for uploads
app.use('/uploads', express.static(path.resolve(env.UPLOAD_DIR)))

// Routes
app.use('/api/auth', authRouter)
app.use('/api/products', productsRouter)
app.use('/api/categories', categoriesRouter)
app.use('/api/orders', ordersRouter)
app.use('/api/cart', cartRouter)
app.use('/api/users', usersRouter)
app.use('/api/reviews', reviewsRouter)
app.use('/api/coupons', couponsRouter)
app.use('/api/banners', bannersRouter)
app.use('/api/shipping', shippingRouter)
app.use('/api/payment', paymentRouter)
app.use('/api/contact', contactRouter)
app.use('/api/dashboard', dashboardRouter)
app.use('/api/audit', auditRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', env: env.NODE_ENV, timestamp: new Date().toISOString() })
})

// Error handler (must be last)
app.use(errorHandler)

app.listen(env.PORT, () => {
  console.log(`🚀 PixelArena API rodando em http://localhost:${env.PORT}`)
  console.log(`📖 Health check: http://localhost:${env.PORT}/api/health`)
})

export default app
