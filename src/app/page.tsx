'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const featuredItems = [
  { name: 'Espresso', price: '$3', desc: 'Rich, bold single shot', icon: '☕' },
  { name: 'Cappuccino', price: '$4.50', desc: 'Smooth & creamy', icon: '🥛' },
  { name: 'Caramel Macchiato', price: '$5', desc: 'Sweet caramel drizzle', icon: '🍮' },
  { name: 'Cold Brew', price: '$4', desc: 'Slow-steeped perfection', icon: '🧊' }
]

const features = [
  { icon: '🌱', title: 'Organic Beans', description: 'Sourced from sustainable farms worldwide' },
  { icon: '👨‍🍳', title: 'Expert Baristas', description: 'Trained professionals crafting perfect cups' },
  { icon: '🍰', title: 'Fresh Pastries', description: 'Baked daily with love' }
]

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen relative overflow-hidden"
    >
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]" style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]" style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={isLoaded ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-7xl md:text-9xl mb-6"
          >
            ☕
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">
            Welcome to <span className="gradient-text">Cafe Haven</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Experience the art of perfect coffee. <span className="text-amber-500">Premium beans</span>, 
            expert craftsmanship, and a cozy ambiance await you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/menu" className="btn-primary px-10 py-4 rounded-full text-lg">
              View Menu →
            </Link>
            <Link href="/contact" className="btn-outline px-10 py-4 rounded-full text-lg">
              Visit Us
            </Link>
          </div>

          {/* Featured Items Preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glow-card rounded-xl p-4 text-center"
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-white font-semibold">{item.name}</div>
                <div className="text-amber-500 text-sm">{item.price}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why <span className="gradient-text">Cafe Haven</span>?
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              What makes our coffee special
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glow-card rounded-2xl p-8 text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 mb-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center glow-card rounded-3xl p-10 border-amber-500/30"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready for Your Perfect Cup?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Visit us today and discover why we're the city's favorite coffee spot.
          </p>
          <Link href="/contact" className="btn-primary inline-block px-12 py-4 rounded-full text-lg">
            Get Directions →
          </Link>
        </motion.div>
      </section>
    </motion.div>
  )
}