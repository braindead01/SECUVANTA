import { connectDB } from '../config/db.js';
import { Service } from '../models/Service.js';
import { Project } from '../models/Project.js';

const services = [
  { title: 'Website Development', slug: 'website-development', icon: 'Globe', order: 1, description: 'Fast, SEO-friendly corporate and marketing websites built with modern frameworks.', features: ['Responsive UI', 'Core Web Vitals', 'SEO Architecture'] },
  { title: 'Full-Stack Development', slug: 'full-stack-development', icon: 'Layers', order: 2, description: 'End-to-end MERN and cloud-native web applications engineered for scale.', features: ['REST APIs', 'MongoDB & SQL', 'JWT Auth'] },
  { title: 'E-Commerce Development', slug: 'e-commerce-development', icon: 'ShoppingCart', order: 3, description: 'Secure online storefronts with payment gateways, inventory, and checkout flows.', features: ['Stripe & Razorpay', 'Admin Panels', 'Order Tracking'] },
  { title: 'Custom Software Development', slug: 'custom-software-development', icon: 'Code2', order: 4, description: 'Tailored internal tools, SaaS platforms, and workflow automation systems.', features: ['Modular Architecture', 'Role-Based Access', 'Cloud Ready'] },
  { title: 'Mobile Application Development', slug: 'mobile-app-development', icon: 'Smartphone', order: 5, description: 'Cross-platform mobile apps for iOS and Android with smooth native performance.', features: ['React Native', 'Push Notifications', 'API Sync'] },
  { title: 'UI/UX Design', slug: 'ui-ux-design', icon: 'Palette', order: 6, description: 'Clean, conversion-focused interfaces inspired by modern SaaS products.', features: ['Design Systems', 'Prototyping', 'Accessibility'] },
  { title: 'API Integration', slug: 'api-integration', icon: 'Plug', order: 7, description: 'Seamless third-party integrations for payments, CRMs, analytics, and messaging.', features: ['Webhooks', 'OAuth 2.0', 'Documentation'] },
  { title: 'AI-Powered Solutions', slug: 'ai-powered-solutions', icon: 'Sparkles', order: 8, description: 'Practical AI features including assistants, automation, and analytics.', features: ['LLM Integration', 'Workflow Automation', 'Smart Search'] },
  { title: 'Website Maintenance', slug: 'website-maintenance', icon: 'ShieldCheck', order: 9, description: 'Ongoing updates, security patching, backups, and uptime monitoring.', features: ['Security Audits', 'Performance Tuning', 'Priority Support'] },
];

const projects = [
  {
    title: 'CloudOps SaaS Dashboard (Demo)',
    slug: 'cloudops-saas-dashboard-demo',
    category: 'Full-Stack',
    summary: 'Demonstration project showcasing a real-time infrastructure monitoring and billing dashboard.',
    description: 'A demonstration MERN-stack SaaS interface featuring role-based access control, interactive usage charts, webhook alerts, and subscription management.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://secuvanta.shop',
    githubUrl: '',
    featured: true,
    isDemo: true,
  },
  {
    title: 'Aura Commerce Storefront (Demo)',
    slug: 'aura-commerce-storefront-demo',
    category: 'E-Commerce',
    summary: 'Demonstration modern e-commerce platform with product filtering, cart state, and secure checkout.',
    description: 'Built to demonstrate high-converting product pages, dynamic inventory filtering, and streamlined order management for growing retail brands.',
    techStack: ['React', 'Vite', 'Node.js', 'MongoDB'],
    liveUrl: 'https://secuvanta.shop',
    githubUrl: '',
    featured: true,
    isDemo: true,
  },
  {
    title: 'PulsePay API Gateway (Demo)',
    slug: 'pulsepay-api-gateway-demo',
    category: 'Backend & API',
    summary: 'Demonstration RESTful API gateway with rate limiting, JWT auth, and audit logging.',
    description: 'Designed to illustrate secure backend architecture with Zod validation, Helmet headers, centralized error handling, and webhook delivery.',
    techStack: ['Node.js', 'Express', 'Zod', 'JWT', 'MongoDB'],
    liveUrl: '',
    githubUrl: '',
    featured: true,
    isDemo: true,
  },
];

const seed = async () => {
  await connectDB();
  for (const s of services) {
    await Service.findOneAndUpdate({ slug: s.slug }, s, { upsert: true, new: true });
  }
  for (const p of projects) {
    await Project.findOneAndUpdate({ slug: p.slug }, p, { upsert: true, new: true });
  }
  console.log('Seeded services and demonstration projects successfully.');
  process.exit(0);
};

seed();
