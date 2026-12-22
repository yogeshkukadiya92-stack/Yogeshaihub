import { createContext, useContext, useState, useEffect } from 'react';

import { portfolioProjects } from '../data/portfolio';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export const DEFAULT_SITE_DATA = {
  brand: {
    name: 'Yogesh AI Hub',
    logoUrl: '',
  },

  theme: {
    primary: '#ba4a29',
    secondary: '#a33e22',
    accent: '#d89d69',
    background: '#f6f4ee',
  },

  navigation: [
    { label: 'Business', href: '#business' },
    { label: 'Products', href: '#products' },
    { label: 'Academy', href: '#academy' },
    { label: 'Our Work', href: '#portfolio' },
    { label: 'About', href: '#founder' },
    { label: 'Blog', href: '/blog/' }, { label: 'FAQ', href: '#faq' },
  ],

  portfolioProjects,

  tools: [],

  contact: {
    email: 'yogeshkukadiya92@gmail.com',
    phone: '+91 98253 44428',
    whatsapp: '919825344428',
    location: 'Surat, Gujarat, India',
    calendly: 'https://calendly.com/yogeshkukadiya92',
  },

  hero: {
    imageUrl: '',
    badge: 'Business · Products · Academy',
    headline: 'Build with AI. Use AI. Learn AI.',
    description:
      'Yogesh Patel offers practical AI coaching, custom software development and AI automation in Surat, Gujarat. Explore our SaaS products or discuss your project.',
    ctaPrimary: 'Talk to Yogesh',
    ctaSecondary: 'Explore Our Departments',
    trustText: 'Automation · SaaS · Education',
  },

  stats: [],

  services: [
    { icon: '⚡', title: 'AI Workflow Automation', desc: 'Automate repetitive business workflows and connect your tools.', tag: 'Business' },
    { icon: '💻', title: 'Custom Software & AI Tools', desc: 'Build software and AI tools around your business needs.', tag: 'Business' },
    { icon: '🤖', title: 'AI Assistants & Chatbots', desc: 'Create assistants for support, knowledge and everyday operations.', tag: 'Business' },
  ],

  industries: [],

  caseStudies: [],

  faqs: [
    { q: 'What are the three departments of Yogesh AI Hub?', a: 'Business covers AI automation and custom software. Products covers our own SaaS products. Academy shares AI knowledge and practical education.' },
    { q: 'Which department should I contact for a custom tool?', a: 'Choose Yogesh AI Hub Business for software, AI tools and automations built around your business workflows.' },
    { q: 'How is Products different from Business?', a: 'Business builds solutions for individual clients. Products is home to SaaS products owned and developed by Yogesh AI Hub for ongoing use.' },
    { q: 'What can I learn through Academy?', a: 'Academy focuses on understanding AI, using AI tools and applying AI in everyday work. Contact Yogesh for available learning options.' },
    { q: 'How can I explore a SaaS product?', a: 'Contact Yogesh AI Hub Products for the current product list, demos, access and pricing.' },
    { q: 'How do I get started?', a: 'Share whether you need a business solution, a SaaS product or AI education. We will discuss the next steps for that department.' },
  ],

  testimonials: [],

  founder: {
    imageUrl: '',
    name: 'Yogesh Patel',
    title: 'Founder, Yogesh AI Hub',
    bio: 'I build AI automations and software, develop my own SaaS products, and share practical AI knowledge through Yogesh AI Hub.',
    extendedBio: 'My work is organized into three departments: Business for client solutions, Products for our own SaaS, and Academy for AI education. Each department has a clear purpose — helping you build, use or understand AI.',
    linkedinUrl: 'https://www.linkedin.com/in/yogesh-patel-4468331a0/',
    twitterUrl: '',
    highlights: [],
  },

  finalCta: {
    headline: 'Ready To Build With AI?',
    subheadline: 'Need AI automation and software, want to explore our SaaS products, or want to learn AI? Choose your department and start a conversation.',
    buttonPrimary: 'Schedule a Conversation',
    buttonSecondary: 'WhatsApp Yogesh',
  },
};

const SiteDataContext = createContext(null);

function deepMerge(defaults, overrides) {
  if (!overrides || typeof overrides !== 'object') return defaults;
  const result = { ...defaults };
  for (const key of Object.keys(overrides)) {
    if (
      overrides[key] &&
      typeof overrides[key] === 'object' &&
      !Array.isArray(overrides[key]) &&
      defaults[key] &&
      typeof defaults[key] === 'object' &&
      !Array.isArray(defaults[key])
    ) {
      result[key] = deepMerge(defaults[key], overrides[key]);
    } else if (overrides[key] !== undefined && overrides[key] !== null) {
      result[key] = overrides[key];
    }
  }
  return result;
}

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(DEFAULT_SITE_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/site-data`);
        if (!res.ok) return;
        const apiData = await res.json();
        setSiteData(deepMerge(DEFAULT_SITE_DATA, apiData));
      } catch {
        // Backend not running — use defaults
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const updateSiteData = (newData) => {
    setSiteData(deepMerge(DEFAULT_SITE_DATA, newData));
  };

  return (
    <SiteDataContext.Provider value={{ siteData, setSiteData: updateSiteData, loading }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
