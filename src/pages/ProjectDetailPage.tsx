import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import {
  FadeUp,
  PageHeroReveal,
  ParallaxPanel,
  StaggerGrid,
  StaggerItem,
} from '../components/animation';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProjectInterfacePreview } from '../components/work/ProjectInterfacePreview';
import { projectsData } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildCaseStudySchemas } from '../lib/seoSchema';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((p) => p.slug === slug);

  const projectImage = project ? `/images/projects/${project.id}.jpg` : undefined;

  usePageMeta(
    project ? project.title : 'Case Study Not Found',
    project
      ? `${project.tagline} — ${project.solution}`
      : 'The requested project could not be found in our case study archives.',
    project
      ? {
          ogType: 'article',
          ogImage: projectImage,
          ogImageAlt: `${project.title} architecture and interface showcase`,
          structuredData: buildCaseStudySchemas(project, projectImage),
        }
      : { robots: 'noindex, nofollow' },
  );

  if (!project) {
    return (
      <PageContainer>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
          <Badge variant="cyan" dot size="md">
            Portfolio
          </Badge>
          <h1 className="text-3xl font-extrabold text-slate-900">
            Case Study Not Found
          </h1>
          <p className="text-sm text-slate-600">
            The requested project could not be found in our case study archives.
          </p>
          <div>
            <Button to="/work" variant="cyan" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back to Portfolio
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  const relatedProjects = projectsData.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <PageContainer>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <Link to="/" className="hover:text-violet-700 font-medium">
              Home
            </Link>
            <span>/</span>
            <Link to="/work" className="hover:text-violet-700 font-medium">
              Work &amp; Case Studies
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-900">{project.title}</span>
          </nav>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-semibold text-sky-600 hover:text-violet-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Projects</span>
          </Link>
        </div>

        {/* Project Header */}
        <PageHeroReveal className="bg-white rounded-xl p-8 sm:p-12 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="neutral" size="md">
              {project.category}
            </Badge>

            {project.isDemonstration ? (
              <Badge variant="amber" size="md" dot>
                Technical Demonstration
              </Badge>
            ) : (
              <Badge variant="cyan" size="md" dot>
                Production Deployment
              </Badge>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg font-semibold text-sky-600">
              {project.tagline}
            </p>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
            {project.liveUrl && (
              <Button
                to={project.liveUrl}
                isExternal={true}
                variant="cyan"
                size="md"
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                View Live System
              </Button>
            )}

            {project.githubUrl && (
              <Button
                to={project.githubUrl}
                isExternal={true}
                variant="outline"
                size="md"
                leftIcon={<Github className="w-4 h-4" />}
              >
                Source Code
              </Button>
            )}

            <Button
              to={`/contact?project=${encodeURIComponent(project.title)}`}
              variant="secondary"
              size="md"
            >
              Request Similar Architecture
            </Button>
          </div>
        </PageHeroReveal>

        {/* Realistic Interface Preview Simulator */}
        <FadeUp className="space-y-3">
          <span className="text-xs font-mono font-semibold text-sky-600 uppercase tracking-wider block">
            Interactive Architecture &amp; Interface Preview
          </span>
          <ParallaxPanel offset={16}>
            <ProjectInterfacePreview projectId={project.id} />
          </ParallaxPanel>
        </FadeUp>

        {/* Key Metrics Strip */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {project.metrics.map((metric, idx) => (
            <StaggerItem
              key={idx}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs text-center space-y-1"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-600">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-slate-600">
                {metric.label}
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* The Challenge & The Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeUp direction="right" className="bg-slate-50 p-8 rounded-xl border border-slate-200 space-y-4">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-700">
              The Engineering Challenge
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {project.problem}
            </p>
          </FadeUp>

          <FadeUp direction="left" delay={0.08} className="bg-slate-50 p-8 rounded-xl border border-slate-200 space-y-4">
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-600">
              Architectural Solution
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {project.solution}
            </p>
          </FadeUp>
        </div>

        {/* Architecture Highlights */}
        <FadeUp className="bg-white rounded-xl p-8 sm:p-10 border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Technical Highlights &amp; Implementation Details
          </h2>
          <div className="space-y-3">
            {project.architectureHighlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-violet-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Technologies Grid */}
        <FadeUp className="bg-[#1E1B4B] text-white p-6 sm:p-8 rounded-xl border border-violet-500/30 space-y-4">
          <h2 className="text-lg font-bold text-white">
            Technologies &amp; Libraries
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-xs font-mono font-medium px-3 py-1.5 rounded-sm bg-[#251E54] border border-violet-500/30 text-[#38BDF8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeUp>

        {/* Related Projects */}
        <FadeUp className="space-y-5 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Related Case Studies</h2>
            <Link to="/work" className="text-xs font-bold text-sky-600 hover:underline">
              Explore All Work →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/work/${rel.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-violet-400/70 transition-colors space-y-2"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-sky-600">
                  {rel.category}
                </span>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-600">
                  {rel.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">{rel.tagline}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-600 pt-1">
                  Read Case Study <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </FadeUp>
      </div>
    </PageContainer>
  );
};
