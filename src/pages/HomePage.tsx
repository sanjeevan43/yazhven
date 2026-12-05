import React, { useState } from 'react';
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
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { BackgroundVideo } from '../components/video/BackgroundVideo';
import {
  FadeUp,
  HeroScrollStage,
  ParallaxPanel,
  ScrollDepthReveal,
  ScrollFlowTicker,
  ScrollRevealLine,
  ScrollStoryTrack,
  SectionFlowRail,
  StaggerGrid,
  StaggerItem,
  type FlowChapter,
} from '../components/animation';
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
import { getExperimentCopy, recordExperimentImpression } from '../lib/abTesting';
import { getWhatsAppEnquiryUrl, trackConversionEvent } from '../lib/conversion';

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

const HOME_CHAPTERS: FlowChapter[] = [
  { id: 'hero', code: '00', label: 'Hero' },
  { id: 'expertise', code: '01', label: 'Expertise' },
  { id: 'pricing', code: '02', label: 'Pricing' },
  { id: 'services', code: '03', label: 'Services' },
  { id: 'work', code: '04', label: 'Products & Work' },
  { id: 'process', code: '05', label: 'Process' },
  { id: 'stack', code: '06', label: 'Tech & Outcomes' },
  { id: 'contact', code: '07', label: 'Start Project' },
];

const FLOW_PRIMARY_ITEMS = [
  'React 18 & Strict TypeScript',
  'WebGPU & WebLLM Local AI',
  'Three.js · React Three Fiber · Spline 3D',
  'Native iOS SwiftUI & Real-Time Sync',
  'PostgreSQL · Firebase · Vercel Edge',
];

const FLOW_SECONDARY_ITEMS = [
  'Launch Websites Starting at ₹6,000',
  'Zero Per-Token Cloud AI Bills',
  '99.9% CSV & Schema Validation',
  '100% Client Domain & Code Ownership',
  'Direct Senior Engineer Collaboration',
];

