import { motion } from 'framer-motion'
import { Heart, Globe, Zap, Users } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Support Artists',
    description: 'Direct support for creators — every purchase goes directly to the artist.'
  },
  {
    icon: Globe,
    title: 'Global Community',
    description: 'Connect with artists and art lovers from around the world.'
  },
  {
    icon: Zap,
    title: 'Quick & Easy',
    description: 'List your artwork or browse beautiful creations in minutes.'
  },
  {
    icon: Users,
    title: 'Trusted Platform',
    description: 'Safe, secure transactions with buyer and seller protection.'
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-cyan/5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 h-72 w-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 bg-violet/10 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              About YADAWY
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-text-primary mb-4">
              Empowering <span className="gradient-text">Artists Worldwide</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed">
              YADAWY is a premium art marketplace dedicated to connecting talented artists with art enthusiasts.
              We believe in creating a space where creativity thrives and direct support reaches creators.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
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
                <h3 className="font-display font-semibold text-text-primary mb-2 text-lg">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glass-card rounded-2xl p-8 md:p-12 border-primary/25"
        >
          <h3 className="font-display font-bold text-2xl text-text-primary mb-4">Our Mission</h3>
          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl">
            We're committed to building a platform where artists have complete creative freedom and fair compensation
            for their work. YADAWY protects your intellectual property with watermarking, ensures secure transactions,
            and provides tools to grow your artistic career. Whether you're a professional artist or just starting out,
            YADAWY is your platform to showcase, sell, and succeed.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
