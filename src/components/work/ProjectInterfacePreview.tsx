import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ensureScrollTriggerRegistered, isTestEnvironment } from '../../lib/scroll';

interface ProjectInterfacePreviewProps {
  projectId: string;
  className?: string;
}

interface ProjectImageMeta {
  src: string;
  alt: string;
}

const PROJECT_PREVIEW_IMAGES: Record<string, ProjectImageMeta> = {
  'omniflow-mapper': {
    src: '/images/projects/omniflow-mapper.jpg',
    alt: 'OmniFlow Visual CSV Mapping & Validation Suite visual interface showcase',
  },
  'apexon-sentinel-tool': {
    src: '/images/projects/apexon-sentinel-tool.jpg',
    alt: 'Apexon API Sentinel VS Code extension workspace showcase',
  },
  'cinema-booking-engine': {
    src: '/images/projects/cinema-booking-engine.jpg',
    alt: 'High-Concurrency Seat Reservation interactive auditorium grid showcase',
  },
  'aurafleet-telemetry': {
    src: '/images/projects/aurafleet-telemetry.jpg',
    alt: 'AuraFleet GPS telemetry and geofence dispatch architecture visual',
  },
  'pitchmap-platform': {
    src: '/images/projects/pitchmap-platform.jpg',
    alt: 'PitchMap local commerce geospatial discovery engine visual',
  },
  'safeguard-platform': {
    src: '/images/projects/safeguard-platform.jpg',
    alt: 'SafeGuard cyber threat telemetry dashboard concept visual',
  },
};

export const ProjectInterfacePreview: React.FC<ProjectInterfacePreviewProps> = ({
  projectId,
  className = '',
}) => {
  const imageMeta = PROJECT_PREVIEW_IMAGES[projectId] ?? PROJECT_PREVIEW_IMAGES['omniflow-mapper'];
  const webpSrc = imageMeta.src.replace(/\.jpg$/i, '.webp');
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || isTestEnvironment() || !containerRef.current || !parallaxRef.current) {
        return;
      }
      ensureScrollTriggerRegistered();

      gsap.fromTo(
        containerRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        parallaxRef.current,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      );
    },
    { scope: containerRef, dependencies: [prefersReduced] },
  );

  return (
    <div
      ref={containerRef}
      className={`group relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFF] shadow-md transition-all duration-300 hover:border-violet-400/70 hover:shadow-xl ${className}`}
    >
      <div ref={parallaxRef} className="h-full w-full will-change-transform">
        <picture>
          <source srcSet={webpSrc} type="image/webp" />
          <img
            src={imageMeta.src}
            alt={imageMeta.alt}
            width={800}
            height={448}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </picture>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-slate-900/5"
      />
    </div>
  );
};
