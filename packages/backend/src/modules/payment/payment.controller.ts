import { Request, Response } from 'express'
import { prisma } from '../../config/prisma'
import { env } from '../../config/env'
import { AuthRequest } from '../../middleware/auth'

export async function createPreference(req: AuthRequest, res: Response) {
  const { orderId } = req.body

  const order = await prisma.order.findFirst({
    where: { id: orderId, userId: req.userId },
    include: {
      items: {
        include: { product: { select: { name: true } } },
      },
      user: { select: { name: true, email: true } },
    },
  })
  if (!order) return res.status(404).json({ message: 'Pedido não encontrado' })

  // Mercado Pago sandbox preference (simplified)
  const preference = {
    items: order.items.map((item) => ({
      id: item.productId,
      title: item.product.name,
      quantity: item.quantity,
      unit_price: Number(item.unitPrice),
      currency_id: 'BRL',
    })),
    payer: {
      name: order.user.name,
      email: order.user.email,
    },
    external_reference: order.id,
    back_urls: {
      success: `${env.FRONTEND_URL}/checkout/sucesso`,
      failure: `${env.FRONTEND_URL}/checkout/falha`,
      pending: `${env.FRONTEND_URL}/checkout/pendente`,
    },
    auto_return: 'approved',
    notification_url: `${env.FRONTEND_URL?.replace('5173', '3001')}/api/payment/webhook`,
  }

  // In production: call MP SDK to create preference
  // For sandbox/demo, return mock
  return res.json({
    id: `MOCK_PREF_${order.id}`,
    init_point: `https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=MOCK_${order.id}`,
    sandbox_init_point: `https://sandbox.mercadopago.com.br/checkout/v1/redirect?pref_id=MOCK_${order.id}`,
    preference,
  })
}

export async function webhook(req: Request, res: Response) {
  const { type, data } = req.body

  if (type === 'payment') {
    const paymentId = data?.id
    if (paymentId) {
      // In production: query MP to get payment status, update order accordingly
      await prisma.order.updateMany({
        where: { paymentId },
        data: { paymentStatus: 'APPROVED', status: 'PAYMENT_CONFIRMED' },
      })
    }
  }

  return res.sendStatus(200)
}

export async function checkStatus(req: AuthRequest, res: Response) {
  const order = await prisma.order.findFirst({
    where: { paymentId: req.params.paymentId, userId: req.userId },
    select: { paymentStatus: true, status: true },
  })
  if (!order) return res.status(404).json({ message: 'Pagamento não encontrado' })
  return res.json(order)
}
