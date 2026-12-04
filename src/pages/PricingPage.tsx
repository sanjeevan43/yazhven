import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Calculator,
  CheckCircle2,
  HelpCircle,
  Info,
  Layers,
  Sliders,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import {
  FadeUp,
  PageHeroReveal,
  ScrollRevealLine,
  StaggerGrid,
  StaggerItem,
} from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { WebsitePackageCard } from '../components/pricing/WebsitePackageCard';
import { PricingCalculator } from '../components/pricing/PricingCalculator';
import { PricingFaqAccordion } from '../components/pricing/PricingFaqAccordion';
import {
  CUSTOM_WEB_APP_PACKAGES,
  OPTIONAL_DISCUSS_SERVICES,
  PRICING_FAQ_ITEMS,
  READY_MADE_WEBSITE_PACKAGES,
} from '../data/pricingCalculatorConfig';
import { pricingConditionsData } from '../data/insightsAndFaq';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildPricingSchemas } from '../lib/seoSchema';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const PricingPage: React.FC = () => {
  usePageMeta(
    'Website & Software Pricing',
    'Website packages starting at ₹6,000, custom web apps from ₹15,000, and an interactive pricing calculator by Yazhven Technologies, India.',
    { structuredData: buildPricingSchemas(PRICING_FAQ_ITEMS) },
  );

  const prefersReduced = useReducedMotion();

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <PageContainer>
      {/* ========================================================= */}
      {/* 1. PRICING HERO SECTION                                   */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/90 via-white to-violet-50/45 text-slate-900 border-b border-slate-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16)_0%,rgba(124,58,237,0.08)_45%,transparent_70%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <PageHeroReveal className="max-w-3xl mx-auto space-y-6">
            <Badge
              variant="cyan"
              dot
              size="md"
            >
              Software &amp; Web Development Pricing
            </Badge>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-slate-900">
              Transparent Pricing.{' '}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#7C3AED] bg-clip-text text-transparent">
                Powerful Digital Solutions.
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Choose a package that fits your business or build your own solution with exactly the features you need.
            </p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
            >
              <Button
                type="button"
                variant="cyan"
                size="lg"
                onClick={() => scrollToSection('packages')}
                rightIcon={<ArrowDown className="w-4 h-4" />}
              >
                Explore Packages
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('calculator')}
                leftIcon={<Sliders className="w-4 h-4 text-violet-600" />}
              >
                Build Your Own Package
              </Button>
            </motion.div>
          </PageHeroReveal>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-24">
        {/* ========================================================= */}
        {/* 2. READY-MADE WEBSITE PACKAGES                            */}
        {/* ========================================================= */}
        <section id="packages" className="scroll-mt-24 space-y-10" aria-label="Website Development Packages">
          <FadeUp className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              Option 01 · Ready-Made Packages
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Website Development Packages
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              One-time project pricing with responsive layouts, essential integrations, and dedicated post-launch support.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch pt-2">
            {READY_MADE_WEBSITE_PACKAGES.map((pkg, idx) => (
              <WebsitePackageCard key={pkg.id} pkg={pkg} index={idx} />
            ))}
          </div>
        </section>

        <ScrollRevealLine />

        {/* ========================================================= */}
        {/* 3. WEB APPLICATION DEVELOPMENT PRICING                    */}
        {/* ========================================================= */}
        <section id="web-apps" className="scroll-mt-24 space-y-10" aria-label="Custom Web Application Development">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Custom Platforms &amp; Systems
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Custom Web Application Development
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                From business management systems to advanced web platforms, we build applications that solve real business problems.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-600">
              <Layers className="w-4 h-4 text-violet-600 shrink-0" />
              <span>Includes backend, database &amp; API engineering</span>
            </div>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CUSTOM_WEB_APP_PACKAGES.map((appPkg) => (
              <StaggerItem
                key={appPkg.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-violet-400/70 hover:shadow-md transition-all"
              >
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-extrabold text-slate-900">{appPkg.name}</h3>
                    <p className="text-xl font-extrabold font-mono text-violet-700">
                      {appPkg.priceRange}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {appPkg.description}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {appPkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <Button
                    to={`/contact?service=${encodeURIComponent(appPkg.name)}`}
                    variant="outline"
                    size="sm"
                    className="w-full font-semibold"
                    rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Contact Us
                  </Button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeUp className="rounded-xl border border-sky-200/80 bg-[#F8FAFF] p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-900">Scope Note:</strong> Final pricing depends on application complexity, features, integrations, and technical requirements.
            </p>
          </FadeUp>
        </section>

        <ScrollRevealLine />

        {/* ========================================================= */}
        {/* 4. BUILD YOUR OWN PACKAGE – INTERACTIVE CALCULATOR        */}
        {/* ========================================================= */}
        <section id="calculator" className="scroll-mt-24 space-y-10" aria-label="Build Your Own Digital Solution">
          <FadeUp className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              <Calculator className="w-3.5 h-3.5" />
              <span>Option 02 · Interactive Pricing Calculator</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Build Your Own Digital Solution
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Don&apos;t need a predefined package? Select exactly what your business needs. We&apos;ll calculate your estimated project cost instantly.
            </p>
          </FadeUp>

          <PricingCalculator />
        </section>

        <ScrollRevealLine />

        {/* ========================================================= */}
        {/* 5. ADDITIONAL SERVICES & IMPORTANT CONDITIONS             */}
        {/* ========================================================= */}
        <section id="additional-services" className="scroll-mt-24 space-y-8" aria-label="Additional Services">
          <FadeUp className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              Optional Services &amp; Scope Terms
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Additional Services Discussed Separately
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <FadeUp direction="right" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OPTIONAL_DISCUSS_SERVICES.map((item) => (
                <div
                  key={item.service}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs hover:border-violet-400/70 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{item.service}</h3>
                    <span className="rounded bg-violet-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-violet-700 shrink-0">
                      {item.priceLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </FadeUp>

            <FadeUp
              direction="left"
              delay={0.08}
              className="lg:col-span-5 bg-gradient-to-b from-[#1E1B4B] to-[#131126] text-white rounded-2xl border border-violet-500/30 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center gap-2 text-[#38BDF8] text-xs font-mono font-bold uppercase tracking-wider">
                <Info className="w-4 h-4" />
                <span>Important Conditions</span>
              </div>
              <h3 className="text-xl font-bold text-white">Clear Scope &amp; Terms</h3>
              <ul className="space-y-3">
                {pricingConditionsData.map((cond) => (
                  <li key={cond} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Button
                  to="/contact"
                  variant="cyan"
                  size="md"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Request a Quote
                </Button>
              </div>
            </FadeUp>
          </div>
        </section>

        <ScrollRevealLine />

        {/* ========================================================= */}
        {/* 6. FREQUENTLY ASKED QUESTIONS                             */}
        {/* ========================================================= */}
        <section id="faq" className="scroll-mt-24 space-y-8 max-w-4xl mx-auto" aria-label="Pricing Frequently Asked Questions">
          <FadeUp className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Answers Before You Start</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </FadeUp>

          <PricingFaqAccordion items={PRICING_FAQ_ITEMS} />
        </section>

        {/* ========================================================= */}
        {/* 7. FINAL CALL TO ACTION                                   */}
        {/* ========================================================= */}
        <FadeUp>
          <section
            className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#1E1B4B] via-[#261E63] to-[#2E1065] text-white p-8 sm:p-14 text-center space-y-5 shadow-2xl"
            aria-label="Start Your Project Call to Action"
          >
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-2xl mx-auto">
              Let&apos;s Build Something That Moves Your Business Forward.
            </h2>
            <p className="text-xs sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Have a project in mind? Tell us what you need. We&apos;ll help you choose the right solution.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Button
                to="/contact"
                variant="cyan"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Start Your Project
              </Button>
              <Button
                to="/contact?service=Technical+Consultation"
                variant="outline"
                size="lg"
                className="bg-white/10 text-white border-white/25 hover:border-[#38BDF8] hover:bg-white/15 hover:text-[#38BDF8]"
              >
                Talk to Our Team
              </Button>
            </div>
          </section>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
