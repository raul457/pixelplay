import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ShoppingCart, Truck, Shield, ArrowLeft, ZoomIn, X, ChevronLeft, ChevronRight, Package } from 'lucide-react'
import { productsService } from '@/services/products'
import { shippingService } from '@/services/shipping'
import { useCartStore } from '@/store/cart.store'
import { useUIStore } from '@/store/ui.store'
import { formatPrice } from '@/lib/utils'
import { useDebounce } from '@/hooks/useDebounce'
import { cn } from '@/lib/utils'
import { useState as useS } from 'react'

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [selectedImage, setSelectedImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [cep, setCep] = useState('')
  const [ledColor, setLedColor] = useState('#FF6B35')
  const debouncedCep = useDebounce(cep.replace(/\D/g, ''), 600)

  const { addItem, openCart } = useCartStore()
  const { addToast } = useUIStore()

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', slug],
    queryFn: () => productsService.getBySlug(slug!),
    enabled: !!slug,
  })

  const { data: shipping, isLoading: loadingShipping } = useQuery({
    queryKey: ['shipping', debouncedCep],
    queryFn: () => shippingService.calculate(debouncedCep),
    enabled: debouncedCep.length === 8,
  })

  if (isLoading) {
    return (
      <div className="pt-24 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-[4/3] bg-arcade-card animate-pulse rounded-xl" />
            <div className="flex gap-2">
              {[1,2,3].map(i => <div key={i} className="w-20 h-16 bg-arcade-card animate-pulse rounded" />)}
            </div>
          </div>
          <div className="space-y-4">
            {[1,2,3,4,5].map(i => <div key={i} className="h-6 bg-arcade-card animate-pulse rounded" style={{ width: `${[80,60,40,90,50][i-1]}%` }} />)}
          </div>
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="pt-24 container mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 text-xl mb-4">Produto não encontrado</p>
        <Link to="/catalogo" className="text-arcade-orange hover:underline">Voltar ao catálogo</Link>
      </div>
    )
  }

  function handleAddToCart() {
    addItem({
      id: product!.id,
      productId: product!.id,
      product: { id: product!.id, name: product!.name, slug: product!.slug, price: product!.price, stock: product!.stock, images: product!.images },
      quantity,
      unitPrice: Number(product!.price),
    })
    addToast({ type: 'success', title: 'Adicionado!', description: `${product!.name} (x${quantity})` })
    openCart()
  }

  const discount = product.comparePrice
    ? Math.round((1 - Number(product.price) / Number(product.comparePrice)) * 100)
    : 0

  const ledColors = ['#FF6B35', '#00D9FF', '#FF0066', '#00FF88', '#FFFF00', '#FFFFFF']

  return (
    <>
      <Helmet>
        <title>{product.name} — PixelArena</title>
        <meta name="description" content={product.shortDescription} />
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={product.shortDescription} />
        <meta property="og:image" content={product.images[0]?.url} />
      </Helmet>

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/catalogo" className="hover:text-white transition-colors">Catálogo</Link>
            <span>/</span>
            <span className="text-arcade-orange truncate">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Gallery */}
            <div>
              <div
                className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-zoom-in group scanlines border border-arcade-border"
                onClick={() => setLightboxOpen(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={product.images[selectedImage]?.url}
                    alt={product.images[selectedImage]?.alt}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                {product.featured && (
                  <span className="absolute top-4 left-4 retro-badge bg-arcade-orange text-white text-[10px]">Destaque</span>
                )}
                {discount > 0 && (
                  <span className="absolute top-4 right-4 retro-badge bg-green-600 text-white text-[10px]">-{discount}%</span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {product.images.map((img, i) => (
                    <button
                      key={img.id}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        'w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors',
                        i === selectedImage ? 'border-arcade-orange' : 'border-arcade-border hover:border-arcade-orange/50'
                      )}
                    >
                      <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <p className="text-sm text-arcade-cyan font-semibold uppercase tracking-wide mb-2">
                {product.category?.name}
              </p>
              <h1 className="font-body font-bold text-2xl md:text-3xl text-white mb-3">{product.name}</h1>

              {/* Rating */}
              {product.reviewCount > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className={cn('w-4 h-4', s <= Math.round(Number(product.avgRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600')} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-400">({product.reviewCount} avaliações)</span>
                  <span className="text-sm text-yellow-400">{Number(product.avgRating).toFixed(1)}</span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-2">
                <span className="price text-4xl">{formatPrice(product.price)}</span>
                {product.comparePrice && (
                  <span className="text-gray-500 text-lg line-through">{formatPrice(product.comparePrice)}</span>
                )}
              </div>
              <p className="text-sm text-gray-400 mb-6">
                ou até <strong className="text-white">12x de {formatPrice(Number(product.price) / 12)}</strong> sem juros no cartão
              </p>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">{product.shortDescription}</p>

              {/* LED Configurator */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-300 mb-2">Cor do LED</p>
                <div className="flex items-center gap-2">
                  {ledColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setLedColor(color)}
                      className={cn(
                        'w-8 h-8 rounded-full border-2 transition-transform hover:scale-110',
                        ledColor === color ? 'border-white scale-110' : 'border-transparent'
                      )}
                      style={{ backgroundColor: color, boxShadow: ledColor === color ? `0 0 8px ${color}` : 'none' }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center border border-arcade-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-gray-400 hover:text-white hover:bg-arcade-card transition-colors"
                  >
                    −
                  </button>
                  <span className="px-4 py-3 text-white font-bold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-3 text-gray-400 hover:text-white hover:bg-arcade-card transition-colors"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 btn-led flex items-center justify-center gap-2 bg-arcade-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {product.stock === 0 ? 'Esgotado' : 'Adicionar ao Carrinho'}
                </button>
              </div>

              {/* Stock warning */}
              {product.stock > 0 && product.stock <= 5 && (
                <div className="flex items-center gap-2 text-yellow-400 text-sm mb-4">
                  <Package className="w-4 h-4" />
                  <span>Apenas {product.stock} unidade(s) em estoque!</span>
                </div>
              )}

              {/* Shipping Calculator */}
              <div className="glass p-4 rounded-xl mb-6">
                <p className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-arcade-orange" />
                  Calcular Frete
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={cep}
                    onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))}
                    placeholder="00000-000"
                    maxLength={8}
                    className="flex-1 px-3 py-2 bg-arcade-bg border border-arcade-border rounded text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange text-sm"
                  />
                </div>
                {loadingShipping && <p className="text-gray-400 text-xs mt-2">Calculando...</p>}
                {shipping?.options && (
                  <div className="mt-3 space-y-2">
                    {shipping.options.map((opt) => (
                      <div key={opt.id} className="flex justify-between text-sm">
                        <span className="text-gray-300">{opt.name} ({opt.estimatedDays} dias)</span>
                        <span className="text-arcade-cyan font-bold">{formatPrice(opt.price)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Shield className="w-3 h-3 text-arcade-orange" /> 1 ano de garantia</span>
                <span className="flex items-center gap-1"><Truck className="w-3 h-3 text-arcade-orange" /> Frete segurado</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-16">
            <h2 className="font-body font-bold text-2xl text-white mb-6 pb-4 border-b border-arcade-border">
              Descrição Completa
            </h2>
            <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed whitespace-pre-line">
              {product.description}
            </div>
          </div>

          {/* Reviews */}
          {(product as any).reviews?.length > 0 && (
            <div className="mt-16">
              <h2 className="font-body font-bold text-2xl text-white mb-6 pb-4 border-b border-arcade-border">
                Avaliações ({product.reviewCount})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(product as any).reviews.map((review: any) => (
                  <div key={review.id} className="glass p-5 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-white">{review.user.name}</span>
                      <div className="flex">
                        {[1,2,3,4,5].map((s) => (
                          <Star key={s} className={cn('w-3 h-3', s <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600')} />
                        ))}
                      </div>
                    </div>
                    <p className="font-semibold text-sm text-gray-200 mb-1">{review.title}</p>
                    <p className="text-gray-400 text-sm">{review.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button className="absolute top-4 right-4 text-white p-2 hover:text-arcade-orange">
              <X className="w-6 h-6" />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:text-arcade-orange"
              onClick={(e) => { e.stopPropagation(); setSelectedImage((i) => (i - 1 + product.images.length) % product.images.length) }}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <img
              src={product.images[selectedImage]?.url}
              alt={product.images[selectedImage]?.alt}
              className="max-h-[90vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:text-arcade-orange"
              onClick={(e) => { e.stopPropagation(); setSelectedImage((i) => (i + 1) % product.images.length) }}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
