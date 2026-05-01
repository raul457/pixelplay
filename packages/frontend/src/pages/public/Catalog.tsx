import { useState, useCallback, useEffect, useRef } from 'react'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductGridSkeleton } from '@/components/product/ProductSkeleton'
import { productsService } from '@/services/products'
import { api } from '@/services/api'
import { useDebounce } from '@/hooks/useDebounce'
import type { Category, PaginatedProducts } from '@pixel-arena/shared'
import { SORT_LABELS } from '@pixel-arena/shared'
import { cn } from '@/lib/utils'

const SORT_OPTIONS = Object.entries(SORT_LABELS)

export function Catalog() {
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState<string>()
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)
  const loaderRef = useRef<HTMLDivElement>(null)

  const debouncedSearch = useDebounce(search, 400)

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get<Category[]>('/categories').then((r) => r.data),
  })

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ['products', 'catalog', debouncedSearch, categoryId, sortBy],
    queryFn: ({ pageParam = 1 }) =>
      productsService.list({ search: debouncedSearch, categoryId, sortBy: sortBy as any, page: pageParam, limit: 12 }),
    getNextPageParam: (last: PaginatedProducts) =>
      last.page < last.totalPages ? last.page + 1 : undefined,
    initialPageParam: 1,
  })

  const products = data?.pages.flatMap((p) => p.data) ?? []
  const total = data?.pages[0]?.total ?? 0

  // Infinite scroll
  useEffect(() => {
    if (!loaderRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) fetchNextPage() },
      { threshold: 0.1 }
    )
    observer.observe(loaderRef.current)
    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  function clearFilters() {
    setSearch('')
    setCategoryId(undefined)
    setSortBy('newest')
  }

  const hasFilters = search || categoryId || sortBy !== 'newest'

  return (
    <>
      <Helmet>
        <title>Catálogo — PixelArena</title>
        <meta name="description" content="Catálogo completo de fliperamas bartop artesanais. Bartop Clássico, Cocktail Table e Pedestal Full Size." />
      </Helmet>

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <span className="font-display text-xs text-arcade-cyan tracking-widest mb-2 block">NOSSOS PRODUTOS</span>
            <h1 className="font-body font-bold text-3xl md:text-4xl text-white">
              Catálogo <span className="text-gradient-orange">Completo</span>
            </h1>
            <p className="text-gray-400 mt-2">{total} máquinas disponíveis</p>
          </div>

          {/* Filters bar */}
          <div className="flex flex-col md:flex-row gap-3 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar máquinas..."
                className="w-full pl-10 pr-4 py-3 bg-arcade-card border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange transition-colors"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-3 bg-arcade-card border border-arcade-border rounded-lg text-white focus:outline-none focus:border-arcade-orange transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 rounded-lg border transition-colors font-semibold text-sm',
                showFilters
                  ? 'border-arcade-orange text-arcade-orange bg-arcade-orange/10'
                  : 'border-arcade-border text-gray-300 hover:border-arcade-orange hover:text-arcade-orange'
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </button>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-4 py-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-3 h-3" />
                Limpar
              </button>
            )}
          </div>

          {/* Category chips */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <div className="glass p-4 rounded-xl">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Categoria</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setCategoryId(undefined)}
                    className={cn(
                      'px-4 py-2 rounded-full text-sm font-semibold border transition-colors',
                      !categoryId
                        ? 'border-arcade-orange bg-arcade-orange/10 text-arcade-orange'
                        : 'border-arcade-border text-gray-300 hover:border-arcade-orange/50'
                    )}
                  >
                    Todos
                  </button>
                  {categories?.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setCategoryId(cat.id)}
                      className={cn(
                        'px-4 py-2 rounded-full text-sm font-semibold border transition-colors',
                        categoryId === cat.id
                          ? 'border-arcade-orange bg-arcade-orange/10 text-arcade-orange'
                          : 'border-arcade-border text-gray-300 hover:border-arcade-orange/50'
                      )}
                    >
                      {cat.name} ({cat.productCount})
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Grid */}
          {isLoading ? (
            <ProductGridSkeleton />
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg mb-4">Nenhum produto encontrado</p>
              <button onClick={clearFilters} className="text-arcade-orange hover:underline">
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Infinite scroll loader */}
          <div ref={loaderRef} className="py-8 flex justify-center">
            {isFetchingNextPage && (
              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-5 h-5 border-2 border-arcade-orange border-t-transparent rounded-full animate-spin" />
                Carregando mais...
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
