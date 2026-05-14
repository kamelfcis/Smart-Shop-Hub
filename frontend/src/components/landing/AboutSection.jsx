import { motion } from 'framer-motion'
import { ShieldCheck, Truck, CreditCard, HeadphonesIcon } from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: 'Buyer Protection',
    description: 'Shop with confidence. Every purchase is protected by our buyer guarantee.'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Cash on delivery available. Track your orders from dispatch to your doorstep.'
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Multiple payment options with end-to-end security on every transaction.'
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    description: 'Our customer support team is always ready to help you with any issue.'
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/4 via-transparent to-cyan/4 pointer-events-none" />
      <div className="absolute top-0 left-1/4 h-72 w-72 bg-primary/8 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 bg-violet/8 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Why Smart Shop Hub
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mb-4">
              Shopping Made <span className="gradient-text">Simple & Safe</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
              Smart Shop Hub connects buyers and sellers across Egypt and beyond.
              We make it easy to find what you need, sell what you have, and transact with complete confidence.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-violet/20 flex items-center justify-center mb-4 group-hover:shadow-glow transition-all duration-300">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-text-primary mb-2 text-lg">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glass-card rounded-2xl p-8 md:p-12 border-primary/25"
        >
          <h3 className="font-display font-bold text-2xl text-text-primary mb-4">Our Mission</h3>
          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl">
            We're building Egypt's most trusted general marketplace — a platform where anyone can buy and sell
            anything safely. From electronics to fashion, home goods to handmade crafts, Smart Shop Hub is your
            one-stop destination for everything you need. Fair prices, real sellers, and a smooth experience every time.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
