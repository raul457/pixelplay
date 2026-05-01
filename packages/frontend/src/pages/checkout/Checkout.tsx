import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronRight, CreditCard, QrCode, FileText, Tag, X } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useCartStore } from '@/store/cart.store'
import { useAuthStore } from '@/store/auth.store'
import { ordersService } from '@/services/orders'
import { api } from '@/services/api'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Address } from '@pixel-arena/shared'

const STEPS = ['Resumo', 'Endereço', 'Pagamento', 'Confirmação']

export function Checkout() {
  const [step, setStep] = useState(0)
  const [selectedAddressId, setSelectedAddressId] = useState<string>()
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CREDIT_CARD' | 'BOLETO'>('PIX')
  const [couponCode, setCouponCode] = useState('')
  const [couponError, setCouponError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const { items, getSubtotal, getTotal, shippingCost, couponDiscount, applyCoupon, removeCoupon, couponCode: appliedCoupon, clearCart } = useCartStore()
  const { isAuthenticated } = useAuthStore()

  const { data: addresses } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => api.get<Address[]>('/users/addresses').then((r) => r.data),
    enabled: isAuthenticated,
  })

  async function validateCoupon() {
    setCouponError('')
    try {
      const { data } = await api.post('/coupons/validate', { code: couponCode, orderValue: getSubtotal() })
      applyCoupon(data.coupon.code, data.discount)
    } catch (e: any) {
      setCouponError(e?.response?.data?.message ?? 'Cupom inválido')
    }
  }

  async function placeOrder() {
    if (!selectedAddressId) return
    setIsSubmitting(true)
    try {
      const order = await ordersService.create({
        items: items.map((i) => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity })),
        shippingAddressId: selectedAddressId,
        paymentMethod,
        couponCode: appliedCoupon,
      })
      clearCart()
      navigate(`/conta/pedidos/${order.id}?success=true`)
    } catch {
      alert('Erro ao finalizar pedido. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0 && step === 0) {
    return (
      <div className="pt-24 container mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 text-xl mb-4">Seu carrinho está vazio</p>
        <button onClick={() => navigate('/catalogo')} className="text-arcade-orange hover:underline">Ver Catálogo</button>
      </div>
    )
  }

  return (
    <>
      <Helmet><title>Checkout — PixelArena</title></Helmet>
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-body font-bold text-3xl text-white mb-8">Finalizar Compra</h1>

          {/* Steps */}
          <div className="flex items-center mb-10">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors',
                  i < step ? 'bg-green-600 text-white' : i === step ? 'bg-arcade-orange text-white' : 'bg-arcade-card text-gray-400'
                )}>
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span className={cn('ml-2 text-sm font-semibold hidden sm:block', i === step ? 'text-white' : 'text-gray-400')}>{s}</span>
                {i < STEPS.length - 1 && <div className={cn('flex-1 h-0.5 mx-3', i < step ? 'bg-green-600' : 'bg-arcade-border')} />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="glass rounded-xl p-6 space-y-4">
                      <h2 className="font-bold text-white text-xl">Itens do Pedido</h2>
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-3 py-3 border-b border-arcade-border last:border-0">
                          {item.product.images?.[0] && (
                            <img src={item.product.images[0].url} alt={item.product.name} className="w-16 h-16 object-cover rounded" />
                          )}
                          <div className="flex-1">
                            <p className="text-white font-semibold">{item.product.name}</p>
                            <p className="text-gray-400 text-sm">Qtd: {item.quantity}</p>
                          </div>
                          <p className="price">{formatPrice(item.unitPrice * item.quantity)}</p>
                        </div>
                      ))}

                      {/* Coupon */}
                      <div className="pt-4">
                        <p className="text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2">
                          <Tag className="w-4 h-4 text-arcade-orange" /> Cupom de desconto
                        </p>
                        {appliedCoupon ? (
                          <div className="flex items-center gap-2 bg-green-600/10 border border-green-600/30 rounded-lg px-3 py-2">
                            <span className="text-green-400 text-sm font-bold">{appliedCoupon}</span>
                            <span className="text-green-400 text-sm">(-{formatPrice(couponDiscount)})</span>
                            <button onClick={removeCoupon} className="ml-auto text-gray-400 hover:text-red-400">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <input
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                              placeholder="CÓDIGO"
                              className="flex-1 px-3 py-2 bg-arcade-bg border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange text-sm uppercase"
                            />
                            <button onClick={validateCoupon} className="px-4 py-2 bg-arcade-orange text-white rounded-lg text-sm font-bold hover:bg-orange-600 transition-colors">
                              Aplicar
                            </button>
                          </div>
                        )}
                        {couponError && <p className="text-red-400 text-xs mt-1">{couponError}</p>}
                      </div>

                      <button onClick={() => setStep(1)} className="w-full btn-led bg-arcade-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
                        Continuar <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="glass rounded-xl p-6">
                      <h2 className="font-bold text-white text-xl mb-4">Endereço de Entrega</h2>
                      {!isAuthenticated ? (
                        <p className="text-gray-400">Faça login para selecionar seu endereço.</p>
                      ) : addresses?.length === 0 ? (
                        <p className="text-gray-400">Nenhum endereço cadastrado. Adicione um na sua conta.</p>
                      ) : (
                        <div className="space-y-3">
                          {addresses?.map((addr) => (
                            <label key={addr.id} className={cn('flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors', selectedAddressId === addr.id ? 'border-arcade-orange bg-arcade-orange/5' : 'border-arcade-border hover:border-arcade-orange/50')}>
                              <input type="radio" name="address" value={addr.id} checked={selectedAddressId === addr.id} onChange={() => setSelectedAddressId(addr.id)} className="mt-1" />
                              <div>
                                <p className="font-semibold text-white">{addr.label}</p>
                                <p className="text-gray-400 text-sm">{addr.street}, {addr.number} — {addr.neighborhood}</p>
                                <p className="text-gray-400 text-sm">{addr.city}/{addr.state} — CEP {addr.zipCode}</p>
                              </div>
                            </label>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-3 mt-6">
                        <button onClick={() => setStep(0)} className="flex-1 border border-arcade-border text-gray-300 py-3 rounded-lg font-bold hover:border-arcade-orange/50 transition-colors">Voltar</button>
                        <button
                          onClick={() => setStep(2)}
                          disabled={!selectedAddressId}
                          className="flex-1 btn-led bg-arcade-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          Continuar <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <div className="glass rounded-xl p-6">
                      <h2 className="font-bold text-white text-xl mb-4">Forma de Pagamento</h2>
                      <div className="space-y-3">
                        {([
                          { id: 'PIX', label: 'PIX', desc: '5% de desconto', icon: QrCode },
                          { id: 'CREDIT_CARD', label: 'Cartão de Crédito', desc: 'Até 12x sem juros', icon: CreditCard },
                          { id: 'BOLETO', label: 'Boleto Bancário', desc: 'Vence em 3 dias úteis', icon: FileText },
                        ] as const).map(({ id, label, desc, icon: Icon }) => (
                          <label key={id} className={cn('flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors', paymentMethod === id ? 'border-arcade-orange bg-arcade-orange/5' : 'border-arcade-border hover:border-arcade-orange/50')}>
                            <input type="radio" name="payment" value={id} checked={paymentMethod === id} onChange={() => setPaymentMethod(id)} />
                            <Icon className="w-5 h-5 text-arcade-cyan" />
                            <div>
                              <p className="font-semibold text-white">{label}</p>
                              <p className="text-gray-400 text-sm">{desc}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                      <div className="flex gap-3 mt-6">
                        <button onClick={() => setStep(1)} className="flex-1 border border-arcade-border text-gray-300 py-3 rounded-lg font-bold hover:border-arcade-orange/50 transition-colors">Voltar</button>
                        <button onClick={() => { placeOrder(); setStep(3) }} disabled={isSubmitting} className="flex-1 btn-led bg-arcade-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 flex items-center justify-center">
                          {isSubmitting ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Confirmar Pedido'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-xl p-8 text-center">
                    <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-400" />
                    </div>
                    <h2 className="font-bold text-white text-2xl mb-2">Pedido Confirmado!</h2>
                    <p className="text-gray-400 mb-6">Você receberá um e-mail com os detalhes do pedido.</p>
                    <button onClick={() => navigate('/conta/pedidos')} className="btn-led bg-arcade-orange text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors">
                      Ver Meus Pedidos
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order summary sidebar */}
            <div>
              <div className="glass rounded-xl p-6 sticky top-24">
                <h3 className="font-bold text-white mb-4">Resumo</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} itens)</span>
                    <span>{formatPrice(getSubtotal())}</span>
                  </div>
                  {shippingCost > 0 && (
                    <div className="flex justify-between text-gray-400">
                      <span>Frete</span>
                      <span>{formatPrice(shippingCost)}</span>
                    </div>
                  )}
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Desconto</span>
                      <span>-{formatPrice(couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-white font-bold text-base pt-3 border-t border-arcade-border">
                    <span>Total</span>
                    <span className="price">{formatPrice(getTotal())}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
