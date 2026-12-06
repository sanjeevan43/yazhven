import React from 'react';
import { Globe, Smartphone, Sparkles, Code2, Palette, Server, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '../../types';
import { Button } from './Button';
import { Badge } from './Badge';

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, featured = false }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Globe':
        return <Globe className="w-5 h-5 text-white" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-white" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-white" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-white" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-white" />;
      case 'Server':
        return <Server className="w-5 h-5 text-white" />;
      default:
        return <Sparkles className="w-5 h-5 text-white" />;
    }
  };

  return (
    <div
      id={service.id}
      className={`group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl transition-all duration-300 hover:-translate-y-1.5 ${
        featured
          ? 'bg-white border-2 border-violet-500/70 shadow-card-hover'
          : 'bg-white border border-slate-200 hover:border-sky-400/70 shadow-xs hover:shadow-card-hover'
      }`}
    >
      <div className="space-y-5">
        {/* Header with Icon and Category */}
        <div className="flex items-center justify-between">
          <div className="h-10 w-10 rounded-md bg-gradient-to-br from-[#0EA5E9] to-[#7C3AED] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform duration-300">
            {getIcon(service.iconName)}
          </div>
          <Badge variant={featured ? 'violet' : 'cyan'} size="sm">
            Service
          </Badge>
        </div>

        {/* Title and Short Description */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        {/* Capabilities List */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-600">
            Key Capabilities
          </span>
          <ul className="space-y-1.5">
            {service.capabilities.slice(0, 4).map((cap, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-600 flex-shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {service.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-sm bg-sky-50/70 border border-sky-100 text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
        <Button
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          variant="secondary"
          size="sm"
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
        >
          Enquire About Service
        </Button>
      </div>
    </div>
  );
};
