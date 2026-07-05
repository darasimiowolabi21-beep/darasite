import { Project, Service, BlogPost, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Bespoke corporate websites and responsive landing pages built with high performance, search engine optimization, and accessibility in mind.',
    iconName: 'Globe',
    features: ['React & Next.js frameworks', 'Tailwind CSS styling', 'Speed & SEO optimized', 'Responsive across all devices']
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'High-performance native and cross-platform mobile apps for iOS and Android delivering smooth native user experiences.',
    iconName: 'Smartphone',
    features: ['React Native & Flutter', 'Offline-first database systems', 'Interactive push notifications', 'App Store & Play Store publishing']
  },
  {
    id: 'uiux-design',
    title: 'UI/UX Design',
    description: 'User-centric wireframes, user flow mapping, and high-fidelity interactive prototypes designed to maximize user engagement and conversion.',
    iconName: 'Figma',
    features: ['Interactive Figma prototypes', 'Heuristic UX audits', 'Modern color & font systems', 'Micro-interaction designs']
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    description: 'Crafting memorable visual identities, logo suites, and comprehensive design guides that help brands connect emotionally with users.',
    iconName: 'Palette',
    features: ['Custom vector logos', 'Typography hierarchies', 'Brand color palettes', 'Social media marketing kits']
  },
  {
    id: 'ict-consult',
    title: 'ICT Consultation',
    description: 'Strategic IT infrastructure planning, security audits, cloud server setups, and tech stack optimization for businesses scaling upwards.',
    iconName: 'Shield',
    features: ['Network & Security assessments', 'Cloud server migration (GCP/AWS)', 'Workflow automation engineering', 'Tech stack scaling roadmap']
  },
  {
    id: 'ai-automation',
    title: 'AI Integration & Automation',
    description: 'Harnessing state-of-the-art AI models, customized LLM chatbots, and automate business processes to drive efficiency.',
    iconName: 'Cpu',
    features: ['Gemini & OpenAI API routing', 'Custom customer service agents', 'Automated email/CRM workflows', 'AI-assisted data extraction']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-apex-ecommerce',
    title: 'Apex Premium E-Commerce',
    category: 'web',
    description: 'A modern, lightning-fast storefront with interactive shopping lists, quick filters, Stripe secure checkouts, and a custom dashboard.',
    fullDetails: 'This e-commerce application delivers premium shopping experience with zero load times. It features sub-second page transitions, robust offline caching, and a responsive glassmorphic dashboard where store managers track active sales, adjust product inventory, and handle refund workflows.',
    tools: ['React', 'Vite', 'Tailwind CSS', 'Stripe API', 'Lucide Icons'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    link: '#',
    github: '#',
    results: 'Boosted conversion rate by 34% and improved Lighthouse performance scores to a perfect 100/100.'
  },
  {
    id: 'proj-fintrack-wallet',
    title: 'FinTrack Digital Wallet',
    category: 'mobile',
    description: 'An elegant finance manager application featuring interactive pie charts, secure bio-auth mockups, and offline budget planning tools.',
    fullDetails: 'FinTrack provides users with immediate visual intelligence over their personal wealth. Built to demonstrate high-end mobile layout structures, it utilizes modern chart rendering, smooth gesture recognizers, and custom transaction tags to make budgeting intuitive and frictionless.',
    tools: ['React Native', 'TypeScript', 'Recharts', 'Motion', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80',
    link: '#',
    github: '#',
    results: 'Highly praised by active beta users for its sleek dark theme and responsive ledger updates.'
  },
  {
    id: 'proj-zeta-smarthome',
    title: 'Zeta Smart Home UI Kit',
    category: 'design',
    description: 'A high-fidelity Figma workspace template containing over 120 dark-mode widgets for controlling household energy, lights, and cameras.',
    fullDetails: 'The Zeta template is a masterclass in clean futuristic UI design. It provides developer-ready design tokens, precise vertical grids, scalable vector components, and animated interactive states for home control panels, mobile screens, and tablet configurations.',
    tools: ['Figma', 'Adobe Illustrator', 'Vector Graphics'],
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
    link: '#',
    github: '#',
    results: 'Downloaded over 1,200 times by active digital product designers worldwide.'
  },
  {
    id: 'proj-sovereign-coffee',
    title: 'Sovereign Coffee Co.',
    category: 'branding',
    description: 'A comprehensive branding visual guide, custom package mockups, vector illustrations, and responsive menu animations.',
    fullDetails: 'The Sovereign Coffee Co. rebranding project combined earthy undertones with bold typography to elevate a local roaster to a premium market tier. I designed the complete stationery pack, recyclable bag designs, typographic systems, and a micro-interaction map for their premium mobile-ordering interface.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'],
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    link: '#',
    github: '#',
    results: 'Helped the client secure wholesale listings in 15 new organic retail markets within 3 months.'
  },
  {
    id: 'proj-automail-ai',
    title: 'AutoMail AI Dispatcher',
    category: 'web',
    description: 'A high-end web app integrating Gemini AI to automatically summarize, classify, and draft contextual replies for business inboxes.',
    fullDetails: 'AutoMail connects safely to client inboxes, reads incoming customer queries, uses high-reasoning LLMs to categorize intent, and generates safe draft replies. It displays statistics on response speed and category distributions, allowing users to review drafts before sending.',
    tools: ['Next.js', 'Gemini API', 'Tailwind CSS', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    link: '#',
    github: '#',
    results: 'Reduced average customer response times from 12 hours to less than 4 minutes.'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-ai-agents',
    title: 'The Future of Web Development with AI Agents',
    excerpt: 'How AI-driven tools and agentic workflows are revolutionizing frontend engineering, design systems, and rapid app prototyping.',
    content: `We are standing at a major inflection point in human-computer interaction. The traditional paradigm of building software by manually writing every line of code is evolving into a collaborative workflow between human designers and autonomous, high-reasoning AI assistants.

### Why This Matters to Businesses
For business owners, this shift translates directly to unprecedented agility. Instead of spending months formulating wireframes, waiting on developers, and testing beta builds, we can now assemble high-performance, responsive platforms in a fraction of the time. 

### Key Innovations We Are Seeing
1. **Dynamic Interface Generation**: Code frameworks that adapt visual layouts in real-time based on live user constraints or behavioral preferences.
2. **Context-Aware API Bridges**: System endpoints that can understand unstructured human intentions and route tasks into correct database schemas.
3. **Automated UX Debugging**: Real-time evaluation of color contrast, typography scale, accessibility standards, and runtime errors.

As an ICT Specialist and Developer, my mission is to keep clients ahead of this curve. By integrating AI-driven workflows and LLMs into everyday corporate interfaces, we eliminate repetitive work and let your team focus on high-impact strategic growth.`,
    category: 'AI Trends',
    readTime: '4 min read',
    date: 'June 18, 2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-tailwind-v4',
    title: 'Mastering Tailwind CSS v4: What is New and Better?',
    excerpt: 'An in-depth review of Tailwind CSS v4 features, including the new CSS-first configuration and major performance upgrades.',
    content: `Tailwind CSS has completely redefined the way we write styles in modern web applications. With the release of version 4, the framework takes an incredible leap forward by dropping old JavaScript-based configurations in favor of a native CSS-first workflow.

### Key Enhancements in Tailwind v4
- **The Native CSS Engine**: No more bloated \`tailwind.config.js\`. All theme declarations are now written as native CSS variables inside your global stylesheet using modern \`@theme\` directives.
- **Vite Integration**: A native compiled compiler that builds directly inside the Vite bundle pipeline, leading to ultra-fast hot reloading and smaller production CSS output files.
- **Dynamic CSS Container Queries**: First-class support for container size-based styling, reducing dependence on media queries for complex bento-grid layouts.

### How I Apply This in My Projects
In my design-engineering process, I use Tailwind v4 to construct strict typographic scales and layout templates. This ensures that every layout remains responsive and fits together in perfect proportion, whether loaded on a 4-inch phone screen or a 32-inch widescreen desktop monitor.`,
    category: 'Web Dev',
    readTime: '3 min read',
    date: 'May 29, 2026',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-design-systems',
    title: 'Design Systems: The Secret to Consistently Premium Applications',
    excerpt: 'Why strict grids, intentional typography choices, and balanced spacing separate standard websites from unforgettable digital experiences.',
    content: `Walk around the internet, and you will notice that many websites look identical. They use the same generic purple gradients, the same heavy cards, and the same system fonts. To build something that truly stands out globally, you must pay attention to details.

### The Foundation of a Design System
A design system is more than just a style guide—it is an architectural framework for your digital brand. It consists of:
1. **Vertical Rhythm & Grid Units**: Using standard multiples of 4px or 8px to define all paddings, margins, and component heights.
2. **Typographic Contrast**: Pairing bold, high-character display faces (e.g., Space Grotesk) with highly-legible body faces (e.g., Inter) to establish clear reading priority.
3. **Responsive Density**: Designing components that scale gracefully from generous, spacious padding on desktops to highly functional touch-targets on mobile.

Creating unforgettable premium software is not about over-complicating features. It is about executing the requested scope with clean visual proportions and smooth interactive micro-animations.`,
    category: 'UI/UX Design',
    readTime: '5 min read',
    date: 'April 12, 2026',
    image: 'https://images.unsplash.com/photo-1581291518655-9523c932ebcf?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'Chief Executive Officer',
    company: 'Apex Retail Group',
    review: 'Darasimi delivered our brand identity and high-performance e-commerce platform in record time. His attention to typographic detail, fast response time, and technical skills made this the smoothest launch in our history.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'test-2',
    name: 'Marcus Thorne',
    role: 'Founder & Tech Lead',
    company: 'Zeta Technologies',
    review: 'His rare combination of UI/UX design brilliance and deep ICT system architecture is incredible. He did not just write high-performance code for our dashboard, he also streamlined our entire GCP cloud infrastructure.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'test-3',
    name: 'Anita K.',
    role: 'Director of Product',
    company: 'FinTrack App',
    review: 'Darasimi took our complex fintech requirements and turned them into a stunningly clean, modern mobile UI. The interactive animations are incredibly fluid, and our user acquisition numbers have risen significantly.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80'
  }
];

export const STATS = [
  { value: '50+', label: 'Projects Completed' },
  { value: '20+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '10+', label: 'Tech Mastered' }
];

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5 & Semantic Markup', level: 98 },
      { name: 'CSS3 & Modern Tailwind v4', level: 95 },
      { name: 'JavaScript & Modern ES6+', level: 92 },
      { name: 'React & High-Performance Vite', level: 94 },
      { name: 'Next.js Server Actions', level: 88 }
    ]
  },
  {
    title: 'Backend & Cloud Systems',
    skills: [
      { name: 'Node.js & Express API Servers', level: 90 },
      { name: 'Firebase (Firestore, Auth, Functions)', level: 92 },
      { name: 'SQL Databases & Drizzle ORM', level: 85 },
      { name: 'Docker & Google Cloud Platform', level: 82 }
    ]
  },
  {
    title: 'Design & Branding',
    skills: [
      { name: 'Figma Prototyping & Design Systems', level: 95 },
      { name: 'Adobe Photoshop & Photo Editing', level: 90 },
      { name: 'Adobe Illustrator & Vector Art', level: 88 },
      { name: 'Brand Identity & Visual Guidelines', level: 94 }
    ]
  },
  {
    title: 'ICT Specialties & Tools',
    skills: [
      { name: 'IT Infrastructure & Network Audits', level: 92 },
      { name: 'Git & Enterprise CI/CD pipelines', level: 88 },
      { name: 'Visual Studio Code Custom Workspaces', level: 95 },
      { name: 'AI Integrations & Custom Prompt Engineering', level: 94 }
    ]
  }
];
