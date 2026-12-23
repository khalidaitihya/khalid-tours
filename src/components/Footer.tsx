import React from 'react';
import {
  BRAND_NAME,
  buildWhatsAppDirectLink,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/momoTours';
import { Language } from '../types/tour';

interface FooterProps {
  lang: Language;
  onNavigateHome: (sectionId?: string) => void;
  onOpenBlog: () => void;
  onOpenAdmin: () => void;
  onToggleLanguage: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigateHome,
  onOpenBlog,
  onOpenAdmin,
  onToggleLanguage,
}) => {
  const whatsappUrl = buildWhatsAppDirectLink(
    lang === 'fr'
      ? 'Bonjour Momo Morocco Tours, j’ai une question sur vos excursions.'
      : 'Hello Momo Morocco Tours, I have a question about your tours.'
  );

  return (
    <footer className="bg-white border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
        <div>
          <p className="font-display text-lg font-semibold text-zinc-950">
            {BRAND_NAME}
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            Marrakech · Sahara Merzouga · Chefchaouen · Essaouira · Ourika · Ouzoud
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-zinc-600">
          <button
            type="button"
            onClick={() => onNavigateHome('experiences')}
            className="hover:text-zinc-950 transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'Tous les 12 Circuits' : 'All 12 Tours'}
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('regions')}
            className="hover:text-zinc-950 transition-colors cursor-pointer"
          >
            Destinations
          </button>
          <button
            type="button"
            onClick={onOpenBlog}
            className="hover:text-zinc-950 transition-colors cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('faq')}
            className="hover:text-zinc-950 transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-700 font-medium transition-colors"
          >
            WhatsApp: {WHATSAPP_NUMBER_DISPLAY}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hover:text-zinc-950 transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'Espace Gérant' : 'Owner Portal'}
          </button>
          <button
            type="button"
            onClick={onToggleLanguage}
            className="hover:text-blue-800 font-medium transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'English' : 'Français'}
          </button>
        </div>

        <p className="text-xs text-zinc-400">
          © {new Date().getFullYear()} {BRAND_NAME}
        </p>
      </div>
    </footer>
  );
};
