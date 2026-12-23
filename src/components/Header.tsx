import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_NAME, buildWhatsAppDirectLink } from '../data/momoTours';
import { Language } from '../types/tour';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenBlog: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLanguage,
  onNavigateHome,
  onOpenBlog,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappGeneralUrl = buildWhatsAppDirectLink(
    lang === 'fr'
      ? 'Bonjour Momo Morocco Tours, je souhaite réserver une excursion au Maroc.'
      : 'Hello Momo Morocco Tours, I would like to book a tour in Morocco.'
  );

  const handleSectionLink = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleBlogLink = () => {
    setMobileMenuOpen(false);
    onOpenBlog();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded text-left"
        >
          {BRAND_NAME}
        </button>

        {/* Zone 2: 5 Single-line Navigation Links + Language Switch */}
        <nav
          aria-label={lang === 'fr' ? 'Navigation principale' : 'Primary navigation'}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
        >
          <button
            type="button"
            onClick={() => handleSectionLink('experiences')}
            className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            {lang === 'fr' ? 'Circuits (12)' : 'All 12 Tours'}
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('regions')}
            className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Destinations
          </button>
          <button
            type="button"
            onClick={handleBlogLink}
            className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('partners')}
            className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            {lang === 'fr' ? 'À propos' : 'About'}
          </button>
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
            className="text-zinc-900 hover:text-blue-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
          >
            {lang === 'fr' ? 'English (EN)' : 'Français (FR)'}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={whatsappGeneralUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 sm:px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">
              {lang === 'fr' ? 'Réserver WhatsApp' : 'WhatsApp Booking'}
            </span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-zinc-700 hover:text-zinc-950 rounded-lg border border-zinc-200 min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-1 shadow-sm"
        >
          <button
            type="button"
            onClick={() => handleSectionLink('experiences')}
            className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg cursor-pointer"
          >
            {lang === 'fr' ? 'Circuits (12)' : 'All 12 Tours'}
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('regions')}
            className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg cursor-pointer"
          >
            Destinations
          </button>
          <button
            type="button"
            onClick={handleBlogLink}
            className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('partners')}
            className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg cursor-pointer"
          >
            {lang === 'fr' ? 'À propos' : 'About'}
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('faq')}
            className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 rounded-lg cursor-pointer"
          >
            FAQ
          </button>
          <div className="pt-2 mt-2 border-t border-zinc-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onToggleLanguage();
              }}
              className="flex items-center w-full min-h-[44px] text-left px-3 py-2.5 text-sm font-semibold text-blue-800 hover:bg-zinc-50 rounded-lg cursor-pointer"
            >
              {lang === 'fr' ? 'Switch to English (EN)' : 'Passer en Français (FR)'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
