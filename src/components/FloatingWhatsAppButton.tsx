import React from 'react';
import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppDirectLink,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/momoTours';
import { Language, MomoTour } from '../types/tour';

interface FloatingWhatsAppButtonProps {
  lang: Language;
  activeTour?: MomoTour | null;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  lang,
  activeTour = null,
}) => {
  const message = activeTour
    ? lang === 'fr'
      ? `Bonjour Momo Morocco Tours, je souhaite réserver ou avoir des informations sur : ${activeTour.title.fr} (à partir de ${activeTour.pricing.amountEur} € ${activeTour.pricing.unit.fr}).`
      : `Hello Momo Morocco Tours, I would like to book or inquire about: ${activeTour.title.en} (from €${activeTour.pricing.amountEur} ${activeTour.pricing.unit.en}).`
    : lang === 'fr'
    ? 'Bonjour Momo Morocco Tours, je souhaite réserver une excursion au Maroc.'
    : 'Hello Momo Morocco Tours, I would like to inquire about booking a tour in Morocco.';

  const href = buildWhatsAppDirectLink(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        lang === 'fr'
          ? `Contacter Momo Morocco Tours sur WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`
          : `Chat with Momo Morocco Tours on WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`
      }
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center gap-2 h-13 w-13 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-emerald-700 text-white shadow-lg shadow-emerald-950/20 hover:bg-emerald-800 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-6 h-6 sm:w-5 sm:h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        {lang === 'fr' ? 'WhatsApp' : 'WhatsApp'}
      </span>
    </a>
  );
};
