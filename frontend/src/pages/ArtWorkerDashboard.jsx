import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Package, ShoppingCart, TrendingUp, BarChart3,
  DollarSign, Eye, Heart, MessageSquare, Plus, Edit, Trash2,
  CheckCircle, Clock, AlertCircle, ChevronDown, ChevronUp,
  Search, Filter, X, ArrowRight, Calendar, Users, Sparkles,
  Settings, LogOut, Grid3x3, List, Menu, ChevronLeft, Home
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Badge } from '../components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { Avatar, AvatarFallback } from '../components/ui/avatar'
import { useAuth } from '../context/AuthContext'
import { productsApi, ordersApi } from '../services/api'
import { formatPrice, formatDate, getInitials } from '../lib/utils'
import toast from 'react-hot-toast'

const MENU_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'My Products', icon: Package },
  { id: 'orders', label: 'Sales Orders', icon: ShoppingCart },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

const ORDER_STATUS = [
  { value: 'pending', label: 'Pending', color: 'bg-yellow-500/10 text-yellow-400', icon: Clock },
  { value: 'processing', label: 'Processing', color: 'bg-blue-500/10 text-blue-400', icon: AlertCircle },
  { value: 'shipped', label: 'Shipped', color: 'bg-violet-500/10 text-violet-400', icon: Package },
  { value: 'delivered', label: 'Delivered', color: 'bg-emerald-500/10 text-emerald-400', icon: CheckCircle },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-red-500/10 text-red-400', icon: X },
]

