import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { Search } from 'lucide-react'
import { api } from '@/services/api'
import { formatDate } from '@/lib/utils'
import { useDebounce } from '@/hooks/useDebounce'

const TAG_COLORS: Record<string, string> = {
  VIP: 'text-yellow-400 bg-yellow-400/10',
  RECURRENT: 'text-arcade-cyan bg-arcade-cyan/10',
  INACTIVE: 'text-gray-400 bg-gray-400/10',
  NEW: 'text-green-400 bg-green-400/10',
}

export function AdminCustomers() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const debouncedSearch = useDebounce(search, 400)

  const { data, isLoading } = useQuery({
    queryKey: ['admin-customers', debouncedSearch, page],
    queryFn: () => api.get('/users', { params: { search: debouncedSearch, page, limit: 20 } }).then(r => r.data),
  })

  return (
    <>
      <Helmet><title>Clientes — PixelArena Admin</title></Helmet>
      <div className="space-y-6">
        <h1 className="font-body font-bold text-2xl text-white">Clientes</h1>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar clientes..."
            className="w-full pl-10 pr-4 py-2.5 bg-arcade-card border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange text-sm"
          />
        </div>

        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-arcade-border bg-arcade-card/50">
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Cliente</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Tags</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Pedidos</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Desde</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b border-arcade-border">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <td key={j} className="px-4 py-3"><div className="h-4 bg-arcade-card animate-pulse rounded" /></td>
                      ))}
                    </tr>
                  ))
                ) : data?.data.map((customer: any) => (
                  <tr key={customer.id} className="border-b border-arcade-border hover:bg-arcade-card/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-arcade-orange to-arcade-cyan rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {customer.name.split(' ').map((n: string) => n[0]).join('').slice(0,2)}
                        </div>
                        <div>
                          <p className="text-white font-semibold">{customer.name}</p>
                          <p className="text-gray-500 text-xs">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {customer.tags.map((tag: string) => (
                          <span key={tag} className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TAG_COLORS[tag] ?? 'text-gray-400 bg-gray-400/10'}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-300">{customer._count?.orders ?? 0}</td>
                    <td className="px-4 py-3 text-gray-400">{formatDate(customer.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${customer.active ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                        {customer.active ? 'ATIVO' : 'INATIVO'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-arcade-border">
              <p className="text-sm text-gray-400">{data.total} clientes</p>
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
