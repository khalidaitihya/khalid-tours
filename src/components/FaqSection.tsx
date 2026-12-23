import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { buildWhatsAppDirectLink, WHATSAPP_NUMBER_DISPLAY } from '../data/momoTours';
import { MOROCCO_FAQS } from '../data/reviewsAndFaq';
import { Language } from '../types/tour';

interface FaqSectionProps {
  lang: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const [openId, setOpenId] = useState<string>(MOROCCO_FAQS[0].id);

  const whatsappQuestionUrl = buildWhatsAppDirectLink(
    lang === 'fr'
      ? 'Bonjour Momo Morocco Tours, j’ai une question avant de réserver mon excursion au Maroc.'
      : 'Hello Momo Morocco Tours, I have a quick question before booking my tour in Morocco.'
  );

  return (
    <section
      id="faq"
      className="bg-white border-t border-zinc-200 py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium text-blue-800">
              {lang === 'fr' ? 'Questions Fréquentes' : 'Frequently Asked Questions'}
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
              {lang === 'fr'
                ? 'Tout savoir avant de réserver votre excursion'
                : 'Answers Before You Book in Morocco'}
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {lang === 'fr'
                ? 'Prise en charge aux riads, tarifs en euros, modifications gratuites ou choix entre Agafay et Merzouga.'
                : 'Riad pickups in Marrakech, transparent EUR starting pricing, flexible date changes, and custom WhatsApp planning.'}
            </p>

            <a
              href={whatsappQuestionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'fr'
                  ? `Poser une question (${WHATSAPP_NUMBER_DISPLAY})`
                  : `Ask Momo on WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
              </span>
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {MOROCCO_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded"
                  >
                    <span className="text-base font-semibold text-zinc-950">
                      {item.question[lang]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-800' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-sm text-zinc-600 leading-relaxed mt-2.5 pr-6">
                      {item.answer[lang]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
