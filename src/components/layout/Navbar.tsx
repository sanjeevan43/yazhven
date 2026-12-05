import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { mainNavLinks, secondaryNavGroups } from '../../data/navigation';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'explore' | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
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
  const isTransparent = isHomePage && !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#0F172A]/85 via-[#0F172A]/35 to-transparent border-b border-transparent text-white'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs text-slate-900'
      }`}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Company Name */}
          <Link
            to="/"
            className="flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg py-1"
            aria-label="Yazhven Technologies"
          >
            <div className="relative h-11 sm:h-12 px-2.5 py-1 rounded-lg border border-violet-200/80 bg-white flex items-center justify-center overflow-hidden shadow-[0_4px_20px_rgba(56,189,248,0.18)] transition-all duration-200 group-hover:scale-[1.03] group-hover:border-sky-400 group-hover:shadow-[0_6px_26px_rgba(124,58,237,0.28)]">
              <img
                src="/logo/yazhven-logo-sm.webp"
                alt="Yazhven Logo"
                width={57}
                height={38}
                decoding="async"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-none transition-colors ${
                  isTransparent
                    ? 'text-white group-hover:text-[#38BDF8]'
                    : 'text-slate-900 group-hover:text-[#7C3AED]'
                }`}
              >
                Yazhven
              </span>
              <span
                className={`mt-1 text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.28em] uppercase ${
                  isTransparent ? 'text-[#38BDF8]' : 'text-[#0EA5E9]'
                }`}
              >
                Technologies
              </span>
            </div>
          </Link>

          {/* Clean Horizontal Navigation + Services & Explore Menus */}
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
                      className={`inline-flex items-center gap-1 text-sm font-medium transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                        isTransparent
                          ? isActive
                            ? 'text-white font-semibold'
                            : 'text-slate-200 hover:text-white'
                          : isActive
                          ? 'text-violet-700 font-semibold'
                          : 'text-slate-700 hover:text-violet-700'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#7C3AED]" />
                      )}
                    </Link>

                    {openDropdown === 'services' && (
                      <div className="absolute left-0 top-full pt-2 w-64">
                        <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl space-y-0.5">
                          {secondaryNavGroups.services.map((item) => (
                            <Link
                              key={item.href}
                              to={item.href}
                              className="block rounded-md px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-violet-700 transition-colors"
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
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isTransparent
                      ? isActive
                        ? 'text-white font-semibold'
                        : 'text-slate-200 hover:text-white'
                      : isActive
                      ? 'text-violet-700 font-semibold'
                      : 'text-slate-700 hover:text-violet-700'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] to-[#7C3AED]" />
                  )}
                </Link>
              );
            })}

            {/* Explore All Company & Resource Pages Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('explore')}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'explore'}
                onClick={() => setOpenDropdown((prev) => (prev === 'explore' ? null : 'explore'))}
                className={`inline-flex items-center gap-1 text-sm font-medium py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                  isTransparent
                    ? 'text-slate-200 hover:text-white'
                    : 'text-slate-700 hover:text-violet-700'
                }`}
              >
                <span>Explore</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openDropdown === 'explore' && (
                <div className="absolute right-0 top-full pt-2 w-[380px]">
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="px-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#0EA5E9]">
                        Company
                      </p>
                      {secondaryNavGroups.company.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="block rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-violet-700 transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <p className="px-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#7C3AED]">
                        Resources
                      </p>
                      {secondaryNavGroups.resources.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="block rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition-colors"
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

          {/* Single Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              to="/contact"
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Start a Project
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMobileMenuOpen}
              className={`p-2 rounded-md border shadow-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isTransparent
                  ? 'bg-[#0F172A]/80 text-white border-white/20'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Professional Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 max-h-[80vh] overflow-y-auto shadow-xl">
          <div className="flex flex-col space-y-1">
            {mainNavLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-50 text-violet-700 font-semibold'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-2 gap-1">
              {[...secondaryNavGroups.company, ...secondaryNavGroups.resources].map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="px-3 py-1.5 rounded-md text-xs text-slate-600 hover:bg-sky-50 hover:text-violet-700"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="pt-3">
              <Button
                to="/contact"
                variant="primary"
                size="md"
                className="w-full"
              >
                Start a Project
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
