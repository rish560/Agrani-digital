import { Target, Rocket, Compass, Path } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

export function VisionMissionSection() {
  return (
    <section className="py-12 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="text-center space-y-4 mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Vision & Mission</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
            Our guiding principles that shape the future we're building and the impact we aspire to create.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-full">
              <Target size={24} weight="bold" />
              <span className="font-bold text-lg">Our Vision</span>
            </div>

            <div className="relative">
              <div className="sketch-grain bg-card border-l-4 border-foreground p-8 rounded-lg space-y-4">
                <p className="text-xl font-semibold leading-relaxed">
                  To be the world's most trusted partner in digital transformation, empowering organizations 
                  to harness the full potential of technology for sustainable competitive advantage.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We envision a future where every business—regardless of size or industry—can leverage 
                  cutting-edge technology to innovate, grow, and thrive. Our vision extends beyond technical 
                  excellence to creating lasting value for our clients, their customers, and society at large.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  By 2030, we aim to have transformed 1,000+ organizations across the globe, establishing 
                  new benchmarks for strategic consulting excellence and cloud innovation.
                </p>
              </div>

              <div className="absolute -right-4 -bottom-4 opacity-5">
                <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="2"/>
                  <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-full">
              <Rocket size={24} weight="bold" />
              <span className="font-bold text-lg">Our Mission</span>
            </div>

            <div className="relative">
              <div className="sketch-grain bg-card border-l-4 border-foreground p-8 rounded-lg space-y-4">
                <p className="text-xl font-semibold leading-relaxed">
                  To deliver exceptional strategic and cloud consulting services that drive measurable 
                  business outcomes through innovation, expertise, and unwavering commitment to client success.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We are committed to understanding our clients' unique challenges and opportunities, then 
                  crafting tailored solutions that align technology investments with business strategy. Our 
                  mission is realized through:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-foreground mt-1">•</span>
                    <span>Providing strategic guidance that transforms vision into actionable roadmaps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground mt-1">•</span>
                    <span>Delivering cloud solutions that are secure, scalable, and cost-effective</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground mt-1">•</span>
                    <span>Fostering a culture of continuous learning and innovation within our team</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-foreground mt-1">•</span>
                    <span>Building enduring partnerships based on transparency and mutual respect</span>
                  </li>
                </ul>
              </div>

              <div className="absolute -left-4 -top-4 opacity-5">
                <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path d="M100 20 L180 100 L100 180 L20 100 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <path d="M100 50 L150 100 L100 150 L50 100 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-muted/50 p-8 rounded-lg space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-foreground text-background rounded-lg flex items-center justify-center">
                <Compass size={24} weight="bold" />
              </div>
              <h3 className="text-2xl font-bold font-body">Strategic Approach</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              We begin every engagement with deep discovery—understanding your business context, competitive 
              landscape, and strategic objectives. This foundation enables us to design solutions that don't 
              just solve technical problems but drive business transformation.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our methodology combines industry best practices with innovative thinking, ensuring that our 
              recommendations are both proven and forward-looking. We measure success not by projects completed, 
              but by outcomes achieved and value created.
            </p>
          </div>

          <div className="bg-muted/50 p-8 rounded-lg space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-foreground text-background rounded-lg flex items-center justify-center">
                <Path size={24} weight="bold" />
              </div>
              <h3 className="text-2xl font-bold font-body">Our Journey Forward</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              As technology continues to evolve at an unprecedented pace, so do we. We invest heavily in 
              research and development, maintaining partnerships with leading technology providers and academic 
              institutions to stay at the forefront of innovation.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our roadmap includes expanding our AI and machine learning capabilities, deepening our expertise 
              in emerging cloud technologies, and continuing to build a diverse, world-class team that reflects 
              the global nature of business today.
            </p>
          </div>
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="inline-block max-w-4xl p-8 bg-foreground text-background rounded-lg space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold">Committed to Your Success</h3>
            <p className="text-background/80 leading-relaxed">
              Every member of our team wakes up each day focused on one goal: helping you achieve yours. 
              Whether you're embarking on a cloud migration, reimagining your business model, or optimizing 
              operations, we're here to guide you every step of the way with expertise, integrity, and genuine 
              partnership.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
