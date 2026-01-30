import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, Clock, User } from '@phosphor-icons/react'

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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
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

interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  category: string
  sketch: React.ReactElement
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Multi-Cloud Architecture: Strategies for Success',
    excerpt: 'Explore how organizations are leveraging multi-cloud strategies to achieve resilience, avoid vendor lock-in, and optimize costs.',
    author: 'Rajesh Kumar',
    date: 'March 15, 2024',
    readTime: '8 min read',
    category: 'Cloud Strategy',
    sketch: (
      <svg className="w-full h-48" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="awsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(37, 99, 235)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="azureGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(14, 165, 233)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(2, 132, 199)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="gcpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(99, 102, 241)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(79, 70, 229)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="mgmtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(5, 150, 105)', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        {/* Cloud Providers */}
        <rect x="40" y="40" width="80" height="45" rx="6" fill="url(#awsGrad)"/>
        <text x="80" y="67" textAnchor="middle" className="text-sm font-semibold" fill="white">AWS</text>
        
        <rect x="160" y="40" width="80" height="45" rx="6" fill="url(#azureGrad)"/>
        <text x="200" y="67" textAnchor="middle" className="text-sm font-semibold" fill="white">Azure</text>
        
        <rect x="280" y="40" width="80" height="45" rx="6" fill="url(#gcpGrad)"/>
        <text x="320" y="67" textAnchor="middle" className="text-sm font-semibold" fill="white">GCP</text>
        
        {/* Connection lines */}
        <line x1="80" y1="85" x2="80" y2="115" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        <line x1="200" y1="85" x2="200" y2="115" stroke="rgb(14, 165, 233)" strokeWidth="2" opacity="0.5"/>
        <line x1="320" y1="85" x2="320" y2="115" stroke="rgb(99, 102, 241)" strokeWidth="2" opacity="0.5"/>
        
        {/* Management Platform */}
        <rect x="100" y="115" width="200" height="40" rx="6" fill="url(#mgmtGrad)"/>
        <text x="200" y="138" textAnchor="middle" className="text-sm font-semibold" fill="white">Multi-Cloud Management</text>
        
        {/* Application Layer */}
        <line x1="200" y1="155" x2="200" y2="170" stroke="rgb(16, 185, 129)" strokeWidth="2" opacity="0.5"/>
        <rect x="130" y="170" width="140" height="20" rx="4" fill="rgb(59, 130, 246)" opacity="0.7"/>
        <text x="200" y="184" textAnchor="middle" className="text-xs font-semibold" fill="white">Applications & Services</text>
      </svg>
    ),
    content: `The cloud computing landscape has evolved dramatically over the past decade. What began as a straightforward migration from on-premises infrastructure to a single cloud provider has matured into a sophisticated multi-cloud strategy adopted by forward-thinking organizations worldwide.

**Why Multi-Cloud Matters**

Multi-cloud architecture isn't just about avoiding vendor lock-in—though that's certainly a benefit. It's about selecting the best tools for each job, optimizing costs, ensuring business continuity, and maintaining the flexibility to adapt as technology evolves.

Organizations leveraging multi-cloud strategies report 30% better resilience during outages, 25% cost optimization through competitive pricing, and significantly improved innovation velocity by accessing best-of-breed services across providers.

**Key Considerations**

1. **Governance and Compliance**: Establish consistent policies across clouds while respecting platform-specific requirements.

2. **Data Management**: Implement robust data governance to ensure security, compliance, and optimal placement.

3. **Network Architecture**: Design connectivity that minimizes latency while optimizing costs.

4. **Skill Development**: Invest in training teams across multiple platforms and abstraction layers.

5. **Automation**: Leverage infrastructure-as-code and GitOps practices for consistency.

**The Path Forward**

Success in multi-cloud requires more than technical expertise—it demands strategic thinking, organizational alignment, and continuous optimization. At Agrani Digital, we help organizations navigate this complexity, crafting multi-cloud strategies that deliver real business value.`
  },
  {
    id: '2',
    title: 'Digital Transformation: Beyond Technology to Business Model Innovation',
    excerpt: 'True digital transformation requires rethinking business models, not just implementing new technologies.',
    author: 'Priya Sharma',
    date: 'March 8, 2024',
    readTime: '10 min read',
    category: 'Digital Transformation',
    sketch: (
      <svg className="w-full h-48" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="legacyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(107, 114, 128)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(75, 85, 99)', stopOpacity: 0.8 }} />
          </linearGradient>
          <linearGradient id="transitionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(37, 99, 235)', stopOpacity: 0.8 }} />
          </linearGradient>
          <linearGradient id="digitalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(5, 150, 105)', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        {/* Legacy Systems */}
        <rect x="30" y="80" width="80" height="60" rx="6" fill="url(#legacyGrad)"/>
        <text x="70" y="108" textAnchor="middle" className="text-xs font-semibold" fill="white">Legacy</text>
        <text x="70" y="122" textAnchor="middle" className="text-xs" fill="white" opacity="0.8">Systems</text>
        
        {/* Transformation Arrow */}
        <path d="M 120 110 L 170 110" stroke="url(#transitionGrad)" strokeWidth="3" fill="none"/>
        <polygon points="170,110 162,106 162,114" fill="url(#transitionGrad)"/>
        <text x="145" y="100" textAnchor="middle" className="text-[10px] font-semibold" fill="rgb(59, 130, 246)">Transform</text>
        
        {/* Transition State */}
        <rect x="180" y="70" width="100" height="80" rx="6" fill="url(#transitionGrad)" opacity="0.7"/>
        <text x="230" y="95" textAnchor="middle" className="text-xs font-semibold" fill="white">Modernization</text>
        <rect x="195" y="105" width="25" height="6" rx="1" fill="white" opacity="0.6"/>
        <rect x="195" y="115" width="25" height="6" rx="1" fill="white" opacity="0.6"/>
        <rect x="195" y="125" width="25" height="6" rx="1" fill="white" opacity="0.6"/>
        <rect x="230" y="105" width="35" height="30" rx="2" fill="white" opacity="0.3"/>
        
        {/* Transformation Arrow 2 */}
        <path d="M 290 110 L 320 110" stroke="url(#digitalGrad)" strokeWidth="3" fill="none"/>
        <polygon points="320,110 312,106 312,114" fill="url(#digitalGrad)"/>
        
        {/* Digital Future */}
        <rect x="330" y="70" width="50" height="35" rx="4" fill="url(#digitalGrad)"/>
        <text x="355" y="90" textAnchor="middle" className="text-[10px] font-semibold" fill="white">Digital</text>
        
        <rect x="330" y="115" width="50" height="35" rx="4" fill="url(#digitalGrad)"/>
        <text x="355" y="135" textAnchor="middle" className="text-[10px] font-semibold" fill="white">Agile</text>
        
        {/* Bottom label */}
        <text x="200" y="180" textAnchor="middle" className="text-xs font-semibold" fill="rgb(59, 130, 246)">Business Model Innovation</text>
      </svg>
    ),
    content: `Digital transformation has become a business imperative, yet many organizations struggle to move beyond surface-level technology adoption to achieve meaningful business model innovation.

**The Transformation Paradox**

Research shows that 70% of digital transformation initiatives fail to achieve their stated objectives. Why? Because they focus on digitizing existing processes rather than reimagining the business model itself.

True transformation requires asking fundamental questions:
- How can we create value in entirely new ways?
- What would our business look like if we started today?
- How can technology enable new revenue streams?
- What customer problems remain unsolved?

**From Process to Platform**

The most successful transformations shift organizations from linear value chains to platform-based ecosystems. This requires:

**Cultural Evolution**: Moving from risk-averse hierarchies to experimental, data-driven decision-making cultures.

**Operating Model Redesign**: Breaking down silos and creating cross-functional teams organized around customer journeys.

**Technology Foundation**: Building modular, API-first architectures that enable rapid experimentation and scaling.

**Metric Revolution**: Replacing traditional KPIs with real-time, customer-centric metrics that drive continuous improvement.

**Real-World Success**

Consider a traditional manufacturer we worked with. Rather than simply digitizing their supply chain, we helped them reimagine their business model as a service platform. They now offer outcome-based contracts, predictive maintenance, and ecosystem partnerships—growing revenue 40% while improving customer satisfaction.

**Your Transformation Journey**

At Agrani Digital, we believe digital transformation is a journey, not a destination. We help organizations build the strategic clarity, organizational capabilities, and technological foundation needed to thrive in the digital age.`
  },
  {
    id: '3',
    title: 'Data Mesh: Decentralizing Data Architecture for Scale',
    excerpt: 'Learn how data mesh principles are revolutionizing how enterprises manage and derive value from data.',
    author: 'Amit Patel',
    date: 'February 28, 2024',
    readTime: '12 min read',
    category: 'Data & Analytics',
    sketch: (
      <svg className="w-full h-48" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dataGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(37, 99, 235)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="dataGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(5, 150, 105)', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        {/* Data Sources Layer */}
        <rect x="30" y="30" width="50" height="30" rx="4" fill="url(#dataGrad1)" opacity="0.7"/>
        <text x="55" y="49" textAnchor="middle" className="text-[10px] font-semibold" fill="white">Source 1</text>
        
        <rect x="100" y="30" width="50" height="30" rx="4" fill="url(#dataGrad1)" opacity="0.7"/>
        <text x="125" y="49" textAnchor="middle" className="text-[10px] font-semibold" fill="white">Source 2</text>
        
        <rect x="170" y="30" width="50" height="30" rx="4" fill="url(#dataGrad1)" opacity="0.7"/>
        <text x="195" y="49" textAnchor="middle" className="text-[10px] font-semibold" fill="white">Source 3</text>
        
        <rect x="240" y="30" width="50" height="30" rx="4" fill="url(#dataGrad1)" opacity="0.7"/>
        <text x="265" y="49" textAnchor="middle" className="text-[10px] font-semibold" fill="white">Source 4</text>
        
        {/* Connecting lines to central hub */}
        <line x1="55" y1="60" x2="120" y2="95" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        <line x1="125" y1="60" x2="150" y2="95" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        <line x1="195" y1="60" x2="180" y2="95" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        <line x1="265" y1="60" x2="210" y2="95" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        
        {/* Central Data Hub */}
        <rect x="100" y="95" width="120" height="50" rx="6" fill="url(#dataGrad2)"/>
        <text x="160" y="115" textAnchor="middle" className="text-sm font-semibold" fill="white">Data Mesh</text>
        <text x="160" y="132" textAnchor="middle" className="text-[10px]" fill="white" opacity="0.9">Decentralized</text>
        
        {/* Output lines to analytics */}
        <line x1="120" y1="145" x2="90" y2="165" stroke="rgb(16, 185, 129)" strokeWidth="2" opacity="0.5"/>
        <line x1="160" y1="145" x2="160" y2="165" stroke="rgb(16, 185, 129)" strokeWidth="2" opacity="0.5"/>
        <line x1="200" y1="145" x2="230" y2="165" stroke="rgb(16, 185, 129)" strokeWidth="2" opacity="0.5"/>
        
        {/* Analytics & Insights Layer */}
        <rect x="50" y="165" width="80" height="25" rx="4" fill="url(#dataGrad2)" opacity="0.7"/>
        <text x="90" y="181" textAnchor="middle" className="text-xs font-semibold" fill="white">Analytics</text>
        
        <rect x="145" y="165" width="80" height="25" rx="4" fill="url(#dataGrad2)" opacity="0.7"/>
        <text x="185" y="181" textAnchor="middle" className="text-xs font-semibold" fill="white">ML/AI</text>
        
        <rect x="240" y="165" width="80" height="25" rx="4" fill="url(#dataGrad2)" opacity="0.7"/>
        <text x="280" y="181" textAnchor="middle" className="text-xs font-semibold" fill="white">Insights</text>
      </svg>
    ),
    content: `As enterprises scale their data operations, centralized data lakes and warehouses increasingly become bottlenecks. Enter data mesh—a paradigm shift that applies domain-driven design and product thinking to data architecture.

**The Problem with Centralization**

Traditional centralized data platforms create several challenges:
- Bottlenecks in data engineering teams
- Lack of domain expertise in data modeling
- Slow time-to-insight for business users
- Difficulty scaling with organizational growth
- Knowledge silos between data producers and consumers

**Data Mesh Principles**

Data mesh addresses these challenges through four key principles:

**1. Domain Ownership**: Data is owned and managed by domain teams who understand the business context, rather than a central data team.

**2. Data as a Product**: Each domain treats their data as a product, with clear SLAs, documentation, and quality guarantees for data consumers.

**3. Self-Service Platform**: A centralized platform provides common capabilities (compute, storage, governance) while domains maintain autonomy.

**4. Federated Governance**: Automated policies ensure consistency and compliance without creating bottlenecks.

**Implementation Considerations**

Transitioning to data mesh isn't trivial. It requires:

- **Organizational Change**: Shifting from centralized to federated operating models
- **Platform Investment**: Building self-service infrastructure that empowers domain teams
- **Skill Development**: Training domain teams in data engineering and product management
- **Governance Evolution**: Implementing computational policies that enforce standards automatically

**Measuring Success**

Organizations successfully implementing data mesh report:
- 50% reduction in time-to-insight
- 40% improvement in data quality
- 3x increase in data product creation velocity
- Significantly higher business user satisfaction

**Getting Started**

At Agrani Digital, we help organizations assess data mesh readiness, design federated architectures, and execute phased implementations that deliver value while managing organizational change.`
  },
  {
    id: '4',
    title: 'FinOps: Mastering Cloud Cost Optimization',
    excerpt: 'Discover practical strategies for implementing FinOps practices that balance innovation with fiscal responsibility.',
    author: 'Neha Verma',
    date: 'February 20, 2024',
    readTime: '9 min read',
    category: 'Cloud Strategy',
    sketch: (
      <svg className="w-full h-48" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="costGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(239, 68, 68)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(220, 38, 38)', stopOpacity: 0.8 }} />
          </linearGradient>
          <linearGradient id="costGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(234, 179, 8)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(202, 138, 4)', stopOpacity: 0.8 }} />
          </linearGradient>
          <linearGradient id="costGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(5, 150, 105)', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        {/* Cost trend line - before optimization */}
        <path d="M 30 140 L 80 120 L 130 100 L 180 75 L 200 60" stroke="url(#costGrad1)" strokeWidth="3" fill="none"/>
        <text x="35" y="155" className="text-[10px] font-semibold" fill="rgb(239, 68, 68)">Unmanaged</text>
        
        {/* Optimization point */}
        <circle cx="200" cy="60" r="6" fill="rgb(59, 130, 246)"/>
        <text x="200" y="50" textAnchor="middle" className="text-xs font-semibold" fill="rgb(59, 130, 246)">FinOps</text>
        
        {/* Cost trend line - after optimization */}
        <path d="M 200 60 L 250 65 L 300 70 L 350 72" stroke="url(#costGrad3)" strokeWidth="3" fill="none"/>
        <text x="315" y="85" className="text-[10px] font-semibold" fill="rgb(16, 185, 129)">Optimized</text>
        
        {/* Cost savings visualization */}
        <rect x="60" y="165" width="100" height="25" rx="4" fill="url(#costGrad1)" opacity="0.7"/>
        <text x="110" y="181" textAnchor="middle" className="text-xs font-semibold" fill="white">High Cost</text>
        
        <text x="195" y="181" textAnchor="middle" className="text-lg font-bold" fill="rgb(59, 130, 246)">→</text>
        
        <rect x="230" y="165" width="100" height="25" rx="4" fill="url(#costGrad3)"/>
        <text x="280" y="181" textAnchor="middle" className="text-xs font-semibold" fill="white">Optimized</text>
      </svg>
    ),
    content: `Cloud computing promises flexibility and innovation, but unmanaged costs can quickly spiral out of control. FinOps—the practice of bringing financial accountability to cloud spending—has emerged as essential for organizations at scale.

**The Cloud Cost Challenge**

Unlike traditional IT infrastructure with predictable CapEx, cloud operates on an OpEx model with variable costs influenced by hundreds of factors. Organizations commonly experience:
- 30-40% wasted cloud spend
- Lack of cost visibility at team/project level
- Difficulty attributing costs to business value
- Reactive rather than proactive optimization

**FinOps Core Principles**

Effective FinOps balances three competing objectives:

**Speed**: Enabling teams to move fast and innovate without approval bottlenecks
**Quality**: Maintaining performance, reliability, and security standards
**Cost**: Optimizing spending while avoiding over-optimization that hampers innovation

**Practical Implementation**

**1. Visibility First**
- Implement comprehensive tagging strategies
- Create cost allocation frameworks
- Build real-time dashboards for all stakeholders
- Establish showback/chargeback mechanisms

**2. Cultural Transformation**
- Make engineers cost-aware without making them cost-obsessed
- Celebrate optimization wins publicly
- Include cost efficiency in performance reviews
- Create cross-functional FinOps teams

**3. Automation and Tooling**
- Rightsize resources automatically based on utilization
- Implement auto-scaling policies
- Schedule non-production environments
- Leverage reserved instances and savings plans strategically

**4. Continuous Optimization**
- Conduct regular FinOps reviews
- Set cost budgets and alerts
- Track cost per customer/transaction
- Optimize data transfer and storage

**Real Results**

Organizations implementing mature FinOps practices achieve:
- 20-40% reduction in cloud costs
- 80%+ forecast accuracy
- 3x faster decision-making on infrastructure
- Improved alignment between engineering and finance

**Your FinOps Journey**

At Agrani Digital, we've helped dozens of organizations implement FinOps at scale. We provide assessment, strategy, tooling, and ongoing optimization to ensure your cloud investments deliver maximum business value.`
  },
  {
    id: '5',
    title: 'AI-Driven Decision Making: From Hype to Reality',
    excerpt: 'Separating AI promise from practice—a practical guide to implementing AI that drives real business outcomes.',
    author: 'Dr. Sanjay Reddy',
    date: 'February 12, 2024',
    readTime: '11 min read',
    category: 'AI & Innovation',
    sketch: (
      <svg className="w-full h-48" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="aiGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(168, 85, 247)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(126, 34, 206)', stopOpacity: 0.8 }} />
          </linearGradient>
          <linearGradient id="aiGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(37, 99, 235)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="aiGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(5, 150, 105)', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        {/* Data Input Layer */}
        <rect x="40" y="40" width="60" height="35" rx="4" fill="url(#aiGrad1)" opacity="0.7"/>
        <text x="70" y="61" textAnchor="middle" className="text-xs font-semibold" fill="white">Data</text>
        
        <rect x="120" y="40" width="60" height="35" rx="4" fill="url(#aiGrad1)" opacity="0.7"/>
        <text x="150" y="61" textAnchor="middle" className="text-xs font-semibold" fill="white">Context</text>
        
        {/* Connection lines to AI */}
        <line x1="70" y1="75" x2="120" y2="105" stroke="rgb(168, 85, 247)" strokeWidth="2" opacity="0.5"/>
        <line x1="150" y1="75" x2="150" y2="105" stroke="rgb(168, 85, 247)" strokeWidth="2" opacity="0.5"/>
        
        {/* AI Processing Core */}
        <rect x="100" y="105" width="100" height="50" rx="8" fill="url(#aiGrad2)"/>
        <text x="150" y="127" textAnchor="middle" className="text-sm font-semibold" fill="white">AI Engine</text>
        <text x="150" y="143" textAnchor="middle" className="text-[10px]" fill="white" opacity="0.9">ML Models</text>
        
        {/* Connection lines to output */}
        <line x1="150" y1="155" x2="120" y2="175" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        <line x1="150" y1="155" x2="180" y2="175" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        
        {/* Decision Output Layer */}
        <rect x="70" y="175" width="80" height="20" rx="4" fill="url(#aiGrad3)"/>
        <text x="110" y="189" textAnchor="middle" className="text-xs font-semibold" fill="white">Insights</text>
        
        <rect x="160" y="175" width="80" height="20" rx="4" fill="url(#aiGrad3)"/>
        <text x="200" y="189" textAnchor="middle" className="text-xs font-semibold" fill="white">Actions</text>
        
        {/* Hype vs Reality labels */}
        <text x="280" y="70" className="text-xs" fill="rgb(168, 85, 247)" opacity="0.6">Hype</text>
        <line x1="280" y1="75" x2="350" y2="75" stroke="rgb(168, 85, 247)" strokeWidth="2" opacity="0.3" strokeDasharray="5,5"/>
        
        <text x="280" y="130" className="text-xs font-semibold" fill="rgb(16, 185, 129)">Reality</text>
        <line x1="280" y1="135" x2="350" y2="135" stroke="rgb(16, 185, 129)" strokeWidth="3" opacity="0.7"/>
      </svg>
    ),
    content: `Artificial intelligence has moved from science fiction to board room priority. Yet many organizations struggle to move beyond proof-of-concept to production AI systems that drive measurable business value.

**The AI Reality Check**

Despite massive investments, McKinsey reports that only 25% of organizations have successfully scaled AI beyond pilots. The gap between promise and reality stems from common pitfalls:

- Lack of clear business objectives
- Insufficient data quality and governance
- Underestimated organizational change requirements
- Missing production infrastructure and MLOps capabilities
- Ethical and bias considerations overlooked

**Building AI That Works**

**Start with the Problem, Not the Technology**

The most successful AI initiatives begin with a clearly defined business problem and success metrics. Ask:
- What decision are we trying to improve?
- What would success look like quantitatively?
- Do we have the data to support this use case?
- What is the cost of being wrong?

**Ensure Data Readiness**

AI is only as good as the data it learns from. Critical prerequisites include:
- Sufficient volume and variety of quality data
- Proper data governance and lineage
- Ethical data collection and usage policies
- Infrastructure for data versioning and experimentation

**Build MLOps Capabilities**

Moving from model to production requires:
- Automated training and deployment pipelines
- Model monitoring and drift detection
- A/B testing infrastructure
- Model versioning and rollback capabilities
- Clear ownership and SLAs

**Address the Human Element**

AI doesn't replace human decision-making—it augments it. Successful implementations:
- Design clear human-in-the-loop processes
- Provide transparency into model decisions
- Train users to interpret and act on AI insights
- Create feedback loops for continuous improvement

**Ethics and Governance**

Responsible AI requires:
- Bias detection and mitigation strategies
- Explainability and interpretability
- Privacy and security safeguards
- Regular audits and compliance checks

**Measuring ROI**

Track both leading and lagging indicators:
- Model performance metrics (accuracy, precision, recall)
- Business outcome metrics (revenue, cost, satisfaction)
- Operational metrics (time-to-decision, error rates)
- Adoption and user satisfaction

**The Path to AI Maturity**

At Agrani Digital, we guide organizations through every stage of AI adoption—from strategy and data readiness through implementation and continuous optimization. Our approach ensures AI delivers sustainable business value, not just technical achievement.`
  },
  {
    id: '6',
    title: 'Zero Trust Architecture: Security for the Modern Enterprise',
    excerpt: 'Understanding and implementing zero trust principles to protect your organization in an increasingly complex threat landscape.',
    author: 'Vikram Singh',
    date: 'January 30, 2024',
    readTime: '10 min read',
    category: 'Security',
    sketch: (
      <svg className="w-full h-48" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="secGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(239, 68, 68)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(220, 38, 38)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="secGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(59, 130, 246)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(37, 99, 235)', stopOpacity: 0.9 }} />
          </linearGradient>
          <linearGradient id="secGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'rgb(16, 185, 129)', stopOpacity: 0.9 }} />
            <stop offset="100%" style={{ stopColor: 'rgb(5, 150, 105)', stopOpacity: 0.9 }} />
          </linearGradient>
        </defs>
        
        {/* Users/Devices */}
        <rect x="30" y="50" width="70" height="30" rx="4" fill="url(#secGrad1)" opacity="0.7"/>
        <text x="65" y="69" textAnchor="middle" className="text-xs font-semibold" fill="white">Users</text>
        
        <rect x="30" y="95" width="70" height="30" rx="4" fill="url(#secGrad1)" opacity="0.7"/>
        <text x="65" y="114" textAnchor="middle" className="text-xs font-semibold" fill="white">Devices</text>
        
        {/* Verification Layer */}
        <line x1="100" y1="65" x2="140" y2="80" stroke="rgb(239, 68, 68)" strokeWidth="2" opacity="0.5"/>
        <line x1="100" y1="110" x2="140" y2="95" stroke="rgb(239, 68, 68)" strokeWidth="2" opacity="0.5"/>
        
        <rect x="140" y="70" width="90" height="45" rx="6" fill="url(#secGrad2)"/>
        <text x="185" y="90" textAnchor="middle" className="text-xs font-semibold" fill="white">Verify</text>
        <text x="185" y="105" textAnchor="middle" className="text-[10px]" fill="white" opacity="0.9">Always</text>
        
        {/* Access Control */}
        <line x1="230" y1="92" x2="270" y2="92" stroke="rgb(59, 130, 246)" strokeWidth="2" opacity="0.5"/>
        
        <rect x="270" y="70" width="90" height="45" rx="6" fill="url(#secGrad3)"/>
        <text x="315" y="90" textAnchor="middle" className="text-xs font-semibold" fill="white">Access</text>
        <text x="315" y="105" textAnchor="middle" className="text-[10px]" fill="white" opacity="0.9">Granted</text>
        
        {/* Protected Resources */}
        <line x1="315" y1="115" x2="315" y2="145" stroke="rgb(16, 185, 129)" strokeWidth="2" opacity="0.5"/>
        
        <rect x="260" y="145" width="110" height="35" rx="6" fill="url(#secGrad3)" opacity="0.7"/>
        <text x="315" y="166" textAnchor="middle" className="text-xs font-semibold" fill="white">Resources</text>
        
        {/* Bottom label */}
        <text x="200" y="190" textAnchor="middle" className="text-xs font-semibold" fill="rgb(59, 130, 246)">Never Trust, Always Verify</text>
      </svg>
    ),
    content: `The traditional security perimeter has dissolved. With cloud adoption, remote work, and interconnected systems, the "castle and moat" approach to security is obsolete. Zero trust architecture provides a comprehensive framework for securing modern enterprises.

**What is Zero Trust?**

Zero trust operates on a simple principle: "never trust, always verify." Rather than assuming anything inside the corporate network is safe, zero trust requires continuous verification of every user, device, and application.

**Core Principles**

**1. Verify Explicitly**: Always authenticate and authorize based on all available data points including user identity, location, device health, service or workload, data classification, and anomalies.

**2. Least Privilege Access**: Limit user access with just-in-time and just-enough-access (JIT/JEA), risk-based adaptive policies, and data protection.

**3. Assume Breach**: Minimize blast radius and segment access. Verify end-to-end encryption. Use analytics for visibility, threat detection, and improving defenses.

**Implementation Strategy**

**Phase 1: Identity Foundation**
- Implement strong multi-factor authentication
- Deploy identity and access management (IAM)
- Create identity governance policies
- Enable single sign-on (SSO)

**Phase 2: Device Security**
- Establish device inventory and classification
- Implement endpoint detection and response (EDR)
- Enforce device health policies
- Deploy mobile device management (MDM)

**Phase 3: Network Segmentation**
- Implement micro-segmentation
- Deploy software-defined perimeters
- Establish secure access service edge (SASE)
- Monitor all network traffic

**Phase 4: Application Protection**
- Secure APIs and application interfaces
- Implement application-layer security
- Deploy web application firewalls
- Continuous application security testing

**Phase 5: Data Security**
- Classify and label sensitive data
- Implement data loss prevention (DLP)
- Deploy encryption at rest and in transit
- Establish data access policies

**Overcoming Challenges**

Zero trust implementation faces several hurdles:
- Legacy systems incompatible with modern identity protocols
- Cultural resistance to increased friction
- Complexity of managing multiple security tools
- Skills gap in security teams

**Business Benefits**

Organizations with mature zero trust implementations report:
- 50% reduction in breach impact
- 40% faster threat detection and response
- Improved regulatory compliance
- Better user experience through SSO and adaptive access

**Getting Started**

At Agrani Digital, we help organizations assess their security posture, design zero trust architectures tailored to their risk profile, and execute phased implementations that balance security with usability.`
  }
]

