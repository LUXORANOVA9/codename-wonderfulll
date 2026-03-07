'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Voyages', href: '#voyages' },
    { label: 'Worlds', href: '#worlds' },
    { label: 'Innovation', href: '#innovation' },
    { label: 'Plan Launch', href: '#plan' },
  ]

  return (
    <>
      <nav 
        className="fixed top-4 left-0 right-0 z-50 px-4 lg:px-16 pointer-events-auto" 
        aria-label="Primary"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="/" 
            className="inline-flex items-center liquid-glass-strong rounded-full p-2" 
            aria-label="Codename Wonderful Tisai home"
          >
            <span className="font-heading text-xl italic text-white">Tisai</span>
          </a>

          {/* Center pill (desktop only) */}
          <div className="hidden lg:flex liquid-glass rounded-full px-3 py-1 items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="px-3 py-2 text-sm font-medium text-[rgba(255,255,255,0.9)] font-body hover:text-white transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#claim"
              className="ml-2 bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium font-body inline-flex items-center gap-2 focus-ring hover:bg-opacity-90 transition-all"
            >
              Claim a Spot <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden liquid-glass-strong rounded-full p-3 text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[hsl(213_45%_30%)]/95 backdrop-blur-xl lg:hidden pt-24"
          >
            <nav className="flex flex-col items-center gap-6 p-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-heading text-2xl italic text-white hover:text-white/80 transition-colors"
                  href={link.href}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                href="#claim"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 bg-white text-black rounded-full px-6 py-3 text-sm font-medium font-body inline-flex items-center gap-2"
              >
                Claim a Spot <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
