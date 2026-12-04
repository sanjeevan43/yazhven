import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { ProductItem } from '../../types';
import { Badge } from './Badge';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getStatusBadge = (status: ProductItem['status']) => {
    switch (status) {
      case 'Available':
        return (
          <Badge variant="cyan" dot size="sm">
            Available
          </Badge>
        );
      case 'In Development':
        return (
          <Badge variant="violet" dot size="sm">
            In Development
          </Badge>
        );
      case 'Concept':
        return (
          <Badge variant="magenta" dot size="sm">
            Concept
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="group relative flex flex-col justify-between bg-white rounded-xl border border-slate-200 hover:border-violet-400/70 shadow-xs hover:shadow-card-hover transition-all duration-300 overflow-hidden">
      {/* Accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#38BDF8] via-[#6366F1] to-[#7C3AED]" />

      <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider">
              {product.category}
            </span>
            {getStatusBadge(product.status)}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-700 transition-colors">
              <Link to={`/products/${product.slug}`} className="hover:underline">
                {product.name}
              </Link>
            </h3>
            <p className="text-xs font-semibold text-violet-700">
              {product.tagline}
            </p>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Features bullet list */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            {product.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                <span className="line-clamp-2">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer with technologies & actions */}
        <div className="space-y-4 pt-5 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {product.technologies.slice(0, 4).map((tech, idx) => (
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
              to={`/products/${product.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:text-sky-600 transition-colors"
            >
              <span>Explore Architecture</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {product.demoUrl && (
              <a
                href={product.demoUrl}
                target={product.demoUrl.startsWith('/') ? undefined : '_blank'}
                rel={product.demoUrl.startsWith('/') ? undefined : 'noopener noreferrer'}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-violet-700 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
