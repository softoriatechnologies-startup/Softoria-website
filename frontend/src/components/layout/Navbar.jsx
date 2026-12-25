import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Phone, Mail, MessageSquare } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/companyConfig';
import Button from '../common/Button';

export default function Navbar({ onStartProject }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Technologies', path: '/technologies' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl sm:rounded-full transition-all duration-300 border ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_12px_36px_-10px_rgba(11,11,11,0.14)] border-gray-200/90 px-4 sm:px-6 py-2.5'
            : 'bg-white/85 backdrop-blur-lg shadow-[0_8px_28px_-12px_rgba(11,11,11,0.10)] border-gray-200/70 px-4 sm:px-6 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-softoria-gold rounded-full pr-2 group select-none shrink-0"
            aria-label={`${COMPANY_CONFIG.name} Homepage`}
          >
            <img
              src={COMPANY_CONFIG.logos.emblem}
              alt={COMPANY_CONFIG.logos.alt}
              className="h-9 sm:h-10 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none"
            />
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-extrabold text-base sm:text-lg tracking-wider text-softoria-black uppercase font-sans">
                Softoria
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-softoria-gold font-bold uppercase -mt-1">
                Technologies
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 bg-gray-100/70 p-1 rounded-full border border-gray-200/60 shrink-0"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-softoria-gold ${
                    active
                      ? 'bg-softoria-black text-white font-semibold shadow-xs'
                      : 'text-softoria-greyDark hover:text-softoria-black hover:bg-white/80'
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button
              variant="primary"
              size="md"
              onClick={onStartProject}
              icon={ArrowRight}
              iconPosition="right"
              className="shadow-gold-sm hover:shadow-gold-md whitespace-nowrap"
            >
              Start a Project
            </Button>
          </div>

          {/* Mobile / Tablet Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-softoria-black hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-softoria-gold transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-gray-200/90 shadow-2xl overflow-hidden animate-fade-up">
          <div className="px-4 pt-3 pb-5 space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? 'bg-softoria-black text-white font-semibold'
                      : 'text-softoria-greyDark hover:bg-gray-50 hover:text-softoria-black'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Mobile Drawer CTA */}
            <div className="pt-4 border-t border-gray-100 mt-4 space-y-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onStartProject) onStartProject();
                }}
                className="w-full justify-center shadow-gold-sm"
                icon={ArrowRight}
              >
                Start a Project
              </Button>

              {/* Mobile Quick-Contact Links */}
              <div className="p-3 rounded-xl bg-gray-50/90 border border-gray-100 space-y-2 text-xs">
                <div className="text-[10px] font-bold uppercase tracking-wider text-softoria-greyLight">
                  Direct Inquiries
                </div>
                <div className="flex items-center gap-2 font-medium text-softoria-black">
                  <Phone className="w-3.5 h-3.5 text-softoria-gold shrink-0" />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <a
                      href={`tel:${COMPANY_CONFIG.contact.phone1Tel}`}
                      className="hover:text-softoria-gold transition-colors font-semibold"
                    >
                      {COMPANY_CONFIG.contact.phone1}
                    </a>
                    <span className="text-gray-400 font-normal">/</span>
                    <a
                      href={`tel:${COMPANY_CONFIG.contact.phone2Tel}`}
                      className="hover:text-softoria-gold transition-colors font-semibold"
                    >
                      {COMPANY_CONFIG.contact.phone2}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-medium text-softoria-black">
                  <MessageSquare className="w-3.5 h-3.5 text-softoria-gold shrink-0" />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <a
                      href={COMPANY_CONFIG.contact.whatsapp1Url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-softoria-gold transition-colors font-semibold"
                      aria-label={`Chat on WhatsApp at ${COMPANY_CONFIG.contact.whatsapp1}`}
                    >
                      {COMPANY_CONFIG.contact.whatsapp1}
                    </a>
                    <span className="text-gray-400 font-normal">/</span>
                    <a
                      href={COMPANY_CONFIG.contact.whatsapp2Url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-softoria-gold transition-colors font-semibold"
                      aria-label={`Chat on WhatsApp at ${COMPANY_CONFIG.contact.whatsapp2}`}
                    >
                      {COMPANY_CONFIG.contact.whatsapp2}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-medium text-softoria-black">
                  <Mail className="w-3.5 h-3.5 text-softoria-gold shrink-0" />
                  <a
                    href={`mailto:${COMPANY_CONFIG.contact.email}`}
                    className="hover:text-softoria-gold transition-colors truncate font-semibold"
                  >
                    {COMPANY_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

