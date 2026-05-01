import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { CartDrawer } from './components/cart/CartDrawer'
import { PageTransition } from './components/common/PageTransition'
import { useAuthStore } from './store/auth.store'

// Public pages
import { Home } from './pages/public/Home'
import { Catalog } from './pages/public/Catalog'
import { ProductDetail } from './pages/public/ProductDetail'
import { About } from './pages/public/About'
import { Contact } from './pages/public/Contact'

// Auth pages
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'

// Account
import { Account } from './pages/account/Account'

// Checkout
import { Checkout } from './pages/checkout/Checkout'

// Admin (lazy loaded)
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout').then(m => ({ default: m.AdminLayout })))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })))
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts').then(m => ({ default: m.AdminProducts })))
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders').then(m => ({ default: m.AdminOrders })))
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers').then(m => ({ default: m.AdminCustomers })))

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAdmin } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/" replace />
  return <>{children}</>
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <CartDrawer />
      <main className="min-h-screen">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </>
  )
}

function AdminSuspense() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-arcade-bg flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-400">
          <div className="w-6 h-6 border-2 border-arcade-orange border-t-transparent rounded-full animate-spin" />
          Carregando painel...
        </div>
      </div>
    }>
      <AdminLayout />
    </Suspense>
  )
}

export function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/catalogo" element={<PublicLayout><Catalog /></PublicLayout>} />
      <Route path="/produto/:slug" element={<PublicLayout><ProductDetail /></PublicLayout>} />
      <Route path="/sobre" element={<PublicLayout><About /></PublicLayout>} />
      <Route path="/contato" element={<PublicLayout><Contact /></PublicLayout>} />

      {/* Auth */}
      <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
      <Route path="/registro" element={<PublicLayout><Register /></PublicLayout>} />

      {/* Protected */}
      <Route path="/conta" element={<RequireAuth><PublicLayout><Account /></PublicLayout></RequireAuth>} />
      <Route path="/checkout" element={<RequireAuth><PublicLayout><Checkout /></PublicLayout></RequireAuth>} />

      {/* Admin */}
      <Route
        path="/admin"
        element={<RequireAdmin><AdminSuspense /></RequireAdmin>}
      >
        <Route index element={<Suspense fallback={null}><AdminDashboard /></Suspense>} />
        <Route path="produtos" element={<Suspense fallback={null}><AdminProducts /></Suspense>} />
        <Route path="pedidos" element={<Suspense fallback={null}><AdminOrders /></Suspense>} />
        <Route path="clientes" element={<Suspense fallback={null}><AdminCustomers /></Suspense>} />
        <Route path="*" element={<div className="text-gray-400 p-8">Página em construção</div>} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<PublicLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="font-display text-6xl text-arcade-orange mb-4">404</p>
            <p className="text-gray-400 mb-4">Página não encontrada</p>
            <a href="/" className="text-arcade-orange hover:underline">Voltar ao início</a>
          </div>
        </div>
      </PublicLayout>} />
    </Routes>
  )
}
