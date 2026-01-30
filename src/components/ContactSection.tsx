import { MapPin, Envelope, Phone, LinkedinLogo, TwitterLogo, ArrowRight } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface ContactSectionProps {
  onNavigate: (section: string) => void
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  return (
    <section className="py-12 sm:py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-8 sm:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">Get in Touch</h2>
              <p className="text-white/90 leading-relaxed text-base sm:text-lg md:text-xl">
                Ready to transform your business? We'd love to hear from you. Whether you have a specific 
                project in mind or just want to explore possibilities, our team is here to help.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} weight="bold" className="text-white" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-white">Office Address</div>
                  <div className="text-white/90">
                    WW-43, Sector 47<br />
                    Gurgaon - 122018<br />
                    Haryana, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Envelope size={24} weight="bold" className="text-white" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-white">Email</div>
                  <a 
                    href="mailto:consult@agrani.digital" 
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    consult@agrani.digital
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={24} weight="bold" className="text-white" />
                </div>
                <div>
                  <div className="font-bold mb-1 text-white">Business Hours</div>
                  <div className="text-white/90">
                    Monday - Friday: 9:00 AM - 6:00 PM IST<br />
                    Saturday - Sunday: Closed
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-white">Start a Conversation</h3>
            <div className="space-y-6">
              <p className="text-white/90">
                Our strategic consulting and cloud experts are ready to discuss your unique challenges and 
                explore how we can help drive your business forward.
              </p>
              
              <div className="space-y-4">
                <div className="border-l-2 border-white pl-4 py-2">
                  <div className="font-semibold mb-1 text-white">Schedule a Free Consultation</div>
                  <p className="text-sm text-white/80">
                    Book a 30-minute discovery call with our team to discuss your needs and objectives.
                  </p>
                </div>
                
                <div className="border-l-2 border-white pl-4 py-2">
                  <div className="font-semibold mb-1 text-white">Request a Proposal</div>
                  <p className="text-sm text-white/80">
                    Share your project requirements and receive a detailed proposal within 48 hours.
                  </p>
                </div>
                
                <div className="border-l-2 border-white pl-4 py-2">
                  <div className="font-semibold mb-1 text-white">Partner With Us</div>
                  <p className="text-sm text-white/80">
                    Explore partnership opportunities and how we can collaborate to serve clients better.
                  </p>
                </div>
              </div>

              <Button 
                variant="outline" 
                size="lg"
                className="w-full bg-white/10 text-white hover:bg-white/20 group border-white/30 hover:border-white"
                onClick={() => window.location.href = 'mailto:consult@agrani.digital'}
              >
                Send Us a Message
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </motion.div>

        <Separator className="bg-background/20 mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <div className="text-2xl font-bold">Agrani Digital</div>
            <p className="text-background/70 text-sm leading-relaxed">
              Strategic excellence and cloud innovation for the modern enterprise.
            </p>
          </div>

          <div className="space-y-4">
            <div className="font-bold">Quick Links</div>
            <div className="space-y-2 text-sm">
              <button
                onClick={() => onNavigate('home')}
                className="block text-background/70 hover:text-background transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="block text-background/70 hover:text-background transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="block text-white/80 hover:text-white transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => onNavigate('blog')}
                className="block text-white/80 hover:text-white transition-colors"
              >
                Blog
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="font-bold text-white">Services</div>
            <div className="space-y-2 text-sm text-white/80">
              <div>Strategic Consulting</div>
              <div>Cloud Consulting</div>
              <div>Data & Analytics</div>
              <div>Implementation</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="font-bold text-white">Connect</div>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinLogo size={20} weight="bold" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/20 border border-white/30 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Twitter"
              >
                <TwitterLogo size={20} weight="bold" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-400 border-t border-gray-700 pt-8">
          <p>&copy; {new Date().getFullYear()} Agrani Digital. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
