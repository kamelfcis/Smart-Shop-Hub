import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, ShoppingBag, MessageSquare, ArrowLeft, Share2,
  Star, User, Calendar, Package, ChevronLeft, ChevronRight,
  Edit, Trash2, CheckCircle, AlertCircle, MapPin, Phone,
  Banknote, ArrowRight, Home
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Avatar, AvatarFallback } from '../components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog'
import { Textarea } from '../components/ui/textarea'
import StarRating from '../components/shared/StarRating'
import LoadingSpinner from '../components/shared/LoadingSpinner'
import { productsApi, favoritesApi, ordersApi, ratingsApi, messagesApi } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { formatPrice, formatDate, timeAgo, getInitials } from '../lib/utils'
import toast from 'react-hot-toast'

const PLACEHOLDER = 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=70'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [product, setProduct] = useState(null)
  const [ratings, setRatings] = useState([])
  const [loading, setLoading] = useState(true)
  const [imgIdx, setImgIdx] = useState(0)
  const [faved, setFaved] = useState(false)
  const [orderDialog, setOrderDialog] = useState(false)
  const [messageDialog, setMessageDialog] = useState(false)
  const [ratingDialog, setRatingDialog] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState(false)
  const [orderQty, setOrderQty] = useState(1)
  const [checkoutStep, setCheckoutStep] = useState(1) // 1 = cart, 2 = shipping+payment
  const [shipping, setShipping] = useState({ full_name: '', phone: '', street: '', city: '', governorate: '' })
  const [messageText, setMessageText] = useState('')
  const [ratingStars, setRatingStars] = useState(5)
  const [ratingComment, setRatingComment] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  const isOwner = user?.id === product?.seller_id

  useEffect(() => {
    Promise.all([
      productsApi.getOne(id),
      user ? favoritesApi.getAll() : Promise.resolve(null),
      ratingsApi.getForProduct(id),
    ])
      .then(([prodRes, favRes, ratingsRes]) => {
        const p = prodRes.data.data
        setProduct(p)
        setRatings(ratingsRes.data.data || [])
        if (favRes) {
          const favs = favRes.data.data || []
          setFaved(favs.some((f) => f.product?.id === Number(id) || f.product_id === Number(id)))
        }
      })
      .catch(() => { toast.error('Product not found'); navigate('/products') })
      .finally(() => setLoading(false))
  }, [id, user])

  const toggleFav = async () => {
    if (!user) { toast.error('Login to save favorites'); return }
    try {
      if (faved) { await favoritesApi.remove(id); setFaved(false); toast.success('Removed from favorites') }
      else { await favoritesApi.add(id); setFaved(true); toast.success('Added to favorites') }
    } catch { toast.error('Failed to update favorites') }
  }

  const openCheckout = () => {
    if (!user) { navigate('/login'); return }
    setShipping({ full_name: user.full_name || '', phone: user.phone || '', street: '', city: '', governorate: '' })
    setOrderQty(1)
    setCheckoutStep(1)
    setOrderDialog(true)
  }

  const shippingFull = `${shipping.full_name}, ${shipping.phone}, ${shipping.street}, ${shipping.city}, ${shipping.governorate}`

  const handleOrder = async () => {
    const { full_name, phone, street, city, governorate } = shipping
    if (!full_name.trim() || !phone.trim() || !street.trim() || !city.trim() || !governorate.trim()) {
      toast.error('Please fill in all shipping fields')
      return
    }
    setActionLoading(true)
    try {
      await ordersApi.create({
        product_id: Number(id),
        quantity: orderQty,
        shipping_address: shippingFull,
        payment_method: 'cash_on_delivery',
      })
      toast.success('Order placed successfully! 🎉')
      setOrderDialog(false)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally {
      setActionLoading(false)
    }
  }

  const handleMessage = async () => {
    if (!user) { toast.error('Please log in first'); return }
    if (!messageText.trim()) { toast.error('Write a message first'); return }
    setActionLoading(true)
    try {
      await messagesApi.send({ receiver_id: product.seller_id, body: messageText, product_id: Number(id) })
      toast.success('Message sent!')
      setMessageDialog(false)
      setMessageText('')
      navigate('/messages')
    } catch { toast.error('Failed to send message') } finally { setActionLoading(false) }
  }

  const handleRating = async () => {
    if (!user) { toast.error('Please log in first'); return }
    setActionLoading(true)
    try {
      await ratingsApi.add({ rated_user_id: product.seller_id, stars: ratingStars, comment: ratingComment, product_id: Number(id) })
      toast.success('Rating submitted!')
      setRatingDialog(false)
      setRatingComment('')
      setRatingStars(5)
      // Refresh product ratings
      const r = await ratingsApi.getForProduct(id)
      setRatings(r.data.data || [])
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to submit rating') } finally { setActionLoading(false) }
  }

  const handleDelete = async () => {
    setActionLoading(true)
    try {
      await productsApi.delete(id)
      toast.success('Product deleted')
      navigate('/products')
    } catch { toast.error('Failed to delete product') } finally { setActionLoading(false) }
  }

  if (loading) return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <LoadingSpinner size="lg" text="Loading product..." />
    </div>
  )
  if (!product) return null

  const images = product.images?.length > 0 ? product.images : [{ image_url: PLACEHOLDER }]
  const avgRating = ratings.length > 0 ? (ratings.reduce((s, r) => s + r.stars, 0) / ratings.length).toFixed(1) : null
  const statusVariant = { active: 'active', sold: 'sold', inactive: 'inactive' }[product.status]

  return (
    <div className="min-h-screen pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="relative rounded-2xl overflow-hidden bg-bg-card aspect-square group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIdx}
                  src={images[imgIdx]?.image_url || PLACEHOLDER}
                  alt={product.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = PLACEHOLDER }}
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronLeft className="h-5 w-5 text-white" />
                  </button>
                  <button onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="h-5 w-5 text-white" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_, i) => (
                      <button key={i} onClick={() => setImgIdx(i)}
                        className={`h-1.5 rounded-full transition-all ${i === imgIdx ? 'w-6 bg-primary' : 'w-1.5 bg-white/40'}`} />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 mt-3">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setImgIdx(i)}
                    className={`relative h-16 w-16 rounded-xl overflow-hidden border-2 transition-all ${i === imgIdx ? 'border-primary shadow-glow' : 'border-border'}`}>
                    <img src={img.image_url} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.src = PLACEHOLDER }} />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-5">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge variant={statusVariant}>{product.status}</Badge>
                {product.category_name && <Badge variant="secondary">{product.category_name}</Badge>}
              </div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-text-primary leading-tight mb-2">
                {product.title}
              </h1>
              <div className="flex items-center gap-4">
                <span className="font-display font-bold text-4xl gradient-text">
                  {formatPrice(product.price)}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  <Calendar className="h-3.5 w-3.5" />
                  {timeAgo(product.created_at)}
                </div>
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div className="glass-card rounded-2xl p-4">
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Description</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Seller */}
            <div className="glass-card rounded-2xl p-4">
              <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Seller</h3>
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>{getInitials(product.seller_name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-text-primary text-sm">{product.seller_name}</p>
                  <p className="text-xs text-text-muted">{product.seller_email}</p>
                </div>
                {avgRating && (
                  <div className="ml-auto flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-text-primary text-sm">{avgRating}</span>
                    <span className="text-xs text-text-muted">({ratings.length})</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            {isOwner ? (
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 gap-2" onClick={() => navigate(`/sell/edit/${id}`)}>
                  <Edit className="h-4 w-4" />Edit
                </Button>
                <Button variant="destructive" className="flex-1 gap-2" onClick={() => setDeleteDialog(true)}>
                  <Trash2 className="h-4 w-4" />Delete
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {product.status === 'active' && (
                  <Button size="lg" variant="cyber" className="w-full gap-2" onClick={openCheckout}>
                    <ShoppingBag className="h-5 w-5" />
                    Buy Now
                  </Button>
                )}
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 gap-2" onClick={() => user ? setMessageDialog(true) : navigate('/login')}>
                    <MessageSquare className="h-4 w-4" />Message
                  </Button>
                  <Button
                    variant={faved ? 'destructive' : 'outline'}
                    size="icon"
                    onClick={toggleFav}
                    className={faved ? '' : 'hover:text-red-400 hover:border-red-500/40'}
                  >
                    <Heart className={`h-4 w-4 ${faved ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => setRatingDialog(true)}>
                    <Star className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Meta */}
            <div className="flex gap-4 text-xs text-text-muted pt-1">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Listed {formatDate(product.created_at)}
              </div>
              <div className="flex items-center gap-1.5">
                <Package className="h-3.5 w-3.5" />
                Product #{product.id}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Ratings section */}
        {ratings.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-12">
            <h2 className="font-display font-bold text-xl text-text-primary mb-6">
              Product Ratings <span className="text-text-muted text-sm font-normal">({ratings.length})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ratings.slice(0, 6).map((r) => (
                <div key={r.id} className="glass-card rounded-2xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">{getInitials(r.rater_name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{r.rater_name}</p>
                      <p className="text-xs text-text-muted">{formatDate(r.created_at)}</p>
                    </div>
                    <div className="ml-auto">
                      <StarRating value={r.stars} size="sm" />
                    </div>
                  </div>
                  {r.comment && <p className="text-sm text-text-secondary">{r.comment}</p>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Checkout Dialog */}
      <Dialog open={orderDialog} onOpenChange={(open) => { setOrderDialog(open); if (!open) setCheckoutStep(1) }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-1">
              {/* Step pills */}
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    s === checkoutStep ? 'bg-primary text-white shadow-glow' :
                    s < checkoutStep ? 'bg-emerald-500 text-white' : 'bg-bg-elevated text-text-muted'
                  }`}>
                    {s < checkoutStep ? <CheckCircle className="h-4 w-4" /> : s}
                  </div>
                  <span className={`text-xs font-medium ${s === checkoutStep ? 'text-text-primary' : 'text-text-muted'}`}>
                    {s === 1 ? 'Your Cart' : 'Checkout'}
                  </span>
                  {s < 2 && <div className="h-px w-6 bg-border" />}
                </div>
              ))}
            </div>
            <DialogTitle>{checkoutStep === 1 ? 'Your Cart' : 'Shipping & Payment'}</DialogTitle>
            <DialogDescription>
              {checkoutStep === 1 ? 'Review your item before checkout' : 'Enter your delivery details'}
            </DialogDescription>
          </DialogHeader>

          {/* ── STEP 1: Cart ── */}
          {checkoutStep === 1 && (
            <div className="space-y-5 pt-2">
              {/* Product card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-bg-elevated border border-border">
                <img
                  src={images[0]?.image_url || PLACEHOLDER}
                  alt={product.title}
                  className="h-20 w-20 rounded-xl object-cover shrink-0"
                  onError={(e) => { e.target.src = PLACEHOLDER }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-text-primary text-sm leading-snug line-clamp-2">{product.title}</p>
                  {product.category_name && <p className="text-xs text-text-muted mt-1">{product.category_name}</p>}
                  <p className="text-lg font-bold gradient-text mt-2">{formatPrice(product.price)}</p>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="text-xs text-text-muted uppercase tracking-wider block mb-3 font-semibold">Quantity</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setOrderQty(Math.max(1, orderQty - 1))}
                    className="h-10 w-10 rounded-xl border border-border text-text-secondary hover:text-text-primary hover:border-primary/60 transition-colors text-lg font-bold"
                  >−</button>
                  <span className="text-xl font-bold text-text-primary w-8 text-center">{orderQty}</span>
                  <button
                    onClick={() => setOrderQty(orderQty + 1)}
                    className="h-10 w-10 rounded-xl border border-border text-text-secondary hover:text-text-primary hover:border-primary/60 transition-colors text-lg font-bold"
                  >+</button>
                  <span className="text-xs text-text-muted ml-1">× {formatPrice(product.price)} each</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 px-4 rounded-xl bg-primary/10 border border-primary/20">
                <span className="text-sm font-semibold text-text-secondary">Order Total</span>
                <span className="text-xl font-display font-bold gradient-text">{formatPrice(product.price * orderQty)}</span>
              </div>

              <Button size="lg" variant="cyber" className="w-full gap-2" onClick={() => setCheckoutStep(2)}>
                Proceed to Checkout
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          )}

          {/* ── STEP 2: Shipping + Payment ── */}
          {checkoutStep === 2 && (
            <div className="space-y-5 pt-2">
              {/* Mini order summary */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated border border-border">
                <img
                  src={images[0]?.image_url || PLACEHOLDER}
                  alt=""
                  className="h-12 w-12 rounded-lg object-cover shrink-0"
                  onError={(e) => { e.target.src = PLACEHOLDER }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-text-primary truncate">{product.title}</p>
                  <p className="text-xs text-text-muted">Qty: {orderQty}</p>
                </div>
                <span className="font-bold gradient-text shrink-0">{formatPrice(product.price * orderQty)}</span>
              </div>

              {/* Shipping address */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-text-primary">Shipping Address</h4>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="s-name" className="text-xs">Full Name <span className="text-red-400">*</span></Label>
                    <Input
                      id="s-name"
                      placeholder="Ahmed Mohamed"
                      value={shipping.full_name}
                      onChange={(e) => setShipping({ ...shipping, full_name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="s-phone" className="text-xs">Phone <span className="text-red-400">*</span></Label>
                    <Input
                      id="s-phone"
                      placeholder="01xxxxxxxxx"
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="s-street" className="text-xs">Street Address <span className="text-red-400">*</span></Label>
                  <Input
                    id="s-street"
                    placeholder="12 El-Tahrir St, Apt 4"
                    value={shipping.street}
                    onChange={(e) => setShipping({ ...shipping, street: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="s-city" className="text-xs">City <span className="text-red-400">*</span></Label>
                    <Input
                      id="s-city"
                      placeholder="Cairo"
                      value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="s-gov" className="text-xs">Governorate <span className="text-red-400">*</span></Label>
                    <Input
                      id="s-gov"
                      placeholder="Cairo"
                      value={shipping.governorate}
                      onChange={(e) => setShipping({ ...shipping, governorate: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Payment method */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Banknote className="h-4 w-4 text-emerald-400" />
                  <h4 className="text-sm font-semibold text-text-primary">Payment Method</h4>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl border-2 border-emerald-500/50 bg-emerald-500/10">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <Banknote className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary text-sm">Cash on Delivery</p>
                    <p className="text-xs text-text-muted">Pay when your order arrives</p>
                  </div>
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 px-4 rounded-xl bg-primary/10 border border-primary/20">
                <span className="text-sm font-semibold text-text-secondary">Total to Pay on Delivery</span>
                <span className="text-xl font-display font-bold gradient-text">{formatPrice(product.price * orderQty)}</span>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="gap-2" onClick={() => setCheckoutStep(1)}>
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button size="lg" variant="cyber" className="flex-1 gap-2" onClick={handleOrder} disabled={actionLoading}>
                  {actionLoading
                    ? <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white" />Processing...</>
                    : <><CheckCircle className="h-5 w-5" />Confirm Order</>
                  }
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Message Dialog */}
      <Dialog open={messageDialog} onOpenChange={setMessageDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Message Seller</DialogTitle>
            <DialogDescription>Send a message to {product.seller_name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder={`Hi, is this ${product.title} still available?`}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={4}
            />
            <Button size="lg" variant="cyber" className="w-full gap-2" onClick={handleMessage} disabled={actionLoading}>
              {actionLoading ? 'Sending...' : <><MessageSquare className="h-5 w-5" />Send Message</>}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Rating Dialog */}
      <Dialog open={ratingDialog} onOpenChange={setRatingDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rate This Product</DialogTitle>
            <DialogDescription>Share your experience with {product.title}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-text-muted uppercase tracking-wider mb-3">Your Rating</p>
              <StarRating value={ratingStars} size="lg" interactive onChange={setRatingStars} />
            </div>
            <Textarea
              placeholder="Share your experience (optional)"
              value={ratingComment}
              onChange={(e) => setRatingComment(e.target.value)}
              rows={3}
            />
            <Button size="lg" variant="cyber" className="w-full gap-2" onClick={handleRating} disabled={actionLoading}>
              {actionLoading ? 'Submitting...' : <><Star className="h-5 w-5" />Submit Rating</>}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>This action cannot be undone. The product will be permanently removed.</DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="ghost" className="flex-1" onClick={() => setDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" className="flex-1 gap-2" onClick={handleDelete} disabled={actionLoading}>
              {actionLoading ? 'Deleting...' : <><Trash2 className="h-4 w-4" />Delete</>}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
