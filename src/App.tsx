import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { ServicesSection } from '@/components/ServicesSection'
import { AboutSection } from '@/components/AboutSection'
import { VisionMissionSection } from '@/components/VisionMissionSection'
import { BlogSection } from '@/components/BlogSection'
import { ContactSection } from '@/components/ContactSection'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const { scrollYProgress } = useScroll()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const yOffset = -73
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -66% 0px',
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
          window.history.replaceState(null, '', entry.target.id === 'home' ? '/' : `#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) {
      setTimeout(() => scrollToSection(hash), 100)
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-500 z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      
      <Navigation currentSection={activeSection} onNavigate={scrollToSection} />
      
      <main>
        <section id="home">
          <HeroSection
            onNavigateToServices={() => scrollToSection('services')}
            onNavigateToContact={() => scrollToSection('contact')}
          />
        </section>

        <section id="services">
          <ServicesSection onNavigateToContact={() => scrollToSection('contact')} />
        </section>

        <section id="about">
          <AboutSection />
        </section>

        <section id="vision">
          <VisionMissionSection />
        </section>

        <section id="blog">
          <BlogSection onNavigateToContact={() => scrollToSection('contact')} />
        </section>

        <section id="contact">
          <ContactSection onNavigate={scrollToSection} />
        </section>
      </main>
    </div>
  )
}

export default App