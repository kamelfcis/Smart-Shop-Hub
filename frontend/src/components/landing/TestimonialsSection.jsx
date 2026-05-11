import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import { Quote } from 'lucide-react'
import StarRating from '../shared/StarRating'

const testimonials = [
  {
    name: 'Amira Hassan',
    role: 'Professional Painter',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=70',
    text: 'Sold my first painting in just 3 days! YADAWY made it so easy to reach art collectors worldwide. The platform is beautiful and professional.',
    stars: 5,
  },
  {
    name: 'Ahmed Mohamed',
    role: 'Digital Artist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=70',
    text: 'Finally, a marketplace that truly values digital artists! The messaging with collectors is seamless, and I love the commission opportunities.',
    stars: 5,
  },
  {
    name: 'Layla Ibrahim',
    role: 'Art Collector',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=70',
    text: 'I\'ve discovered so many incredible artists on YADAWY. The curation is amazing, and I feel like I\'m directly supporting talented creators.',
    stars: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Sculpture Artist',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=70',
    text: 'As an emerging sculptor, YADAWY gave me a platform to reach collectors I would never find otherwise. This is changing my career!',
    stars: 5,
  },
  {
    name: 'Noor El-Din',
    role: 'Photography Artist',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=70',
    text: 'The interface is beautiful and puts the focus on the art. My prints are selling well, and the community feels genuine and supportive.',
    stars: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full max-w-2xl bg-gradient-to-r from-transparent via-violet/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-pink-400" />
            <span className="text-xs font-semibold text-pink-400 uppercase tracking-widest">Testimonials</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-pink-400" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-text-primary"
          >
            Loved by <span className="gradient-text-warm">Artists & Collectors</span>
          </motion.h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          slidesPerView={1.1}
          spaceBetween={20}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          breakpoints={{
            640: { slidesPerView: 2.1 },
            1024: { slidesPerView: 3.1 },
          }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6 h-full"
              >
                <Quote className="h-6 w-6 text-primary/40 mb-4" />
                <p className="text-sm text-text-secondary leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-10 w-10 rounded-full object-cover border-2 border-primary/20"
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                  <div>
                    <div className="font-semibold text-text-primary text-sm">{t.name}</div>
                    <div className="text-xs text-text-muted">{t.role}</div>
                  </div>
                  <div className="ml-auto">
                    <StarRating value={t.stars} size="sm" />
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