interface BlogSectionProps {
  onNavigateToContact: () => void
}

export function BlogSection({ onNavigateToContact }: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)

  if (selectedPost) {
    return (
      <section className="py-12 sm:py-24 bg-background min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Button
            variant="ghost"
            onClick={() => setSelectedPost(null)}
            className="mb-8 group"
          >
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Button>

          <article className="space-y-8">
            <div className="relative overflow-hidden rounded-lg bg-card border border-border">
              {selectedPost.sketch}
            </div>

            <div className="space-y-4">
              <Badge variant="secondary">{selectedPost.category}</Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                {selectedPost.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User size={16} />
                  {selectedPost.author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {selectedPost.date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  {selectedPost.readTime}
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              {selectedPost.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <h3 key={idx} className="text-2xl font-bold mt-8 mb-4 font-body">
                      {paragraph.replace(/\*\*/g, '')}
                    </h3>
                  )
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n')
                  return (
                    <ul key={idx} className="space-y-2 my-4">
                      {items.map((item, i) => (
                        <li key={i} className="text-muted-foreground leading-relaxed">
                          {item.replace('- ', '')}
                        </li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <p key={idx} className="text-muted-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                )
              })}
            </div>

            <div className="pt-8 border-t border-border">
              <div className="bg-muted p-4 sm:p-8 rounded-lg text-center space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold">Want to Learn More?</h3>
                <p className="text-muted-foreground">
                  Get in touch with our experts to discuss how these insights apply to your organization.
                </p>
                <Button onClick={onNavigateToContact}>
                  Contact Our Team
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="text-center space-y-4 mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">Insights & Perspectives</h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Expert analysis, industry trends, and practical guidance from our team of strategic and cloud consulting professionals.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={cardVariants}>
              <Card
              className="group cursor-pointer bg-white border-gray-200 hover:border-blue-300 hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)] transition-all duration-300 hover:scale-[1.02] flex flex-col"
              onClick={() => setSelectedPost(post)}
            >
              <div className="relative overflow-hidden rounded-t-lg bg-gray-50 border-b border-gray-200">
                {post.sketch}
              </div>
              <CardHeader className="flex-grow">
                <div className="mb-2">
                  <Badge variant="secondary">{post.category}</Badge>
                </div>
                <CardTitle className="text-xl text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </CardTitle>
                <CardDescription className="line-clamp-3 text-gray-600">{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </div>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
