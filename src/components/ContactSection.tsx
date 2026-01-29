import { MapPin, Envelope, Phone, LinkedinLogo, TwitterLogo, ArrowRight } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

interface ContactSectionProps {
  onNavigate: (section: string) => void
}

export function ContactSection({ onNavigate }: ContactSectionProps) {
  return (
    <section className="py-12 sm:py-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Get in Touch</h2>
              <p className="text-background/80 leading-relaxed text-lg">
                Ready to transform your business? We'd love to hear from you. Whether you have a specific 
                project in mind or just want to explore possibilities, our team is here to help.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} weight="bold" />
                </div>
                <div>
                  <div className="font-bold mb-1">Office Address</div>
                  <div className="text-background/80">
                    WW-43, Sector 47<br />
                    Gurgaon - 122018<br />
                    Haryana, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Envelope size={24} weight="bold" />
                </div>
                <div>
                  <div className="font-bold mb-1">Email</div>
                  <a 
                    href="mailto:consult@agrani.digital" 
                    className="text-background/80 hover:text-background transition-colors"
                  >
                    consult@agrani.digital
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-background/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={24} weight="bold" />
                </div>
                <div>
                  <div className="font-bold mb-1">Business Hours</div>
                  <div className="text-background/80">
                    Monday - Friday: 9:00 AM - 6:00 PM IST<br />
                    Saturday - Sunday: Closed
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background/5 p-8 rounded-lg border border-background/20">
            <h3 className="text-2xl font-bold mb-6">Start a Conversation</h3>
            <div className="space-y-6">
              <p className="text-background/80">
                Our strategic consulting and cloud experts are ready to discuss your unique challenges and 
                explore how we can help drive your business forward.
              </p>
              
              <div className="space-y-4">
                <div className="border-l-2 border-background/40 pl-4 py-2">
                  <div className="font-semibold mb-1">Schedule a Free Consultation</div>
                  <p className="text-sm text-background/70">
                    Book a 30-minute discovery call with our team to discuss your needs and objectives.
                  </p>
                </div>
                
                <div className="border-l-2 border-background/40 pl-4 py-2">
                  <div className="font-semibold mb-1">Request a Proposal</div>
                  <p className="text-sm text-background/70">
                    Share your project requirements and receive a detailed proposal within 48 hours.
                  </p>
                </div>
                
                <div className="border-l-2 border-background/40 pl-4 py-2">
                  <div className="font-semibold mb-1">Partner With Us</div>
                  <p className="text-sm text-background/70">
                    Explore partnership opportunities and how we can collaborate to serve clients better.
                  </p>
                </div>
              </div>

              <Button 
                variant="outline" 
                size="lg"
                className="w-full bg-background text-foreground hover:bg-background/90 group"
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
                className="block text-background/70 hover:text-background transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => onNavigate('blog')}
                className="block text-background/70 hover:text-background transition-colors"
              >
                Blog
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="font-bold">Services</div>
            <div className="space-y-2 text-sm text-background/70">
              <div>Strategic Consulting</div>
              <div>Cloud Consulting</div>
              <div>Data & Analytics</div>
              <div>Implementation</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="font-bold">Connect</div>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinLogo size={20} weight="bold" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors"
                aria-label="Twitter"
              >
                <TwitterLogo size={20} weight="bold" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-background/60 border-t border-background/20 pt-8">
          <p>&copy; {new Date().getFullYear()} Agrani Digital. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
