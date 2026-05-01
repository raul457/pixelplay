import { useQuery } from '@tanstack/react-query'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, ShoppingBag, Users, DollarSign, BarChart3, Star } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts'
import { dashboardService } from '@/services/dashboard'
import { AnimatedCounter } from '@/components/common/AnimatedCounter'
import { formatPrice, formatDate } from '@/lib/utils'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@pixel-arena/shared'

function KPICard({ title, value, growth, prefix = '', suffix = '', icon: Icon, color }: any) {
  const isPositive = growth >= 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(growth)}%
        </span>
      </div>
      <p className="text-gray-400 text-sm mb-1">{title}</p>
      <p className="font-mono font-bold text-2xl text-white">
        {prefix}<AnimatedCounter value={value} start suffix={suffix} />
      </p>
      <p className="text-xs text-gray-500 mt-1">vs. mês anterior</p>
    </motion.div>
  )
}

export function AdminDashboard() {
  const { data: kpis, isLoading: kpisLoading } = useQuery({
    queryKey: ['dashboard-kpis'],
    queryFn: dashboardService.kpis,
    refetchInterval: 30000,
  })

  const { data: revenue } = useQuery({
    queryKey: ['dashboard-revenue'],
    queryFn: () => dashboardService.revenue(30),
    refetchInterval: 60000,
  })

  const { data: topProducts } = useQuery({
    queryKey: ['dashboard-top-products'],
    queryFn: dashboardService.topProducts,
  })

  const { data: activity } = useQuery({
    queryKey: ['dashboard-activity'],
    queryFn: dashboardService.activity,
    refetchInterval: 15000,
  })

  const { data: ordersByStatus } = useQuery({
    queryKey: ['dashboard-orders-by-status'],
    queryFn: dashboardService.ordersByStatus,
  })

  const pieData = ordersByStatus?.map((item) => ({
    name: ORDER_STATUS_LABELS[item.status] ?? item.status,
    value: item.count,
    color: ORDER_STATUS_COLORS[item.status] ?? '#666',
  })) ?? []

  return (
    <>
      <Helmet><title>Dashboard — PixelArena Admin</title></Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-body font-bold text-2xl text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm">Visão geral dos últimos 30 dias</p>
        </div>

        {/* KPIs */}
        {kpisLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="glass rounded-xl p-6 h-36 animate-pulse" />
            ))}
          </div>
        ) : kpis && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
            <KPICard title="Receita" value={Math.round(kpis.totalRevenue)} prefix="R$ " growth={kpis.revenueGrowth} icon={DollarSign} color="#FF6B35" />
            <KPICard title="Pedidos" value={kpis.totalOrders} growth={kpis.ordersGrowth} icon={ShoppingBag} color="#00D9FF" />
            <KPICard title="Ticket Médio" value={Math.round(kpis.avgTicket)} prefix="R$ " growth={kpis.ticketGrowth} icon={BarChart3} color="#8B5CF6" />
            <KPICard title="Conversão" value={kpis.conversionRate} suffix="%" growth={kpis.conversionGrowth} icon={TrendingUp} color="#10B981" />
            <KPICard title="Novos Clientes" value={kpis.newCustomers} growth={kpis.customersGrowth} icon={Users} color="#F59E0B" />
          </div>
        )}

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Revenue chart */}
          <div className="xl:col-span-2 glass rounded-xl p-6">
            <h2 className="font-bold text-white mb-4">Receita — Últimos 30 dias</h2>
            {revenue && (
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={revenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E1E3F" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#6B7280', fontSize: 11 }}
                    tickFormatter={(v) => v.slice(5)}
                  />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#12122A', border: '1px solid #1E1E3F', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                    formatter={(v: number) => [formatPrice(v), 'Receita']}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#FF6B35" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="orders" stroke="#00D9FF" strokeWidth={1.5} dot={false} yAxisId={1} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Status pie */}
          <div className="glass rounded-xl p-6">
            <h2 className="font-bold text-white mb-4">Pedidos por Status</h2>
            {pieData.length > 0 && (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#12122A', border: '1px solid #1E1E3F', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="space-y-1 mt-2">
              {pieData.slice(0, 4).map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-400 flex-1">{item.name}</span>
                  <span className="text-white font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Top products */}
          {topProducts && (
            <div className="glass rounded-xl p-6">
              <h2 className="font-bold text-white mb-4">Top Produtos</h2>
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <span className="w-5 h-5 text-arcade-orange font-bold text-xs flex items-center justify-center">{i + 1}</span>
                    {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded object-cover" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{p.name}</p>
                      <p className="text-gray-400 text-xs">{p.sold} vendidos</p>
                    </div>
                    <p className="price text-sm">{formatPrice(p.revenue)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activity feed */}
          {activity && (
            <div className="glass rounded-xl p-6">
              <h2 className="font-bold text-white mb-4">Atividade Recente</h2>
              <div className="space-y-3">
                {activity.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      item.type === 'ORDER' ? 'bg-arcade-orange/20' :
                      item.type === 'REVIEW' ? 'bg-yellow-400/20' :
                      'bg-arcade-cyan/20'
                    }`}>
                      {item.type === 'ORDER' ? <ShoppingBag className="w-3 h-3 text-arcade-orange" /> :
                       item.type === 'REVIEW' ? <Star className="w-3 h-3 text-yellow-400" /> :
                       <Users className="w-3 h-3 text-arcade-cyan" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-200 text-sm">{item.message}</p>
                      <p className="text-gray-500 text-xs">{formatDate(item.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