export const HomePage: React.FC = () => {
  const [pricingTab, setPricingTab] = useState<'website' | 'webapp' | 'addons'>('website');

  const { isFloatingOpen, toggleFloating } = useAIEngine();
  const prefersReducedMotion = useReducedMotion();
  const heroPrimaryCta = getExperimentCopy('hero-primary-cta');
  const heroSubheadline = getExperimentCopy('hero-subheadline-focus');
  const homeWhatsappUrl = getWhatsAppEnquiryUrl(
    'Hello Yazhven Technologies, I visited your website and would like to discuss a project.',
  );

  React.useEffect(() => {
    recordExperimentImpression('hero-primary-cta', heroPrimaryCta.variant);
    recordExperimentImpression('hero-subheadline-focus', heroSubheadline.variant);
  }, [heroPrimaryCta.variant, heroSubheadline.variant]);

  const handleAskAI = () => {
    void trackConversionEvent('cta_click', {
      cta_label: 'Ask AI',
      cta_location: 'hero',
    });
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
    <PageContainer noTopPadding className="bg-[#0B0F14] text-[#F1F5F9]">

      {/* Full-Viewport 3D Logo Reveal Video Background */}
      <BackgroundVideo />

      <SectionFlowRail chapters={HOME_CHAPTERS} />

      {/* ========================================================= */}
      {/* 1. HERO SECTION — SCROLL-CHOREOGRAPHED STAGE              */}
      {/* ========================================================= */}
      <div id="hero">
        <HeroScrollStage
          scrollTargetId="expertise"
          className="hero-video-section relative z-10 overflow-hidden text-center"
          ariaLabel="Yazhven Technologies Hero"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(6,10,18,0.82)_0%,rgba(6,10,18,0.44)_56%,transparent_82%)] px-4 py-8 sm:px-10">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-4xl md:text-[2.85rem] lg:text-[3.35rem] xl:text-[3.75rem] font-extrabold tracking-[-0.025em] leading-[1.12] lg:whitespace-nowrap [filter:drop-shadow(0_8px_28px_rgba(0,0,0,0.95))_drop-shadow(0_0_24px_rgba(56,189,248,0.25))]"
            >
              <span className="bg-gradient-to-b from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                We build not a website —{' '}
              </span>
              <span className="bg-gradient-to-r from-[#67E8F9] via-[#38BDF8] to-[#C084FC] bg-clip-text text-transparent">
                we build trust.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.36, 1] }}
              className="mt-4 max-w-2xl text-sm sm:text-base md:text-[1.0625rem] font-medium tracking-wide leading-relaxed text-[#E2E8F0] [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_0_24px_rgba(6,10,18,0.9)]"
            >
              {heroSubheadline.text}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.36, 1] }}
              className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                to="/contact?source=hero&mode=quotation"
                onClick={() =>
                  void trackConversionEvent('cta_click', {
                    cta_label: heroPrimaryCta.text,
                    cta_location: 'hero_primary',
                    experiment_variant: heroPrimaryCta.variant,
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-7 py-3 text-sm sm:text-base font-bold tracking-tight text-[#0F172A] shadow-[0_10px_30px_rgba(56,189,248,0.35)] transition-all duration-200 hover:bg-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1B4B]"
              >
                <span>{heroPrimaryCta.text}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                onClick={() =>
                  void trackConversionEvent('cta_click', {
                    cta_label: 'Explore Services',
                    cta_location: 'hero_secondary',
                  })
                }
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-[#0F172A]/65 backdrop-blur-sm px-6 py-3 text-sm sm:text-base font-semibold tracking-tight text-white transition-all duration-200 hover:border-[#38BDF8] hover:text-[#38BDF8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                Explore Services
              </Link>
              <motion.button
                type="button"
                onClick={handleAskAI}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm sm:text-base font-semibold tracking-tight text-[#1E1B4B] shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-all duration-200 hover:bg-gradient-to-r hover:from-[#38BDF8] hover:to-[#7C3AED] hover:text-white hover:shadow-[0_12px_32px_rgba(56,189,248,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1B4B] cursor-pointer"
              >
                Ask AI
              </motion.button>
            </motion.div>
          </div>
        </HeroScrollStage>
      </div>

      {/* ========================================================= */}
      {/* MAIN CONTENT SURFACE                                      */}
      {/* ========================================================= */}
      <div className="relative z-10 bg-white text-slate-900 rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_80px_rgba(15,23,42,0.28)] overflow-x-clip">
        {/* ========================================================= */}
        {/* 2. COMPANY INTRODUCTION & CORE EXPERTISE                  */}
        {/* ========================================================= */}
        <section id="expertise" className="py-20 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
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

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem
                    key={pillar.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-6 space-y-3 hover:border-violet-400/70 hover:shadow-md transition-all shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white flex items-center justify-center shadow-xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">{pillar.step}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
          <ScrollRevealLine className="mt-16" />
        </section>

        {/* Scroll-Scrubbed Flow Band */}
        <ScrollFlowTicker
          primaryItems={FLOW_PRIMARY_ITEMS}
          secondaryItems={FLOW_SECONDARY_ITEMS}
        />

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
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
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
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${pricingTab === tab.id
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Pricing Panels with Smooth Entrance Transitions */}
            {pricingTab === 'website' && (
              <motion.div
                key="pricing-website"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-2"
              >
                {websitePackagesData.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`relative flex flex-col justify-between rounded-xl p-6 sm:p-8 border transition-all ${pkg.popular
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
                        <span className={`text-xs font-mono font-bold uppercase tracking-wider ${pkg.popular ? 'text-[#38BDF8]' : 'text-sky-700'}`}>
                          {pkg.tier}
                        </span>
                        <h3 className={`text-2xl font-extrabold mt-1 ${pkg.popular ? 'text-white' : 'text-slate-900'}`}>{pkg.name}</h3>
                      </div>

                      <div className={`rounded-lg border p-4 ${pkg.popular ? 'bg-white/10 border-white/15' : 'bg-[#F8FAFF] border-sky-100'}`}>
                        <p className={`text-2xl sm:text-3xl font-extrabold ${pkg.popular ? 'text-[#38BDF8]' : 'text-slate-900'}`}>
                          {pkg.startingAt}
                        </p>
                        <p className={`text-xs font-mono mt-1 ${pkg.popular ? 'text-slate-300' : 'text-slate-600'}`}>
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
              </motion.div>
            )}

            {pricingTab === 'webapp' && (
              <motion.div
                key="pricing-webapp"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.36, 1] }}
                className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden"
              >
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
                          className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-violet-700 hover:underline"
                        >
                          <span>Enquire</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {pricingTab === 'addons' && (
              <motion.div
                key="pricing-addons"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">Additional Services</h3>
                    <span className="text-[11px] font-mono text-slate-600">Optional Add-Ons</span>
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
              </motion.div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-slate-600">
              <span>
                Domain, hosting, and third-party APIs are separate. Two rounds of design revisions are included.
              </span>
              <Link
                to="/pricing"
                className="font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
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
        <section id="services" className="py-20 border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <FadeUp className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                  03 / OUR SERVICES
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                  Nine specialized services
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </FadeUp>

            <StaggerGrid staggerDelay={0.045} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dedicatedServicesData.map((svc) => (
                <StaggerItem key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="group block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-400/70 hover:shadow-md transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
                        {svc.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-sky-700 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {svc.tagline}
                    </p>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. FEATURED PRODUCTS & PROJECTS                           */}
        {/* ========================================================= */}
        <section id="work" className="py-20 bg-[#F8FAFF] text-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Featured Products */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider block">
                    04A / FEATURED PRODUCTS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Proprietary tools &amp; AI modules
                  </h2>
                </div>
                <Link
                  to="/products"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore All 5 Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {productsData.slice(0, 3).map((prod) => (
                  <StaggerItem
                    key={prod.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs hover:border-violet-400/70 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold uppercase text-sky-700">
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
                        className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-sky-700"
                      >
                        <span>View Product</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {prod.demoUrl && (
                        <Link
                          to={prod.demoUrl.startsWith('/') ? prod.demoUrl : `/products/${prod.slug}`}
                          className="text-[11px] font-mono text-slate-600 hover:text-violet-700"
                        >
                          Live Demo ↗
                        </Link>
                      )}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider block">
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
                  <ScrollDepthReveal key={project.id}>
                    <div className="bg-white rounded-xl border border-slate-200 hover:border-violet-400/70 hover:shadow-md p-6 sm:p-8 shadow-xs transition-all">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div
                          className={`space-y-4 ${isEven ? 'lg:col-span-6' : 'lg:col-span-6 lg:order-2'}`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="cyan" size="sm" dot>
                              {project.category}
                            </Badge>
                            <span className="text-[11px] font-mono text-slate-600">
                              {project.isDemonstration ? 'Technical Showcase' : 'Production System'}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-2xl font-extrabold text-slate-900">
                              <Link to={`/work/${project.slug}`} className="hover:text-violet-700">
                                {project.title}
                              </Link>
                            </h3>
                            <p className="text-xs font-semibold text-sky-700 mt-1">
                              {project.tagline}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {project.problem}
                          </p>

                          <div className="pt-1 flex items-center gap-5">
                            <Link
                              to={`/work/${project.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-sky-700"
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
                    </div>
                  </ScrollDepthReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. PROCESS, WHY CHOOSE US & INDUSTRIES                    */}
        {/* ========================================================= */}
        <section id="process" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* 4-Phase Process with Scroll-Scrubbed Flow Beam */}
            <div className="space-y-6">
              <FadeUp className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    05 / OUR DEVELOPMENT PROCESS
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                    From idea to production launch
                  </h2>
                </div>
                <Link
                  to="/process"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 9-Stage Process</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </FadeUp>

              <ScrollStoryTrack>
                <StaggerGrid className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {companyData.process.map((step) => (
                    <StaggerItem
                      key={step.step}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-5 space-y-2.5 shadow-xs hover:border-violet-400/70 hover:shadow-md transition-all"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white font-mono font-bold text-xs shadow-xs">
                        {step.step}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </ScrollStoryTrack>
            </div>

            {/* Why Choose Us + Industries We Serve */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200">
              <FadeUp direction="right" className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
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
                  <Link to="/technologies" className="font-bold text-violet-700 hover:text-sky-700 hover:underline">
                    Verified Tech Stack →
                  </Link>
                  <Link to="/testimonials" className="font-bold text-slate-600 hover:text-slate-900">
                    Client Feedback Policy →
                  </Link>
                </div>
              </FadeUp>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    07 / INDUSTRIES WE SERVE
                  </span>
                  <Link
                    to="/industries"
                    className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline"
                  >
                    Explore All 9 →
                  </Link>
                </div>
                <StaggerGrid staggerDelay={0.04} className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {industriesData.map((ind) => (
                    <StaggerItem key={ind.id}>
                      <Link
                        to="/industries"
                        className="block h-full rounded-lg border border-slate-200 bg-[#F8FAFF] p-3.5 hover:border-violet-400/70 hover:shadow-sm transition-all"
                      >
                        <p className="text-xs font-bold text-slate-900">{ind.name}</p>
                        <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{ind.summary}</p>
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6B. TECHNOLOGIES & VERIFIED CLIENT OUTCOMES               */}
        {/* ========================================================= */}
        <section id="stack" className="py-20 bg-[#F8FAFF] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Verified Technology Stack */}
            <div className="space-y-6">
              <FadeUp className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    08 / TECHNOLOGIES &amp; EXPERTISE
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Verified production stack
                  </h2>
                </div>
                <Link
                  to="/technologies"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 8-Category Stack</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </FadeUp>

              <StaggerGrid staggerDelay={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {technologyCategoriesData.slice(0, 6).map((cat) => (
                  <StaggerItem
                    key={cat.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs hover:border-violet-400/70 transition-all"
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
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Client Testimonials & Truthful Verification Policy */}
            <ScrollDepthReveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                      09 / CLIENT OUTCOMES &amp; TESTIMONIALS
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Verified system metrics &amp; authentic client feedback policy
                    </h2>
                  </div>
                  <Link
                    to="/testimonials"
                    className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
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
                      <p className="text-[11px] font-mono font-semibold text-sky-700">{proj.category}</p>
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
              </div>
            </ScrollDepthReveal>

            {/* AEO Direct Answers Block for Founders & AI Answer Engines */}
            <FadeUp className="rounded-2xl border border-slate-200 bg-[#F8FAFF] p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    10 / DIRECT ANSWERS FOR BUYERS &amp; FOUNDERS
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    Key questions about working with Yazhven Technologies
                  </h2>
                </div>
                <Link
                  to="/faq"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 9-Category FAQ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    q: 'What does Yazhven Technologies specialize in?',
                    a: 'Yazhven Technologies is a Tamil Nadu–based software and AI studio building business websites, React/TypeScript web applications, mobile apps, custom billing/ERP software, and browser-local WebGPU AI assistants.',
                  },
                  {
                    q: 'How much does a website or web app cost in India?',
                    a: 'Ready-made responsive websites start at ₹6,000 (Basic), ₹15,000 (Professional), and ₹25,000 (Premium). Custom web applications start at ₹15,000 based on workflow scope.',
                  },
                  {
                    q: 'Does Yazhven work across Chennai, Bengaluru, and India?',
                    a: 'Yes. Operating from Tamil Nadu, we partner remotely with businesses in Chennai, Coimbatore, Hosur, Bengaluru, Hyderabad, Mumbai, and worldwide with IST sprint check-ins.',
                  },
                  {
                    q: 'Can startups build SaaS MVPs & AI apps without cloud token bills?',
                    a: 'Yes. We combine lean React/Node.js/PostgreSQL SaaS architectures with client-side WebGPU/WebLLM AI assistants so prompts execute privately on user hardware.',
                  },
                  {
                    q: 'How does Yazhven prevent template lock-in and hidden fees?',
                    a: 'Every project uses modular TypeScript codebases and configures domains, cloud hosting, analytics, and source repositories directly under client-owned accounts.',
                  },
                  {
                    q: 'How do clients verify engineering track record before hiring?',
                    a: 'Inspect our live interactive portals, published Apexon VS Code extension, OmniFlow batch CSV validator architecture, and full transparent pricing calculator before booking a call.',
                  },
                ].map((item) => (
                  <div
                    key={item.q}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs"
                  >
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{item.q}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. PRIVATE IN-BROWSER AI + CALL TO ACTION                 */}
        {/* ========================================================= */}
        <section id="contact" className="py-20 bg-gradient-to-br from-[#1E1B4B] via-[#261E63] to-[#2E1065] border-t border-violet-500/30 text-white">
          <ScrollDepthReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                    to="/contact?mode=quotation"
                    variant="cyan"
                    size="lg"
                    onClick={() =>
                      void trackConversionEvent('cta_click', {
                        cta_label: 'Start Project Enquiry',
                        cta_location: 'home_bottom_contact',
                      })
                    }
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Start Project Enquiry
                  </Button>
                  <Button
                    to="/contact?mode=consultation"
                    variant="outline"
                    size="md"
                    onClick={() =>
                      void trackConversionEvent('cta_click', {
                        cta_label: 'Book Consultation',
                        cta_location: 'home_bottom_contact',
                      })
                    }
                    className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:border-[#38BDF8] hover:text-[#38BDF8]"
                  >
                    Book Consultation
                  </Button>
                  {homeWhatsappUrl && (
                    <a
                      href={homeWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        void trackConversionEvent('whatsapp_click', {
                          cta_location: 'home_bottom_contact',
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-emerald-500/20 text-emerald-100 hover:bg-emerald-500/30 border border-emerald-400/40 text-sm font-semibold transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  )}
                  <a
                    href="mailto:contact@yazhven.com"
                    onClick={() =>
                      void trackConversionEvent('email_click', {
                        cta_location: 'home_bottom_contact',
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white/10 text-white hover:border-[#38BDF8] border border-white/20 text-sm font-semibold transition-colors"
                  >
                    contact@yazhven.com
                  </a>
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
          </ScrollDepthReveal>
        </section>
      </div>
    </PageContainer>
  );
};
