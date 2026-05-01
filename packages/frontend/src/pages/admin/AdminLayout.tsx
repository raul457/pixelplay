import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, ShoppingBag, Users, Tag, Image,
  Settings, Menu, X, Gamepad2, LogOut, ChevronRight, Activity
} from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { cn } from '@/lib/utils'

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/produtos', label: 'Produtos', icon: Package },
  { to: '/admin/pedidos', label: 'Pedidos', icon: ShoppingBag },
  { to: '/admin/clientes', label: 'Clientes', icon: Users },
  { to: '/admin/cupons', label: 'Cupons', icon: Tag },
  { to: '/admin/banners', label: 'Banners', icon: Image },
  { to: '/admin/auditoria', label: 'Auditoria', icon: Activity },
  { to: '/admin/configuracoes', label: 'Configurações', icon: Settings },
]

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuthStore()

  return (
    <div className="min-h-screen bg-arcade-bg flex">
      {/* Sidebar */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 glass border-r border-arcade-border flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:flex',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Logo */}
        <div className="p-6 border-b border-arcade-border">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-arcade-orange rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-display text-xs text-white">PixelArena</p>
              <p className="text-[10px] text-arcade-cyan">Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors group',
                  isActive
                    ? 'bg-arcade-orange/10 text-arcade-orange border border-arcade-orange/20'
                    : 'text-gray-400 hover:text-white hover:bg-arcade-card'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={cn('w-4 h-4', isActive ? 'text-arcade-orange' : 'text-gray-500 group-hover:text-white')} />
                  {label}
                  {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-arcade-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-gradient-to-br from-arcade-orange to-arcade-cyan rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user?.name.split(' ').map(n => n[0]).join('').slice(0,2)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-gray-500 text-xs truncate">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/" className="flex-1 text-center text-xs text-gray-400 hover:text-white py-1.5 rounded border border-arcade-border hover:border-arcade-orange/50 transition-colors">
              Ver Site
            </Link>
            <button onClick={logout} className="flex-1 text-center text-xs text-gray-400 hover:text-red-400 py-1.5 rounded border border-arcade-border hover:border-red-500/50 transition-colors flex items-center justify-center gap-1">
              <LogOut className="w-3 h-3" /> Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay (mobile) */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="glass border-b border-arcade-border px-4 h-14 flex items-center justify-between lg:px-6 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-400 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block">PixelArena Admin</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" title="Online" />
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
