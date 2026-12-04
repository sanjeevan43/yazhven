import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Info,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { BackgroundVideo } from '../components/video/BackgroundVideo';
import { FadeUp, ParallaxPanel, ScrollRevealLine } from '../components/animation';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProjectInterfacePreview } from '../components/work/ProjectInterfacePreview';
import { projectsData } from '../data/projects';
import { productsData } from '../data/products';
import { companyData } from '../data/company';
import { dedicatedServicesData } from '../data/serviceDetails';
import { industriesData, technologyCategoriesData } from '../data/companyPages';
import {
  additionalServicesPricingData,
  pricingConditionsData,
  webAppPackagesData,
  websitePackagesData,
} from '../data/insightsAndFaq';
import { useAIEngine } from '../features/ai/hooks/useAIEngine';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWebPageSchema } from '../lib/seoSchema';

const CORE_PILLARS = [
  {
    id: 'web',
    step: '01',
    title: 'Web & Website Engineering',
    description:
      'Responsive business websites, SaaS portals, and interactive 3D web experiences engineered with React, TypeScript, and Tailwind CSS.',
    icon: Globe,
  },
  {
    id: 'mobile',
    step: '02',
    title: 'Mobile App Development',
    description:
      'Native iOS (Swift/SwiftUI) and cross-platform mobile apps with offline queueing, push alerts, and real-time API sync.',
    icon: Smartphone,
  },
  {
    id: 'custom',
    step: '03',
    title: 'Custom Business Software',
    description:
      'Purpose-built billing, inventory, booking, CRM, and database systems that eliminate manual spreadsheets.',
    icon: Code2,
  },
  {
    id: 'ai',
    step: '04',
    title: 'Private In-Browser AI',
    description:
      'Zero-API-cost WebGPU/WebLLM assistants and workflow automation running directly on client hardware.',
    icon: Cpu,
  },
];

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [pricingTab, setPricingTab] = useState<'website' | 'webapp' | 'addons'>('website');

  const { isFloatingOpen, toggleFloating } = useAIEngine();
  const prefersReducedMotion = useReducedMotion();

  const handleAskAI = () => {
    if (!isFloatingOpen) {
      toggleFloating();
    }
  };

  usePageMeta(
    'Yazhven Technologies | Software & AI Development Studio',
    'Custom websites from ₹6,000, web & mobile apps, and privacy-first in-browser AI. Fast software built for growing businesses in India.',
    {
      structuredData: buildWebPageSchema({
        title: 'Yazhven Technologies | Software & AI Development Studio',
        description:
          'Custom websites from ₹6,000, web & mobile apps, and privacy-first in-browser AI. Fast software built for growing businesses in India.',
        path: '/',
      }),
    },
  );

  return (
    <PageContainer noTopPadding className="bg-transparent text-[#F1F5F9]">

      {/* Full-Viewport 3D Logo Reveal Video Background */}
      <BackgroundVideo />

      {/* ========================================================= */}
      {/* 1. HERO SECTION — ULTRA-MINIMAL CENTERED DESIGN           */}
      {/* ========================================================= */}
      <section
        ref={heroRef}
        className="hero-video-section relative z-10 overflow-hidden text-center"
        aria-label="Yazhven Technologies Hero"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-4">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.65rem] font-bold tracking-tight leading-[1.14] text-white lg:whitespace-nowrap drop-shadow-[0_4px_28px_rgba(0,0,0,0.75)]"
          >
            We build not a website — we build trust.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-slate-100 [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_0_28px_rgba(11,15,20,0.85)]"
          >
            Websites, custom software, mobile apps, and AI systems engineered with clarity.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-7"
          >
            <motion.button
              type="button"
              onClick={handleAskAI}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm sm:text-base font-semibold tracking-tight text-[#1E1B4B] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:bg-gradient-to-r hover:from-[#38BDF8] hover:to-[#7C3AED] hover:text-white hover:shadow-[0_12px_32px_rgba(56,189,248,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1B4B] cursor-pointer"
            >
              Ask AI
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* MAIN CONTENT SURFACE                                      */}
      {/* ========================================================= */}
      <div className="relative z-10 bg-white text-slate-900">
        {/* ========================================================= */}
        {/* 2. COMPANY INTRODUCTION & CORE EXPERTISE                  */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-24 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                  01 / SOFTWARE, WEBSITE &amp; AI DEVELOPMENT STUDIO · TAMIL NADU, INDIA
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Software engineered for{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                    real business growth.
                  </span>
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                {companyData.shortBio} Based in {companyData.contact.location}.
              </p>
            </FadeUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <FadeUp
                    key={pillar.id}
                    delay={idx * 0.05}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-6 space-y-3 hover:border-violet-400/70 transition-colors shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white flex items-center justify-center shadow-xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">{pillar.step}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
                  </FadeUp>
                );
              })}
            </div>
          </div>
          <ScrollRevealLine className="mt-16" />
        </section>

        {/* ========================================================= */}
        {/* 3. REAL PRICING & PACKAGES (INTERACTIVE ON HOME PAGE)     */}
        {/* ========================================================= */}
        <section
          id="pricing"
          aria-label="Website & Web Application Pricing"
          className="py-20 sm:py-24 bg-[#F8FAFF] border-y border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                  02 / REAL PRICING &amp; PACKAGES
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                  Simple pricing for{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                    small &amp; growing businesses.
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Transparent website packages, separate custom web application tiers, and clear add-on pricing—no hidden fees.
                </p>
              </div>

              {/* Interactive Pricing Tabs */}
              <div
                role="tablist"
                aria-label="Pricing Categories"
                className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-1 gap-1 shadow-2xs"
              >
                {[
                  { id: 'website', label: 'Website Packages' },
                  { id: 'webapp', label: 'Web Applications' },
                  { id: 'addons', label: 'Add-ons & Conditions' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={pricingTab === tab.id}
                    onClick={() => setPricingTab(tab.id as typeof pricingTab)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                      pricingTab === tab.id
                        ? 'bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab 1: Three Main Website Packages */}
            {pricingTab === 'website' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-2">
                {websitePackagesData.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`relative flex flex-col justify-between rounded-xl p-6 sm:p-8 border transition-all ${
                      pkg.popular
                        ? 'bg-gradient-to-b from-[#1E1B4B] to-[#2E1065] text-white border-2 border-[#38BDF8] shadow-2xl'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-violet-400/70 shadow-xs'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#7C3AED] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md">
                          <Sparkles className="w-3 h-3" />
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="space-y-5">
                      <div>
                        <span className={`text-xs font-mono font-bold uppercase tracking-wider ${pkg.popular ? 'text-[#38BDF8]' : 'text-sky-600'}`}>
                          {pkg.tier}
                        </span>
                        <h3 className={`text-2xl font-extrabold mt-1 ${pkg.popular ? 'text-white' : 'text-slate-900'}`}>{pkg.name}</h3>
                      </div>

                      <div className={`rounded-lg border p-4 ${pkg.popular ? 'bg-white/10 border-white/15' : 'bg-[#F8FAFF] border-sky-100'}`}>
                        <p className={`text-2xl sm:text-3xl font-extrabold ${pkg.popular ? 'text-[#38BDF8]' : 'text-slate-900'}`}>
                          {pkg.startingAt}
                        </p>
                        <p className={`text-xs font-mono mt-1 ${pkg.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                          Range: {pkg.priceRange}
                        </p>
                      </div>

                      <p className={`text-xs leading-relaxed ${pkg.popular ? 'text-slate-200' : 'text-slate-600'}`}>{pkg.suitableFor}</p>

                      <ul className={`space-y-2 pt-3 border-t ${pkg.popular ? 'border-white/15' : 'border-slate-100'}`}>
                        {pkg.includes.map((item) => (
                          <li key={item} className={`flex items-start gap-2 text-xs ${pkg.popular ? 'text-slate-100' : 'text-slate-700'}`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${pkg.popular ? 'text-[#38BDF8]' : 'text-violet-600'}`} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-7">
                      <Button
                        to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                        variant={pkg.popular ? 'cyan' : 'primary'}
                        size="md"
                        className="w-full font-semibold"
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                      >
                        Choose {pkg.tier}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 2: Web Application Development Packages */}
            {pricingTab === 'webapp' && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                    Web applications are priced separately from websites because they require backend development, database architecture, and custom application logic.
                  </p>
                  <Button
                    to="/services/web-application-development"
                    variant="outline"
                    size="sm"
                  >
                    Web App Specs
                  </Button>
                </div>
                <div className="divide-y divide-slate-100">
                  {webAppPackagesData.map((row) => (
                    <div
                      key={row.id}
                      className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3 px-6 py-4 hover:bg-[#F8FAFF] transition-colors"
                    >
                      <div className="sm:col-span-4 font-bold text-sm text-slate-900">{row.name}</div>
                      <div className="sm:col-span-3 font-mono font-bold text-sm text-violet-700">
                        {row.price}
                      </div>
                      <div className="sm:col-span-3 text-xs text-slate-600">{row.suitableFor}</div>
                      <div className="sm:col-span-2 sm:text-right">
                        <Link
                          to={`/contact?service=${encodeURIComponent(row.name)}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-violet-700 hover:underline"
                        >
                          <span>Enquire</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Additional Services & Important Conditions */}
            {pricingTab === 'addons' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Additional Services</h3>
                    <span className="text-[11px] font-mono text-slate-500">Optional Add-Ons</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {additionalServicesPricingData.map((item) => (
                      <div
                        key={item.service}
                        className="flex items-center justify-between px-6 py-3 text-xs sm:text-sm"
                      >
                        <span className="text-slate-700">{item.service}</span>
                        <span className="font-mono font-bold text-violet-700">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-b from-[#1E1B4B] to-[#131126] text-white rounded-xl border border-violet-500/30 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-[#38BDF8] text-xs font-mono font-bold uppercase">
                    <Info className="w-4 h-4" />
                    <span>Important Conditions</span>
                  </div>
                  <ul className="space-y-2.5">
                    {pricingConditionsData.map((cond) => (
                      <li key={cond} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] mt-0.5 shrink-0" />
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-slate-600">
              <span>
                Domain, hosting, and third-party APIs are separate. Two rounds of design revisions are included.
              </span>
              <Link
                to="/pricing"
                className="font-bold text-violet-700 hover:text-sky-600 hover:underline inline-flex items-center gap-1"
              >
                <span>Open Full Pricing &amp; Conditions Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. SERVICES DIRECTORY (ALL 9 DEDICATED SERVICES)          */}
        {/* ========================================================= */}
        <section className="py-20 border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <FadeUp className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                  03 / OUR SERVICES
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Nine specialized services
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs font-bold text-violet-700 hover:text-sky-600 hover:underline inline-flex items-center gap-1"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </FadeUp>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dedicatedServicesData.map((svc, idx) => (
                <FadeUp key={svc.slug} delay={idx * 0.035}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="group block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-400/70 hover:shadow-md transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                        {svc.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-sky-600 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {svc.tagline}
                    </p>
                  </Link>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. FEATURED PRODUCTS & PROJECTS                           */}
        {/* ========================================================= */}
        <section className="py-20 bg-[#F8FAFF] text-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Featured Products */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-semibold text-sky-600 uppercase tracking-wider block">
                    04A / FEATURED PRODUCTS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Proprietary tools &amp; AI modules
                  </h2>
                </div>
                <Link
                  to="/products"
                  className="text-xs font-bold text-violet-700 hover:text-sky-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore All 5 Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {productsData.slice(0, 3).map((prod, idx) => (
                  <FadeUp
                    key={prod.id}
                    delay={idx * 0.05}
                    className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs hover:border-violet-400/70 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold uppercase text-sky-600">
                          {prod.category}
                        </span>
                        <Badge variant="cyan" dot size="sm">
                          {prod.status}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{prod.name}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{prod.shortDescription}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={`/products/${prod.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-sky-600"
                      >
                        <span>View Product</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {prod.demoUrl && (
                        <Link
                          to={prod.demoUrl.startsWith('/') ? prod.demoUrl : `/products/${prod.slug}`}
                          className="text-[11px] font-mono text-slate-500 hover:text-violet-700"
                        >
                          Live Demo ↗
                        </Link>
                      )}
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-sky-600 uppercase tracking-wider block">
                  04B / FEATURED PROJECTS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Verified systems.{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                    Real deployments.
                  </span>
                </h2>
              </div>
              <Button
                to="/work"
                variant="outline"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                All Case Studies
              </Button>
            </div>

            <div className="space-y-8">
              {projectsData.slice(0, 3).map((project, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <FadeUp
                    key={project.id}
                    delay={idx * 0.05}
                    className="bg-white rounded-xl border border-slate-200 hover:border-violet-400/70 p-6 sm:p-8 shadow-xs transition-all"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div
                        className={`space-y-4 ${isEven ? 'lg:col-span-6' : 'lg:col-span-6 lg:order-2'}`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="cyan" size="sm" dot>
                            {project.category}
                          </Badge>
                          <span className="text-[11px] font-mono text-slate-500">
                            {project.isDemonstration ? 'Technical Showcase' : 'Production System'}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl font-extrabold text-slate-900">
                            <Link to={`/work/${project.slug}`} className="hover:text-violet-700">
                              {project.title}
                            </Link>
                          </h3>
                          <p className="text-xs font-semibold text-sky-600 mt-1">
                            {project.tagline}
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {project.problem}
                        </p>

                        <div className="pt-1 flex items-center gap-5">
                          <Link
                            to={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-sky-600"
                          >
                            <span>Read Case Study</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      <ParallaxPanel
                        offset={16}
                        className={`space-y-3 ${isEven ? 'lg:col-span-6' : 'lg:col-span-6 lg:order-1'}`}
                      >
                        <ProjectInterfacePreview projectId={project.id} />
                        <div className="grid grid-cols-3 gap-2">
                          {project.metrics.map((m) => (
                            <div
                              key={m.label}
                              className="bg-white p-2 rounded-sm border border-slate-200 text-center"
                            >
                              <div className="text-sm font-bold text-violet-700">{m.value}</div>
                              <div className="text-[10px] text-slate-600 truncate">{m.label}</div>
                            </div>
                          ))}
                        </div>
                      </ParallaxPanel>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. PROCESS, WHY CHOOSE US & INDUSTRIES                    */}
        {/* ========================================================= */}
        <section className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* 4-Phase Process */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                    05 / OUR DEVELOPMENT PROCESS
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                    From idea to production launch
                  </h2>
                </div>
                <Link
                  to="/process"
                  className="text-xs font-bold text-violet-700 hover:text-sky-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 9-Stage Process</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {companyData.process.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-5 space-y-2.5 shadow-xs"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white font-mono font-bold text-xs shadow-xs">
                      {step.step}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us + Industries We Serve */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                  06 / WHY CHOOSE YAZHVEN
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Direct senior craft, zero guesswork
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                  {companyData.values.map((v) => (
                    <li key={v.title} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-900">{v.title}:</strong> {v.description}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                  <Link to="/technologies" className="font-bold text-violet-700 hover:text-sky-600 hover:underline">
                    Verified Tech Stack →
                  </Link>
                  <Link to="/testimonials" className="font-bold text-slate-600 hover:text-slate-900">
                    Client Feedback Policy →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                    07 / INDUSTRIES WE SERVE
                  </span>
                  <Link
                    to="/industries"
                    className="text-xs font-bold text-violet-700 hover:text-sky-600 hover:underline"
                  >
                    Explore All 9 →
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {industriesData.map((ind) => (
                    <Link
                      key={ind.id}
                      to="/industries"
                      className="rounded-lg border border-slate-200 bg-[#F8FAFF] p-3.5 hover:border-violet-400/70 transition-colors"
                    >
                      <p className="text-xs font-bold text-slate-900">{ind.name}</p>
                      <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{ind.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6B. TECHNOLOGIES & VERIFIED CLIENT OUTCOMES               */}
        {/* ========================================================= */}
        <section className="py-20 bg-[#F8FAFF] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Verified Technology Stack */}
            <FadeUp className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                    08 / TECHNOLOGIES &amp; EXPERTISE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Verified production stack
                  </h2>
                </div>
                <Link
                  to="/technologies"
                  className="text-xs font-bold text-violet-700 hover:text-sky-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 8-Category Stack</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {technologyCategoriesData.slice(0, 6).map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs"
                  >
                    <h3 className="text-sm font-bold text-slate-900">{cat.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((tech) => (
                        <span
                          key={tech.name}
                          className="rounded-sm bg-violet-50 border border-violet-200 px-2.5 py-1 text-[11px] font-mono text-violet-700"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* Client Testimonials & Truthful Verification Policy */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                    09 / CLIENT OUTCOMES &amp; TESTIMONIALS
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    Verified system metrics &amp; authentic client feedback policy
                  </h2>
                </div>
                <Link
                  to="/testimonials"
                  className="text-xs font-bold text-violet-700 hover:text-sky-600 hover:underline inline-flex items-center gap-1"
                >
                  <span>Feedback &amp; Outcomes Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                We never fabricate synthetic client quotes. Every outcome below reflects verified engineering deployments and open-source benchmarks; verified client reviews can be submitted directly on our testimonials page.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projectsData.slice(0, 3).map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/work/${proj.slug}`}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-4 hover:border-violet-400/70 transition-colors space-y-2"
                  >
                    <p className="text-[11px] font-mono font-semibold text-sky-600">{proj.category}</p>
                    <p className="text-sm font-bold text-slate-900">{proj.title}</p>
                    <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-mono text-slate-600">
                      {proj.metrics.map((m) => (
                        <span key={m.label}>
                          <strong className="text-violet-700">{m.value}</strong> {m.label}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. PRIVATE IN-BROWSER AI + CALL TO ACTION                 */}
        {/* ========================================================= */}
        <section className="py-20 bg-gradient-to-br from-[#1E1B4B] via-[#261E63] to-[#2E1065] border-t border-violet-500/30 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#38BDF8]">
                <ShieldCheck className="w-4 h-4" />
                <span>PROJECT INQUIRIES &amp; INSTANT AI STUDIO</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to discuss your website or software project?
              </h2>
              <p className="text-sm text-slate-200 max-w-xl leading-relaxed">
                Get a clear quote tailored to your requirements—or ask our private in-browser AI assistant about packages, timelines, and technical stack.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  to="/contact"
                  variant="cyan"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Start Project Enquiry
                </Button>
                <a
                  href="mailto:contact@yazhven.com"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white/10 text-white hover:border-[#38BDF8] border border-white/20 text-sm font-semibold transition-colors"
                >
                  contact@yazhven.com
                </a>
                <Button
                  to="/assistant"
                  variant="outline"
                  size="md"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  Open AI Assistant
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-white/15 bg-white/10 p-6 space-y-3 backdrop-blur-xs">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
                Direct Collaboration Guarantee
              </p>
              <ul className="space-y-2.5 text-xs text-slate-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>Direct communication with senior engineers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>Website packages starting at ₹6,000 with 2 revision rounds</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>100% client ownership of domains, hosting &amp; code</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </PageContainer>
  );
};
