import { motion } from 'framer-motion'
import { UserPlus, Search, ShoppingCart, PackageCheck } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Your Account',
    desc: 'Sign up for free in seconds. Whether you\'re a buyer or seller, getting started takes less than a minute.',
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/30',
    glow: 'shadow-[0_0_20px_rgba(59,130,246,0.15)]',
  },
  {
    icon: Search,
    step: '02',
    title: 'Browse & Discover',
    desc: 'Explore thousands of products across dozens of categories. Filter by price, category, or seller rating.',
    color: 'text-cyan',
    bg: 'bg-cyan/10',
    border: 'border-cyan/30',
    glow: 'shadow-[0_0_20px_rgba(14,165,233,0.15)]',
  },
  {
    icon: ShoppingCart,
    step: '03',
    title: 'Place Your Order',
    desc: 'Add items to your cart, enter your shipping address, and choose Cash on Delivery. Simple and secure.',
    color: 'text-violet',
    bg: 'bg-violet/10',
    border: 'border-violet/30',
    glow: 'shadow-[0_0_20px_rgba(139,92,246,0.15)]',
  },
  {
    icon: PackageCheck,
    step: '04',
    title: 'Receive & Enjoy',
    desc: 'Your order is delivered to your door. Pay on delivery, inspect your item, and leave a review.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    glow: 'shadow-[0_0_20px_rgba(52,211,153,0.15)]',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">How It Works</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-primary" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-3xl sm:text-4xl text-text-primary"
          >
            Shopping Made <span className="gradient-text">Easy</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-text-secondary max-w-xl mx-auto"
          >
            Four simple steps to find amazing products and get them delivered to your door.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, desc, color, bg, border, glow }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative group"
            >
              <div className={`glass-card rounded-2xl p-6 h-full border ${border} ${glow} transition-all duration-300`}>
                <div className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-bg-surface border border-border flex items-center justify-center">
                  <span className="text-xs font-bold text-text-muted">{step}</span>
                </div>
                <div className={`h-12 w-12 rounded-2xl ${bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <h3 className="font-display font-semibold text-text-primary mb-2">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
