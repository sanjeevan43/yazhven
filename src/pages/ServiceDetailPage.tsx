import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  AlertTriangle,
  IndianRupee,
  MessageSquare,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { dedicatedServicesData } from '../data/serviceDetails';
import { blogArticlesData } from '../data/insightsAndFaq';
import { projectsData } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildServiceSchemas } from '../lib/seoSchema';
import { getWhatsAppEnquiryUrl, trackConversionEvent } from '../lib/conversion';
import { NotFoundPage } from './NotFoundPage';

const SERVICE_PRICING_GUIDANCE: Record<string, string> = {
  'website-development': 'Packages starting at ₹6,000',
  'web-application-development': 'Custom Web Apps from ₹15,000',
  'mobile-application-development': 'Milestone-based Custom Quote',
  'custom-software-development': 'Bespoke Systems from ₹15,000',
  'ui-ux-design': 'Sprint & UI Design from ₹3,000',
  'ecommerce-development': 'Stores & Billing from ₹15,000',
  'ai-automation-solutions': 'Zero-Token WebGPU Architecture Quote',
  'cloud-deployment-solutions': 'Deployment & CI/CD from ₹3,000',
  'website-maintenance-support': 'Ongoing Care from ₹1,000/month',
};

export const ServiceDetailPage: React.FC = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();
  const service = dedicatedServicesData.find((item) => item.slug === serviceSlug);

  usePageMeta(
    service ? service.title : 'Service Not Found',
    service
      ? service.seoDescription
      : 'Requested service specification could not be found on Yazhven Technologies.',
    service
      ? { structuredData: buildServiceSchemas(service) }
      : { robots: 'noindex, nofollow' },
  );

  if (!service) {
    return <NotFoundPage />;
  }

  const serviceBlogGuides = blogArticlesData
    .filter(
      (a) =>
        (a.status ?? 'published') === 'published' &&
        (a.pillar?.toLowerCase() === service.title.toLowerCase() ||
          a.relatedLinks?.some((l) => l.to === `/services/${service.slug}`)),
    )
    .slice(0, 2);

  const peerServices = dedicatedServicesData
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);
  const pricingGuidance = SERVICE_PRICING_GUIDANCE[service.slug] ?? 'Transparent Custom Quotation';
  const whatsappUrl = getWhatsAppEnquiryUrl(
    `Hello Yazhven Technologies, I would like a quotation for ${service.title}.`,
  );

  return (
    <PageContainer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <Link to="/" className="hover:text-violet-700 font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-violet-700 font-medium">
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-900">{service.shortTitle}</span>
          </nav>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#0E7490] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>
        </div>

        {/* Hero Introduction */}
        <PageHeroReveal>
          <div className="bg-white rounded-lg border border-slate-200 p-8 sm:p-12 shadow-subtle space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="cyan" dot size="md">
              Dedicated Service Specification
            </Badge>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-violet-800 bg-violet-50 border border-violet-200 px-3 py-1 rounded-sm">
                <IndianRupee className="w-3.5 h-3.5 text-violet-600" />
                {pricingGuidance}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-sm">
                <Clock className="w-3.5 h-3.5 text-violet-600" />
                {service.timeline}
              </span>
            </div>
          </div>

          <div className="space-y-3 max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-sky-600">{service.tagline}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{service.intro}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              to={`/contact?service=${encodeURIComponent(service.title)}&mode=quotation`}
              variant="cyan"
              size="md"
              onClick={() =>
                void trackConversionEvent('cta_click', {
                  cta_label: service.ctaLabel,
                  cta_location: 'service_hero',
                  service_type: service.title,
                })
              }
              className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {service.ctaLabel}
            </Button>
            <Button
              to={`/contact?service=${encodeURIComponent(service.title)}&mode=consultation`}
              variant="secondary"
              size="md"
              onClick={() =>
                void trackConversionEvent('cta_click', {
                  cta_label: 'Book Consultation',
                  cta_location: 'service_hero',
                  service_type: service.title,
                })
              }
            >
              Book Consultation
            </Button>
            <Button to="/pricing" variant="outline" size="md">
              View Pricing &amp; Packages
            </Button>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  void trackConversionEvent('whatsapp_click', {
                    cta_location: 'service_hero',
                    service_type: service.title,
                  })
                }
                className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quick Chat</span>
              </a>
            )}
          </div>
          </div>
        </PageHeroReveal>

        {/* Problems We Solve */}
        <FadeUp className="bg-[#1E1B4B] text-white rounded-xl border border-violet-500/30 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
            <AlertTriangle className="w-4 h-4" />
            <span>Problems We Solve</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {service.problemsSolved.map((problem) => (
              <div
                key={problem}
                className="flex items-start gap-2.5 rounded-lg border border-violet-500/30 bg-[#251E54] p-3.5 text-xs sm:text-sm text-slate-200"
              >
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                <span>{problem}</span>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Detailed Service Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.sections.map((section, idx) => (
            <FadeUp
              key={section.heading}
              delay={idx * 0.06}
              className="bg-white rounded-lg border border-slate-200 p-6 sm:p-7 space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">{section.heading}</h2>
                <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-sm">
                  0{idx + 1}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{section.summary}</p>
              <ul className="space-y-2 pt-2 border-t border-slate-100">
                {section.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>

        {/* Features + Technologies */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeUp direction="right" className="lg:col-span-7 bg-[#1E1B4B] text-white rounded-lg border border-violet-500/30 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-white">Key Features &amp; Deliverables</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2.5 rounded-md border border-violet-500/30 bg-[#251E54] p-3 text-xs text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp direction="left" delay={0.08} className="lg:col-span-5 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-slate-900">Technologies We Use</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Verified tools and frameworks actively maintained and supported by Yazhven engineers for{' '}
              {service.title.toLowerCase()}.
            </p>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-mono font-semibold text-slate-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Development Process */}
        <div className="space-y-6">
          <FadeUp className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              Execution Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {service.shortTitle} Process
            </h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.processSteps.map((step) => (
              <StaggerItem
                key={step.step}
                className="bg-white rounded-lg border border-slate-200 p-5 space-y-2 shadow-xs h-full"
              >
                <span className="inline-block rounded-sm bg-[#1E1B4B] px-2.5 py-1 text-xs font-mono font-bold text-[#38BDF8]">
                  {step.step}
                </span>
                <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* FAQs */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-violet-600" />
            <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Relevant Project Examples */}
        <FadeUp className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Verified Work
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                Relevant Project Examples
              </h2>
            </div>
            <Link to="/work" className="text-xs font-bold text-sky-600 hover:underline">
              Explore All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projectsData
              .filter((p) => service.relatedProjectSlugs.includes(p.slug))
              .map((proj) => (
                <Link
                  key={proj.id}
                  to={`/work/${proj.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-violet-400/70 transition-colors space-y-3 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="neutral" size="sm">
                      {proj.category}
                    </Badge>
                    <span className="text-[11px] font-mono text-slate-500">
                      {proj.isDemonstration ? 'Showcase' : 'Deployed'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{proj.tagline}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-600">
                    <span>Inspect Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
          </div>
        </FadeUp>

        {/* Related Services & Topic Cluster Guides */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Related Capabilities &amp; Technical Guides
            </h2>
            <Link to="/blog" className="text-xs font-bold text-sky-600 hover:underline">
              Browse All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Complementary Engineering Services
              </h3>
              <ul className="space-y-2">
                {peerServices.map((peer) => (
                  <li key={peer.slug}>
                    <Link
                      to={`/services/${peer.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-violet-700 hover:underline"
                    >
                      <span>{peer.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2.5">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Related Pricing &amp; Architecture Guides
              </h3>
              <ul className="space-y-2">
                {serviceBlogGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      to={`/blog/${guide.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:underline"
                    >
                      <span>{guide.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-violet-700 hover:underline"
                  >
                    <span>Transparent Packages &amp; Custom Calculator (₹6,000+)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </FadeUp>

        {/* Other Services Quick Switcher */}
        <FadeUp className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ready to scope your {service.shortTitle.toLowerCase()} project?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Share your requirements, timeline, and target devices with our engineering team.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              to={`/contact?service=${encodeURIComponent(service.title)}&mode=quotation`}
              variant="cyan"
              size="lg"
              onClick={() =>
                void trackConversionEvent('service_enquiry', {
                  cta_location: 'service_bottom_cta',
                  service_type: service.title,
                })
              }
              className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              {service.ctaLabel}
            </Button>
            <Button
              to={`/contact?service=${encodeURIComponent(service.title)}&mode=consultation`}
              variant="outline"
              size="lg"
              onClick={() =>
                void trackConversionEvent('cta_click', {
                  cta_label: 'Book Consultation',
                  cta_location: 'service_bottom_cta',
                  service_type: service.title,
                })
              }
              className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              Book Free Consultation
            </Button>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  void trackConversionEvent('whatsapp_click', {
                    cta_location: 'service_bottom_cta',
                    service_type: service.title,
                  })
                }
                className="inline-flex items-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-500/20 px-5 py-2.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/30 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};

