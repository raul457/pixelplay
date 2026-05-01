import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { Search, Download, ChevronDown } from 'lucide-react'
import { ordersService } from '@/services/orders'
import { formatDate, formatPrice, cn } from '@/lib/utils'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@pixel-arena/shared'
import { useDebounce } from '@/hooks/useDebounce'

const STATUSES = Object.entries(ORDER_STATUS_LABELS)

export function AdminOrders() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [newStatus, setNewStatus] = useState('')
  const [trackingCode, setTrackingCode] = useState('')

  const debouncedSearch = useDebounce(search, 400)
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['admin-orders', debouncedSearch, status, page],
    queryFn: () => ordersService.adminList({ search: debouncedSearch, status: status || undefined, page, limit: 20 }),
  })

  const { data: selectedOrderData } = useQuery({
    queryKey: ['admin-order', selectedOrder],
    queryFn: () => ordersService.adminDetail(selectedOrder!),
    enabled: !!selectedOrder,
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, status, trackingCode }: { id: string; status: string; trackingCode?: string }) =>
      ordersService.updateStatus(id, { status, trackingCode }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] })
      queryClient.invalidateQueries({ queryKey: ['admin-order', selectedOrder] })
    },
  })

  return (
    <>
      <Helmet><title>Pedidos — PixelArena Admin</title></Helmet>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="font-body font-bold text-2xl text-white">Pedidos</h1>
          <a href="/api/orders/export/csv" className="flex items-center gap-2 border border-arcade-border text-gray-300 px-4 py-2 rounded-lg text-sm hover:border-arcade-orange hover:text-white transition-colors">
            <Download className="w-4 h-4" /> Exportar CSV
          </a>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por número, cliente..."
              className="w-full pl-10 pr-4 py-2.5 bg-arcade-card border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange text-sm"
            />
          </div>
          <div className="relative">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="appearance-none pl-4 pr-8 py-2.5 bg-arcade-card border border-arcade-border rounded-lg text-white focus:outline-none focus:border-arcade-orange text-sm cursor-pointer"
            >
              <option value="">Todos os Status</option>
              {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Table */}
        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-arcade-border bg-arcade-card/50">
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Pedido</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Cliente</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Data</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Total</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Status</th>
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Ações</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b border-arcade-border">
                      {Array.from({ length: 6 }).map((_, j) => (
                        <td key={j} className="px-4 py-3"><div className="h-4 bg-arcade-card animate-pulse rounded" /></td>
                      ))}
                    </tr>
                  ))
                ) : data?.data.map((order: any) => (
                  <tr key={order.id} className="border-b border-arcade-border hover:bg-arcade-card/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-arcade-cyan text-xs">{order.orderNumber}</td>
                    <td className="px-4 py-3">
                      <p className="text-white font-semibold">{order.user?.name}</p>
                      <p className="text-gray-500 text-xs">{order.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{formatDate(order.createdAt)}</td>
                    <td className="px-4 py-3 price">{formatPrice(order.total)}</td>
                    <td className="px-4 py-3">
                      <span
                        className="px-2 py-1 rounded text-xs font-semibold"
                        style={{ color: ORDER_STATUS_COLORS[order.status], backgroundColor: `${ORDER_STATUS_COLORS[order.status]}20` }}
                      >
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => { setSelectedOrder(order.id); setNewStatus(order.status) }}
                        className="text-xs text-arcade-orange hover:underline"
                      >
                        Gerenciar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-arcade-border">
              <p className="text-sm text-gray-400">{data.total} pedidos</p>
              <div className="flex gap-2">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 border border-arcade-border rounded text-sm text-gray-400 hover:border-arcade-orange disabled:opacity-40 transition-colors">Anterior</button>
                <span className="px-3 py-1 text-sm text-white">{page}/{data.totalPages}</span>
                <button onClick={() => setPage(p => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages} className="px-3 py-1 border border-arcade-border rounded text-sm text-gray-400 hover:border-arcade-orange disabled:opacity-40 transition-colors">Próxima</button>
              </div>
            </div>
          )}
        </div>

        {/* Order detail panel */}
        {selectedOrder && selectedOrderData && (
          <div className="fixed inset-y-0 right-0 w-full max-w-md glass border-l border-arcade-border z-50 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-white">#{selectedOrderData.orderNumber}</h2>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Cliente</p>
                <p className="text-white">{selectedOrderData.user?.name}</p>
                <p className="text-gray-400 text-sm">{selectedOrderData.user?.email}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Itens</p>
                {selectedOrderData.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between text-sm py-1">
                    <span className="text-gray-300">{item.product?.name} × {item.quantity}</span>
                    <span className="price">{formatPrice(item.totalPrice)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-arcade-border pt-3 space-y-1 text-sm">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>{formatPrice(selectedOrderData.subtotal)}</span></div>
                <div className="flex justify-between text-gray-400"><span>Frete</span><span>{formatPrice(selectedOrderData.shippingCost)}</span></div>
                <div className="flex justify-between text-white font-bold"><span>Total</span><span className="price">{formatPrice(selectedOrderData.total)}</span></div>
              </div>

              {/* Update status */}
              <div className="border-t border-arcade-border pt-4">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Atualizar Status</p>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-arcade-bg border border-arcade-border rounded-lg text-white text-sm mb-2 focus:outline-none focus:border-arcade-orange"
                >
                  {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                {newStatus === 'SHIPPED' && (
                  <input
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="Código de rastreio"
                    className="w-full px-3 py-2 bg-arcade-bg border border-arcade-border rounded-lg text-white text-sm mb-2 focus:outline-none focus:border-arcade-orange"
                  />
                )}
                <button
                  onClick={() => updateMutation.mutate({ id: selectedOrder, status: newStatus, trackingCode })}
                  disabled={updateMutation.isPending}
                  className="w-full bg-arcade-orange text-white py-2 rounded-lg text-sm font-bold hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  {updateMutation.isPending ? 'Salvando...' : 'Atualizar Status'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
