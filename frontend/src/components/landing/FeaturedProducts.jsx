import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'
import ProductCard from '../shared/ProductCard'
import LoadingSpinner from '../shared/LoadingSpinner'
import { productsApi } from '../../services/api'

export default function FeaturedProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productsApi.getAll()
      .then((res) => {
        const items = res.data.data || []
        setProducts(items.filter(p => p.status === 'active').slice(0, 8))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background blur orbs */}
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 h-96 w-96 rounded-full bg-cyan/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-3"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">Featured</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-bold text-3xl sm:text-4xl text-text-primary"
            >
              Latest <span className="gradient-text">Listings</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-2 text-sm text-primary hover:text-primary-light transition-colors font-medium"
            >
              View all listings <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Products slider */}
        {loading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" text="Loading artworks..." />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-muted text-sm">No artworks listed yet. Be the first to list yours!</p>
            <Link to="/signup" className="inline-flex items-center gap-2 mt-4 text-sm text-primary font-medium hover:text-primary-light transition-colors">
              Start selling <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <Swiper
            modules={[Autoplay, FreeMode]}
            slidesPerView={1.2}
            spaceBetween={16}
            freeMode
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              480: { slidesPerView: 2.2 },
              768: { slidesPerView: 3.2 },
              1024: { slidesPerView: 4.2 },
            }}
            className="!overflow-visible"
          >
            {products.map((product, i) => (
              <SwiperSlide key={product.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        {/* Mobile view all */}
        <div className="sm:hidden mt-6 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-primary font-medium"
          >
            View all listings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
