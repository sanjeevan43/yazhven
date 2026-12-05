import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  HelpCircle,
  MapPin,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { FadeUp, PageHeroReveal, ScrollRevealLine, StaggerGrid, StaggerItem } from '../components/animation';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { dedicatedServicesData } from '../data/serviceDetails';
import { projectsData } from '../data/projects';
import { locationLandingsData, type LocationLandingSpec } from '../data/locations';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildLocationServiceSchemas } from '../lib/seoSchema';
import { NotFoundPage } from './NotFoundPage';

interface LocationLandingPageProps {
  slug: string;
}

export const LocationLandingPage: React.FC<LocationLandingPageProps> = ({ slug }) => {
  const location: LocationLandingSpec | undefined = locationLandingsData.find(
    (item) => item.slug === slug,
  );

  usePageMeta(
    location ? location.seoTitle : 'Regional Service Not Found',
    location
      ? location.seoDescription
      : 'The requested regional service page could not be found on Yazhven Technologies.',
    location
      ? {
          keywords: `${location.targetKeyword}, Website Development ${location.city}, App Developers ${location.city}, Custom Software ${location.state}`,
          structuredData: buildLocationServiceSchemas(location),
        }
      : { robots: 'noindex, nofollow' },
  );

  if (!location) {
    return <NotFoundPage />;
  }

  const relatedServices = dedicatedServicesData.filter((svc) =>
    location.featuredServiceSlugs.includes(svc.slug),
  );
  const relatedProjects = projectsData.filter((proj) =>
    location.featuredProjectSlugs.includes(proj.slug),
  );
  const otherLocations = locationLandingsData.filter((item) => item.slug !== location.slug);

  const primaryServiceTitle =
    relatedServices[0]?.title ?? 'Website Development';
  const contactHref = `/contact?service=${encodeURIComponent(primaryServiceTitle)}&city=${encodeURIComponent(location.city)}`;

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
              Services Across India
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-900">
              {location.city}, {location.state}
            </span>
          </nav>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#0E7490] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </Link>
        </div>

        {/* Hero Section */}
        <PageHeroReveal>
          <div className="bg-white rounded-lg border border-slate-200 p-8 sm:p-12 shadow-subtle space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge variant="cyan" dot size="md">
                {location.city}, {location.state} · {location.regionLabel}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-sm">
                <Globe className="w-3.5 h-3.5 text-violet-600" />
                Remote Delivery from Tamil Nadu, India
              </span>
            </div>

            <div className="space-y-3 max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {location.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-sky-600">
                {location.targetKeyword}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {location.heroSubheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                to={contactHref}
                variant="cyan"
                size="md"
                className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Request a {location.city} Project Quote
              </Button>
              <Button to="/pricing" variant="outline" size="md">
                View Website &amp; App Pricing (₹6,000+)
              </Button>
            </div>
          </div>
        </PageHeroReveal>

        <ScrollRevealLine />

        {/* Regional Market Context & Delivery Transparency */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeUp className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              <MapPin className="w-4 h-4" />
              <span>Local Business &amp; Industry Context</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              How We Support Organizations in {location.city}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {location.localContext}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-4">
              {location.deliveryModel}
            </p>
          </FadeUp>

          <FadeUp
            direction="left"
            delay={0.08}
            className="lg:col-span-5 bg-[#1E1B4B] text-white rounded-lg border border-violet-500/30 p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
              <Building2 className="w-4 h-4" />
              <span>Priority {location.city} Sectors</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Industries &amp; Nearby Corridor Coverage
            </h2>
            <ul className="space-y-2">
              {location.priorityIndustries.map((sector) => (
                <li key={sector} className="flex items-start gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] mt-0.5 shrink-0" />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-violet-500/30">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-300 mb-2">
                Connected Remote Corridors
              </span>
              <div className="flex flex-wrap gap-1.5">
                {location.nearbyHubs.map((hub) => (
                  <span
                    key={hub}
                    className="rounded-sm border border-violet-400/30 bg-[#251E54] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                  >
                    {hub}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Regional Problems Solved */}
        <FadeUp className="space-y-5">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
              Engineering Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Practical Challenges Solved for {location.city} Teams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {location.localChallenges.map((item) => (
              <div
                key={item.problem}
                className="bg-white rounded-lg border border-slate-200 p-6 space-y-3 shadow-xs"
              >
                <h3 className="text-base font-bold text-slate-900">{item.problem}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.solution}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Featured Services */}
        <FadeUp className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Dedicated Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Core Services Available in {location.city}
              </h2>
            </div>
            <Link to="/services" className="text-xs font-bold text-sky-600 hover:underline">
              Explore All 9 Service Specs →
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedServices.map((svc) => (
              <StaggerItem
                key={svc.slug}
                className="bg-white rounded-lg border border-slate-200 p-6 space-y-3 shadow-xs hover:border-violet-400/70 transition-colors"
              >
                <h3 className="text-lg font-bold text-slate-900">{svc.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{svc.tagline}</p>
                <Link
                  to={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-violet-900 pt-1"
                >
                  <span>View {svc.shortTitle} Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </FadeUp>

        {/* Verified Work Samples */}
        <FadeUp className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600">
                Architecture Showcases
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                Relevant Engineering Case Studies
              </h2>
            </div>
            <Link to="/work" className="text-xs font-bold text-sky-600 hover:underline">
              Explore All Work →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/work/${proj.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-violet-400/70 transition-colors space-y-2.5 shadow-xs"
              >
                <Badge variant="neutral" size="sm">
                  {proj.category}
                </Badge>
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

        {/* Location FAQs */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-violet-600" />
            <h2 className="text-xl font-bold text-slate-900">
              {location.city} Service &amp; Delivery FAQs
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {location.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-900">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Cross-linking to Other Indian Regional Hubs */}
        <FadeUp className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Other Indian Tech &amp; Business Hubs We Serve
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {otherLocations.map((other) => (
              <Link
                key={other.slug}
                to={`/${other.slug}`}
                className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-violet-400 hover:text-violet-700 transition-colors"
              >
                {other.targetKeyword}
              </Link>
            ))}
          </div>
        </FadeUp>

        {/* CTA Banner */}
        <FadeUp className="bg-[#1E1B4B] rounded-lg border border-violet-500/30 p-8 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Start Your {location.city} Website or Software Project
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Share your requirements with Yazhven Technologies for a clear technical architecture plan and milestone quotation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              to={contactHref}
              variant="cyan"
              size="lg"
              className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Get Free Consultation
            </Button>
            <Button to="/blog" variant="outline" size="lg">
              Read Pricing &amp; Engineering Guides
            </Button>
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
