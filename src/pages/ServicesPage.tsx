import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { EyebrowDraw, FadeUp, PageHeroReveal, ScrollRevealLine, SplitText, StaggerGrid, StaggerItem } from '../components/animation';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ServiceCard } from '../components/ui/ServiceCard';
import { servicesData } from '../data/services';
import { dedicatedServicesData } from '../data/serviceDetails';
import { indiaCoverageRegions, locationLandingsData } from '../data/locations';
import { faqCategoriesData } from '../data/insightsAndFaq';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildBreadcrumbSchema, buildFaqSchema, buildWebPageSchema } from '../lib/seoSchema';

export const ServicesPage: React.FC = () => {
  usePageMeta(
    'Services',
    'Website development, web applications, mobile apps, custom software, UI/UX design, e-commerce, AI automation, cloud deployment, and maintenance services.',
    {
      structuredData: [
        buildBreadcrumbSchema([{ name: 'Services', path: '/services' }]),
        buildWebPageSchema({
          title: 'Engineering Services | Yazhven Technologies',
          description:
            'Website development, web applications, mobile apps, custom software, UI/UX design, e-commerce, AI automation, cloud deployment, and maintenance services.',
          path: '/services',
          type: 'CollectionPage',
        }),
        buildFaqSchema(faqCategoriesData.slice(0, 4).flatMap((c) => c.items)),
      ],
    },
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-20">
        {/* Page Header */}
        <PageHeroReveal className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="cyan" dot size="md">
            Capabilities &amp; Solutions
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive <span className="text-violet-600">Engineering Services</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Nine dedicated service practices covering websites, custom web &amp; mobile applications, enterprise software, UI/UX &amp; 3D systems, e-commerce, AI automation, cloud DevOps, and ongoing support.
          </p>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Dedicated 9 Individual Service Directory */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <EyebrowDraw className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                9 Dedicated Service Pages
              </EyebrowDraw>
              <SplitText as="h2" className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Explore Every Service Specification
              </SplitText>
            </div>
            <Link
              to="/pricing"
              className="text-xs font-bold text-sky-600 hover:text-violet-900 inline-flex items-center gap-1"
            >
              <span>Compare Packages &amp; Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dedicatedServicesData.map((item, idx) => (
              <FadeUp
                key={item.slug}
                delay={idx * 0.04}
                className="flex flex-col justify-between bg-white rounded-lg border border-slate-200 p-6 shadow-xs hover:border-violet-400/70 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-sky-600">
                    <span>0{idx + 1}</span>
                    <span className="text-slate-500">{item.timeline.split(' ')[0]}–{item.timeline.split(' ')[2] || 'Ongoing'}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.tagline}</p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {item.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5">
                  <Link
                    to={`/services/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-violet-900"
                  >
                    <span>Explore {item.shortTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* Core Engineering Disciplines Detailed Grid */}
        <div className="space-y-6">
          <FadeUp>
            <h2 className="text-2xl font-extrabold text-slate-900">Technical Capability Matrix</h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, idx) => (
              <StaggerItem key={service.id}>
                <ServiceCard service={service} featured={idx === 2} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Working Process & Engagement Models */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-lg p-8 sm:p-12 border border-violet-500/30 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="cyan" dot size="sm" className="bg-white/10 text-[#38BDF8] border-white/20">
              Our Working Process
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Flexible Collaboration Tailored to Your Goals
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              From turnkey website launches to specialized WebGPU AI and custom enterprise software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#251E54] p-6 rounded-md border border-violet-500/30 space-y-3">
              <div className="h-9 w-9 rounded-sm bg-[#38BDF8] text-[#0F172A] flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-bold text-white">Turnkey Project Delivery</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Full lifecycle product engineering from requirements and design through sprint builds, testing, and production launch.
              </p>
            </div>

            <div className="bg-[#251E54] p-6 rounded-md border border-violet-500/30 space-y-3">
              <div className="h-9 w-9 rounded-sm bg-[#E2E8F0] text-[#0F172A] flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-bold text-white">Local AI &amp; 3D Integration</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Embed private WebGPU/WebLLM assistants and interactive Three.js / Spline 3D showcases into your web platform.
              </p>
            </div>

            <div className="bg-[#251E54] p-6 rounded-md border border-violet-500/30 space-y-3">
              <div className="h-9 w-9 rounded-sm bg-[#7C3AED] text-[#0F172A] flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-bold text-white">Maintenance &amp; Advisory</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Performance tuning, SQL concurrency audits, security patching, and dedicated monthly care retainers.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Button to="/process" variant="outline" size="sm">
              View Full 9-Stage Process
            </Button>
          </div>
        </FadeUp>

        {/* Services FAQ Preview */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-600" />
              <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
            </div>
            <Link to="/faq" className="text-xs font-bold text-sky-600 hover:text-violet-900">
              View All FAQ Categories →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqCategoriesData.slice(0, 4).flatMap((c) => c.items.slice(0, 1)).map((item) => (
              <div key={item.question} className="rounded-md bg-slate-50 border border-slate-200 p-4 space-y-1">
                <h3 className="text-sm font-bold text-slate-900">{item.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* India-Wide & Tamil Nadu Regional Coverage */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                India-Wide Remote Delivery
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                Software &amp; Website Engineering Across India
              </h2>
            </div>
            <span className="text-xs text-slate-600">
              Headquartered in Tamil Nadu · Collaborating remotely with Indian &amp; global teams
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {locationLandingsData.map((loc) => (
              <Link
                key={loc.slug}
                to={`/${loc.slug}`}
                className="group rounded-md border border-slate-200 bg-slate-50 p-4 space-y-1.5 hover:border-violet-400 hover:bg-white transition-colors"
              >
                <span className="text-[11px] font-mono font-semibold text-sky-600">
                  {loc.city}, {loc.state}
                </span>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-700">
                  {loc.targetKeyword}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">{loc.seoDescription}</p>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {indiaCoverageRegions.map((group) => (
              <div key={group.region} className="rounded-md border border-slate-100 bg-[#F8FAFF] p-4 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  {group.region}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {group.cities.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* CTA Banner */}
        <FadeUp className="text-center max-w-xl mx-auto space-y-4 pt-4">
          <h3 className="text-2xl font-bold text-slate-900">
            Ready to request a custom quote?
          </h3>
          <p className="text-sm text-slate-600">
            Tell us about your technical specifications, target devices, and timeline.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Button
              to="/contact"
              variant="cyan"
              size="lg"
              className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Request a Quote
            </Button>
            <Button to="/pricing" variant="outline" size="lg">
              See Packages
            </Button>
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
