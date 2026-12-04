import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  FolderKanban,
  Layers,
  LayoutGrid,
  Rocket,
  Server,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { FadeUp } from '../animation/FadeUp';
import { HeroScene } from './HeroScene';
import { SplineSceneView } from './SplineSceneView';

interface SpatialBrandShowcaseProps {
  scrollProgress: number;
}

const PIPELINE_STAGES = [
  {
    id: 'product-assets',
    folder: 'Product Assets',
    tool: 'Spline MCP + GLB',
    description: 'Sculptures, normal maps, and interactive 3D models prepared for real-time WebGL.',
    icon: Box,
  },
  {
    id: 'design-reference',
    folder: 'Design Reference',
    tool: 'Google Stitch MCP',
    description: 'Obsidian basalt surfaces, chrome contrast tokens, and responsive Bento grids.',
    icon: LayoutGrid,
  },
  {
    id: 'build',
    folder: 'Build',
    tool: 'Node.js + Framer Motion',
    description: 'Scroll-choreographed 3D bundles served alongside Express API routes.',
    icon: Rocket,
  },
] as const;

export const SpatialBrandShowcase: React.FC<SpatialBrandShowcaseProps> = ({
  scrollProgress,
}) => {
  const [engine, setEngine] = useState<'r3f' | 'spline'>('r3f');
  const [splineUrl, setSplineUrl] = useState<string>(
    import.meta.env.VITE_SPLINE_SCENE_URL?.trim() || '',
  );
  const [splineDraft, setSplineDraft] = useState<string>(
    import.meta.env.VITE_SPLINE_SCENE_URL?.trim() || '',
  );
  const [apiConnected, setApiConnected] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => {
        if (active && res.ok) setApiConnected(true);
      })
      .catch(() => {
        if (active) setApiConnected(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollPercent = Math.round(Math.min(1, Math.max(0, scrollProgress)) * 100);

  return (
    <section
      aria-label="Interactive 3D Brand Showcase"
      className="py-20 sm:py-24 bg-[#1E1B4B] text-[#F1F5F9] border-b border-violet-500/30 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-violet-500/30">
          <div className="space-y-2">
            <span className="text-xs font-mono font-semibold text-[#38BDF8] uppercase tracking-wider block">
              00 / 3D SPATIAL ENGINE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
              Interactive 3D craft. <br className="hidden sm:inline" />
              <span className="text-[#38BDF8]">Scroll-choreographed.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-violet-500/30 bg-[#251E54] px-3 py-1.5 text-xs font-semibold text-[#E2E8F0]">
              <Server className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{apiConnected ? 'Node.js API Online' : 'Static Edge Mode'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-violet-500/30 bg-[#251E54] px-3 py-1.5 text-xs font-mono font-semibold text-[#38BDF8]">
              <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Scroll: {scrollPercent}%</span>
            </span>
          </div>
        </FadeUp>

        {/* Main 3D Stage + Pipeline Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive 3D Stage */}
          <div className="lg:col-span-7 bg-[#251E54] rounded-lg border border-violet-500/30 p-4 sm:p-6 shadow-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge
                variant="cyan"
                size="sm"
                dot
                className="bg-white/10 text-[#38BDF8] border-white/20"
              >
                {engine === 'r3f' ? 'Yazhven 3D Sculpture (R3F)' : 'Spline 3D Runtime'}
              </Badge>

              <div className="inline-flex rounded-md border border-violet-500/30 bg-[#1E1B4B] p-0.5">
                <button
                  type="button"
                  onClick={() => setEngine('r3f')}
                  className={`rounded-sm px-3 py-1 text-xs font-semibold transition ${
                    engine === 'r3f'
                      ? 'bg-[#38BDF8] text-[#0F172A]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  R3F Sculpture
                </button>
                <button
                  type="button"
                  onClick={() => setEngine('spline')}
                  className={`rounded-sm px-3 py-1 text-xs font-semibold transition ${
                    engine === 'spline'
                      ? 'bg-[#38BDF8] text-[#0F172A]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  Spline Scene
                </button>
              </div>
            </div>

            {engine === 'r3f' ? (
              <HeroScene scrollProgress={scrollProgress} />
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <input
                    type="url"
                    value={splineDraft}
                    onChange={(e) => setSplineDraft(e.target.value)}
                    placeholder="https://prod.spline.design/.../scene.splinecode"
                    aria-label="Spline Scene URL"
                    className="min-w-0 flex-1 rounded-md border border-violet-500/30 bg-[#1E1B4B] px-3 py-1.5 text-xs text-[#F1F5F9] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSplineUrl(splineDraft.trim())}
                    className="rounded-md bg-[#38BDF8] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:brightness-110"
                  >
                    Load URL
                  </button>
                </div>
                <SplineSceneView
                  sceneUrl={splineUrl}
                  onSwitchToSculpture={() => setEngine('r3f')}
                />
              </div>
            )}
          </div>

          {/* Right: 3D Website Studio Pipeline (Product Assets -> Design Reference -> Build) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
              <FolderKanban className="w-4 h-4" />
              <span>3D Website Studio Pipeline</span>
            </div>

            <div className="space-y-3">
              {PIPELINE_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <motion.div
                    key={stage.id}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className="rounded-lg border border-violet-500/30 bg-[#251E54] p-4 sm:p-5 hover:border-[#38BDF8]/50 transition-colors"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1E1B4B] border border-violet-500/30 text-[#38BDF8]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#F8FAFC]">
                            0{idx + 1} · {stage.folder}
                          </h3>
                          <span className="text-[10px] font-mono font-semibold text-[#38BDF8] bg-[#1E1B4B] px-2 py-0.5 rounded-sm border border-violet-500/30">
                            {stage.tool}
                          </span>
                        </div>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button
                to="/work"
                variant="cyan"
                size="sm"
                className="bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0F172A] border-[#38BDF8]"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Explore Case Studies
              </Button>
              <Button
                to="/contact?service=UI%2FUX%20%26%203D%20Interactive%20Systems"
                variant="outline"
                size="sm"
                className="bg-[#251E54] text-[#F1F5F9] border-violet-500/30 hover:border-[#38BDF8] hover:text-[#38BDF8] hover:bg-[#312970]"
                leftIcon={<Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />}
              >
                Request 3D Web Build
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
