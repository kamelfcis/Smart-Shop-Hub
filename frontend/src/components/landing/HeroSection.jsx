import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, TrendingUp, Users } from 'lucide-react'
import { Button } from '../ui/button'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1920&q=80',
    tag: 'Everything in One Place',
    title: 'Shop Smarter,\nLive Better',
    subtitle: 'Discover thousands of products across every category — electronics, fashion, home goods, and more. All at unbeatable prices.',
    cta: { label: 'Shop Now', to: '/products' },
    ctaSecondary: { label: 'Start Selling', to: '/sell' },
    accent: 'from-primary-dark to-cyan',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80',
    tag: 'Trusted Sellers',
    title: 'Buy with\nConfidence',
    subtitle: 'Every seller is verified. Secure checkout, cash on delivery, and buyer protection on every single order.',
    cta: { label: 'Browse Products', to: '/products' },
    ctaSecondary: { label: 'View Categories', to: '/categories' },
    accent: 'from-cyan to-primary',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1920&q=80',
    tag: 'Sell Anything',
    title: 'Turn Your Items\ninto Cash',
    subtitle: 'List your products in minutes. Reach thousands of buyers. Grow your business with Smart Shop Hub.',
    cta: { label: 'Start Selling', to: '/sell' },
    ctaSecondary: { label: 'How It Works', to: '/#how-it-works' },
    accent: 'from-violet to-primary',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80',
    tag: 'Latest Deals',
    title: 'New Arrivals\nEvery Day',
    subtitle: 'Fresh products added daily across all categories. Fashion, tech, home, beauty — find what you love.',
    cta: { label: 'See New Arrivals', to: '/products' },
    ctaSecondary: { label: 'Join Free', to: '/signup' },
    accent: 'from-primary to-violet',
  },
]

const stats = [
  { icon: ShoppingBag, value: '10,000+', label: 'Products' },
  { icon: Users, value: '5,000+', label: 'Happy Customers' },
  { icon: TrendingUp, value: '99%', label: 'Satisfaction Rate' },
]

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <div className="absolute inset-0">
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-bg/95 via-bg/80 to-bg/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
              </div>
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="absolute top-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
              <div className="absolute bottom-1/3 right-1/3 h-48 w-48 rounded-full bg-cyan/6 blur-3xl pointer-events-none" />

              <div className="relative h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="inline-flex items-center gap-2 mb-4"
                    >
                      <div className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${slide.accent}`} />
                      <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                        {slide.tag}
                      </span>
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-tight mb-6"
                    >
                      {slide.title.split('\n').map((line, i) => (
                        <span key={i} className="block">
                          {i === 1 ? <span className="gradient-text">{line}</span> : line}
                        </span>
                      ))}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-text-secondary text-lg leading-relaxed mb-8 max-w-xl"
                    >
                      {slide.subtitle}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex flex-wrap gap-3"
                    >
                      <Button size="lg" variant="cyber" asChild>
                        <Link to={slide.cta.to}>
                          {slide.cta.label}
                          <ArrowRight className="h-5 w-5" />
                        </Link>
                      </Button>
                      <Button size="lg" variant="outline" asChild>
                        <Link to={slide.ctaSecondary.to}>{slide.ctaSecondary.label}</Link>
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-16 left-0 right-0 z-10 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 sm:gap-10">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-display font-bold text-text-primary text-lg leading-none">{value}</div>
                  <div className="text-xs text-text-muted mt-0.5">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 pointer-events-none">
        <span className="text-xs text-text-muted uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-5 w-px bg-gradient-to-b from-primary/50 to-transparent"
        />
      </div>
    </section>
  )
}
