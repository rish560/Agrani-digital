import { Cloud, Strategy, ChartLine, Gear, ArrowRight, Database, ShieldCheck, Users, Lightbulb, Rocket, CheckCircle, ArrowUpRight, type Icon as PhosphorIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useState } from 'react'

// Strategic Consulting Icon Component
const StrategicConsultingIcon = () => (
  <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
    <defs>
      <linearGradient id="stratGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="stratShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    
    {/* Modern geometric strategic icon */}
    <g filter="url(#stratShadow)">
      {/* Three ascending blocks representing growth/strategy */}
      <rect x="15" y="45" width="18" height="25" rx="2" fill="url(#stratGrad)" opacity="0.7"/>
      <rect x="31" y="32" width="18" height="38" rx="2" fill="url(#stratGrad)" opacity="0.85"/>
      <rect x="47" y="18" width="18" height="52" rx="2" fill="url(#stratGrad)"/>
      
      {/* Strategic overlay lines */}
      <line x1="10" y1="50" x2="70" y2="20" stroke="white" strokeWidth="2" opacity="0.3"/>
      <line x1="10" y1="58" x2="70" y2="28" stroke="white" strokeWidth="1.5" opacity="0.2"/>
    </g>
  </svg>
);

interface ServicesSectionProps {
  onNavigateToContact: () => void
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

interface Service {
  icon: PhosphorIcon
  title: string
  tagline: string
  description: string
  details: string[]
  color: string
}

const services: Service[] = [
  {
    icon: Lightbulb,
    title: 'Strategic Consulting',
    tagline: 'Vision to Execution',
    description: 'Transform your business with data-driven strategic insights and actionable roadmaps that align technology with your business objectives.',
    details: [
      'Digital Transformation Strategy',
      'Business Process Optimization',
      'Technology Roadmap Development',
      'Change Management',
      'Enterprise Architecture',
      'IT Governance & Compliance'
    ],
    color: 'oklch(0.15 0 0)'
  },
  {
    icon: Cloud,
    title: 'Cloud Consulting',
    tagline: 'Scale with Confidence',
    description: 'Accelerate innovation with scalable, secure, and cost-effective cloud solutions designed for modern enterprise needs.',
    details: [
      'Cloud Migration & Modernization',
      'Multi-Cloud Strategy',
      'Cloud-Native Architecture',
      'DevOps & CI/CD Implementation',
      'Cloud Security & Compliance',
      'Cost Optimization'
    ],
    color: 'oklch(0.15 0 0)'
  },
  {
    icon: ChartLine,
    title: 'Data & Analytics',
    tagline: 'Insights that Drive Action',
    description: 'Unlock the power of your data with advanced analytics and AI-driven insights that enable smarter, faster decisions.',
    details: [
      'Data Strategy & Governance',
      'Business Intelligence Solutions',
      'Predictive Analytics',
      'Machine Learning & AI',
      'Data Warehousing',
      'Real-time Analytics Platforms'
    ],
    color: 'oklch(0.15 0 0)'
  },
  {
    icon: Gear,
    title: 'Implementation & Integration',
    tagline: 'Flawless Execution',
    description: 'Seamlessly execute and integrate cutting-edge solutions into your existing ecosystem with minimal disruption.',
    details: [
      'System Integration',
      'API Development & Management',
      'Legacy System Modernization',
      'Microservices Architecture',
      'Automation & Orchestration',
      'Quality Assurance & Testing'
    ],
    color: 'oklch(0.15 0 0)'
  }
]

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const [isHovered, setIsHovered] = useState(false)
  const Icon = service.icon

