import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onTalkClick: () => void;
}

export function Navbar({ activeSection, onTalkClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close drawer on Escape key or desktop resize
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Lock background scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileTalk = () => {
    setMobileMenuOpen(false);
    onTalkClick();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[#0a0a0a]/90 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.92)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10">
        {/* Brand Identity */}
        <a
          href="#home"
          className="font-display inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold tracking-tight text-white sm:text-lg"
        >
          <span>{PROFILE.brandName}</span>
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#d9823b] shadow-[0_0_8px_rgba(217,130,59,0.55)]"
            aria-hidden="true"
          />
        </a>

        {/* Desktop Centered Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex lg:items-center lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#d9823b] to-[#f0a35e]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={onTalkClick}
            className="shadow-pill hover:shadow-cta-warm hidden min-h-[40px] items-center gap-2 rounded-full bg-[#151519] px-5 py-2 text-xs font-medium tracking-wide text-white transition-all duration-200 hover:bg-[#d9823b] hover:text-white lg:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {/* Compact mobile CTA for quick conversion above the fold */}
          <a
            href="#contact"
            onClick={onTalkClick}
            className="shadow-pill inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#151519] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1e1e24] lg:hidden"
          >
            <span>Let&apos;s Talk</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="shadow-pill inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#151519] text-neutral-200 transition-colors hover:bg-[#1f1f25] hover:text-white lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 bottom-0 z-30 flex flex-col justify-between bg-[#0a0a0a]/98 px-5 py-6 shadow-[0_24px_60px_rgba(0,0,0,0.98)] backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link, index) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`shadow-pill flex min-h-[52px] items-center justify-between rounded-xl bg-[#121216] px-4 py-3 text-lg font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`text-xs font-mono ${isActive ? 'text-[#d9823b]' : 'text-neutral-500'}`}>
                      0{index + 1}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 ${isActive ? 'text-[#f0a35e]' : 'text-neutral-600'}`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="space-y-4 pt-5">
            <p className="text-xs text-neutral-400">
              {PROFILE.availability} · {PROFILE.location}
            </p>
            <a
              href="#contact"
              onClick={handleMobileTalk}
              className="shadow-cta-warm flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#d9823b] px-6 py-3 text-sm font-semibold text-white transition-transform hover:bg-[#f0a35e] hover:text-black active:scale-[0.99]"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
