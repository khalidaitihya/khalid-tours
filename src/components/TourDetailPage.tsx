import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import {
  buildWhatsAppDirectLink,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/momoTours';
import { logWhatsAppInquiry } from '../services/inquiryService';
import { Language, MomoTour } from '../types/tour';
import { SafeImage } from './SafeImage';

interface TourDetailPageProps {
  lang: Language;
  tour: MomoTour;
  relatedTours: MomoTour[];
  onBack: () => void;
  onSelectTour: (tour: MomoTour) => void;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 5);
  return d.toISOString().split('T')[0];
}

export const TourDetailPage: React.FC<TourDetailPageProps> = ({
  lang,
  tour,
  relatedTours,
  onBack,
  onSelectTour,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [travelDate, setTravelDate] = useState(getDefaultDate);
  const [guests, setGuests] = useState(2);
  const [travelType, setTravelType] = useState<'private' | 'small_group'>('private');
  const [travelerName, setTravelerName] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setActivePhotoIndex(0);
    setTravelDate(getDefaultDate());
    setGuests(2);
    setTravelType('private');
    setNotes('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tour.id]);

  const activePhoto = tour.gallery[activePhotoIndex] || tour.primaryImage;
  const minDate = new Date().toISOString().split('T')[0];

  const estimatedTotalEur =
    tour.pricing.priceType === 'per_transfer'
      ? tour.pricing.amountEur
      : tour.pricing.amountEur * guests;

  const formatLabel =
    travelType === 'private'
      ? lang === 'fr'
        ? 'Tour Privé'
        : 'Private Tour'
      : lang === 'fr'
      ? 'Petit Groupe'
      : 'Small Group';

  const whatsappMessage =
    lang === 'fr'
      ? [
          `Bonjour Momo Morocco Tours, je souhaite réserver :`,
          `• Expérience : ${tour.title.fr}`,
          `• Tarif unitaire : à partir de ${tour.pricing.amountEur} € ${tour.pricing.unit.fr}`,
          `• Date souhaitée : ${travelDate}`,
          `• Nombre de voyageurs : ${guests}`,
          `• Formule : ${formatLabel}`,
          `• Total indicatif : à partir de ${estimatedTotalEur} €`,
          travelerName.trim() ? `• Nom : ${travelerName.trim()}` : null,
          pickupLocation.trim()
            ? `• Hôtel / Riad de départ : ${pickupLocation.trim()}`
            : null,
          notes.trim() ? `• Remarques : ${notes.trim()}` : null,
          `• Lien catalogue : ${tour.whatsappCatalogUrl}`,
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `Hello Momo Morocco Tours, I would like to book:`,
          `• Experience: ${tour.title.en}`,
          `• Base Rate: from €${tour.pricing.amountEur} ${tour.pricing.unit.en}`,
          `• Preferred Date: ${travelDate}`,
          `• Travelers: ${guests}`,
          `• Format: ${formatLabel}`,
          `• Estimated Starting Total: from €${estimatedTotalEur}`,
          travelerName.trim() ? `• Name: ${travelerName.trim()}` : null,
          pickupLocation.trim()
            ? `• Hotel / Riad Pickup: ${pickupLocation.trim()}`
            : null,
          notes.trim() ? `• Notes: ${notes.trim()}` : null,
          `• Catalogue Item: ${tour.whatsappCatalogUrl}`,
        ]
          .filter(Boolean)
          .join('\n');

  const directWhatsappHref = buildWhatsAppDirectLink(whatsappMessage);

  const handleTrackWhatsappClick = () => {
    void logWhatsAppInquiry({
      tourId: tour.id,
      tourTitle: tour.title[lang],
      travelDate,
      guests,
      travelType,
      estimatedEur: estimatedTotalEur,
      travelerName,
      pickupLocation,
      notes,
      language: lang,
    });
  };

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb & Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-zinc-200">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'fr' ? 'Retour aux 12 Circuits' : 'Back to All 12 Tours'}
          </span>
        </button>

        <nav
          aria-label="Breadcrumb"
          className="text-xs text-zinc-500 flex items-center flex-wrap gap-1.5 min-w-0 max-w-full"
        >
          <span>{lang === 'fr' ? 'Accueil' : 'Home'}</span>
          <span aria-hidden="true">/</span>
          <span>{tour.city}</span>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-900 font-medium truncate max-w-[200px] sm:max-w-none">
            {tour.title[lang]}
          </span>
        </nav>
      </div>

      {/* Main 2-Column Product Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Real Photo Gallery + Details + Itinerary */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              {tour.city} · {tour.duration[lang]} · {tour.format[lang]}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
              {tour.title[lang]}
            </h1>
            <p className="mt-3 text-base font-semibold text-zinc-950 tabular-nums">
              {lang === 'fr'
                ? `À partir de ${tour.pricing.amountEur} €`
                : `From €${tour.pricing.amountEur}`}{' '}
              <span className="text-sm font-normal text-zinc-500">
                {tour.pricing.unit[lang]} · {tour.pricing.note[lang]}
              </span>
            </p>
          </div>

          {/* Primary Image */}
          <div className="space-y-3">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.alt[lang]}
                fallbackTitle={tour.title[lang]}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {tour.gallery.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                {tour.gallery.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`${lang === 'fr' ? 'Voir photo' : 'View photo'} ${idx + 1}`}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activePhotoIndex
                        ? 'border-blue-800 ring-1 ring-blue-800'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt[lang]}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-zinc-950">
              {lang === 'fr' ? 'Présentation' : 'Experience Overview'}
            </h2>
            <p className="text-base text-zinc-700 leading-relaxed">
              {tour.description[lang]}
            </p>
          </div>

          {/* Meeting Point */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-zinc-500">
                {lang === 'fr' ? 'Lieu de prise en charge' : 'Pickup & Meeting Point'}
              </p>
              <p className="text-sm font-medium text-zinc-950 mt-0.5">
                {tour.meetingPoint[lang]}
              </p>
            </div>
          </div>

          {/* Highlights & Included */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200">
            <div>
              <h2 className="text-base font-semibold text-zinc-950 mb-3">
                {lang === 'fr' ? 'Points Forts' : 'Highlights'}
              </h2>
              <ul className="space-y-2.5">
                {tour.highlights[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700">
                    <Check className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base font-semibold text-zinc-950 mb-3">
                {lang === 'fr' ? 'Ce qui est inclus' : 'What Is Included'}
              </h2>
              <ul className="space-y-2.5">
                {tour.included[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Itinerary */}
          <div className="pt-6 border-t border-zinc-200">
            <h2 className="text-lg font-semibold text-zinc-950 mb-4">
              {lang === 'fr' ? 'Programme & Itinéraire' : 'Itinerary & Schedule'}
            </h2>
            <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {tour.itinerary.map((step) => (
                <div
                  key={step.title.en}
                  className="py-4 flex flex-col sm:flex-row gap-2 sm:gap-6"
                >
                  <span className="text-xs font-semibold text-blue-800 tabular-nums shrink-0 sm:w-24 pt-0.5">
                    {step.time[lang]}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950">
                      {step.title[lang]}
                    </h3>
                    <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                      {step.detail[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky WhatsApp Reservation Module */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-emerald-800 mb-1">
              {lang === 'fr'
                ? 'Réservation Directe · Réponse Rapide'
                : 'Direct WhatsApp Reservation · Fast Confirmation'}
            </p>
            <h2 className="font-display text-2xl font-semibold text-zinc-950">
              {lang === 'fr' ? 'Réserver cette Expérience' : 'Book This Experience'}
            </h2>
            <p className="text-xs text-zinc-500 mt-1">
              {lang === 'fr'
                ? `Envoyez votre demande directement à Momo (${WHATSAPP_NUMBER_DISPLAY})`
                : `Send your custom request directly to Momo (${WHATSAPP_NUMBER_DISPLAY})`}
            </p>
          </div>

          {/* Format Toggle */}
          <div>
            <span className="block text-xs font-semibold text-zinc-700 mb-2">
              {lang === 'fr' ? 'Format Souhaité' : 'Preferred Format'}
            </span>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-zinc-100 rounded-lg">
              <button
                type="button"
                onClick={() => setTravelType('private')}
                className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  travelType === 'private'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {lang === 'fr' ? 'Tour Privé' : 'Private Tour'}
              </button>
              <button
                type="button"
                onClick={() => setTravelType('small_group')}
                className={`min-h-[40px] px-3 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  travelType === 'small_group'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {lang === 'fr' ? 'Petit Groupe' : 'Small Group'}
              </button>
            </div>
          </div>

          {/* Date & Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="wa-date"
                className="block text-xs font-semibold text-zinc-700 mb-1.5"
              >
                {lang === 'fr' ? 'Date Souhaitée' : 'Preferred Date'}
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="wa-date"
                  type="date"
                  min={minDate}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full min-h-[44px] pl-9 pr-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-800"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-zinc-700 mb-1.5">
                {lang === 'fr' ? 'Voyageurs' : 'Travelers'}
              </span>
              <div className="min-h-[44px] flex items-center justify-between bg-white border border-zinc-300 rounded-lg px-1.5 py-1">
                <button
                  type="button"
                  aria-label="Decrease travelers"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-9 h-9 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-950 rounded-md hover:bg-zinc-100 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium text-zinc-950 tabular-nums inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-zinc-500" />
                  {guests}
                </span>
                <button
                  type="button"
                  aria-label="Increase travelers"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  className="w-9 h-9 inline-flex items-center justify-center text-zinc-600 hover:text-zinc-950 rounded-md hover:bg-zinc-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={travelerName}
              onChange={(e) => setTravelerName(e.target.value)}
              placeholder={
                lang === 'fr' ? 'Votre nom complet (optionnel)' : 'Your full name (optional)'
              }
              aria-label="Traveler name"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-800"
            />

            <input
              type="text"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              placeholder={
                lang === 'fr'
                  ? 'Nom de votre Hôtel / Riad ou Aéroport'
                  : 'Hotel / Riad name or Airport'
              }
              aria-label="Pickup location"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-800"
            />

            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                lang === 'fr'
                  ? 'Précisions : horaire, langue du guide, options...'
                  : 'Optional notes: pickup time, guide language, custom requests...'
              }
              aria-label="Additional notes"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-800 resize-none"
            />
          </div>

          {/* Indicative Starting Price Summary */}
          <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-zinc-500">
                {lang === 'fr' ? 'Tarif indicatif dès' : 'Estimated starting rate'}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                {lang === 'fr'
                  ? 'Confirmé selon formule sur WhatsApp'
                  : 'Final quote confirmed on WhatsApp'}
              </p>
            </div>
            <p className="font-display text-2xl font-semibold text-zinc-950 tabular-nums">
              €{estimatedTotalEur}
            </p>
          </div>

          {/* Primary WhatsApp Reservation CTA */}
          <div className="space-y-3 pt-1">
            <a
              href={directWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleTrackWhatsappClick}
              className="w-full min-h-[44px] px-5 py-3.5 text-sm font-semibold text-white bg-emerald-700 rounded-xl hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'fr'
                  ? 'Réserver sur WhatsApp (+212 714 974 093)'
                  : 'Book Now on WhatsApp (+212 714 974 093)'}
              </span>
            </a>

            <a
              href={tour.whatsappCatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 text-xs font-medium text-zinc-800 bg-zinc-100 border border-zinc-200 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-1.5 text-center"
            >
              <span>
                {lang === 'fr'
                  ? 'Voir la fiche officielle dans le Catalogue WhatsApp'
                  : 'Open Official WhatsApp Catalogue Product'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </aside>
      </div>

      {/* Related Tours for Internal SEO Linking & Discovery */}
      <section className="mt-16 pt-12 border-t border-zinc-200">
        <h2 className="font-display text-2xl font-semibold text-zinc-950 mb-6">
          {lang === 'fr'
            ? 'Autres Expériences Recommandées au Maroc'
            : 'More Moroccan Experiences'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedTours.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectTour(item)}
                className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 cursor-pointer"
              >
                <SafeImage
                  src={item.primaryImage.src}
                  alt={item.primaryImage.alt[lang]}
                  fallbackTitle={item.title[lang]}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </button>
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex-1 flex flex-col">
                  <p className="text-xs text-zinc-500 mb-1">
                    {item.city} · {item.duration[lang]}
                  </p>
                  <h3 className="text-base font-semibold text-zinc-950 mb-3">
                    <button
                      type="button"
                      onClick={() => onSelectTour(item)}
                      className="text-left hover:text-blue-800 cursor-pointer"
                    >
                      {item.title[lang]}
                    </button>
                  </h3>
                  <p className="mt-auto text-sm font-semibold text-zinc-950 tabular-nums">
                    {lang === 'fr'
                      ? `À partir de ${item.pricing.amountEur} €`
                      : `From €${item.pricing.amountEur}`}{' '}
                    <span className="text-xs font-normal text-zinc-500">
                      {item.pricing.unit[lang]}
                    </span>
                  </p>
                </div>
                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectTour(item)}
                    className="min-h-[36px] text-xs font-semibold text-blue-800 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {lang === 'fr' ? 'Découvrir →' : 'View Tour →'}
                  </button>
                  <a
                    href={buildWhatsAppDirectLink(
                      lang === 'fr'
                        ? `Bonjour Momo Morocco Tours, je souhaite réserver : ${item.title.fr}\n• Tarif : à partir de ${item.pricing.amountEur} € ${item.pricing.unit.fr}\n• Durée : ${item.duration.fr}\n• Catalogue : ${item.whatsappCatalogUrl}`
                        : `Hello Momo Morocco Tours, I would like to book / inquire about: ${item.title.en}\n• Price: from €${item.pricing.amountEur} ${item.pricing.unit.en}\n• Duration: ${item.duration.en}\n• Catalogue: ${item.whatsappCatalogUrl}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-700 hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'fr' ? 'WhatsApp' : 'WhatsApp'}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
};
