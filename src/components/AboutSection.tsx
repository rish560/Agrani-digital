import { Lightbulb, Users, Trophy, Handshake, ChartLineUp, ShieldCheck, Sparkle } from '@phosphor-icons/react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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
      damping: 15,
    },
  },
}

const floatingVariants = {
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  },
}

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We embrace cutting-edge technologies and methodologies to deliver solutions that keep our clients ahead of the curve.',
      color: 'from-amber-500/20 to-yellow-500/20',
      iconColor: 'text-amber-500',
    },
    {
      icon: Handshake,
      title: 'Client Partnership',
      description: 'Your success is our success. We build long-term relationships founded on trust, transparency, and mutual growth.',
      color: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-500',
    },
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'We set the highest standards for quality, performance, and outcomes in every engagement.',
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-500',
    },
    {
      icon: ChartLineUp,
      title: 'Results Driven',
      description: 'Our focus is on delivering measurable business impact and tangible ROI for every project.',
      color: 'from-green-500/20 to-emerald-500/20',
      iconColor: 'text-green-500',
    },
    {
      icon: ShieldCheck,
      title: 'Integrity',
      description: 'We operate with unwavering ethical standards, ensuring security, compliance, and confidentiality.',
      color: 'from-red-500/20 to-orange-500/20',
      iconColor: 'text-red-500',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe the best outcomes emerge from diverse perspectives working together toward common goals.',
      color: 'from-indigo-500/20 to-violet-500/20',
      iconColor: 'text-indigo-500',
    }
  ]

  return (
    <section ref={ref} className="py-12 sm:py-24 relative overflow-hidden bg-gray-50">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-blue-50/30"></div>
      
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 sm:mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 border border-blue-200 rounded-full mb-4">
              <Sparkle className="text-blue-600" weight="fill" size={20} />
              <span className="text-sm font-medium text-blue-700">Who We Are</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
              About{' '}
              <span className="relative inline-block text-blue-600">
                Agrani Digital
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-amber-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </span>
            </h2>
            
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Founded on the principle that technology should be an enabler of business strategy—not 
                a constraint—Agrani Digital has grown into a trusted partner for organizations navigating 
                the complexities of digital transformation.
              </p>
              <p>
                Our team comprises seasoned strategists, cloud architects, data scientists, and implementation 
                experts who bring decades of combined experience across industries and technologies. We don't 
                just understand technology; we understand business, and how to leverage one to transform the other.
              </p>
              <p>
                What sets us apart is our holistic approach. We don't offer one-size-fits-all solutions. 
                Instead, we take the time to understand your unique challenges, organizational culture, and 
                strategic objectives. This enables us to craft customized strategies and solutions that deliver 
                real, sustainable value.
              </p>
              <p>
                From Fortune 500 enterprises to innovative mid-market companies, our clients trust us to guide 
                their most critical technology initiatives. We've helped organizations migrate mission-critical 
                workloads to the cloud, implement data-driven decision-making frameworks, optimize operational 
                efficiency, and navigate complex regulatory environments.
              </p>
            </div>
          </div>

          <motion.div 
            className="relative"
            variants={floatingVariants}
            animate="animate"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/30 via-indigo-500/30 to-purple-500/30 rounded-3xl blur-3xl"></div>
            <div className="absolute -inset-2 bg-gradient-to-br from-cyan-400/10 via-blue-500/10 to-violet-500/10 rounded-3xl blur-xl"></div>
            <div className="relative bg-gradient-to-br from-white via-blue-50/40 to-purple-50/30 backdrop-blur-sm border-2 border-blue-300/60 p-8 rounded-3xl shadow-2xl overflow-hidden">
              
              {/* Animated gradient overlay */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 rounded-3xl"
                animate={{ 
                  background: [
                    'linear-gradient(to bottom right, rgb(59 130 246 / 0.05), transparent, rgb(168 85 247 / 0.05))',
                    'linear-gradient(to bottom right, rgb(168 85 247 / 0.05), transparent, rgb(59 130 246 / 0.05))',
                    'linear-gradient(to bottom right, rgb(59 130 246 / 0.05), transparent, rgb(168 85 247 / 0.05))'
                  ]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <svg className="w-full h-auto relative z-10" viewBox="0 0 500 450" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(79, 70, 229)" stopOpacity="1" />
                    <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="1" />
                    <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(14, 165, 233)" stopOpacity="1" />
                    <stop offset="100%" stopColor="rgb(6, 182, 212)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="dataGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="1" />
                    <stop offset="100%" stopColor="rgb(147, 51, 234)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="hybridGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="1" />
                    <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgb(251, 191, 36)" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="rgb(245, 158, 11)" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="strategicGlow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <filter id="softGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <radialGradient id="pulseGrad">
                    <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="rgb(99, 102, 241)" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="glowGrad">
                    <stop offset="0%" stopColor="rgb(255, 255, 255)" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="rgb(255, 255, 255)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                
                {/* Orbiting particles around center */}
                {[...Array(12)].map((_, i) => {
                  const angle = (i / 12) * 360;
                  const radius = 140;
                  const x = 250 + radius * Math.cos((angle * Math.PI) / 180);
                  const y = 200 + radius * Math.sin((angle * Math.PI) / 180);
                  return (
                    <motion.circle
                      key={`orbit-${i}`}
                      cx={x}
                      cy={y}
                      r="2"
                      fill="url(#accentGrad)"
                      filter="url(#softGlow)"
                      animate={{
                        opacity: [0.3, 1, 0.3],
                        r: [2, 3, 2],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.25,
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}

                {/* Central Business Strategy Core */}
                <motion.g
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                >
                  {/* Multiple pulsing rings with different speeds */}
                  <motion.circle
                    cx="250" cy="200" r="80"
                    fill="none"
                    stroke="url(#pulseGrad)"
                    strokeWidth="40"
                    animate={{ 
                      r: [60, 110, 60],
                      opacity: [0.9, 0, 0.9]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                  />
                  <motion.circle
                    cx="250" cy="200" r="80"
                    fill="none"
                    stroke="url(#pulseGrad)"
                    strokeWidth="30"
                    animate={{ 
                      r: [70, 120, 70],
                      opacity: [0.7, 0, 0.7]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 1 }}
                  />
                  
                  {/* Outer ring with glow */}
                  <circle cx="250" cy="200" r="65" fill="none" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="1" />
                  
                  {/* Core circle with enhanced gradients */}
                  <circle cx="250" cy="200" r="60" fill="url(#coreGrad)" filter="url(#strategicGlow)" />
                  <circle cx="250" cy="200" r="60" fill="url(#glowGrad)" opacity="0.2" />
                  
                  {/* Rotating border */}
                  <motion.circle
                    cx="250" cy="200" r="60"
                    fill="none"
                    stroke="rgb(255, 255, 255)"
                    strokeWidth="2"
                    strokeDasharray="8,8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "250px 200px" }}
                  />
                  
                  {/* Inner rotating pattern */}
                  <motion.g
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "250px 200px" }}
                  >
                    {[0, 120, 240].map((angle) => (
                      <line
                        key={`inner-${angle}`}
                        x1="250"
                        y1="200"
                        x2={250 + 40 * Math.cos((angle * Math.PI) / 180)}
                        y2={200 + 40 * Math.sin((angle * Math.PI) / 180)}
                        stroke="rgba(255, 255, 255, 0.3)"
                        strokeWidth="1"
                      />
                    ))}
                  </motion.g>
                  
                  {/* Center icon - enhanced business strategy symbol */}
                  <g filter="url(#softGlow)">
                    <path 
                      d="M 240 185 L 250 175 L 260 185 M 250 175 L 250 200 M 235 200 L 265 200 M 245 210 L 250 220 L 255 210"
                      stroke="white"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <circle cx="250" cy="175" r="3" fill="white" />
                    <circle cx="235" cy="200" r="3" fill="white" />
                    <circle cx="265" cy="200" r="3" fill="white" />
                    <circle cx="250" cy="220" r="3" fill="white" />
                  </g>
                  
                  <motion.text
                    x="250" y="238"
                    textAnchor="middle"
                    className="text-sm font-bold"
                    fill="white"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1 }}
                  >
                    Business
                  </motion.text>
                  <motion.text
                    x="250" y="252"
                    textAnchor="middle"
                    className="text-xs font-semibold"
                    fill="rgba(255,255,255,0.9)"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.1 }}
                  >
                    Strategy
                  </motion.text>
                </motion.g>

                {/* Cloud Consulting - Top */}
                <motion.g
                  initial={{ opacity: 0, y: -40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.4, type: "spring", stiffness: 100 }}
                >
                  <circle cx="250" cy="60" r="42" fill="url(#cloudGrad)" filter="url(#strategicGlow)" opacity="0.3" />
                  <circle cx="250" cy="60" r="40" fill="url(#cloudGrad)" filter="url(#strategicGlow)" />
                  <motion.circle
                    cx="250" cy="60" r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "250px 60px" }}
                  />
                  <path 
                    d="M 238 55 Q 233 49 238 44 Q 244 41 250 44 Q 256 41 262 44 Q 267 49 262 55 Q 268 61 260 65 L 240 65 Q 232 61 238 55 Z"
                    fill="white"
                    opacity="0.95"
                    filter="url(#softGlow)"
                  />
                  <motion.text 
                    x="250" y="96" 
                    textAnchor="middle" 
                    className="text-xs font-bold" 
                    fill="rgb(14, 165, 233)"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Cloud
                  </motion.text>
                </motion.g>

                {/* On-Premise - Left */}
                <motion.g
                  initial={{ opacity: 0, x: -40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5, type: "spring", stiffness: 100 }}
                >
                  <circle cx="100" cy="200" r="42" fill="url(#hybridGrad)" filter="url(#strategicGlow)" opacity="0.3" />
                  <circle cx="100" cy="200" r="40" fill="url(#hybridGrad)" filter="url(#strategicGlow)" />
                  <motion.circle
                    cx="100" cy="200" r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "100px 200px" }}
                  />
                  <g filter="url(#softGlow)">
                    <rect x="83" y="188" width="34" height="24" rx="3" fill="white" opacity="0.95" />
                    <line x1="88" y1="194" x2="112" y2="194" stroke="rgb(59, 130, 246)" strokeWidth="2" strokeLinecap="round" />
                    <line x1="88" y1="200" x2="112" y2="200" stroke="rgb(59, 130, 246)" strokeWidth="2" strokeLinecap="round" />
                    <line x1="88" y1="206" x2="112" y2="206" stroke="rgb(59, 130, 246)" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="90" cy="194" r="1.5" fill="rgb(34, 197, 94)" />
                    <circle cx="90" cy="200" r="1.5" fill="rgb(34, 197, 94)" />
                    <circle cx="90" cy="206" r="1.5" fill="rgb(34, 197, 94)" />
                  </g>
                  <motion.text 
                    x="100" y="232" 
                    textAnchor="middle" 
                    className="text-xs font-bold" 
                    fill="rgb(59, 130, 246)"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  >
                    On-Premise
                  </motion.text>
                </motion.g>

                {/* Hybrid Cloud - Right */}
                <motion.g
                  initial={{ opacity: 0, x: 40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.6, type: "spring", stiffness: 100 }}
                >
                  <circle cx="400" cy="200" r="42" fill="url(#hybridGrad)" filter="url(#strategicGlow)" opacity="0.3" />
                  <circle cx="400" cy="200" r="40" fill="url(#hybridGrad)" filter="url(#strategicGlow)" />
                  <motion.circle
                    cx="400" cy="200" r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "400px 200px" }}
                  />
                  <g filter="url(#softGlow)">
                    <path 
                      d="M 388 193 Q 385 189 388 186 Q 392 184 396 186 Q 400 184 404 186 Q 407 189 404 193"
                      fill="white"
                      opacity="0.95"
                    />
                    <rect x="386" y="196" width="28" height="18" rx="2" fill="white" opacity="0.95" />
                    <line x1="390" y1="201" x2="410" y2="201" stroke="rgb(59, 130, 246)" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="390" y1="206" x2="410" y2="206" stroke="rgb(59, 130, 246)" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="390" y1="211" x2="410" y2="211" stroke="rgb(59, 130, 246)" strokeWidth="1.5" strokeLinecap="round" />
                  </g>
                  <motion.text 
                    x="400" y="232" 
                    textAnchor="middle" 
                    className="text-xs font-bold" 
                    fill="rgb(99, 102, 241)"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  >
                    Hybrid
                  </motion.text>
                </motion.g>

                {/* Data Lake - Bottom */}
                <motion.g
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.7, type: "spring", stiffness: 100 }}
                >
                  <circle cx="250" cy="340" r="42" fill="url(#dataGrad)" filter="url(#strategicGlow)" opacity="0.3" />
                  <circle cx="250" cy="340" r="40" fill="url(#dataGrad)" filter="url(#strategicGlow)" />
                  <motion.circle
                    cx="250" cy="340" r="40"
                    fill="none"
                    stroke="rgba(255,255,255,0.4)"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "250px 340px" }}
                  />
                  <g filter="url(#softGlow)">
                    <ellipse cx="250" cy="333" rx="18" ry="6" fill="white" opacity="0.95" />
                    <rect x="232" y="333" width="36" height="22" fill="rgba(255,255,255,0.95)" />
                    <ellipse cx="250" cy="355" rx="18" ry="6" fill="white" opacity="0.95" />
                    <line x1="232" y1="340" x2="268" y2="340" stroke="rgb(168, 85, 247)" strokeWidth="1.5" opacity="0.5" />
                    <line x1="232" y1="345" x2="268" y2="345" stroke="rgb(168, 85, 247)" strokeWidth="1.5" opacity="0.5" />
                    <line x1="232" y1="350" x2="268" y2="350" stroke="rgb(168, 85, 247)" strokeWidth="1.5" opacity="0.5" />
                  </g>
                  <motion.text 
                    x="250" y="376" 
                    textAnchor="middle" 
                    className="text-xs font-bold" 
                    fill="rgb(168, 85, 247)"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
                  >
                    Data Lake
                  </motion.text>
                </motion.g>

                {/* Connecting Lines with enhanced animation */}
                {/* Cloud to Center */}
                <motion.path
                  d="M 250 100 L 250 140"
                  stroke="url(#cloudGrad)"
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  opacity="0.8"
                  filter="url(#softGlow)"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="-15" dur="1.5s" repeatCount="indefinite" />
                </motion.path>

                {/* On-Premise to Center */}
                <motion.path
                  d="M 140 200 L 190 200"
                  stroke="url(#hybridGrad)"
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  opacity="0.8"
                  filter="url(#softGlow)"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="-15" dur="1.5s" repeatCount="indefinite" />
                </motion.path>

                {/* Hybrid to Center */}
                <motion.path
                  d="M 360 200 L 310 200"
                  stroke="url(#hybridGrad)"
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  opacity="0.8"
                  filter="url(#softGlow)"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1.1 }}
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="-15" dur="1.5s" repeatCount="indefinite" />
                </motion.path>

                {/* Center to Data Lake */}
                <motion.path
                  d="M 250 260 L 250 300"
                  stroke="url(#dataGrad)"
                  strokeWidth="3"
                  strokeDasharray="10,5"
                  opacity="0.8"
                  filter="url(#softGlow)"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1.2 }}
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="-15" dur="1.5s" repeatCount="indefinite" />
                </motion.path>

                {/* Orbital connection paths */}
                <motion.circle
                  cx="250" cy="200" r="140"
                  fill="none"
                  stroke="rgb(59, 130, 246)"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                  opacity="0.4"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 0.4 } : {}}
                  transition={{ delay: 1.3 }}
                >
                  <animate attributeName="stroke-dashoffset" from="0" to="-10" dur="3s" repeatCount="indefinite" />
                </motion.circle>

                {/* Floating strategy nodes with enhanced design */}
                {[
                  { x: 180, y: 120, delay: 1.4, label: "Strategize", color: "rgb(14, 165, 233)" },
                  { x: 320, y: 120, delay: 1.5, label: "Implement", color: "rgb(99, 102, 241)" },
                  { x: 150, y: 280, delay: 1.6, label: "Optimize", color: "rgb(168, 85, 247)" },
                  { x: 350, y: 280, delay: 1.7, label: "Transform", color: "rgb(59, 130, 246)" }
                ].map((node, i) => (
                  <motion.g
                    key={`node-${i}`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: node.delay, type: "spring" }}
                  >
                    <circle cx={node.x} cy={node.y} r="10" fill="white" stroke={node.color} strokeWidth="2.5" filter="url(#softGlow)" />
                    <motion.circle
                      cx={node.x} cy={node.y} r="5"
                      fill={node.color}
                      animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    />
                    <motion.circle
                      cx={node.x} cy={node.y} r="10"
                      fill="none"
                      stroke={node.color}
                      strokeWidth="2"
                      opacity="0.6"
                      animate={{ r: [10, 16, 10], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    />
                    <text 
                      x={node.x} 
                      y={node.y < 200 ? node.y - 18 : node.y + 26} 
                      textAnchor="middle" 
                      className="text-[10px] font-bold" 
                      fill={node.color}
                    >
                      {node.label}
                    </text>
                  </motion.g>
                ))}

                {/* Floating data particles */}
                {[...Array(16)].map((_, i) => (
                  <motion.circle
                    key={`particle-${i}`}
                    cx={150 + Math.random() * 200}
                    cy={120 + Math.random() * 200}
                    r="2.5"
                    fill="url(#accentGrad)"
                    filter="url(#softGlow)"
                    animate={{
                      y: [0, -25, 0],
                      x: [0, Math.random() * 20 - 10, 0],
                      opacity: [0.2, 1, 0.2],
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </svg>

              {/* Bottom status indicators with enhanced design */}
              <div className="mt-6 flex items-center justify-center gap-8 text-xs font-bold">
                <div className="flex items-center gap-2 text-cyan-600">
                  <div className="relative">
                    <motion.div 
                      className="w-3 h-3 bg-cyan-500 rounded-full"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div 
                      className="absolute inset-0 w-3 h-3 bg-cyan-400 rounded-full"
                      animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <span className="tracking-wider">MIGRATING</span>
                </div>
                <div className="flex items-center gap-2 text-blue-600">
                  <div className="relative">
                    <motion.div 
                      className="w-3 h-3 bg-blue-500 rounded-full"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                    />
                    <motion.div 
                      className="absolute inset-0 w-3 h-3 bg-blue-400 rounded-full"
                      animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                    />
                  </div>
                  <span className="tracking-wider">SYNCING</span>
                </div>
                <div className="flex items-center gap-2 text-purple-600">
                  <div className="relative">
                    <motion.div 
                      className="w-3 h-3 bg-purple-500 rounded-full"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
                    />
                    <motion.div 
                      className="absolute inset-0 w-3 h-3 bg-purple-400 rounded-full"
                      animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
                    />
                  </div>
                  <span className="tracking-wider">OPTIMIZING</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="space-y-8">
          <motion.div 
            className="text-center space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-3xl md:text-4xl font-bold">Our Core Values</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              These principles guide every decision we make and every solution we deliver.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div 
                  key={value.title} 
                  variants={itemVariants}
                  className="group relative bg-white border border-gray-200 p-6 rounded-lg space-y-4 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] hover:border-blue-300 transition-all duration-300 overflow-hidden"
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <motion.div 
                      className={`w-14 h-14 bg-gradient-to-br ${value.color} border-2 border-gray-200 rounded-xl flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={28} weight="bold" className={value.iconColor} />
                    </motion.div>
                    
                    <h4 className="text-xl font-bold font-body text-gray-900">{value.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  </div>

                  <motion.div
                    className="absolute top-0 right-0 opacity-0 group-hover:opacity-100"
                    initial={{ x: 20, y: -20 }}
                    whileHover={{ x: 0, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Sparkle className={`${value.iconColor} opacity-30`} size={32} weight="fill" />
                  </motion.div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 sm:mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            { number: '15+', label: 'Years in Business', gradient: 'from-purple-500 to-blue-500' },
            { number: '200+', label: 'Certified Professionals', gradient: 'from-blue-500 to-amber-500' },
            { number: '98%', label: 'Client Satisfaction Rate', gradient: 'from-amber-500 to-red-500' },
          ].map((stat, index) => (
            <motion.div 
              key={stat.label}
              className="relative group text-center space-y-3 p-8 bg-white backdrop-blur-sm border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <motion.div 
                className={`text-6xl font-bold bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1, type: 'spring', stiffness: 200 }}
              >
                {stat.number}
              </motion.div>
              
              <div className="text-gray-600 font-medium">{stat.label}</div>
              
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundImage: `linear-gradient(to right, ${stat.gradient})` }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
