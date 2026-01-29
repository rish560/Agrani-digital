# Planning Guide

Agrani Digital is a strategic and cloud consulting firm's comprehensive web presence that showcases expertise, builds trust through detailed content, and provides clear pathways for potential clients to engage with consulting services.

**Experience Qualities**: 
1. **Professional Authority** - The design exudes expertise and strategic thinking through refined typography, generous whitespace, and meticulous attention to detail
2. **Clarity and Depth** - Information is presented in digestible yet comprehensive layers, balancing accessibility with technical sophistication
3. **Timeless Elegance** - A monochromatic pencil-sketch aesthetic creates a distinctive, memorable brand identity that feels both classic and innovative

**Complexity Level**: Complex Application (advanced functionality, likely with multiple views)
This is a full-featured single-page corporate website with multiple distinct sections (services, about, vision/mission, blog, contact), detailed content presentation, smooth scroll navigation with intersection observers, and dynamic state management for active section tracking.

## Essential Features

### Single-Page Scroll Navigation System
- **Functionality**: Seamless smooth-scroll navigation between Home, Services, About, Vision/Mission, Blog, and Contact sections with hash-based URL updates and intersection observer for active section tracking
- **Purpose**: Enables users to explore different aspects of the business in a continuous, fluid experience without page reloads, with shareable anchor links
- **Trigger**: Click on navigation menu items, in-page CTAs, or direct URL access with hash (e.g., #services)
- **Progression**: User clicks nav item or enters URL with hash → Smooth scroll animation to section → Hash updates in URL → Intersection observer detects section in view → Navigation highlights active section → User continues scrolling or clicks next section → URLs are shareable
- **Success criteria**: Scrolling is smooth and natural, current location is always clear in navigation UI, hash links work correctly, browser back/forward buttons work with scroll positions, deep linking works for all sections, scroll progress indicator shows position on page

### Services Showcase
- **Functionality**: Detailed presentation of Strategic Consulting and Cloud Consulting services with pencil-sketch imagery
- **Purpose**: Educate potential clients about service offerings and demonstrate expertise
- **Trigger**: Navigate to Services section or click service cards
- **Progression**: View service overview → Select specific service → Read detailed description with visuals → View related case insights → Contact CTA
- **Success criteria**: Services are clearly differentiated, value propositions are compelling, visual hierarchy guides attention

### About/Vision/Mission Pages
- **Functionality**: Comprehensive company story, values, vision, and mission with supporting imagery
- **Purpose**: Build trust and emotional connection with potential clients
- **Trigger**: Navigate to About section
- **Progression**: Read company overview → Explore vision statement → Understand mission → Learn about values → Connect with purpose
- **Success criteria**: Content is authentic and memorable, imagery reinforces brand identity

### Blog Section
- **Functionality**: Article listing and individual blog post views with pencil sketch header images
- **Purpose**: Demonstrate thought leadership and provide value to visitors
- **Trigger**: Navigate to Blog section
- **Progression**: Browse blog posts → Click to read full article → Engage with content → Explore related posts → Return to listing
- **Success criteria**: Posts are easily scannable, content is well-formatted, images enhance readability

### Contact Information Display
- **Functionality**: Prominent display of office address and email contact
- **Purpose**: Make it easy for potential clients to reach out
- **Trigger**: Visible in footer across all pages, dedicated contact section
- **Progression**: User needs contact info → Scrolls to footer or contact section → Finds address/email → Can copy or click to initiate contact
- **Success criteria**: Contact info is always accessible, email is formatted correctly, address is complete

## Edge Case Handling

- **Missing Content**: Graceful handling when blog posts or service details aren't available with placeholder states
- **Long Content**: Proper text wrapping and scrolling for lengthy blog posts without breaking layout
- **Navigation Errors**: 404-style handling redirects users back to home or previous valid page
- **Mobile Viewport**: All content adapts seamlessly to smaller screens with adjusted imagery and typography
- **Browser Back/Forward**: Hash changes are tracked in browser history for natural navigation
- **Direct URL Access**: Users can access any section directly via hash URLs like #services or #contact
- **URL Sharing**: All sections have shareable hash URLs that scroll to the correct content when accessed
- **Smooth Scrolling**: Natural scroll behavior between sections with easing and offset for fixed header
- **Scroll Position**: Intersection observer automatically updates active section based on scroll position

## Design Direction

The design should evoke sophistication, trustworthiness, and strategic thinking. The monochromatic palette with pencil-sketch imagery creates a unique visual language that suggests hand-crafted attention to detail - mirroring the consultancy's approach to client work. The aesthetic should feel like a premium architectural or design studio: refined, intentional, and deeply considered.

## Detailed Color Selection

A high-contrast monochromatic scheme that emphasizes readability and sophistication.

- **Primary Color**: Deep Charcoal `oklch(0.15 0 0)` - Represents authority, expertise, and professionalism. Used for primary headings and key interactive elements
- **Secondary Colors**: 
  - Soft Graphite `oklch(0.35 0 0)` - For body text and secondary information, maintaining readability without harshness
  - Light Sketch Gray `oklch(0.92 0 0)` - For backgrounds and subtle separations, mimicking paper texture
- **Accent Color**: Crisp Black `oklch(0.05 0 0)` - Pure black for maximum contrast on CTAs, important headings, and focal points
- **Foreground/Background Pairings**: 
  - Primary (Deep Charcoal `oklch(0.15 0 0)`): White text `oklch(0.98 0 0)` - Ratio 13.2:1 ✓
  - Background (Pure White `oklch(1 0 0)`): Charcoal text `oklch(0.15 0 0)` - Ratio 13.2:1 ✓
  - Secondary (Soft Graphite `oklch(0.35 0 0)`): White background - Ratio 7.8:1 ✓
  - Accent (Crisp Black `oklch(0.05 0 0)`): White text - Ratio 18.5:1 ✓

## Font Selection

Typography should convey intelligence, modernity, and accessibility while maintaining a human, approachable quality.

- **Primary Font**: Crimson Pro - A sophisticated serif that brings editorial authority and warmth to headings
- **Secondary Font**: Space Grotesk - A geometric sans-serif with technical precision for body text and UI elements
- **Typographic Hierarchy**:
  - H1 (Page Titles): Crimson Pro Bold / 56px / -0.02em letter spacing / 1.1 line height
  - H2 (Section Headings): Crimson Pro Semibold / 40px / -0.01em letter spacing / 1.2 line height
  - H3 (Subsection Headings): Space Grotesk Bold / 28px / -0.01em letter spacing / 1.3 line height
  - H4 (Card Titles): Space Grotesk Medium / 20px / 0em letter spacing / 1.4 line height
  - Body Text: Space Grotesk Regular / 16px / 0em letter spacing / 1.6 line height
  - Small Text: Space Grotesk Regular / 14px / 0em letter spacing / 1.5 line height
  - Button Text: Space Grotesk Medium / 16px / 0.02em letter spacing / 1 line height

## Animations

Animations should reinforce the thoughtful, strategic nature of the consultancy - purposeful, never rushed, always intentional.

- **Scroll Reveal**: Content sections fade-in with slight upward motion as they enter viewport using intersection observer (600ms with custom easing)
- **Scroll Progress**: Fixed progress bar at top of page that fills as user scrolls down the single-page layout
- **Smooth Scroll**: Native smooth scroll behavior with custom easing when clicking navigation or CTAs
- **Hover States**: Gentle scale transform (1.02) on service cards with 200ms ease-out, pencil sketch images slightly brighten
- **Navigation**: Active section highlighted with smooth color transitions, hover animations with icon rotation and letter-spacing
- **Button Interactions**: Subtle background color shifts (150ms) with slight letter-spacing increase on hover
- **Image Loading**: Fade-in effect for pencil sketches as they load to create polished appearance
- **Micro-interactions**: Delicate underline animations on text links that draw from left to right (250ms)

## Component Selection

- **Components**:
  - Navigation: Sticky header with smooth scroll anchors, active section highlighting via intersection observer
  - Scroll Progress Bar: Fixed top indicator showing page scroll progress
  - Service Cards: Card component with custom sketch image headers, hover states with subtle shadows
  - Blog Posts: Card grid layout for listing, custom article layout for individual posts
  - Hero Section: Full-viewport hero with large typography and sketched background, scroll indicator
  - Content Sections: Alternating image-text layouts using grid for visual rhythm, scroll-reveal animations
  - Footer/Contact: Dark inverted section with contact info, quick scroll links, and brand statement
  - Buttons: Button component with variants (primary solid black, secondary outline)
  - Typography: Custom heading components with consistent hierarchy
  
- **Customizations**:
  - Pencil sketch image overlays with subtle grain texture
  - Custom scroll progress indicator for blog posts
  - Breadcrumb navigation for deep pages
  - Section dividers with decorative sketch elements
  
- **States**:
  - Buttons: Default (black bg), Hover (scale + opacity shift), Active (pressed effect), Focus (outline ring)
  - Navigation Links: Default (muted), Active (bold + underline), Hover (color shift)
  - Cards: Default (flat), Hover (elevated with shadow + scale), Active (slight depression)
  - Images: Loading (skeleton), Loaded (fade-in), Hover (slight zoom on service cards)
  
- **Icon Selection**:
  - Navigation: House (home), Briefcase (services), Users (about), Target (vision/mission), Article (blog), Envelope (contact)
  - Services: Cloud (cloud consulting), Strategy (strategic consulting), ChartLine (analytics), Gear (implementation)
  - Actions: ArrowRight (CTAs), CaretDown (dropdowns), MagnifyingGlass (search)
  
- **Spacing**:
  - Section Padding: py-24 (large sections), py-16 (medium sections), py-12 (small sections)
  - Container Max-Width: max-w-7xl with px-6 for consistent content width
  - Card Gaps: gap-8 for service grids, gap-6 for blog grids
  - Content Spacing: space-y-6 for text blocks, space-y-4 for related elements
  - Micro-spacing: gap-2 for icon-text pairs, gap-4 for form elements
  
- **Mobile**:
  - Navigation collapses to hamburger menu at md breakpoint
  - Service grid: 1 column on mobile, 2 on tablet, 3 on desktop
  - Typography scales down: H1 to 36px, H2 to 28px, body to 15px
  - Padding reduces: py-24 becomes py-12, px-6 becomes px-4
  - Image-text layouts stack vertically on mobile
  - Footer columns collapse to single column on mobile
