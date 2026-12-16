import {ArrowUpRight, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {useScrollProgress} from '../hooks/usePortfolioMotion';

const NAV_LINKS = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'projects', label: 'Projects'},
  {id: 'creative-lab', label: 'Creative Lab'},
  {id: 'skills', label: 'Skills'},
];

const STUDIO_ROOMS = [
  {id: 'home', label: '00 Stage'},
  {id: 'introduction', label: '01 Practice'},
  {id: 'projects', label: '02 Exhibition'},
  {id: 'creative-lab', label: '03 Lab'},
  {id: 'about', label: '04 Builder'},
  {id: 'skills', label: '05 Matrix'},
  {id: 'experience', label: '06 Ledger'},
  {id: 'contact', label: '07 Dialogue'},
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const sections = STUDIO_ROOMS.map((r) => document.getElementById(r.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-38% 0px -52% 0px', threshold: 0},
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#252B26]/65 bg-[#090B0A]/84 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#C5FF4A]"
          style={{transform: `scaleX(${scrollProgress})`}}
        />

        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          {/* Zone 1: Minimal Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-base font-semibold tracking-tight text-[#F4F5F0] whitespace-nowrap shrink-0 transition-colors hover:text-[#C5FF4A]"
          >
            Stephen Ogbaretin
          </a>

          {/* Zone 2: Minimal Typography Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'home' && activeSection === 'introduction');
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`group relative py-1 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#C5FF4A]'
                      : 'text-[#969C95] hover:text-[#F4F5F0]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[1px] w-full origin-left bg-[#C5FF4A] transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Minimal Architectural Contact Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="group hidden sm:inline-flex items-center gap-1.5 border-b border-[#C5FF4A]/70 pb-0.5 font-mono text-xs tracking-[0.14em] text-[#F4F5F0] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#C5FF4A] hover:text-[#C5FF4A]"
            >
              <span>Contact</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#C5FF4A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#252B26] bg-[#090B0A] text-[#F4F5F0] transition-colors hover:border-[#C5FF4A] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu */}
        {menuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="border-t border-[#252B26] bg-[#090B0A] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#252B26]/70">
              {[...NAV_LINKS, {id: 'contact', label: 'Contact'}].map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center justify-between py-2.5 text-sm font-medium tracking-wide uppercase ${
                      isActive ? 'text-[#C5FF4A]' : 'text-[#F4F5F0]'
                    }`}
                  >
                    <span>
                      <span className="mr-3 font-mono text-xs text-[#969C95]">
                        0{idx}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#969C95]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Subtle Desktop Studio Room Index Rail (fixed right margin on xl+) */}
      <aside
        aria-label="Studio room index"
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {STUDIO_ROOMS.map((room) => {
          const isCurrent = activeSection === room.id;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => handleNavClick(room.id)}
              aria-label={`Jump to ${room.label}`}
              className="group flex items-center gap-2 py-0.5 text-right"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.16em] uppercase transition-opacity duration-200 ${
                  isCurrent
                    ? 'text-[#C5FF4A] opacity-100'
                    : 'text-[#969C95] opacity-0 group-hover:opacity-100'
                }`}
              >
                {room.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-200 ${
                  isCurrent
                    ? 'w-5 bg-[#C5FF4A]'
                    : 'w-2 bg-[#252B26] group-hover:w-4 group-hover:bg-[#969C95]'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
