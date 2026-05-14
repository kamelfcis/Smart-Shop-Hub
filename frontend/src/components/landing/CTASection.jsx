import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import { Button } from '../ui/button'
import { useAuth } from '../../context/AuthContext'

export default function CTASection() {
  const { user } = useAuth()

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/8 blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl border border-primary/20 p-12 shadow-glow-lg"
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-dark to-cyan shadow-glow mb-6">
            <ShoppingBag className="h-8 w-8 text-white" />
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-text-primary mb-4">
            Ready to Start <span className="gradient-text">Shopping?</span>
          </h2>

          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of shoppers already saving on Smart Shop Hub. Sign up free and discover
            amazing products at unbeatable prices — or list your own items and start earning today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <>
                <Button size="xl" variant="cyber" asChild>
                  <Link to="/products">
                    <ShoppingBag className="h-5 w-5" />
                    Browse All Products
                  </Link>
                </Button>
                <Button size="xl" variant="outline" asChild>
                  <Link to="/sell">
                    List an Item <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button size="xl" variant="cyber" asChild>
                  <Link to="/signup">
                    <ShoppingBag className="h-5 w-5" />
                    Get Started Free
                  </Link>
                </Button>
                <Button size="xl" variant="outline" asChild>
                  <Link to="/products">
                    Browse Products <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </>
            )}
          </div>

          <p className="mt-6 text-xs text-text-muted">
            Free to join. No hidden fees. Cash on delivery available.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
