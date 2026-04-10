'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface MenuItem {
  name: string
  description: string
  price: string
  category: string
}

const menuItems: MenuItem[] = [
  { name: 'Espresso', description: 'Bold single shot', price: '$3', category: 'Coffee' },
  { name: 'Americano', description: 'Espresso with hot water', price: '$3.50', category: 'Coffee' },
  { name: 'Latte', description: 'Espresso with steamed milk', price: '$4.50', category: 'Coffee' },
  { name: 'Cappuccino', description: 'Equal parts espresso, milk, foam', price: '$4.50', category: 'Coffee' },
  { name: 'Mocha', description: 'Chocolate + espresso + milk', price: '$5', category: 'Coffee' },
  { name: 'Caramel Macchiato', description: 'Vanilla, milk, espresso, caramel', price: '$5', category: 'Coffee' },
  { name: 'Cold Brew', description: 'Slow-steeped for 20 hours', price: '$4', category: 'Cold' },
  { name: 'Iced Latte', description: 'Chilled espresso & milk', price: '$4.50', category: 'Cold' },
  { name: 'Frappuccino', description: 'Blended ice coffee', price: '$5.50', category: 'Cold' },
  { name: 'Croissant', description: 'Flaky buttery pastry', price: '$3.50', category: 'Bakery' },
  { name: 'Blueberry Muffin', description: 'Fresh baked muffin', price: '$3', category: 'Bakery' },
  { name: 'Cinnamon Roll', description: 'Warm glazed pastry', price: '$4', category: 'Bakery' }
]

export default function Menu() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const categories = ['All', 'Coffee', 'Cold', 'Bakery']
  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory)

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen py-20 relative"
    >
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-40 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[100px]" style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }} />
      <div className="absolute bottom-40 left-0 w-[400px] h-[400px] rounded-full opacity-10 blur-[80px]" style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-text">Menu</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Handcrafted with love, served with passion
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-amber-500 text-slate-900 shadow-lg'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glow-card rounded-2xl p-6"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                <span className="text-amber-500 font-bold">{item.price}</span>
              </div>
              <p className="text-slate-400 text-sm">{item.description}</p>
              <span className="inline-block mt-3 text-xs bg-amber-500/20 text-amber-500 px-2 py-1 rounded">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}