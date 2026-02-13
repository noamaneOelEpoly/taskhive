import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

interface NavbarProps {
  onTryDemo: () => void
}

export default function Navbar({ onTryDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg border-b border-amber-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-amber-300/50 transition-shadow">
              <span className="text-white font-bold text-lg">🐝</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
              TaskHive
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              How It Works
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              Pricing
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              Testimonials
            </a>
            <button
              onClick={onTryDemo}
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:shadow-lg hover:shadow-amber-300/30 transition-all duration-200 active:scale-95"
            >
              Try Demo →
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-amber-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-amber-100 animate-fade-in-up">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" onClick={() => setMobileOpen(false)} className="block text-gray-600 hover:text-amber-600 py-2">
              Features
            </a>
            <a href="#how-it-works" onClick={() => setMobileOpen(false)} className="block text-gray-600 hover:text-amber-600 py-2">
              How It Works
            </a>
            <a href="#pricing" onClick={() => setMobileOpen(false)} className="block text-gray-600 hover:text-amber-600 py-2">
              Pricing
            </a>
            <a href="#testimonials" onClick={() => setMobileOpen(false)} className="block text-gray-600 hover:text-amber-600 py-2">
              Testimonials
            </a>
            <button
              onClick={() => {
                setMobileOpen(false)
                onTryDemo()
              }}
              className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Try Demo →
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
