import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ShieldCheck, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import {
  footerLegalLinks,
  footerQuickLinks,
  footerServiceLinks,
} from '../../data/navigation';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F8FAFF] text-slate-600 border-t border-slate-200 mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Brand (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3.5 group">
              <div className="h-12 px-2.5 py-1 rounded-lg bg-white border border-violet-200/80 shadow-[0_4px_18px_rgba(56,189,248,0.16)] flex items-center justify-center transition-transform group-hover:scale-[1.03]">
                <img
                  src="/logo/yazhven-logo-sm.webp"
                  alt="Yazhven Technologies"
                  width={57}
                  height={38}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none text-slate-900">
                  Yazhven
                </span>
                <span className="mt-1 text-[10px] sm:text-[11px] font-mono font-bold text-[#7C3AED] tracking-[0.28em] uppercase">
                  Technologies
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Creative engineering studio designing resilient web platforms, mobile systems, interactive 3D websites, and privacy-first in-browser AI.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://github.com/sanjeevan-code"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yazhven GitHub"
                className="h-8 w-8 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-violet-700 hover:border-sky-400 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sanjeeva-moorthy-m-845917379"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yazhven LinkedIn"
                className="h-8 w-8 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-sky-600 hover:border-sky-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@yazhven.com"
                aria-label="Email Yazhven"
                className="h-8 w-8 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:text-violet-700 hover:border-violet-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company & Resources */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Company &amp; Resources
            </p>
            <ul className="space-y-1.5">
              {footerQuickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-xs text-slate-600 hover:text-violet-700 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Services */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Services
            </p>
            <ul className="space-y-1.5">
              {footerServiceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-xs text-slate-600 hover:text-sky-600 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client-Side AI + Legal */}
          <div className="space-y-4">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Client-Side AI
              </p>
              <div className="bg-white p-4 rounded-xl border border-violet-200/80 shadow-xs space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-violet-700">
                  <ShieldCheck className="w-4 h-4 text-sky-500" />
                  <span>Zero Cloud Leakage</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  In-browser WebLLM runs locally via WebGPU. Your prompts never leave your device.
                </p>
                <Link
                  to="/assistant"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-violet-700 hover:underline pt-1"
                >
                  <span>Launch Assistant</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Portal &amp; Legal
              </p>
              <ul className="space-y-1">
                {footerLegalLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="text-xs text-slate-600 hover:text-violet-700 transition-colors"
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
        <div className="border-t border-slate-200 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Yazhven Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Tamil Nadu, India</span>
            <span>•</span>
            <a href="mailto:contact@yazhven.com" className="hover:text-violet-700">
              contact@yazhven.com
            </a>
            <span>•</span>
            <Link to="/privacy-policy" className="hover:text-sky-600">
              Privacy
            </Link>
            <span>•</span>
            <Link to="/terms-and-conditions" className="hover:text-violet-700">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
