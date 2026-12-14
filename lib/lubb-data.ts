import type { StaticImageData } from 'next/image';
import projectEnterpriseImg from '@/src/assets/images/project_demo_enterprise_1797275935704.jpg';
import projectCommerceImg from '@/src/assets/images/project_demo_commerce_1797275937363.jpg';
import projectAutomationImg from '@/src/assets/images/project_demo_automation_1797275937795.jpg';
import insightAiImg from '@/src/assets/images/insight_ai_architecture_1797275937511.jpg';
import insightBrandImg from '@/src/assets/images/insight_brand_craft_1797275939379.jpg';

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  ecosystemRole: string;
  items: string[];
  span: 'wide' | 'standard';
  accentFrom: string;
  accentTo: string;
}

export interface DemoProject {
  id: string;
  number: string;
  title: string;
  statusLabel: string;
  industry: string;
  discipline: 'Web & Platforms' | 'Brand & Commerce' | 'AI & Automation';
  summary: string;
  challenge: string;
  architecture: string;
  services: string[];
  technologies: string[];
  image?: StaticImageData;
  imageAlt: string;
  featured?: boolean;
}

export interface AIWorkflowScenario {
  id: string;
  label: string;
  title: string;
  summary: string;
  outcome: string;
  nodes: {
    id: string;
    label: string;
    role: string;
    x: number;
    y: number;
    highlight?: boolean;
  }[];
  edges: { from: string; to: string }[];
  capabilities: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  description: string;
  tools: { name: string; role: string }[];
}

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  statusLabel: string;
  title: string;
  excerpt: string;
  image?: StaticImageData;
  imageAlt: string;
  body: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'design-branding',
    number: '01',
    title: 'Design & Branding',
    shortTitle: 'Design & Branding',
    tagline: 'Visual identities and digital interfaces engineered for authority and clarity.',
    description:
      'We define brand systems that travel seamlessly from boardroom decks to complex web applications—balancing editorial craft with conversion-focused UX.',
    ecosystemRole:
      'Sets the visual language, design tokens, and interaction grammar inherited across every website, campaign, and AI touchpoint.',
    items: [
      'Brand Strategy',
      'Brand Identity',
      'Logo Design',
      'Graphic Design',
      'UI/UX Design',
      'Creative Direction',
      'Digital Design',
    ],
    span: 'wide',
    accentFrom: 'from-[#154230]/45',
    accentTo: 'to-[#A6824A]/10',
  },
  {
    id: 'web-development',
    number: '02',
    title: 'Web & Development',
    shortTitle: 'Web Development',
    tagline: 'Fast, resilient web platforms, custom CMS systems, and scalable applications.',
    description:
      'From bespoke marketing flagships to multi-tenant customer portals and headless commerce, we engineer maintainable codebases built for speed and longevity.',
    ecosystemRole:
      'Serves as the durable technical foundation connecting your storefront, CRM, analytics, and automated workflows.',
    items: [
      'Website Design',
      'Website Development',
      'Custom Website Development',
      'Custom CMS Development',
      'E-commerce Development',
      'Web Applications',
      'Landing Pages',
      'Customer Portals',
      'Custom Software Solutions',
    ],
    span: 'standard',
    accentFrom: 'from-[#A6824A]/22',
    accentTo: 'to-[#154230]/15',
  },
  {
    id: 'ai-automation',
    number: '03',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Practical intelligence that eliminates manual bottlenecks and connects your tools.',
    description:
      'We architect bespoke AI agents, automated customer support layers, and cross-platform operational pipelines tailored strictly to your real business logic.',
    ecosystemRole:
      'Transforms static digital channels into responsive, self-operating business engines working around the clock.',
    items: [
      'Custom AI Agents',
      'AI Chatbots',
      'AI Customer Support',
      'Business Process Automation',
      'Workflow Automation',
      'AI Integrations',
      'Intelligent Lead Management',
      'Custom AI Solutions',
    ],
    span: 'standard',
    accentFrom: 'from-[#5D1E21]/45',
    accentTo: 'to-[#A6824A]/12',
  },
  {
    id: 'marketing-seo',
    number: '04',
    title: 'Digital Marketing & SEO',
    shortTitle: 'Digital Marketing',
    tagline: 'Search architecture and acquisition channels structured for measurable demand.',
    description:
      'Technical SEO, structured content systems, and conversion optimization designed directly into the platform—never bolted on as an afterthought.',
    ecosystemRole:
      'Turns engineering performance and brand positioning into compounding organic visibility and qualified pipeline.',
    items: [
      'Technical SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Local SEO',
      'Content Strategy',
      'Digital Marketing',
      'Search Engine Optimization',
      'Conversion Optimization',
    ],
    span: 'wide',
    accentFrom: 'from-[#A6824A]/22',
    accentTo: 'to-[#5D1E21]/20',
  },
  {
    id: 'digital-infrastructure',
    number: '05',
    title: 'Digital Infrastructure',
    shortTitle: 'Digital Infrastructure',
    tagline: 'Managed hosting, domains, business email, security, and ongoing reliability.',
    description:
      'Complete ownership of the operational backbone—so your team never juggles disconnected registrars, broken mail records, or unmonitored servers.',
    ecosystemRole:
      'Protects uptime, Core Web Vitals, security posture, and corporate communications under one accountable partner.',
    items: [
      'Website Hosting',
      'Domain Registration',
      'Domain Management',
      'Business Email Solutions',
      'Website Maintenance',
      'Website Security',
      'Performance Optimization',
      'Technical Support',
    ],
    span: 'standard',
    accentFrom: 'from-[#154230]/42',
    accentTo: 'to-[#5D1E21]/14',
  },
  {
    id: 'creative-content',
    number: '06',
    title: 'Creative & Content',
    shortTitle: 'Creative & Content',
    tagline: 'Cohesive motion graphics, social design, and campaign visuals that travel.',
    description:
      'Consistent visual storytelling across social channels, product launches, and digital campaigns—crafted directly by the team that built your brand.',
    ecosystemRole:
      'Keeps every audience touchpoint visually aligned, timely, and unmistakable across global markets.',
    items: [
      'Social Media Management',
      'Social Media Design',
      'Content Creation',
      'Motion Graphics',
      'Marketing Creatives',
      'Digital Campaigns',
      'Visual Content Production',
    ],
    span: 'standard',
    accentFrom: 'from-[#5D1E21]/40',
    accentTo: 'to-[#154230]/18',
  },
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'meridian-enterprise-platform',
    number: '01',
    title: 'Meridian Unified Web & Portal System',
    statusLabel: 'Demonstration Concept',
    industry: 'B2B Technology & Advisory',
    discipline: 'Web & Platforms',
    summary:
      'A unified corporate flagship, custom editorial CMS, and authenticated client portal engineered as a single high-speed digital ecosystem.',
    challenge:
      'Organizations often split marketing websites, document libraries, and client workspaces across incompatible tools, creating brand drift and manual upkeep.',
    architecture:
      'Demonstrates LUBB’s integrated full-stack pattern: headless CMS modeling, localized EN/AR-ready routing, edge caching, and automated CRM lead routing.',
    services: [
      'Brand Direction',
      'UI/UX Architecture',
      'Custom CMS Development',
      'Customer Portal',
      'Technical SEO',
    ],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Headless CMS', 'Cloudflare'],
    image: projectEnterpriseImg,
    imageAlt: 'Matte black laptop displaying an architectural dark interface on basalt stone',
    featured: true,
  },
  {
    id: 'atelier-monograph-commerce',
    number: '02',
    title: 'Monograph Design Objects Flagship',
    statusLabel: 'Demonstration Concept',
    industry: 'Design Retail & E-Commerce',
    discipline: 'Brand & Commerce',
    summary:
      'Editorial headless storefront uniting architectural art direction, tactile product storytelling, and frictionless multi-currency checkout.',
    challenge:
      'Premium product brands struggle to preserve gallery-grade visual restraint inside standard rigid e-commerce templates.',
    architecture:
      'Showcases custom storefront engineering paired with brand identity guidelines, structured product SEO, and automated post-purchase email flows.',
    services: [
      'Brand Identity',
      'Creative Direction',
      'E-commerce Development',
      'Conversion Optimization',
      'Content Production',
    ],
    technologies: ['React', 'Shopify Storefront API', 'Tailwind CSS', 'Motion', 'Analytics'],
    image: projectCommerceImg,
    imageAlt: 'Sculptural matte charcoal and brushed titanium vessels on architectural concrete plinths',
  },
  {
    id: 'coreflow-ai-operations',
    number: '03',
    title: 'CoreFlow Intelligent Operations Hub',
    statusLabel: 'Demonstration Concept',
    industry: 'Operations & Logistics',
    discipline: 'AI & Automation',
    summary:
      'Custom AI agent orchestration connecting customer inquiries, internal knowledge bases, ticket triage, and CRM updates without manual data entry.',
    challenge:
      'Growing teams lose hours each day copying lead details, answering repetitive inquiries, and reconciling disconnected software tools.',
    architecture:
      'Illustrates LUBB’s practical AI layer: grounded retrieval over approved documentation, human-in-the-loop escalation, and audited webhook automation.',
    services: [
      'Custom AI Agents',
      'Workflow Automation',
      'AI Customer Support',
      'API Integrations',
      'Infrastructure Security',
    ],
    technologies: ['Node.js', 'Python', 'LLM Orchestration', 'Webhooks', 'Vector Search'],
    image: projectAutomationImg,
    imageAlt: 'Isometric dark glass and anodized aluminum architectural monoliths connected by electric blue light filaments',
  },
  {
    id: 'horizon-cross-border',
    number: '04',
    title: 'Horizon Cross-Market Digital Infrastructure',
    statusLabel: 'Demonstration Concept',
    industry: 'International Services',
    discipline: 'Web & Platforms',
    summary:
      'End-to-end digital foundation combining multi-region hosting, domain governance, corporate email architecture, and high-conversion regional landing systems.',
    challenge:
      'Expanding between Europe and the Middle East demands dependable technical governance, localization readiness, and cohesive performance marketing.',
    architecture:
      'Represents LUBB’s complete operational stewardship: DNS & domain management, enterprise mail security (SPF/DKIM/DMARC), and ongoing technical support.',
    services: [
      'Website Hosting',
      'Domain Management',
      'Business Email Solutions',
      'Local & Technical SEO',
      'Ongoing Maintenance',
    ],
    technologies: ['Edge CDN', 'DNSSEC', 'Google Workspace', 'Next.js', 'Monitoring'],
    imageAlt: 'Architectural geometric topology representing cross-market digital infrastructure',
  },
];

