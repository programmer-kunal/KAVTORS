import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Apps', path: '/apps' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isLinkActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200/80 shadow-[0_1px_2px_rgba(16,30,59,0.04)] text-[#101E3B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 group transition-opacity duration-200 hover:opacity-95"
          >
            <img
              src="/assets/brand/KAVTORS_Mark.png"
              alt="KAVTORS Logo"
              className="h-[34px] sm:h-[36px] w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.01]"
            />
            <div className="flex flex-col justify-center">
              <span className="font-display text-[19px] sm:text-[20px] font-bold leading-none tracking-[0.06em] uppercase text-[#071A3B]">
                KAVTORS
              </span>
              <span className="mt-1 leading-none font-medium text-[9px] sm:text-[9.5px] tracking-[0.22em] uppercase whitespace-nowrap text-[#5B6B87]">
                PEOPLE DRIVEN
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#F0F6FF] text-[#0755E8] font-semibold'
                      : 'text-[#101E3B] font-medium hover:bg-slate-100/80'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              to="/apps"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0755E8] hover:bg-[#0648C7] text-white transition-all duration-200"
            >
              <span>Explore Apps</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2.5 rounded-lg text-[#101E3B] hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 pt-4 pb-8 space-y-3 shadow-2xl text-[#101E3B]">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive = isLinkActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-3 rounded-lg text-base transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#F0F6FF] text-[#0755E8] font-semibold'
                      : 'text-[#101E3B] font-medium hover:bg-slate-100/80'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <Link
              to="/apps"
              className="group w-full flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold text-white bg-[#0755E8] hover:bg-[#0648C7] transition-all duration-200"
            >
              <span>Explore All Ecosystem Apps</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
