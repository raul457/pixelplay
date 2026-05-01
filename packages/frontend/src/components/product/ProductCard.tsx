import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ShoppingCart } from 'lucide-react'
import type { Product } from '@pixel-arena/shared'
import { useCartStore } from '@/store/cart.store'
import { useUIStore } from '@/store/ui.store'
import { formatPrice, cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const [tiltStyle, setTiltStyle] = useState({})
  const { addItem, openCart } = useCartStore()
  const { addToast } = useUIStore()

  const primaryImage = product.images[0]?.url
  const secondaryImage = product.images[1]?.url

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12
    setTiltStyle({ transform: `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) translateZ(10px)` })
  }

  function handleMouseLeave() {
    setHovered(false)
    setTiltStyle({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)' })
  }

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      productId: product.id,
      product: { id: product.id, name: product.name, slug: product.slug, price: product.price, stock: product.stock, images: product.images },
      quantity: 1,
      unitPrice: Number(product.price),
    })
    addToast({ type: 'success', title: 'Adicionado ao carrinho!', description: product.name })
    openCart()
  }

  const discount = product.comparePrice
    ? Math.round((1 - Number(product.price) / Number(product.comparePrice)) * 100)
    : 0

  return (
    <motion.div
      className={cn('group relative', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...tiltStyle, transition: hovered ? 'none' : 'transform 0.3s ease' }}
    >
      <Link to={`/produto/${product.slug}`}>
        <div className="relative overflow-hidden rounded-xl bg-arcade-card border border-arcade-border hover:border-arcade-orange/50 transition-all duration-300 hover:shadow-lg hover:shadow-arcade-orange/10">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden">
            {primaryImage && (
              <img
                src={primaryImage}
                alt={product.name}
                className={cn(
                  'w-full h-full object-cover transition-all duration-500 scanlines',
                  hovered && secondaryImage ? 'opacity-0' : 'opacity-100'
                )}
                loading="lazy"
              />
            )}
            {secondaryImage && (
              <img
                src={secondaryImage}
                alt={`${product.name} - ângulo 2`}
                className={cn(
                  'absolute inset-0 w-full h-full object-cover transition-all duration-500',
                  hovered ? 'opacity-100' : 'opacity-0'
                )}
                loading="lazy"
              />
            )}

            {/* Overlay */}
            <div className={cn(
              'absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300',
              hovered ? 'opacity-100' : 'opacity-0'
            )} />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1">
              {product.featured && (
                <span className="retro-badge bg-arcade-orange text-white text-[10px]">Destaque</span>
              )}
              {discount > 0 && (
                <span className="retro-badge bg-green-600 text-white text-[10px]">-{discount}%</span>
              )}
            </div>

            {/* Stock */}
            {product.stock <= 3 && product.stock > 0 && (
              <span className="absolute top-3 right-3 retro-badge bg-yellow-600/90 text-white text-[10px]">
                Últimas {product.stock}
              </span>
            )}

            {/* Add to cart button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 20 }}
              onClick={handleAddToCart}
              className="absolute bottom-3 left-3 right-3 bg-arcade-orange text-white py-2 rounded font-semibold text-sm flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Adicionar ao Carrinho
            </motion.button>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-xs text-arcade-cyan font-semibold uppercase tracking-wide mb-1">
              {product.category?.name}
            </p>
            <h3 className="font-body font-bold text-white text-sm leading-tight mb-2 group-hover:text-arcade-orange transition-colors line-clamp-2">
              {product.name}
            </h3>

            {/* Rating */}
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-1 mb-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={cn(
                        'w-3 h-3',
                        star <= Math.round(Number(product.avgRating))
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-600'
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-400">({product.reviewCount})</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="price text-lg">{formatPrice(product.price)}</span>
              {product.comparePrice && (
                <span className="text-xs text-gray-500 line-through">{formatPrice(product.comparePrice)}</span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              em até 12x de {formatPrice(Number(product.price) / 12)}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