  return (
    <motion.div 
      variants={cardVariants}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative h-full"
    >
      <Card className="h-full overflow-hidden border border-border/50 transition-all duration-500 hover:shadow-[0_20px_70px_rgba(0,0,0,0.15)] hover:scale-[1.02] hover:border-primary/30 bg-gradient-to-br from-card via-card to-primary/5">
        <CardHeader className="space-y-4 pb-4">
          <div className="flex items-start justify-between">
            <motion.div 
              className="relative"
              animate={{ 
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
            >
              <div className="absolute inset-0 bg-foreground/5 rounded-2xl blur-xl scale-150" />
              <div className={`relative rounded-2xl flex items-center justify-center overflow-hidden ${
                service.title === 'Cloud Consulting' 
                  ? 'w-32 h-32 bg-white p-3' 
                  : service.title === 'Strategic Consulting'
                  ? 'w-32 h-32 bg-white p-3'
                  : service.title === 'Data & Analytics'
                  ? 'w-32 h-32 bg-white p-3'
                  : service.title === 'Implementation & Integration'
                  ? 'w-32 h-32 bg-white p-3'
                  : 'w-16 h-16 bg-foreground text-background'
              }`}>
                {service.title === 'Cloud Consulting' ? (
                  <img src="/Gemini_Generated_Image_einkr7einkr7eink-removebg-preview.png" alt="Cloud Consulting" className="w-full h-full object-contain" />
                ) : service.title === 'Strategic Consulting' ? (
                  <StrategicConsultingIcon />
                ) : service.title === 'Data & Analytics' ? (
                  <img src="/Gemini_Generated_Image_9v2hv49v2hv49v2h-removebg-preview.png" alt="Data & Analytics" className="w-full h-full object-contain" />
                ) : service.title === 'Implementation & Integration' ? (
                  <img src="/Gemini_Generated_Image_talfjytalfjytalf-removebg-preview.png" alt="Implementation & Integration" className="w-full h-full object-contain" />
                ) : (
                  <Icon size={32} weight="bold" />
                )}
              </div>
            </motion.div>
            <motion.div
              animate={{ 
                x: isHovered ? 4 : 0,
                y: isHovered ? -4 : 0
              }}
              transition={{ duration: 0.3 }}
            >
              <ArrowUpRight 
                size={24} 
                className="text-muted-foreground group-hover:text-foreground transition-colors" 
                weight="bold"
              />
            </motion.div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold tracking-wider uppercase text-muted-foreground">
              {service.tagline}
            </div>
            <CardTitle className="text-2xl md:text-3xl leading-tight">
              {service.title}
            </CardTitle>
            <CardDescription className="text-base leading-relaxed">
              {service.description}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <Separator />
          
          <motion.div 
            className="space-y-3"
            animate={{ 
              height: isHovered ? 'auto' : 'auto'
            }}
          >
            {service.details.map((detail, idx) => (
              <motion.div
                key={detail}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-3 group/item"
              >
                <CheckCircle 
                  className="mt-0.5 flex-shrink-0 text-foreground/70 group-hover/item:text-foreground transition-colors" 
                  size={18} 
                  weight="fill" 
                />
                <span className="text-sm text-muted-foreground group-hover/item:text-foreground transition-colors leading-relaxed">
                  {detail}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </CardContent>

        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: isHovered 
              ? `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${service.color}05, transparent 40%)`
              : 'transparent'
          }}
          transition={{ duration: 0.3 }}
        />
      </Card>
    </motion.div>
  )
}

const FinancialServicesIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16">
    <defs>
      <linearGradient id="financialGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="finShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: 'rgb(96, 165, 250)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#financialGrad)" opacity="0.1"/>
    <g filter="url(#finShadow)">
      <path d="M 25 55 L 25 45 L 30 45 L 30 55 Z" fill="url(#financialGrad)" opacity="0.7"/>
      <path d="M 33 55 L 33 38 L 38 38 L 38 55 Z" fill="url(#financialGrad)" opacity="0.8"/>
      <path d="M 41 55 L 41 28 L 46 28 L 46 55 Z" fill="url(#financialGrad)"/>
      <path d="M 49 55 L 49 35 L 54 35 L 54 55 Z" fill="url(#financialGrad)" opacity="0.85"/>
      <path d="M 20 56 L 60 56" stroke="url(#financialGrad)" strokeWidth="2" strokeLinecap="round"/>
      <path d="M 25 44 L 30 39 L 38 45 L 43 35 L 46 38 L 54 28" stroke="url(#goldAccent)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="54" cy="28" r="3" fill="url(#goldAccent)"/>
      <path d="M 52 22 L 56 22 L 56 20 L 52 20 Z M 53 20 L 53 18 L 55 18 L 55 20" stroke="url(#goldAccent)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </g>
  </svg>
)

const HealthcareIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16">
    <defs>
      <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="healthShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <radialGradient id="healthGlow">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.3 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0 }} />
      </radialGradient>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#healthGlow)"/>
    <g filter="url(#healthShadow)">
      <rect x="28" y="18" width="24" height="44" rx="3" fill="white" stroke="url(#healthGrad)" strokeWidth="2"/>
      <path d="M 36 30 L 36 44 M 44 30 L 44 44" stroke="url(#healthGrad)" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="36" cy="26" r="2" fill="url(#healthGrad)"/>
      <circle cx="44" cy="26" r="2" fill="url(#healthGrad)"/>
      <rect x="32" cy="34" width="16" height="12" rx="2" fill="url(#healthGrad)" opacity="0.15"/>
      <path d="M 40 28 L 40 48" stroke="url(#healthGrad)" strokeWidth="4" strokeLinecap="round"/>
      <path d="M 30 38 L 50 38" stroke="url(#healthGrad)" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="40" cy="38" r="2" fill="white"/>
      <path d="M 25 50 Q 25 54 28 56 L 28 60 L 52 60 L 52 56 Q 55 54 55 50" stroke="url(#healthGrad)" strokeWidth="2" fill="none"/>
      <rect x="28" y="58" width="24" height="4" fill="url(#healthGrad)" opacity="0.3" rx="1"/>
    </g>
  </svg>
)

const TechnologyIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16">
    <defs>
      <linearGradient id="techGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="techShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <linearGradient id="screenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(96, 165, 250)', stopOpacity: 0.4 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.1 }} />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#techGrad)" opacity="0.1"/>
    <g filter="url(#techShadow)">
      <rect x="16" y="22" width="48" height="32" rx="3" fill="url(#techGrad)"/>
      <rect x="20" y="26" width="40" height="22" rx="1" fill="url(#screenGlow)"/>
      <rect x="20" y="26" width="40" height="22" rx="1" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
      <circle cx="40" cy="57" r="2" fill="url(#techGrad)"/>
      <path d="M 28 57 L 52 57" stroke="url(#techGrad)" strokeWidth="3" strokeLinecap="round"/>
      <rect x="32" y="59" width="16" height="2" rx="1" fill="url(#techGrad)" opacity="0.5"/>
      <circle cx="28" cy="34" r="2.5" fill="rgb(96, 165, 250)"/>
      <circle cx="52" cy="34" r="2.5" fill="rgb(147, 197, 253)"/>
      <path d="M 26 40 L 30 36 L 34 40 M 46 36 L 50 40 L 54 36" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="24" y1="42" x2="32" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="48" y1="42" x2="56" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
  </svg>
)

const RetailIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16">
    <defs>
      <linearGradient id="retailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="retailShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#retailGrad)" opacity="0.1"/>
    <g filter="url(#retailShadow)">
      <path d="M 18 28 L 15 18 L 65 18 L 62 28 Z" fill="url(#retailGrad)" stroke="url(#retailGrad)" strokeWidth="2" strokeLinejoin="round"/>
      <rect x="18" y="28" width="44" height="28" rx="2" fill="white" stroke="url(#retailGrad)" strokeWidth="2.5"/>
      <path d="M 20 32 L 24 36 L 32 28" stroke="rgb(96, 165, 250)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="36" y="32" width="20" height="3" rx="1.5" fill="url(#retailGrad)" opacity="0.3"/>
      <rect x="36" y="38" width="16" height="3" rx="1.5" fill="url(#retailGrad)" opacity="0.3"/>
      <rect x="36" y="44" width="18" height="3" rx="1.5" fill="url(#retailGrad)" opacity="0.3"/>
      <path d="M 24 20 L 26 20 M 30 20 L 34 20 M 38 20 L 42 20 M 46 20 L 50 20 M 54 20 L 56 20" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="30" cy="60" r="4" fill="url(#retailGrad)"/>
      <circle cx="30" cy="60" r="2" fill="white"/>
      <circle cx="50" cy="60" r="4" fill="url(#retailGrad)"/>
      <circle cx="50" cy="60" r="2" fill="white"/>
      <path d="M 25 56 L 22 50 M 58 50 L 55 56" stroke="url(#retailGrad)" strokeWidth="2" strokeLinecap="round"/>
    </g>
  </svg>
)

const ManufacturingIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16">
    <defs>
      <linearGradient id="mfgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="mfgShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#mfgGrad)" opacity="0.1"/>
    <g filter="url(#mfgShadow)">
      <circle cx="28" cy="26" r="11" fill="none" stroke="url(#mfgGrad)" strokeWidth="3"/>
      <circle cx="28" cy="26" r="6" fill="url(#mfgGrad)"/>
      <circle cx="28" cy="26" r="3" fill="white"/>
      <line x1="28" y1="15" x2="28" y2="22" stroke="url(#mfgGrad)" strokeWidth="2" strokeLinecap="round"/>
      <rect x="18" y="35" width="20" height="26" rx="2" fill="url(#mfgGrad)"/>
      <rect x="42" y="28" width="22" height="33" rx="2" fill="url(#mfgGrad)" opacity="0.85"/>
      <rect x="22" y="42" width="4" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="28" y="42" width="4" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="22" y="50" width="4" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="28" y="50" width="4" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="46" y="34" width="5" height="8" rx="1" fill="white" opacity="0.9"/>
      <rect x="55" y="34" width="5" height="8" rx="1" fill="white" opacity="0.9"/>
      <rect x="46" y="44" width="5" height="8" rx="1" fill="white" opacity="0.9"/>
      <rect x="55" y="44" width="5" height="8" rx="1" fill="white" opacity="0.9"/>
      <rect x="46" y="54" width="14" height="4" rx="1" fill="rgba(255,255,255,0.5)"/>
      <path d="M 15 62 L 67 62" stroke="url(#mfgGrad)" strokeWidth="3" strokeLinecap="round"/>
      <line x1="23" y1="38" x2="28" y2="33" stroke="url(#mfgGrad)" strokeWidth="2" strokeLinecap="round"/>
    </g>
  </svg>
)

const ProfessionalServicesIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16">
    <defs>
      <linearGradient id="proGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(29, 78, 216)', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="proShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
        <feOffset dx="0" dy="2" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.3"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <linearGradient id="handleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'rgb(96, 165, 250)', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="36" fill="url(#proGrad)" opacity="0.1"/>
    <g filter="url(#proShadow)">
      <path d="M 24 32 L 40 20 L 56 32" fill="none" stroke="url(#proGrad)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      <rect x="26" y="32" width="28" height="30" rx="2" fill="url(#proGrad)"/>
      <rect x="30" y="42" width="20" height="20" rx="2" fill="white" opacity="0.15"/>
      <path d="M 35 40 L 35 45 M 45 40 L 45 45" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.8"/>
      <rect x="34" y="47" width="12" height="8" rx="1" fill="white" opacity="0.9"/>
      <circle cx="40" cy="51" r="1.5" fill="url(#proGrad)"/>
      <rect x="34" y="56" width="12" height="6" rx="1" fill="white" opacity="0.7"/>
      <rect x="32" y="24" width="16" height="9" rx="2" fill="url(#handleGrad)"/>
      <rect x="34" y="26" width="12" height="5" rx="1" fill="rgba(255,255,255,0.3)"/>
      <circle cx="40" cy="26" r="1.5" fill="white"/>
      <path d="M 20 63 L 60 63" stroke="url(#proGrad)" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="40" cy="16" r="3.5" fill="url(#handleGrad)"/>
      <path d="M 38 12 L 40 10 L 42 12" stroke="url(#handleGrad)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
  </svg>
)