export const AI_WORKFLOW_SCENARIOS: AIWorkflowScenario[] = [
  {
    id: 'lead-qualification',
    label: 'Lead Qualification',
    title: 'Intelligent Lead Routing & Qualification',
    summary:
      'Every inbound website inquiry or WhatsApp/chat message is enriched, scored against your service criteria, logged to your CRM, and matched with an instant contextual response.',
    outcome: 'Eliminates slow manual intake while ensuring senior teams focus on high-fit conversations.',
    nodes: [
      { id: 'intake', label: 'Web & Chat Intake', role: 'Capture', x: 105, y: 110 },
      { id: 'agent', label: 'LUBB Qualification Agent', role: 'Reasoning', x: 350, y: 110, highlight: true },
      { id: 'crm', label: 'CRM Enrichment', role: 'Sync', x: 595, y: 55 },
      { id: 'calendar', label: 'Discovery Scheduling', role: 'Action', x: 595, y: 165 },
    ],
    edges: [
      { from: 'intake', to: 'agent' },
      { from: 'agent', to: 'crm' },
      { from: 'agent', to: 'calendar' },
    ],
    capabilities: [
      'Intelligent Lead Management',
      'AI Chatbots',
      'CRM & Calendar Integrations',
    ],
  },
  {
    id: 'customer-support',
    label: 'AI Customer Support',
    title: 'Grounded 24/7 Support & Smart Escalation',
    summary:
      'AI support agents trained exclusively on your policies, order systems, and product documentation resolve routine questions instantly and hand complex tickets to staff with full summaries.',
    outcome: 'Delivers consistent, on-brand answers across languages without hallucinated policy claims.',
    nodes: [
      { id: 'client', label: 'Customer Inquiry', role: 'Omnichannel', x: 105, y: 110 },
      { id: 'kb', label: 'Verified Knowledge Base', role: 'Grounding', x: 350, y: 45 },
      { id: 'support', label: 'AI Support Agent', role: 'Resolution', x: 350, y: 165, highlight: true },
      { id: 'team', label: 'Human Escalation Desk', role: 'Oversight', x: 595, y: 110 },
    ],
    edges: [
      { from: 'client', to: 'support' },
      { from: 'kb', to: 'support' },
      { from: 'support', to: 'team' },
    ],
    capabilities: [
      'AI Customer Support',
      'Custom AI Agents',
      'Knowledge Base Retrieval',
    ],
  },
  {
    id: 'process-automation',
    label: 'Workflow Automation',
    title: 'Cross-Platform Business Process Automation',
    summary:
      'Connect invoicing, project onboarding, CMS publishing, and internal notifications into reliable event-driven pipelines with clear audit logs and error recovery.',
    outcome: 'Removes repetitive copy-paste administration across finance, marketing, and delivery.',
    nodes: [
      { id: 'trigger', label: 'Signed Proposal / Order', role: 'Event', x: 105, y: 110 },
      { id: 'orchestrator', label: 'Automation Engine', role: 'Orchestrate', x: 350, y: 110, highlight: true },
      { id: 'workspace', label: 'Client Portal & Tasks', role: 'Provision', x: 595, y: 55 },
      { id: 'billing', label: 'Finance & Alerts', role: 'Execute', x: 595, y: 165 },
    ],
    edges: [
      { from: 'trigger', to: 'orchestrator' },
      { from: 'orchestrator', to: 'workspace' },
      { from: 'orchestrator', to: 'billing' },
    ],
    capabilities: [
      'Business Process Automation',
      'Workflow Automation',
      'AI Integrations',
    ],
  },
  {
    id: 'custom-agents',
    label: 'Custom AI Systems',
    title: 'Tailored Internal Copilots & Data Agents',
    summary:
      'Private, security-conscious AI assistants connected to internal databases and reporting workflows—giving leadership instant visibility without spreadsheet wrangling.',
    outcome: 'Built around your security boundaries, governance rules, and operational vocabulary.',
    nodes: [
      { id: 'erp', label: 'Internal Data & APIs', role: 'Source', x: 105, y: 55 },
      { id: 'docs', label: 'Operational Docs', role: 'Context', x: 105, y: 165 },
      { id: 'copilot', label: 'Custom AI Agent Layer', role: 'Synthesis', x: 365, y: 110, highlight: true },
      { id: 'decision', label: 'Executive Insights', role: 'Output', x: 595, y: 110 },
    ],
    edges: [
      { from: 'erp', to: 'copilot' },
      { from: 'docs', to: 'copilot' },
      { from: 'copilot', to: 'decision' },
    ],
    capabilities: [
      'Custom AI Solutions',
      'Private Data Integrations',
      'Audit & Access Control',
    ],
  },
];

