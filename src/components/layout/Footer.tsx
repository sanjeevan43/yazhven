import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Mail, ShieldCheck, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import {
  footerLegalLinks,
  footerQuickLinks,
  footerServiceLinks,
} from '../../data/navigation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ensureScrollTriggerRegistered, isTestEnvironment } from '../../lib/scroll';

const FOOTER_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.85'/%3E%3C/svg%3E")`;

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || isTestEnvironment() || !footerRef.current) return;
      ensureScrollTriggerRegistered();

      const cols = footerRef.current.querySelectorAll('[data-footer-col]');
      if (!cols.length) return;

      gsap.from(cols, {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'will-change',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: footerRef, dependencies: [prefersReduced] },
  );

  return (
    <footer
      ref={footerRef}
      className="relative z-20 mt-0 overflow-hidden border-t border-white/[0.08] bg-[#07080d] text-white"
      style={{
        backgroundColor: '#07080d',
        backgroundImage: 'linear-gradient(to bottom, #07080d 0%, #05060a 100%)',
      }}
    >
      {/* Top 120px gradient feather smoothing transition into dark footer surface (fully opaque underneath) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[120px]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(30, 27, 75, 0.28) 0%, rgba(7, 8, 13, 0) 100%)',
        }}
      />

      {/* Subtle 8% top-left radial teal depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(640px circle at 10% 0%, rgba(103, 232, 249, 0.08), transparent 70%)',
        }}
      />

      {/* Subtle 3% film grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{ backgroundImage: FOOTER_GRAIN_SVG }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 lg:pt-24 lg:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Company Brand (4 cols on desktop) */}
          <div data-footer-col="" className="md:col-span-2 lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <div className="h-12 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-md flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]">
                <img
                  src="/logo/yazhven-mark-sm.png"
                  alt="Yazhven Technologies"
                  width={53}
                  height={28}
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto object-contain brightness-0 invert"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none text-white">
                  Yazhven
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] font-mono font-bold text-white/[0.55] tracking-[0.3em] uppercase">
                  Technologies
                </span>
              </div>
            </Link>

            <p className="text-sm text-white/[0.62] leading-[1.7] max-w-[360px]">
              Creative engineering studio designing resilient web platforms, mobile systems, interactive 3D websites, and privacy-first in-browser AI.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/sanjeevan-code"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yazhven GitHub"
                className="h-10 w-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/75 hover:text-white hover:border-[#67E8F9]/60 hover:shadow-[0_0_18px_rgba(103,232,249,0.28)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sanjeeva-moorthy-m-845917379"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yazhven LinkedIn"
                className="h-10 w-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/75 hover:text-white hover:border-[#67E8F9]/60 hover:shadow-[0_0_18px_rgba(103,232,249,0.28)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@yazhven.com"
                aria-label="Email Yazhven"
                className="h-10 w-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/75 hover:text-white hover:border-[#67E8F9]/60 hover:shadow-[0_0_18px_rgba(103,232,249,0.28)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company & Resources (2 cols on desktop) */}
          <div data-footer-col="" className="lg:col-span-2 space-y-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Company &amp; Resources
            </p>
            <ul>
              {footerQuickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="inline-block text-[14.5px] leading-[2] text-white/[0.65] border-b border-transparent hover:text-white hover:translate-x-1 hover:border-[#67E8F9]/80 transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Services (3 cols on desktop) */}
          <div data-footer-col="" className="lg:col-span-3 space-y-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Services
            </p>
            <ul>
              {footerServiceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="inline-block text-[14.5px] leading-[2] text-white/[0.65] border-b border-transparent hover:text-white hover:translate-x-1 hover:border-[#67E8F9]/80 transition-all duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client-Side AI + Portal & Legal (3 cols on desktop) */}
          <div data-footer-col="" className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/90">
                Client-Side AI
              </p>
              <div className="rounded-xl bg-white/[0.05] backdrop-blur-[14px] border border-white/[0.12] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <ShieldCheck className="w-4 h-4 text-[#67E8F9]" />
                  <span>Zero Cloud Leakage</span>
                </div>
                <p className="text-xs text-white/[0.65] leading-relaxed">
                  In-browser WebLLM runs locally via WebGPU. Your prompts never leave your device.
                </p>
                <Link
                  to="/assistant"
                  className="group/cta inline-flex items-center gap-1.5 text-xs font-semibold text-[#67E8F9] hover:text-white transition-colors pt-1"
                >
                  <span>Launch Assistant</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/90">
                Portal &amp; Legal
              </p>
              <ul>
                {footerLegalLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="inline-block text-[14.5px] leading-[2] text-white/[0.65] border-b border-transparent hover:text-white hover:translate-x-1 hover:border-[#67E8F9]/80 transition-all duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/[0.08] py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/[0.52]">
          <p>© {new Date().getFullYear()} Yazhven Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Tamil Nadu, India</span>
            <span aria-hidden="true">•</span>
            <a
              href="mailto:contact@yazhven.com"
              className="hover:text-white transition-colors"
            >
              contact@yazhven.com
            </a>
            <span aria-hidden="true">•</span>
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <span aria-hidden="true">•</span>
            <Link
              to="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
