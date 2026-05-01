import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@pixel-arena/shared'

interface LocalCart {
  items: (CartItem & { unitPrice: number })[]
  isOpen: boolean
  shippingCost: number
  couponCode?: string
  couponDiscount: number
}

interface CartActions {
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  addItem: (item: CartItem & { unitPrice: number }) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  setShipping: (cost: number) => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  getSubtotal: () => number
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<LocalCart & CartActions>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      shippingCost: 0,
      couponDiscount: 0,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId && i.variantId === item.variantId
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId && i.variantId === item.variantId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            }
          }
          return { items: [...state.items, item] }
        }),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),

      clearCart: () => set({ items: [], couponCode: undefined, couponDiscount: 0 }),

      setShipping: (shippingCost) => set({ shippingCost }),

      applyCoupon: (code, discount) => set({ couponCode: code, couponDiscount: discount }),

      removeCoupon: () => set({ couponCode: undefined, couponDiscount: 0 }),

      getSubtotal: () =>
        get().items.reduce((s, i) => s + i.unitPrice * i.quantity, 0),

      getTotal: () => {
        const { shippingCost, couponDiscount } = get()
        return get().getSubtotal() + shippingCost - couponDiscount
      },

      getItemCount: () =>
        get().items.reduce((s, i) => s + i.quantity, 0),
    }),
    {
      name: 'pixel-arena-cart',
      partialize: (state) => ({ items: state.items, couponCode: state.couponCode, couponDiscount: state.couponDiscount }),
    }
  )
)