export const AI_CAPABILITY_LIST = [
  'Custom AI Agents',
  'AI-Powered Customer Support',
  'Intelligent Chatbots',
  'Workflow Automation',
  'Lead Qualification Automation',
  'Business Process Automation',
  'AI Integrations',
  'Tailored AI Solutions',
];

export const WHY_LUBB_ITEMS = [
  {
    number: '01',
    title: 'Integrated Digital Services',
    description:
      'Design, code, search visibility, hosting, and AI automation are planned in one room—eliminating handoff friction between disconnected vendors.',
  },
  {
    number: '02',
    title: 'Tailored Solutions',
    description:
      'Every architecture starts from your commercial goals and operational reality rather than forcing your business into a rigid pre-built template.',
  },
  {
    number: '03',
    title: 'Modern Technology',
    description:
      'Production-proven web frameworks, clean APIs, and edge infrastructure chosen for long-term maintainability, security, and fast load times.',
  },
  {
    number: '04',
    title: 'Creative Excellence',
    description:
      'Editorial typography, measured motion, and cohesive brand direction that elevate how decision-makers perceive your company from the first second.',
  },
  {
    number: '05',
    title: 'Intelligent Automation',
    description:
      'Practical AI systems that connect your website, CRM, and customer service so growth does not require linear manual overhead.',
  },
  {
    number: '06',
    title: 'Long-Term Partnership',
    description:
      'We stay accountable past launch day—iterating on performance, campaigns, and new product capabilities as your market evolves.',
  },
  {
    number: '07',
    title: 'Scalable Infrastructure',
    description:
      'Domains, enterprise email, cloud hosting, and security governance engineered cleanly to support regional and international expansion.',
  },
  {
    number: '08',
    title: 'Ongoing Support',
    description:
      'Direct access to engineers and designers who know your entire stack—ensuring rapid updates, proactive monitoring, and zero finger-pointing.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Business & Technical Clarity',
    description:
      'Understand the business model, audience, operational bottlenecks, existing digital footprint, and highest-leverage opportunities.',
    deliverables: ['Stakeholder Workshops', 'Digital & SEO Audit', 'System Requirements'],
  },
  {
    number: '02',
    title: 'Strategize',
    subtitle: 'Ecosystem Architecture & Roadmap',
    description:
      'Define the positioning, information architecture, technical stack, automation workflows, and phased delivery roadmap.',
    deliverables: ['Brand & Digital Strategy', 'Technical Blueprint', 'Delivery Milestones'],
  },
  {
    number: '03',
    title: 'Design',
    subtitle: 'Visual Direction & Experience',
    description:
      'Craft the visual identity, interactive prototypes, motion language, and responsive UI system with clear hierarchy and restraint.',
    deliverables: ['Design System & Tokens', 'Interactive Prototypes', 'Motion Direction'],
  },
  {
    number: '04',
    title: 'Develop',
    subtitle: 'Engineering & AI Integration',
    description:
      'Build the frontend, backend, custom CMS, integrations, and AI automation pipelines with clean, documented, scalable code.',
    deliverables: ['Full-Stack Build', 'CMS & API Integrations', 'AI Workflow Wiring'],
  },
  {
    number: '05',
    title: 'Launch',
    subtitle: 'Quality, Speed & Deployment',
    description:
      'Execute cross-device QA, performance tuning, technical SEO validation, security hardening, DNS cutover, and zero-downtime release.',
    deliverables: ['Core Web Vitals Tuning', 'Security & DNS Setup', 'Production Release'],
  },
  {
    number: '06',
    title: 'Evolve',
    subtitle: 'Support, Optimization & Growth',
    description:
      'Provide proactive maintenance, analytics-informed improvements, search growth, new automation flows, and ongoing technical stewardship.',
    deliverables: ['Managed Maintenance', 'SEO & Conversion Iteration', 'Ongoing Support'],
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'High-frame-rate interfaces with crisp typography and semantic accessibility.',
    tools: [
      { name: 'React & Next.js', role: 'Application Architecture' },
      { name: 'TypeScript', role: 'Strict Type Safety' },
      { name: 'Tailwind CSS', role: 'Design System Styling' },
      { name: 'GSAP & Motion', role: 'Choreographed Interaction' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Secure APIs, webhook handlers, and reliable server-side business logic.',
    tools: [
      { name: 'Node.js', role: 'Runtime & Services' },
      { name: 'Python', role: 'Data & AI Services' },
      { name: 'REST & GraphQL', role: 'API Integration Layer' },
      { name: 'Edge Functions', role: 'Low-Latency Execution' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Structured relational integrity paired with modern vector and document stores.',
    tools: [
      { name: 'PostgreSQL', role: 'Primary Relational Data' },
      { name: 'Redis', role: 'Caching & Queues' },
      { name: 'pgvector', role: 'Semantic Retrieval' },
      { name: 'Managed Cloud SQL', role: 'Automated Backups' },
    ],
  },
  {
    id: 'cms',
    title: 'CMS Platforms',
    description: 'Flexible editorial workflows tailored to marketing teams without developer friction.',
    tools: [
      { name: 'Sanity & Strapi', role: 'Headless Content Modeling' },
      { name: 'Custom CMS Builds', role: 'Bespoke Admin Portals' },
      { name: 'WordPress Enterprise', role: 'Editorial & Publishing' },
      { name: 'Multi-Language i18n', role: 'RTL / LTR Localization' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    description: 'Global edge delivery, hardened DNS, managed hosting, and corporate email.',
    tools: [
      { name: 'Vercel & Cloud Run', role: 'Global App Hosting' },
      { name: 'Cloudflare', role: 'Edge CDN, WAF & DNS' },
      { name: 'AWS & GCP', role: 'Scalable Cloud Compute' },
      { name: 'Workspace & M365', role: 'Business Email Systems' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    description: 'Production-grade agent frameworks, retrieval pipelines, and workflow engines.',
    tools: [
      { name: 'Custom AI Agents', role: 'Tool-Using Assistants' },
      { name: 'n8n & Make', role: 'Visual Workflow Orchestration' },
      { name: 'RAG Pipelines', role: 'Grounded Knowledge Search' },
      { name: 'CRM & ERP Webhooks', role: 'Real-Time System Sync' },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing & Analytics',
    description: 'Clean attribution, technical search diagnostics, and conversion measurement.',
    tools: [
      { name: 'Google Analytics 4', role: 'Event & Funnel Tracking' },
      { name: 'Search Console', role: 'Indexing & Crawl Health' },
      { name: 'Tag Manager', role: 'Structured Telemetry' },
      { name: 'Schema.org JSON-LD', role: 'Rich Search Visibility' },
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    description: 'Fast, secure storefronts with regional payment gateways and fulfillment sync.',
    tools: [
      { name: 'Shopify & Headless', role: 'Commerce Engine' },
      { name: 'Stripe & Regional Pay', role: 'Multi-Currency Checkout' },
      { name: 'WooCommerce Custom', role: 'Flexible Storefronts' },
      { name: 'Inventory & ERP Sync', role: 'Order Automation' },
    ],
  },
];

export const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-01',
    slotNumber: '01',
    sector: 'Enterprise Digital Transformation',
    region: 'Saudi Arabia',
    placeholderNote:
      'Reserved for verified client endorsement upon formal publication approval. LUBB Integrated publishes only authenticated feedback attributed to real engagements.',
  },
  {
    id: 'slot-02',
    slotNumber: '02',
    sector: 'Brand Identity & Custom Web Platform',
    region: 'Netherlands',
    placeholderNote:
      'Reserved for verified partner commentary detailing project scope, technical delivery, and post-launch collaboration once client sign-off is completed.',
  },
  {
    id: 'slot-03',
    slotNumber: '03',
    sector: 'AI Workflow Automation & Infrastructure',
    region: 'International',
    placeholderNote:
      'Reserved for documented client perspective covering workflow automation outcomes and ongoing technical stewardship.',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'integrated-digital-ecosystems',
    category: 'Digital Architecture',
    date: 'Editorial Sample · 01',
    readTime: '5 min read',
    statusLabel: 'Sample Content',
    title: 'Why Fragmented Digital Vendors Quietly Tax Business Growth',
    excerpt:
      'When branding, web engineering, SEO, and hosting live in separate silos, every change takes twice as long. Here is how an integrated architecture changes the equation.',
    image: insightAiImg,
    imageAlt: 'Modern dark glass and charcoal concrete architectural pavilion interior at twilight',
    body: [
      'Most scaling businesses accumulate their digital presence in pieces: a freelance designer crafts the logo, a separate studio launches the marketing site, a third provider manages domains and business email, and marketing teams try to layer automation on top months later.',
      'The hidden cost is rarely visible on day one. It surfaces when a product launch stalls waiting for DNS changes, when technical SEO conflicts with frontend code, or when inbound leads sit unrouted because forms were never integrated with the CRM.',
      'An integrated digital ecosystem treats brand clarity, frontend speed, cloud infrastructure, search discoverability, and intelligent automation as one interconnected system. Decisions made in brand typography inform UI components; technical architecture supports both Core Web Vitals and automated lead pipelines from launch.',
      'This sample article illustrates the editorial depth and perspective planned for the LUBB Integrated Insights journal.',
    ],
  },
  {
    id: 'practical-ai-automation',
    category: 'AI & Automation',
    date: 'Editorial Sample · 02',
    readTime: '6 min read',
    statusLabel: 'Sample Content',
    title: 'Designing Practical AI Agents Without Operational Risk',
    excerpt:
      'Moving beyond generic chat widgets: how grounded retrieval, clear escalation boundaries, and clean API integrations deliver dependable business automation.',
    image: projectAutomationImg,
    imageAlt: 'Anodized dark modular blocks connected by luminous blue data pathways',
    body: [
      'Many organizations hesitate to deploy AI automation because they have seen brittle prototypes that fabricate answers or operate disconnected from real business data.',
      'Practical AI engineering starts with narrow, high-frequency operational workflows: qualifying inbound leads, answering verified policy questions from approved documentation, summarizing complex client requests, and synchronizing structured records across CRM and project tools.',
      'By pairing strict grounding boundaries with deterministic workflow orchestration and human-in-the-loop checkpoints, businesses gain immediate speed and consistency while retaining full operational control.',
      'This sample essay previews LUBB Integrated’s engineering methodology for business process automation.',
    ],
  },
  {
    id: 'craft-of-digital-identity',
    category: 'Design & Brand Systems',
    date: 'Editorial Sample · 03',
    readTime: '4 min read',
    statusLabel: 'Sample Content',
    title: 'Editorial Restraint as a Competitive Advantage in Digital Design',
    excerpt:
      'In an era of cluttered templates and visual noise, disciplined typography, generous negative space, and purposeful motion build immediate executive trust.',
    image: insightBrandImg,
    imageAlt: 'Overhead studio still life of matte charcoal paper, aluminum caliper, and optical glass prism',
    body: [
      'Decision-makers form an impression of technical competence within seconds of landing on a company’s digital flagship. Excessive animation, crowded banners, and generic stock imagery signal commodity thinking.',
      'Restraint is not emptiness—it is intentional hierarchy. When every typographic scale, hairline border, and micro-interaction serves comprehension, the audience immediately senses precision and maturity.',
      'At LUBB Integrated, design systems are engineered to scale gracefully across websites, product interfaces, investor decks, and social campaigns while remaining effortlessly recognizable.',
      'This sample editorial demonstrates the typography and reading experience of LUBB Insights.',
    ],
  },
];

export const CLIENT_PLACEHOLDER_SLOTS = [
  { id: 'c1', label: 'Client Partner 01', category: 'Enterprise' },
  { id: 'c2', label: 'Client Partner 02', category: 'Technology' },
  { id: 'c3', label: 'Client Partner 03', category: 'Commerce' },
  { id: 'c4', label: 'Client Partner 04', category: 'Hospitality' },
  { id: 'c5', label: 'Client Partner 05', category: 'Advisory' },
  { id: 'c6', label: 'Client Partner 06', category: 'Logistics' },
  { id: 'c7', label: 'Client Partner 07', category: 'Architecture' },
  { id: 'c8', label: 'Client Partner 08', category: 'Innovation' },
];