// ────────── STAT CARD ──────────
function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`glass-card rounded-2xl p-6 border ${color.border} group`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-text-muted text-sm font-medium mb-1">{label}</p>
          <div className="font-display font-bold text-3xl text-text-primary mb-1">{value}</div>
          {sub && <p className="text-xs text-text-secondary">{sub}</p>}
        </div>
        <div className={`h-12 w-12 rounded-xl ${color.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
          <Icon className={`h-6 w-6 ${color.icon}`} />
        </div>
      </div>
    </motion.div>
  )
}

// ────────── OVERVIEW TAB ──────────
function OverviewTab({ stats, analytics, orders }) {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Package}
          label="Total Products"
          value={stats.totalProducts}
          sub={`${stats.activeProducts} active`}
          color={{ bg: 'bg-primary/10', icon: 'text-primary', border: 'border-primary/20' }}
        />
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={formatPrice(stats.totalRevenue)}
          sub={`${stats.totalSales} sales`}
          color={{ bg: 'bg-emerald-500/10', icon: 'text-emerald-400', border: 'border-emerald-500/20' }}
        />
        <StatCard
          icon={ShoppingCart}
          label="Pending Orders"
          value={stats.pendingOrders}
          sub="Awaiting shipment"
          color={{ bg: 'bg-yellow-500/10', icon: 'text-yellow-400', border: 'border-yellow-500/20' }}
        />
        <StatCard
          icon={Eye}
          label="Total Views"
          value={stats.totalViews || '0'}
          sub="On your artworks"
          color={{ bg: 'bg-cyan/10', icon: 'text-cyan', border: 'border-cyan/20' }}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <motion.div className="glass-card rounded-2xl p-6 border border-primary/20">
          <h3 className="font-display font-semibold text-text-primary mb-6 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Sales Trend
          </h3>
          <div className="space-y-4">
            {(() => {
              const weeks = analytics?.salesByWeek || []
              const maxSales = Math.max(...weeks.map(w => w.sales), 1)
              return weeks.map((week, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">{week.label}</span>
                    <span className="text-text-primary font-semibold">{week.sales} sales</span>
                  </div>
                  <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.round((week.sales / maxSales) * 100)}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-violet rounded-full"
                    />
                  </div>
                </div>
              ))
            })()}
            {(!analytics?.salesByWeek || analytics.salesByWeek.every(w => w.sales === 0)) && (
              <p className="text-text-muted text-sm text-center py-4">No sales in the last 4 weeks</p>
            )}
          </div>
        </motion.div>

        {/* Revenue Distribution */}
        <motion.div className="glass-card rounded-2xl p-6 border border-emerald-500/20">
          <h3 className="font-display font-semibold text-text-primary mb-6 flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-emerald-400" />
            Revenue By Category
          </h3>
          <div className="space-y-4">
            {(() => {
              const cats = analytics?.revenueByCategory || []
              const totalRev = cats.reduce((s, c) => s + c.revenue, 0) || 1
              return cats.map((cat, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">{cat.name}</span>
                    <span className="text-emerald-400 font-semibold">{formatPrice(cat.revenue)}</span>
                  </div>
                  <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.round((cat.revenue / totalRev) * 100)}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan rounded-full"
                    />
                  </div>
                </div>
              ))
            })()}
            {(!analytics?.revenueByCategory || analytics.revenueByCategory.length === 0) && (
              <p className="text-text-muted text-sm text-center py-4">No sales data yet</p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div className="glass-card rounded-2xl p-6 border border-violet/20">
        <h3 className="font-display font-semibold text-text-primary mb-6">Recent Activity</h3>
        {orders.length === 0 ? (
          <p className="text-text-muted text-sm text-center py-4">No recent activity yet</p>
        ) : (
          <div className="space-y-4">
            {orders.slice(0, 5).map((order, i) => {
              const statusConfig = ORDER_STATUS.find(s => s.value === order.status)
              return (
                <div key={order.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg-elevated transition-colors">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <ShoppingCart className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-text-primary text-sm font-medium truncate">
                      Order #{order.id} — {order.product_title || 'Unknown Product'}
                    </p>
                    <p className="text-text-muted text-xs">
                      {formatDate(order.created_at)} • {formatPrice(order.total_price)}
                    </p>
                  </div>
                  <Badge className={`shrink-0 ${statusConfig?.color}`}>
                    {statusConfig?.label ?? order.status}
                  </Badge>
                </div>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}

// ────────── PRODUCTS TAB ──────────
function ProductsTab({ products, onDelete }) {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('card')

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
          <Input
            placeholder="Search artworks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex gap-1 bg-bg-elevated rounded-lg p-1">
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'card'
                  ? 'bg-primary text-white shadow-glow'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Card View"
            >
              <Grid3x3 className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition-all ${
                viewMode === 'table'
                  ? 'bg-primary text-white shadow-glow'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Table View"
            >
              <List className="h-5 w-5" />
            </button>
          </div>
          <Button
            onClick={() => navigate('/sell')}
            size="sm"
            variant="cyber"
            className="gap-2 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-text-muted mx-auto mb-4 opacity-50" />
          <p className="text-text-muted">No artworks available.</p>
        </div>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-4 border border-border hover:border-primary/40 transition-colors overflow-hidden group h-full flex flex-col"
            >
              {product.images?.[0]?.image_url && (
                <div className="relative mb-4 overflow-hidden rounded-xl h-32">
                  <img
                    src={product.images[0].image_url}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge
                    variant={product.status === 'active' ? 'active' : 'inactive'}
                    className="absolute top-2 right-2"
                  >
                    {product.status}
                  </Badge>
                </div>
              )}
              <div className="flex-1 flex flex-col">
                <h4 className="font-display font-semibold text-text-primary mb-1 line-clamp-2">{product.title}</h4>
                <p className="text-xs text-text-muted mb-3">{product.category?.name}</p>
                <p className="text-sm text-text-secondary line-clamp-2 mb-auto">{product.description}</p>
              </div>
              <div className="border-t border-border pt-3 mt-3 flex items-center justify-between">
                <div className="font-display font-bold text-primary text-lg">{formatPrice(product.price)}</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/sell/edit/${product.id}`)}
                    className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-primary"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(product.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-x-auto rounded-2xl border border-border"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg-elevated/50">
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Image</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product, i) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border hover:bg-bg-elevated/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    {product.images?.[0]?.image_url && (
                      <img
                        src={product.images[0].image_url}
                        alt={product.title}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-display font-semibold text-text-primary truncate max-w-xs">
                      {product.title}
                    </div>
                    <p className="text-xs text-text-muted truncate max-w-xs">{product.description}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {product.category?.name}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-display font-bold text-primary">
                      {formatPrice(product.price)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={product.status === 'active' ? 'active' : 'inactive'}>
                      {product.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/sell/edit/${product.id}`)}
                        className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-primary"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  )
}

// ────────── ORDERS TAB ──────────
function OrdersTab({ orders, onStatusChange }) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [expandedOrder, setExpandedOrder] = useState(null)

  const filtered = orders.filter(order => {
    const matchesSearch = order.product_title?.toLowerCase().includes(search.toLowerCase()) ||
                         order.buyer_name?.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingCart className="h-12 w-12 text-text-muted mx-auto mb-4 opacity-50" />
        <p className="text-text-muted">No orders yet. Your sales will appear here!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
          <Input
            placeholder="Search by artwork or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            {ORDER_STATUS.map(s => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4">
        {filtered.map((order) => {
          const statusConfig = ORDER_STATUS.find(s => s.value === order.status)
          const isExpanded = expandedOrder === order.id

          return (
            <motion.div
              key={order.id}
              className="glass-card rounded-2xl border border-border hover:border-primary/40 transition-colors overflow-hidden"
            >
              <button
                onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-bg-elevated/50 transition-colors"
              >
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h4 className="font-display font-semibold text-text-primary truncate">
                      {order.product_title || 'Unknown Product'}
                    </h4>
                    <Badge className={statusConfig?.color}>
                      {statusConfig?.label}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-text-muted">
                    <span>Order #{order.id}</span>
                    <span>•</span>
                    <span>{formatDate(order.created_at)}</span>
                    <span>•</span>
                    <span className="font-semibold text-primary">{formatPrice(order.total_price)}</span>
                  </div>
                </div>
                <ChevronDown className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-border px-6 py-6 space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">Customer</p>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback>
                              {getInitials(order.buyer_name || 'Customer')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-text-primary truncate">
                              {order.buyer_name || 'Unknown'}
                            </p>
                            <p className="text-xs text-text-muted truncate">{order.buyer_email}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">Order Date</p>
                        <p className="text-sm text-text-primary">{formatDate(order.created_at)}</p>
                      </div>

                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">Amount</p>
                        <p className="text-lg font-display font-bold text-emerald-400">{formatPrice(order.total_price)}</p>
                      </div>

                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-2">Product</p>
                        <p className="text-sm text-text-primary truncate">{order.product_title}</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-6">
                      <p className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-3">Update Status</p>
                      <Select value={order.status} onValueChange={(newStatus) => onStatusChange(order.id, newStatus)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ORDER_STATUS.map(s => (
                            <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ────────── ANALYTICS TAB ──────────
function AnalyticsTab({ stats, orders, analytics }) {
  const topProducts = analytics?.topProducts || []
  const maxSales = Math.max(...topProducts.map(p => p.sales), 1)
  const avgOrderValue = analytics?.avgOrderValue ?? 0
  const avgRating = analytics?.avgRating ?? '—'
  const totalRatings = analytics?.totalRatings ?? 0
  const conversionRate = stats.totalViews > 0
    ? ((orders.length / stats.totalViews) * 100).toFixed(1)
    : '0.0'

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-6 border border-primary/20">
          <p className="text-text-muted text-sm font-medium mb-2">Conversion Rate</p>
          <div className="font-display font-bold text-3xl text-primary mb-2">{conversionRate}%</div>
          <p className="text-xs text-text-secondary">Orders ÷ total favorites</p>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-cyan/20">
          <p className="text-text-muted text-sm font-medium mb-2">Avg Order Value</p>
          <div className="font-display font-bold text-3xl text-cyan mb-2">{formatPrice(avgOrderValue)}</div>
          <p className="text-xs text-cyan/70">Across all your sales</p>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-violet/20">
          <p className="text-text-muted text-sm font-medium mb-2">Customer Satisfaction</p>
          <div className="font-display font-bold text-3xl text-violet mb-2">{avgRating}/5</div>
          <p className="text-xs text-violet/70">Based on {totalRatings} {totalRatings === 1 ? 'review' : 'reviews'}</p>
        </div>
      </div>

      <motion.div className="glass-card rounded-2xl p-6 border border-primary/20">
        <h3 className="font-display font-semibold text-text-primary mb-6 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          Top Performing Products
        </h3>
        {topProducts.length === 0 ? (
          <p className="text-text-muted text-sm text-center py-4">No sales data yet</p>
        ) : (
          <div className="space-y-4">
            {topProducts.map((product, i) => {
              const percent = Math.round((product.sales / maxSales) * 100)
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl bg-bg-elevated/50 hover:bg-bg-elevated transition-colors"
                >
                  <div className="flex items-end justify-between mb-3">
                    <div>
                      <p className="font-display font-semibold text-text-primary">{i + 1}. {product.name}</p>
                      <p className="text-sm text-text-muted">{product.sales} sales • {formatPrice(product.revenue)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-text-muted">Performance</p>
                      <p className="font-display font-bold text-primary">{percent}%</p>
                    </div>
                  </div>
                  <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.3 }}
                      className="h-full bg-gradient-to-r from-primary to-violet rounded-full"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}

// ────────── MAIN DASHBOARD ──────────
export default function ArtWorkerDashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const [productsRes, ordersRes, analyticsRes] = await Promise.all([
          productsApi.getAll(),
          ordersApi.getMySalesOrders(),
          ordersApi.getAnalytics(),
        ])

        const myProducts = productsRes.data.data?.filter(p => p.seller_id === user?.id) || []
        setProducts(myProducts)

        const mySalesOrders = ordersRes.data.data || []
        setOrders(mySalesOrders)

        setAnalytics(analyticsRes.data.data || null)
      } catch (err) {
        toast.error('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    if (user?.id) loadData()
  }, [user?.id])

  const stats = useMemo(() => ({
    totalProducts: products.length,
    activeProducts: products.filter(p => p.status === 'active').length,
    totalRevenue: orders.reduce((sum, o) => sum + Number(o.total_price || 0), 0),
    totalSales: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    totalViews: analytics?.totalViews ?? 0,
    topProducts: analytics?.topProducts || [],
  }), [products, orders, analytics])

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersApi.updateStatus(orderId, newStatus)
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
      toast.success(`Order status updated to ${newStatus}`)
    } catch (err) {
      console.error('Status update error:', err)
      toast.error('Failed to update status')
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this artwork? This action cannot be undone.')) {
      try {
        await productsApi.delete(productId)
        setProducts(products.filter(p => p.id !== productId))
        toast.success('Product deleted successfully')
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to delete artwork')
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="h-12 w-12 rounded-full border-2 border-primary/30 border-t-primary mx-auto mb-4"
          />
          <p className="text-text-muted">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg pt-20 pb-12 flex">
      {/* SIDEBAR */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className={`fixed left-0 top-20 h-[calc(100vh-80px)] w-64 bg-bg-surface border-r border-border transition-all duration-300 overflow-y-auto scrollbar-hide ${
          !sidebarOpen ? '-translate-x-full' : ''
        }`}
      >
        <div className="p-6 space-y-6">
          {/* User Info */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated">
            <Avatar className="h-10 w-10">
              <AvatarFallback>{getInitials(user?.full_name || 'User')}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-text-primary truncate">{user?.full_name?.split(' ')[0]}</p>
              <p className="text-xs text-text-muted truncate">{user?.email}</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-2">
            {MENU_ITEMS.map(item => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-glow'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Divider */}
          <div className="h-px bg-border" />

          {/* Bottom Actions */}
          <div className="space-y-2">
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-all"
            >
              <Home className="h-5 w-5" />
              <span>Back to Store</span>
            </button>
            <button
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="h-5 w-5" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* MAIN CONTENT */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 hover:bg-bg-elevated rounded-lg transition-colors"
              >
                {sidebarOpen ? <ChevronLeft /> : <Menu />}
              </button>
              <div>
                <h1 className="font-display font-bold text-3xl text-text-primary">
                  {MENU_ITEMS.find(m => m.id === activeTab)?.label} 🎨
                </h1>
                <p className="text-text-secondary text-sm">Manage your artworks and sales</p>
              </div>
            </div>
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && <OverviewTab stats={stats} analytics={analytics} orders={orders} />}
            {activeTab === 'products' && <ProductsTab products={products} onDelete={handleDeleteProduct} />}
            {activeTab === 'orders' && <OrdersTab orders={orders} onStatusChange={handleStatusChange} />}
            {activeTab === 'analytics' && <AnalyticsTab stats={stats} orders={orders} analytics={analytics} />}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
