import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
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
import { Hero } from '../components/sections/Hero';
import {
  CountUp,
  EyebrowDraw,
  FadeUp,
  Parallax,
  ParallaxPanel,
  Reveal,
  ScrollDepthReveal,
  ScrollFlowTicker,
  ScrollRevealLine,
  ScrollStoryTrack,
  SectionFlowRail,
  SplitText,
  StaggerCards,
  StaggerGrid,
  StaggerItem,
  type FlowChapter,
} from '../components/animation';
import { ensureScrollTriggerRegistered, isTestEnvironment } from '../lib/scroll';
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
  const [activeProcessStep, setActiveProcessStep] = useState<number>(0);

  const pageScopeRef = useRef<HTMLDivElement>(null);
  const servicesRowRef = useRef<HTMLDivElement>(null);
  const servicesTitleRef = useRef<HTMLDivElement>(null);
  const servicesGridRef = useRef<HTMLDivElement>(null);
  const processListRef = useRef<HTMLDivElement>(null);
  const processVerticalLineRef = useRef<HTMLDivElement>(null);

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

  useGSAP(
    () => {
      if (prefersReducedMotion || isTestEnvironment()) return;
      ensureScrollTriggerRegistered();

      const mm = gsap.matchMedia();

      // Desktop-only sticky/pinned title in Services section (disabled on mobile/tablet)
      mm.add('(min-width: 1024px)', () => {
        if (!servicesRowRef.current || !servicesTitleRef.current || !servicesGridRef.current) {
          return;
        }
        ScrollTrigger.create({
          trigger: servicesRowRef.current,
          start: 'top 104px',
          end: () => {
            const gridH = servicesGridRef.current?.offsetHeight ?? 0;
            const titleH = servicesTitleRef.current?.offsetHeight ?? 0;
            return `+=${Math.max(0, gridH - titleH)}`;
          },
          pin: servicesTitleRef.current,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      });

      // Vertical process line fill + active step illumination as steps cross viewport center
      if (processVerticalLineRef.current && processListRef.current) {
        gsap.fromTo(
          processVerticalLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: processListRef.current,
              start: 'top 65%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          },
        );
      }

      if (processListRef.current) {
        const stepEls = processListRef.current.querySelectorAll('[data-process-step]');
        stepEls.forEach((stepEl, index) => {
          ScrollTrigger.create({
            trigger: stepEl,
            start: 'top 62%',
            end: 'bottom 38%',
            onEnter: () => setActiveProcessStep(index),
            onEnterBack: () => setActiveProcessStep(index),
          });
        });
      }

      return () => mm.revert();
    },
    { scope: pageScopeRef, dependencies: [prefersReducedMotion] },
  );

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
    <PageContainer noTopPadding className="bg-transparent text-[#F5F1E8]">

      {/* Full-Viewport 3D Logo Reveal Video Background (Left Completely Untouched) */}
      <BackgroundVideo />

      <SectionFlowRail chapters={HOME_CHAPTERS} />

      {/* ========================================================= */}
      {/* 1. HERO SECTION — LIQUID GLASS AGENCY STAGE               */}
      {/* ========================================================= */}
      <Hero
        primaryCtaLabel={heroPrimaryCta.text}
        primaryCtaVariant={heroPrimaryCta.variant}
        subheadlineText={heroSubheadline.text}
        scrollTargetId="expertise"
      />

      {/* ========================================================= */}
      {/* MAIN CONTENT SURFACE                                      */}
      {/* ========================================================= */}
      <div
        ref={pageScopeRef}
        className="relative z-10 bg-white text-slate-900 rounded-t-[28px] sm:rounded-t-[36px] shadow-[0_-24px_80px_rgba(15,23,42,0.28)] overflow-x-clip"
      >
        {/* ========================================================= */}
        {/* 2. COMPANY INTRODUCTION & CORE EXPERTISE                  */}
        {/* ========================================================= */}
        <section id="expertise" className="relative py-20 sm:py-24 bg-white overflow-hidden">
          {/* Differential subtle parallax ambient glow layers (0.2x & 0.4x) */}
          <Parallax
            speed={0.2}
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute -top-12 -right-24 h-72 w-72 rounded-full bg-sky-200/25 blur-3xl"
          >
            <span />
          </Parallax>
          <Parallax
            speed={0.4}
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute bottom-8 -left-24 h-64 w-64 rounded-full bg-violet-200/20 blur-3xl"
          >
            <span />
          </Parallax>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
              <div className="space-y-2 max-w-2xl">
                <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                  01 / SOFTWARE, WEBSITE &amp; AI DEVELOPMENT STUDIO · TAMIL NADU, INDIA
                </EyebrowDraw>
                <SplitText as="h2" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Software engineered for{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                    real business growth.
                  </span>
                </SplitText>
              </div>
              <Reveal y={24} delay={0.15} scrubOpacity className="max-w-md">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {companyData.shortBio} Based in {companyData.contact.location}.
                </p>
              </Reveal>
            </div>

            <StaggerCards className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    data-stagger-card=""
                    className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-6 space-y-3 hover:border-violet-400/70 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white flex items-center justify-center shadow-xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">{pillar.step}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </StaggerCards>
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
                <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                  02 / REAL PRICING &amp; PACKAGES
                </EyebrowDraw>
                <SplitText as="h2" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                  Simple pricing for{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                    small &amp; growing businesses.
                  </span>
                </SplitText>
                <Reveal y={24} delay={0.15}>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Transparent website packages, separate custom web application tiers, and clear add-on pricing—no hidden fees.
                  </p>
                </Reveal>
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
                    className={`relative flex flex-col justify-between rounded-xl p-6 sm:p-8 border transition-all duration-300 hover:-translate-y-1.5 ${pkg.popular
                      ? 'bg-gradient-to-b from-[#1E1B4B] to-[#2E1065] text-white border-2 border-[#38BDF8] shadow-2xl'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-violet-400/70 shadow-xs hover:shadow-md'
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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={servicesRowRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Pinned title column on desktop (>=1024px); stacks cleanly on mobile/tablet */}
              <div ref={servicesTitleRef} className="lg:col-span-4 space-y-4">
                <div>
                  <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    03 / OUR SERVICES
                  </EyebrowDraw>
                  <SplitText as="h2" className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                    Nine specialized services
                  </SplitText>
                </div>
                <Reveal y={24} delay={0.15}>
                  <Link
                    to="/services"
                    className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Reveal>
              </div>

              <div ref={servicesGridRef} className="lg:col-span-8">
                <StaggerCards stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dedicatedServicesData.map((svc) => (
                    <div key={svc.slug} data-stagger-card="">
                      <Link
                        to={`/services/${svc.slug}`}
                        className="group block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-400/70 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 space-y-2"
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
                    </div>
                  ))}
                </StaggerCards>
              </div>
            </div>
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
                  <EyebrowDraw className="text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
                    04A / FEATURED PRODUCTS
                  </EyebrowDraw>
                  <SplitText as="h2" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Proprietary tools &amp; AI modules
                  </SplitText>
                </div>
                <Link
                  to="/products"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore All 5 Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <StaggerCards className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {productsData.slice(0, 3).map((prod) => (
                  <div
                    key={prod.id}
                    data-stagger-card=""
                    className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 shadow-xs hover:border-violet-400/70 hover:shadow-md hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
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
                  </div>
                ))}
              </StaggerCards>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="space-y-2">
                <EyebrowDraw className="text-xs font-mono font-semibold text-sky-700 uppercase tracking-wider">
                  04B / FEATURED PROJECTS
                </EyebrowDraw>
                <SplitText as="h2" className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  Verified systems.{' '}
                  <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                    Real deployments.
                  </span>
                </SplitText>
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
                    <div className="bg-white rounded-xl border border-slate-200 hover:border-violet-400/70 hover:shadow-md hover:-translate-y-1.5 p-6 sm:p-8 shadow-xs transition-all duration-300">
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
            {/* 4-Phase Process with Vertical + Horizontal Illuminating Flow */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    05 / OUR DEVELOPMENT PROCESS
                  </EyebrowDraw>
                  <SplitText as="h2" className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">
                    From idea to production launch
                  </SplitText>
                </div>
                <Link
                  to="/process"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 9-Stage Process</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <ScrollStoryTrack>
                <div ref={processListRef} className="relative pl-5 lg:pl-0">
                  {/* Vertical progress track on mobile/tablet */}
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute left-1.5 top-2 bottom-2 w-[2px] rounded-full bg-slate-200 overflow-hidden"
                  >
                    <div
                      ref={processVerticalLineRef}
                      className="h-full w-full origin-top bg-gradient-to-b from-[#0EA5E9] to-[#7C3AED] will-change-transform"
                    />
                  </div>
                  <StaggerGrid className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {companyData.process.map((step, idx) => {
                      const isLit = !prefersReducedMotion && activeProcessStep === idx;
                      return (
                        <StaggerItem
                          key={step.step}
                          className={`rounded-xl border p-5 space-y-2.5 transition-all duration-300 hover:-translate-y-1.5 ${
                            isLit
                              ? 'border-sky-400/90 bg-white shadow-lg ring-1 ring-sky-300/60'
                              : 'border-slate-200 bg-[#F8FAFF] shadow-xs hover:border-violet-400/70 hover:shadow-md'
                          }`}
                        >
                          <div data-process-step="" className="space-y-2.5">
                            <span
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-sm bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] text-white font-mono font-bold text-xs shadow-xs transition-transform duration-300 ${
                                isLit ? 'scale-110' : ''
                              }`}
                            >
                              {step.step}
                            </span>
                            <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                            <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                          </div>
                        </StaggerItem>
                      );
                    })}
                  </StaggerGrid>
                </div>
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
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    08 / TECHNOLOGIES &amp; EXPERTISE
                  </EyebrowDraw>
                  <SplitText as="h2" className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    Verified production stack
                  </SplitText>
                </div>
                <Link
                  to="/technologies"
                  className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Full 8-Category Stack</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <StaggerCards stagger={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {technologyCategoriesData.slice(0, 6).map((cat) => (
                  <div
                    key={cat.id}
                    data-stagger-card=""
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs hover:border-violet-400/70 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300"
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
              </StaggerCards>
            </div>

            {/* Client Testimonials & Truthful Verification Policy */}
            <ScrollDepthReveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                      09 / CLIENT OUTCOMES &amp; TESTIMONIALS
                    </EyebrowDraw>
                    <SplitText as="h2" className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      Verified system metrics &amp; authentic client feedback policy
                    </SplitText>
                  </div>
                  <Link
                    to="/testimonials"
                    className="text-xs font-bold text-violet-700 hover:text-sky-700 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Feedback &amp; Outcomes Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <Reveal y={24} delay={0.15} scrubOpacity className="max-w-3xl">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    We never fabricate synthetic client quotes. Every outcome below reflects verified engineering deployments and open-source benchmarks; verified client reviews can be submitted directly on our testimonials page.
                  </p>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {projectsData.slice(0, 3).map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/work/${proj.slug}`}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFF] p-4 hover:border-violet-400/70 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 space-y-2"
                    >
                      <p className="text-[11px] font-mono font-semibold text-sky-700">{proj.category}</p>
                      <p className="text-sm font-bold text-slate-900">{proj.title}</p>
                      <div className="flex flex-wrap gap-3 pt-1 text-[11px] font-mono text-slate-600">
                        {proj.metrics.map((m) => (
                          <span key={m.label}>
                            <strong className="text-violet-700">
                              <CountUp value={m.value} />
                            </strong>{' '}
                            {m.label}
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
                  <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700">
                    10 / DIRECT ANSWERS FOR BUYERS &amp; FOUNDERS
                  </EyebrowDraw>
                  <SplitText as="h2" className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    Key questions about working with Yazhven Technologies
                  </SplitText>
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
        <section id="contact" className="relative py-20 bg-gradient-to-br from-[#1E1B4B] via-[#261E63] to-[#2E1065] border-t border-violet-500/30 text-white overflow-hidden">
          {/* Differential subtle parallax ambient glow layers (0.2x & 0.4x) */}
          <Parallax
            speed={0.2}
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute -top-20 -left-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
          >
            <span />
          </Parallax>
          <Parallax
            speed={0.4}
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute -bottom-24 right-8 h-72 w-72 rounded-full bg-[#7C3AED]/25 blur-3xl"
          >
            <span />
          </Parallax>

          <Reveal scale={0.9} y={28} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#38BDF8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>PROJECT INQUIRIES &amp; INSTANT AI STUDIO</span>
                </div>
                <SplitText as="h2" className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Ready to discuss your website or software project?
                </SplitText>
                <Reveal y={24} delay={0.15}>
                  <p className="text-sm text-slate-200 max-w-xl leading-relaxed">
                    Get a clear quote tailored to your requirements—or ask our private in-browser AI assistant about packages, timelines, and technical stack.
                  </p>
                </Reveal>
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
          </Reveal>
        </section>
      </div>
    </PageContainer>
  );
};
