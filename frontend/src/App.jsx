import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'

import { useAuth } from './context/AuthContext'
import ProtectedRoute from './components/shared/ProtectedRoute'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ChatBot from './components/shared/ChatBot'
import { isAdmin } from './lib/config'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CreateProductPage from './pages/CreateProductPage'
import ProfilePage from './pages/ProfilePage'
import FavoritesPage from './pages/FavoritesPage'
import MessagesPage from './pages/MessagesPage'
import OrdersPage from './pages/OrdersPage'
import CategoriesPage from './pages/CategoriesPage'
import AdminPage from './pages/AdminPage'
import ArtWorkerDashboard from './pages/ArtWorkerDashboard'

const NO_NAV = ['/login', '/signup']
const NO_FOOTER = ['/login', '/signup', '/messages', '/dashboard']

// Restrict routes to artists only
function ArtWorkerOnlyRoute({ children }) {
  const { user } = useAuth()
  if (user?.role !== 'artist') {
    return <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div>
        <div className="font-display font-bold text-8xl gradient-text mb-4">403</div>
        <h2 className="font-display font-bold text-2xl text-text-primary mb-2">Access Denied</h2>
        <p className="text-text-secondary mb-6">This section is for art workers only.</p>
        <a href="/products" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white">
          ← Browse Gallery
        </a>
      </div>
    </div>
  }
  return children
}

export default function App() {
  const location = useLocation()
  const showNav = !NO_NAV.includes(location.pathname)
  const showFooter = !NO_FOOTER.includes(location.pathname)

  return (
    <div className="min-h-screen bg-bg text-text-primary">
        {showNav && <Navbar />}

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* Public */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/categories" element={<CategoriesPage />} />

            {/* Protected */}
            <Route path="/sell" element={<ProtectedRoute><ArtWorkerOnlyRoute><CreateProductPage /></ArtWorkerOnlyRoute></ProtectedRoute>} />
            <Route path="/sell/edit/:id" element={<ProtectedRoute><ArtWorkerOnlyRoute><CreateProductPage /></ArtWorkerOnlyRoute></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
            <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><ArtWorkerOnlyRoute><ArtWorkerDashboard /></ArtWorkerOnlyRoute></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center text-center px-4">
                <div>
                  <div className="font-display font-bold text-8xl gradient-text mb-4">404</div>
                  <h2 className="font-display font-bold text-2xl text-text-primary mb-2">Page not found</h2>
                  <p className="text-text-secondary mb-6">The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white">
                    ← Back to Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </AnimatePresence>

        {showFooter && <Footer />}

        {/* AI Floating Chatbot — hidden on login/signup/messages pages */}
        {!NO_NAV.includes(location.pathname) && location.pathname !== '/messages' && (
          <ChatBot />
        )}

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#0F1E35',
              color: '#F0F6FF',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#0EA5E9', secondary: '#030B18' },
            },
            error: {
              iconTheme: { primary: '#f87171', secondary: '#030712' },
            },
          }}
        />
    </div>
  )
}
