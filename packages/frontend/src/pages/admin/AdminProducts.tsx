import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { Plus, Search, Edit, Trash2, Star, Package } from 'lucide-react'
import { productsService } from '@/services/products'
import { formatPrice, formatDate } from '@/lib/utils'
import { useDebounce } from '@/hooks/useDebounce'

export function AdminProducts() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounce(search, 400)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products', debouncedSearch, page],
    queryFn: () => productsService.list({ search: debouncedSearch, page, limit: 20 }),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => productsService.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-products'] }),
  })

  return (
    <>
      <Helmet><title>Produtos — PixelArena Admin</title></Helmet>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-body font-bold text-2xl text-white">Produtos</h1>
          <button className="flex items-center gap-2 bg-arcade-orange text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-orange-600 transition-colors">
            <Plus className="w-4 h-4" /> Novo Produto
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar produtos..."
            className="w-full pl-10 pr-4 py-2.5 bg-arcade-card border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange text-sm"
          />
        </div>

        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-arcade-border bg-arcade-card/50">
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Produto</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">SKU</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Preço</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Estoque</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Rating</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Status</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i} className="border-b border-arcade-border">
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="px-4 py-3"><div className="h-4 bg-arcade-card animate-pulse rounded" /></td>
                      ))}
                    </tr>
                  ))
                ) : data?.data.map((product) => (
                  <tr key={product.id} className="border-b border-arcade-border hover:bg-arcade-card/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.images[0] && (
                          <img src={product.images[0].url} alt={product.name} className="w-10 h-10 rounded object-cover" />
                        )}
                        <div>
                          <p className="text-white font-semibold">{product.name}</p>
                          <p className="text-gray-500 text-xs">{product.category?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-400 text-xs">{product.sku}</td>
                    <td className="px-4 py-3 price">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-bold ${product.stock <= 3 ? 'text-red-400' : product.stock <= 10 ? 'text-yellow-400' : 'text-green-400'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-gray-300 text-xs">{Number(product.avgRating).toFixed(1)} ({product.reviewCount})</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {product.featured && <span className="px-1.5 py-0.5 bg-arcade-orange/10 text-arcade-orange text-[10px] rounded font-bold">DEST</span>}
                        <span className={`px-1.5 py-0.5 text-[10px] rounded font-bold ${product.active ? 'bg-green-600/10 text-green-400' : 'bg-red-600/10 text-red-400'}`}>
                          {product.active ? 'ATIVO' : 'INATIVO'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="text-arcade-cyan hover:text-white transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => confirm('Remover produto?') && deleteMutation.mutate(product.id)}
                          className="text-gray-400 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-arcade-border">
              <p className="text-sm text-gray-400">{data.total} produtos</p>
              <div className="flex gap-2">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 border border-arcade-border rounded text-sm text-gray-400 hover:border-arcade-orange disabled:opacity-40 transition-colors">Anterior</button>
                <span className="px-3 py-1 text-sm text-white">{page}/{data.totalPages}</span>
                <button onClick={() => setPage(p => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages} className="px-3 py-1 border border-arcade-border rounded text-sm text-gray-400 hover:border-arcade-orange disabled:opacity-40 transition-colors">Próxima</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