const industries = [
  { icon: FinancialServicesIcon, name: 'Financial Services' },
  { icon: HealthcareIcon, name: 'Healthcare' },
  { icon: TechnologyIcon, name: 'Technology' },
  { icon: RetailIcon, name: 'Retail & E-commerce' },
  { icon: ManufacturingIcon, name: 'Manufacturing' },
  { icon: ProfessionalServicesIcon, name: 'Professional Services' }
]

export function ServicesSection({ onNavigateToContact }: ServicesSectionProps) {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_oklch(0.15_0_0_/_0.03),transparent_50%),radial-gradient(circle_at_70%_60%,_oklch(0.15_0_0_/_0.02),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div 
          className="text-center space-y-6 mb-12 sm:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block">
            <div className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">
              What We Do
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">Our Services</h2>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive consulting solutions designed to drive digital transformation, 
            optimize operations, and accelerate growth across your entire organization.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </motion.div>

        <Separator className="my-20" />

        <motion.div 
          className="space-y-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">Industries We Serve</h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Our domain expertise spans across multiple industries, enabling us to deliver 
              tailored solutions that address unique sector-specific challenges.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {industries.map((industry, idx) => {
              const IconComponent = industry.icon
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group"
                >
                  <div className="p-6 bg-card border-2 border-border rounded-xl text-center space-y-3 hover:bg-muted hover:border-foreground/20 hover:scale-105 transition-all duration-300 h-full flex flex-col items-center justify-center">
                    <div className="flex justify-center group-hover:scale-110 transition-transform">
                      <IconComponent />
                    </div>
                    <div className="text-sm font-medium leading-tight">{industry.name}</div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="relative inline-block p-12 bg-gradient-to-br from-foreground to-foreground/90 text-background rounded-2xl space-y-6 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_oklch(1_0_0_/_0.1),transparent_70%)]" />
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-background/80 max-w-xl mx-auto text-lg leading-relaxed mb-6">
                Let's discuss how our strategic and cloud consulting services can help you achieve your business objectives.
              </p>
              <Button 
                size="lg" 
                onClick={onNavigateToContact} 
                variant="secondary"
                className="group text-base px-8 py-6 bg-background text-foreground hover:bg-background/90 hover:scale-105 transition-all shadow-xl"
              >
                Schedule a Consultation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
