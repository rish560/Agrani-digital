import { ArrowRight } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface HeroSectionProps {
  onNavigateToServices: () => void
  onNavigateToContact: () => void
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
}

export function HeroSection({ onNavigateToServices, onNavigateToContact }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 via-transparent to-transparent"></div>
      
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 md:py-32 text-center">
        <motion.div 
          className="space-y-4 sm:space-y-6 md:space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            variants={itemVariants}
            className="inline-block px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-50 border border-blue-100 rounded-full text-xs sm:text-sm font-semibold text-blue-700 mb-2 sm:mb-4"
          >
            Strategic Excellence. Cloud Innovation.
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] max-w-5xl mx-auto text-gray-900 px-2"
          >
            Transforming Businesses Through{' '}
            <span className="text-blue-800 font-extrabold">Strategic</span>{' '}
            <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-purple-500 bg-clip-text text-transparent font-extrabold">Insight</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal px-2"
          >
            Agrani Digital empowers organizations to navigate complex technological landscapes with confidence. 
            We deliver world-class strategic consulting and cloud transformation services that drive measurable 
            business outcomes and sustainable competitive advantage.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-4 sm:pt-6 w-full sm:w-auto px-4 sm:px-0"
          >
            <Button
              size="lg"
              onClick={onNavigateToServices}
              className="group text-sm sm:text-base px-6 py-5 sm:px-8 sm:py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 font-semibold w-full sm:w-auto"
            >
              Explore Our Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onNavigateToContact}
              className="text-sm sm:text-base px-6 py-5 sm:px-8 sm:py-6 w-full sm:w-auto hover:bg-foreground hover:text-background transition-all duration-200"
            >
              Get in Touch
            </Button>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="space-y-2">
              <div className="text-4xl font-bold">10+</div>
              <div className="text-sm text-muted-foreground">Years of Excellence</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">100+</div>
              <div className="text-sm text-muted-foreground">Successful Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">50+</div>
              <div className="text-sm text-muted-foreground">Enterprise Clients</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground rounded-full"></div>
        </div>
      </div>
    </section>
  )
}
