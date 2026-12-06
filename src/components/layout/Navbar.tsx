import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { mainNavLinks, secondaryNavGroups } from '../../data/navigation';

/**
 * Geometric Yazhven Y monogram rendered in champagne gold (no purple).
 */
const YazhvenGoldMark: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="27"
    viewBox="0 0 48 46"
    fill="none"
    aria-hidden="true"
    className="h-7 w-7 sm:h-[29px] sm:w-[29px] shrink-0 transition-transform duration-200 group-hover:scale-105"
  >
    <defs>
      <linearGradient id="yazhven-gold-mark" x1="0" y1="0" x2="48" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3D89B" />
        <stop offset="100%" stopColor="#D9A94F" />
      </linearGradient>
    </defs>
    <path
      fill="url(#yazhven-gold-mark)"
      d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"
    />
  </svg>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'explore' | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isHomePage = location.pathname === '/';
  const isHeroGlass = isHomePage && !isScrolled;

  return (
    <header
      className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] max-w-6xl"
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div
        className={`flex items-center justify-between rounded-full px-4 sm:px-5 h-14 sm:h-[60px] transition-all duration-300 border backdrop-blur-[16px] backdrop-saturate-[140%] ${
          isHeroGlass
            ? 'bg-white/[0.05] border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(4,6,10,0.28)]'
            : 'bg-[#07080d]/90 border-white/[0.10] shadow-[0_12px_36px_rgba(4,6,10,0.42)]'
        }`}
      >
        {/* Gold-tinted Transparent Logo Mark + Warm Wordmark */}
        <Link
          to="/"
          aria-label="Yazhven Technologies Home"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] rounded-full py-1 pr-2"
        >
          <YazhvenGoldMark />
          <div className="flex flex-col leading-none">
            <span className="font-hero text-base sm:text-[17px] font-semibold tracking-tight text-[#F5F1E8]">
              Yazhven
            </span>
            <span className="mt-0.5 text-[9px] font-mono font-medium tracking-[0.26em] uppercase text-[rgba(245,241,232,0.68)]">
              Technologies
            </span>
          </div>
        </Link>

        {/* Desktop Links (14px, weight 500, warm white/70 -> #F5F1E8 with gold hover underline) */}
        <nav className="hidden lg:flex items-center gap-6">
          {mainNavLinks.map((link) => {
            const isActive =
              location.pathname === link.href ||
              (link.href === '/services' && location.pathname.startsWith('/services/'));

            if (link.href === '/services') {
              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown('services')}
                >
                  <Link
                    to={link.href}
                    aria-expanded={openDropdown === 'services'}
                    className={`group relative inline-flex items-center gap-1 py-1 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] rounded ${
                      isActive ? 'text-[#F5F1E8]' : 'text-[#F5F1E8]/70 hover:text-[#F5F1E8]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    <span
                      className={`pointer-events-none absolute -bottom-0.5 left-0 right-0 h-px bg-[#E8C27A] origin-left transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </Link>

                  {openDropdown === 'services' && (
                    <div className="absolute left-0 top-full pt-3 w-64">
                      <div className="rounded-2xl border border-white/[0.10] bg-[#0a0b12]/95 p-2 shadow-2xl backdrop-blur-2xl space-y-0.5">
                        {secondaryNavGroups.services.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            className="block rounded-lg px-3 py-2 text-xs font-medium text-[#F5F1E8]/75 hover:bg-white/[0.07] hover:text-[#E8C27A] transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                to={link.href}
                className={`group relative py-1 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] rounded ${
                  isActive ? 'text-[#F5F1E8]' : 'text-[#F5F1E8]/70 hover:text-[#F5F1E8]'
                }`}
              >
                <span>{link.name}</span>
                <span
                  className={`pointer-events-none absolute -bottom-0.5 left-0 right-0 h-px bg-[#E8C27A] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}

          {/* Explore Dropdown */}
          <div className="relative" onMouseEnter={() => setOpenDropdown('explore')}>
            <button
              type="button"
              aria-expanded={openDropdown === 'explore'}
              onClick={() => setOpenDropdown((prev) => (prev === 'explore' ? null : 'explore'))}
              className="group relative inline-flex items-center gap-1 py-1 text-[14px] font-medium text-[#F5F1E8]/70 hover:text-[#F5F1E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A] rounded"
            >
              <span>Explore</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              <span className="pointer-events-none absolute -bottom-0.5 left-0 right-0 h-px bg-[#E8C27A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
            </button>

            {openDropdown === 'explore' && (
              <div className="absolute right-0 top-full pt-3 w-[380px]">
                <div className="rounded-2xl border border-white/[0.10] bg-[#0a0b12]/95 p-4 shadow-2xl backdrop-blur-2xl grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="px-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#E8C27A]">
                      Company
                    </p>
                    {secondaryNavGroups.company.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="block rounded-lg px-2 py-1.5 text-xs font-medium text-[#F5F1E8]/75 hover:bg-white/[0.07] hover:text-[#E8C27A] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <p className="px-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-[rgba(245,241,232,0.6)]">
                      Resources
                    </p>
                    {secondaryNavGroups.resources.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        className="block rounded-lg px-2 py-1.5 text-xs font-medium text-[#F5F1E8]/75 hover:bg-white/[0.07] hover:text-[#E8C27A] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Primary Champagne Gold Pill CTA */}
        <div className="hidden sm:flex items-center">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#E8C27A] px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#1a1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-200 hover:bg-[#edd092] hover:shadow-[0_0_22px_rgba(232,194,122,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Glass Drawer Toggle */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
            className="p-2 rounded-full border border-white/[0.10] bg-white/[0.05] text-[#F5F1E8] hover:bg-white/[0.1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Liquid-Glass Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-2.5 rounded-2xl border border-white/[0.10] bg-[#07080d]/95 p-4 max-h-[78vh] overflow-y-auto shadow-2xl backdrop-blur-2xl">
          <div className="flex flex-col space-y-1">
            {mainNavLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.08] text-[#F5F1E8]'
                      : 'text-[#F5F1E8]/75 hover:bg-white/[0.06] hover:text-[#F5F1E8]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#E8C27A]" />}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/[0.10] grid grid-cols-2 gap-1">
              {[...secondaryNavGroups.company, ...secondaryNavGroups.resources].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="px-3 py-1.5 rounded-lg text-xs text-[rgba(245,241,232,0.68)] hover:bg-white/[0.06] hover:text-[#E8C27A]"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="pt-3">
              <Link
                to="/contact"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#E8C27A] py-2.5 text-sm font-semibold text-[#1a1305] hover:bg-[#edd092]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
