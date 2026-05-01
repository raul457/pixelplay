import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cart.store'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal, getTotal, shippingCost, couponDiscount } = useCartStore()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/70 z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md glass border-l border-arcade-orange/20 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-arcade-border">
              <h2 className="font-body font-bold text-lg text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-arcade-orange" />
                Carrinho ({items.length})
              </h2>
              <button onClick={closeCart} className="p-2 text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-gray-400">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p className="font-body text-center">Seu carrinho está vazio</p>
                  <Link
                    to="/catalogo"
                    onClick={closeCart}
                    className="bg-arcade-orange text-white px-6 py-2 rounded font-semibold hover:bg-orange-600 transition-colors"
                  >
                    Ver Catálogo
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-3 p-3 bg-arcade-card rounded-lg border border-arcade-border">
                    {item.product.images?.[0] && (
                      <img
                        src={item.product.images[0].url}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded scanlines"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-semibold text-sm text-white truncate">{item.product.name}</p>
                      {item.variant && (
                        <p className="text-xs text-gray-400 mt-0.5">{item.variant.name}</p>
                      )}
                      <p className="price text-sm mt-1">{formatPrice(item.unitPrice)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-6 h-6 rounded border border-arcade-border flex items-center justify-center text-gray-400 hover:text-white hover:border-arcade-orange transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-white text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded border border-arcade-border flex items-center justify-center text-gray-400 hover:text-white hover:border-arcade-orange transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto p-1 text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-arcade-border space-y-3">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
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
                  <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-arcade-border">
                    <span>Total</span>
                    <span className="price">{formatPrice(getTotal())}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="block w-full bg-arcade-orange text-white text-center py-3 rounded font-bold hover:bg-orange-600 transition-colors btn-led"
                >
                  Finalizar Compra
                </Link>
                <Link
                  to="/catalogo"
                  onClick={closeCart}
                  className="block w-full text-center py-2 text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Continuar Comprando
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
