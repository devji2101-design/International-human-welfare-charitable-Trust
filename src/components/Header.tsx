import {useState} from 'react';
import {Menu, X, Globe} from 'lucide-react';
import {TRUST_CORE, TRUST_TEXT, type Lang} from '../data/translations';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  onDonateClick: () => void;
}

export function Header({lang, onToggleLang, onDonateClick}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRUST_TEXT[lang];

  const navLinks = [
    {href: '#about', label: t.nav.about},
    {href: '#programs', label: t.nav.programs},
    {href: '#transparency', label: t.nav.transparency},
    {href: '#contact', label: t.nav.contact},
  ];

  const handleMobileDonate = () => {
    setMobileOpen(false);
    onDonateClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DFD7] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand mark & wordmark */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 text-[#181B18] whitespace-nowrap shrink-0"
        >
          <img
            src={TRUST_CORE.logo}
            alt={t.emblemAlt}
            referrerPolicy="no-referrer"
            className="h-10 w-10 shrink-0 rounded-full object-cover mix-blend-multiply"
          />
          <span className="truncate font-display text-[14px] sm:text-[16px] font-normal tracking-tight max-w-[175px] sm:max-w-[300px] xl:max-w-none">
            {t.name}
          </span>
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Main navigation'}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A4F4A]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#14532D] hover:underline hover:underline-offset-8 decoration-[#14532D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switch + 1 primary CTA action */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'hi' ? 'Switch language to English' : 'भाषा हिंदी में बदलें'}
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#D4D0C7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#181B18] transition-colors hover:border-[#14532D] hover:text-[#14532D] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'English' : 'हिंदी'}</span>
          </button>
          <button
            type="button"
            onClick={onDonateClick}
            className="min-h-[40px] whitespace-nowrap shrink-0 bg-[#14532D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer"
          >
            {t.nav.donate}
          </button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'hi' ? 'Switch language to English' : 'भाषा हिंदी में बदलें'}
            className="inline-flex min-h-[42px] items-center gap-1 border border-[#D4D0C7] bg-[#FFFFFF] px-2.5 text-xs font-medium text-[#181B18] cursor-pointer whitespace-nowrap"
          >
            <Globe className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            <span>{lang === 'hi' ? 'EN' : 'हिं'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.menuClose : t.menuOpen}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E2DFD7] text-[#181B18] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E2DFD7] bg-[#FAF9F6] px-4 py-5 lg:hidden">
          <nav
            aria-label={lang === 'hi' ? 'मोबाइल नेविगेशन' : 'Mobile navigation'}
            className="flex flex-col space-y-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#E2DFD7]/60 text-base font-medium text-[#181B18] transition-colors hover:text-[#14532D]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleMobileDonate}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0E3D20] cursor-pointer"
          >
            {t.nav.donate}
          </button>
        </div>
      )}
    </header>
  );
}
