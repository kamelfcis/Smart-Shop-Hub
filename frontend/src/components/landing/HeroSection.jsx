import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, TrendingUp, Users } from 'lucide-react'
import { Button } from '../ui/button'

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1561214115-6d2f1b0609fa?auto=format&fit=crop&w=1920&q=80',
    tag: 'Art Marketplace',
    title: 'Discover & Collect\nUnique Artworks',
    subtitle: 'Connect with talented artists worldwide. Buy original paintings, digital art, sculptures, and more — all in one vibrant gallery.',
    cta: { label: 'Browse Artworks', to: '/products' },
    ctaSecondary: { label: 'Sell Your Art', to: '/sell' },
    accent: 'from-primary-dark to-violet',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1920&q=80',
    tag: 'Support Artists',
    title: 'Empower Creators\nDirectly',
    subtitle: 'Buy directly from artists and help them thrive. Every purchase directly supports the creative community.',
    cta: { label: 'Find Artists', to: '/products' },
    ctaSecondary: { label: 'Become a Seller', to: '/sell' },
    accent: 'from-cyan to-primary',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1578321272176-b7bac4c9e90b?auto=format&fit=crop&w=1920&q=80',
    tag: 'Diverse Collections',
    title: 'Explore Every\nArt Form',
    subtitle: 'From traditional paintings to digital creations, sculptures to mixed media — find the perfect piece for your space.',
    cta: { label: 'Shop All Art', to: '/products' },
    ctaSecondary: { label: 'List Artwork', to: '/sell' },
    accent: 'from-violet to-pink-500',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1577720643272-265f434e8a23?auto=format&fit=crop&w=1920&q=80',
    tag: 'Global Community',
    title: 'Join a Passionate\nArt Community',
    subtitle: 'Connect safely with art lovers. Rate artists, message directly, and build meaningful relationships around art.',
    cta: { label: 'Join Now', to: '/signup' },
    ctaSecondary: { label: 'Explore Gallery', to: '/products' },
    accent: 'from-cyan to-violet',
  },
]

const stats = [
  { icon: ShoppingBag, value: '500+', label: 'Artworks' },
  { icon: Users, value: '1,200+', label: 'Artists' },
  { icon: TrendingUp, value: '98%', label: 'Buyer Satisfaction' },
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
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-bg/95 via-bg/80 to-bg/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
              </div>

              {/* Grid overlay */}
              <div className="absolute inset-0 grid-bg opacity-30" />

              {/* Floating orbs */}
              <div className="absolute top-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
              <div className="absolute bottom-1/3 right-1/3 h-48 w-48 rounded-full bg-cyan/8 blur-3xl pointer-events-none" />

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-2xl">
                    {/* Tag */}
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

                    {/* Title */}
                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text-primary leading-tight mb-6 whitespace-pre-line"
                    >
                      {slide.title.split('\n').map((line, i) => (
                        <span key={i} className="block">
                          {i === 1 ? <span className="gradient-text">{line}</span> : line}
                        </span>
                      ))}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="text-text-secondary text-lg leading-relaxed mb-8 max-w-xl"
                    >
                      {slide.subtitle}
                    </motion.p>

                    {/* CTAs */}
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
                        <Link to={slide.ctaSecondary.to}>
                          {slide.ctaSecondary.label}
                        </Link>
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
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

      {/* Scroll indicator */}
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
