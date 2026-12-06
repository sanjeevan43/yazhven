import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../../types';
import { Badge } from './Badge';
import { CountUp } from '../animation';

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative flex flex-col justify-between bg-white rounded-xl border border-slate-200 hover:border-violet-400/70 shadow-xs hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-[#38BDF8] via-[#6366F1] to-[#7C3AED]" />
      {/* Card Header & Visual Ribbon */}
      <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="violet" size="sm">
              {project.category}
            </Badge>

            {project.isDemonstration ? (
              <Badge variant="magenta" size="sm" dot>
                Technical Demonstration
              </Badge>
            ) : (
              <Badge variant="cyan" size="sm" dot>
                Production Deployment
              </Badge>
            )}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
              <Link to={`/work/${project.slug}`} className="hover:underline">
                {project.title}
              </Link>
            </h3>
            <p className="text-xs font-semibold text-sky-600">
              {project.tagline}
            </p>
          </div>

          {/* Problem & Solution Snippet */}
          <div className="bg-[#F8FAFF] p-3.5 rounded-md border border-violet-100 space-y-1.5">
            <p className="text-xs text-slate-800 leading-relaxed">
              <strong className="text-violet-700">Challenge:</strong> {project.problem}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900">Solution:</strong> {project.solution}
            </p>
          </div>

          {/* Metric Chips */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {project.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-white p-2 rounded-sm border border-sky-100 text-center"
              >
                <div className="text-xs sm:text-sm font-extrabold text-violet-700">
                  <CountUp value={metric.value} />
                </div>
                <div className="text-[10px] text-slate-600 font-medium truncate">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer with technologies and deep link */}
        <div className="space-y-4 pt-5 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-sm bg-sky-50/70 border border-sky-100 text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <Link
              to={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-sky-600 transition-colors"
            >
              <span>View Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-violet-700 transition-colors"
              >
                <span>Live Project</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
