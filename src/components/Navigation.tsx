import { useState } from 'react'
import { motion } from 'framer-motion'
import { House, Briefcase, Users, Target, Article, Envelope, List, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavigationProps {
  currentSection: string
  onNavigate: (section: string) => void
}

const navItems = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'about', label: 'About Us', icon: Users },
  { id: 'vision', label: 'Vision & Mission', icon: Target },
  { id: 'blog', label: 'Blog', icon: Article },
  { id: 'contact', label: 'Contact', icon: Envelope },
]

export function Navigation({ currentSection, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavigate = (section: string) => {
    onNavigate(section)
    setMobileMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-gray-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-0">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => handleNavigate('home')}
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <img src="/final-logo.png" alt="Agrani Digital" className="h-16 sm:h-20 md:h-25 w-auto" />
          </motion.button>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = currentSection === item.id
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={cn(
                    "relative px-3 py-0.5 rounded-md text-sm font-medium flex items-center gap-2 group overflow-hidden transition-all duration-300",
                    isActive
                      ? "text-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  <div className="relative z-10">
                    <Icon className="opacity-60 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>
                  <span className="relative z-10">
                    {item.label}
                  </span>
                </motion.button>
              )
            })}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <List />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <motion.div 
            className="md:hidden mt-4 pb-4 space-y-2"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = currentSection === item.id
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={cn(
                    "relative w-full px-4 py-3 rounded-md text-sm font-medium flex items-center gap-3 overflow-hidden",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground"
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {!isActive && (
                    <motion.div
                      className="absolute inset-0 bg-muted rounded-md"
                      initial={{ opacity: 0, x: '-100%' }}
                      whileHover={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  <motion.div
                    className="relative z-10"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className={cn(!isActive && "group-hover:opacity-100")} />
                  </motion.div>
                  <span className={cn("relative z-10", !isActive && "group-hover:text-foreground")}>
                    {item.label}
                  </span>
                </motion.button>
              )
            })}
          </motion.div>
        )}
      </div>
    </nav>
  )
}
