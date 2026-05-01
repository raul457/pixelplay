import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X, User, LogOut, LayoutDashboard, Gamepad2 } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import { useCartStore } from '@/store/cart.store'
import { GlitchText } from '../common/GlitchText'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isAuthenticated, isAdmin, user, logout } = useAuthStore()
  const { getItemCount, openCart } = useCartStore()
  const navigate = useNavigate()
  const count = getItemCount()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'glass shadow-lg shadow-black/50' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-arcade-orange flex items-center justify-center neon-border-orange">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-sm text-white group-hover:text-arcade-orange transition-colors">
              <GlitchText text="PixelArena" />
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'font-body font-semibold text-sm uppercase tracking-wide transition-colors relative group',
                    isActive ? 'text-arcade-orange' : 'text-gray-300 hover:text-white'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-1 left-0 h-0.5 bg-arcade-orange transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 text-gray-300 hover:text-arcade-orange transition-colors"
              aria-label="Carrinho"
            >
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-arcade-orange text-white text-xs font-bold rounded-full flex items-center justify-center"
                >
                  {count}
                </motion.span>
              )}
            </button>

            {/* User menu */}
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1 text-xs font-semibold text-arcade-cyan hover:text-white transition-colors px-2 py-1 border border-arcade-cyan/30 rounded"
                  >
                    <LayoutDashboard className="w-3 h-3" />
                    Admin
                  </Link>
                )}
                <Link
                  to="/conta"
                  className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden lg:inline">{user?.name.split(' ')[0]}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                  aria-label="Sair"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                >
                  Entrar
                </Link>
                <Link
                  to="/registro"
                  className="btn-led text-sm font-semibold bg-arcade-orange text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
                >
                  Cadastrar
                </Link>
              </div>
            )}

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass border-t border-arcade-orange/20 overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'font-body font-semibold uppercase tracking-wide py-2 px-3 rounded transition-colors',
                      isActive ? 'text-arcade-orange bg-arcade-orange/10' : 'text-gray-300'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="border-t border-arcade-border pt-3 flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Link to="/conta" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-gray-300 py-2">
                      <User className="w-4 h-4" /> Minha Conta
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-arcade-cyan py-2">
                        <LayoutDashboard className="w-4 h-4" /> Painel Admin
                      </Link>
                    )}
                    <button onClick={() => { handleLogout(); setMobileOpen(false) }} className="flex items-center gap-2 text-red-400 py-2">
                      <LogOut className="w-4 h-4" /> Sair
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="text-gray-300 py-2">Entrar</Link>
                    <Link to="/registro" onClick={() => setMobileOpen(false)} className="bg-arcade-orange text-white py-2 px-4 rounded text-center font-semibold">Cadastrar</Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
