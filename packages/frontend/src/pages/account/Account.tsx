import { useQuery } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Package, User, MapPin, ShoppingBag } from 'lucide-react'
import { ordersService } from '@/services/orders'
import { useAuthStore } from '@/store/auth.store'
import { formatDate, formatPrice } from '@/lib/utils'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@pixel-arena/shared'

export function Account() {
  const { user } = useAuthStore()
  const { data: orders, isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: ordersService.myOrders,
  })

  return (
    <>
      <Helmet><title>Minha Conta — PixelArena</title></Helmet>
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="font-body font-bold text-3xl text-white">Minha Conta</h1>
            <p className="text-gray-400">Bem-vindo, {user?.name.split(' ')[0]}!</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="space-y-3">
              {[
                { to: '/conta', label: 'Visão Geral', icon: User },
                { to: '/conta/pedidos', label: 'Meus Pedidos', icon: Package },
                { to: '/conta/enderecos', label: 'Endereços', icon: MapPin },
              ].map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center gap-3 p-3 glass rounded-xl text-gray-300 hover:text-white hover:border-arcade-orange/30 transition-colors"
                >
                  <Icon className="w-4 h-4 text-arcade-orange" />
                  {label}
                </Link>
              ))}
            </div>

            {/* Main */}
            <div className="lg:col-span-3 space-y-6">
              {/* Profile card */}
              <div className="glass rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-arcade-orange to-arcade-cyan rounded-full flex items-center justify-center font-display text-white text-lg">
                    {user?.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-xl">{user?.name}</h2>
                    <p className="text-gray-400 text-sm">{user?.email}</p>
                    <div className="flex gap-2 mt-1">
                      {user?.tags.map((tag) => (
                        <span key={tag} className="retro-badge text-[10px] bg-arcade-orange/10 text-arcade-orange border border-arcade-orange/30">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent orders */}
              <div className="glass rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-arcade-orange" />
                    Pedidos Recentes
                  </h3>
                  <Link to="/conta/pedidos" className="text-arcade-orange text-sm hover:underline">Ver todos</Link>
                </div>

                {isLoading ? (
                  <div className="space-y-3">
                    {[1,2,3].map(i => <div key={i} className="h-16 bg-arcade-card animate-pulse rounded-lg" />)}
                  </div>
                ) : orders?.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">Nenhum pedido ainda. <Link to="/catalogo" className="text-arcade-orange hover:underline">Comprar agora!</Link></p>
                ) : (
                  <div className="space-y-3">
                    {orders?.slice(0, 5).map((order) => (
                      <Link
                        key={order.id}
                        to={`/conta/pedidos/${order.id}`}
                        className="flex items-center justify-between p-4 bg-arcade-card rounded-xl hover:border hover:border-arcade-orange/30 transition-colors"
                      >
                        <div>
                          <p className="font-semibold text-white text-sm">#{order.orderNumber}</p>
                          <p className="text-gray-400 text-xs">{formatDate(order.createdAt)}</p>
                        </div>
                        <div className="text-right">
                          <p className="price text-sm">{formatPrice(order.total)}</p>
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded"
                            style={{ color: ORDER_STATUS_COLORS[order.status], backgroundColor: `${ORDER_STATUS_COLORS[order.status]}20` }}
                          >
                            {ORDER_STATUS_LABELS[order.status]}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
