import { FaqItem, ReviewItem } from '../types/tour';

export const TOUR_REVIEWS: ReviewItem[] = [
  {
    id: 1,
    reviewerName: 'Sophie & Thomas L.',
    country: { en: 'Lyon, France', fr: 'Lyon, France' },
    rating: 5,
    dateLabel: { en: 'February 2026', fr: 'Février 2026' },
    tourId: 12,
    quote: {
      en: 'Our 3-day Sahara expedition from Marrakech to Merzouga ran smoothly from start to finish. Clean minibus, memorable sunset camel ride, and warm Berber hospitality in the dunes.',
      fr: 'Notre circuit 3 jours de Marrakech à Merzouga était parfaitement organisé. Minibus confortable, coucher de soleil magique dans les dunes et accueil chaleureux au bivouac.',
    },
  },
  {
    id: 2,
    reviewerName: 'Daniel K.',
    country: { en: 'London, UK', fr: 'Londres, Royaume-Uni' },
    rating: 5,
    dateLabel: { en: 'March 2026', fr: 'Mars 2026' },
    tourId: 11,
    quote: {
      en: 'Booked the Agafay Desert sunset camel and dinner trip via WhatsApp in two minutes. Pickup was right on time outside our Medina riad gate, and the evening music by the fire was unforgettable.',
      fr: 'Réservation de l’excursion à Agafay faite sur WhatsApp en deux minutes. Prise en charge ponctuelle devant notre riad et soirée dîner berbère autour du feu inoubliable.',
    },
  },
  {
    id: 3,
    reviewerName: 'Claire M.',
    country: { en: 'Brussels, Belgium', fr: 'Bruxelles, Belgique' },
    rating: 5,
    dateLabel: { en: 'January 2026', fr: 'Janvier 2026' },
    tourId: 2,
    quote: {
      en: 'Floating silently over the palm groves at sunrise facing the snow-covered Atlas Mountains was the highlight of our stay. Fresh msemen and mint tea in the desert tent afterward were lovely.',
      fr: 'Le vol en montgolfière au lever du soleil face aux sommets enneigés de l’Atlas reste notre plus beau souvenir à Marrakech, suivi d’un délicieux petit-déjeuner berbère.',
    },
  },
  {
    id: 4,
    reviewerName: 'Marco & Elena R.',
    country: { en: 'Milan, Italy', fr: 'Milan, Italie' },
    rating: 5,
    dateLabel: { en: 'February 2026', fr: 'Février 2026' },
    tourId: 4,
    quote: {
      en: 'Ouzoud Waterfalls exceeded expectations. Our local guide knew the quietest cliff viewpoints and timed our boat ride right beneath the mist before the terraces filled up.',
      fr: 'Les cascades d’Ouzoud étaient spectaculaires. Notre guide local connaissait les meilleurs points de vue et nous a fait faire la barque au pied des chutes avant l’affluence.',
    },
  },
  {
    id: 5,
    reviewerName: 'Amine & Nadia B.',
    country: { en: 'Paris, France', fr: 'Paris, France' },
    rating: 5,
    dateLabel: { en: 'March 2026', fr: 'Mars 2026' },
    tourId: 1,
    quote: {
      en: 'Used Momo’s 24/7 private Mercedes van for both a midnight Marrakech airport arrival and an evening riad pickup. Polite driver, spotless vehicle, and zero stress.',
      fr: 'Nous avons réservé le van privé pour notre arrivée de nuit à l’aéroport de Marrakech et nos déplacements : chauffeur ponctuel, voiture impeccable et aucun stress.',
    },
  },
  {
    id: 6,
    reviewerName: 'Hannah W.',
    country: { en: 'Amsterdam, Netherlands', fr: 'Amsterdam, Pays-Bas' },
    rating: 5,
    dateLabel: { en: 'January 2026', fr: 'Janvier 2026' },
    tourId: 7,
    quote: {
      en: 'The Ourika Valley day trip felt so refreshing after three busy days in Marrakech. Great riverfront tagine lunch and friendly stops at an argan cooperative on the way up.',
      fr: 'L’escapade dans la vallée de l’Ourika était idéale pour respirer le grand air de l’Atlas. Super tajine au bord de la rivière et visite authentique d’une coopérative d’argan.',
    },
  },
];

export const MOROCCO_FAQS: FaqItem[] = [
  {
    id: 'whatsapp-booking',
    question: {
      en: 'How does booking via WhatsApp work?',
      fr: 'Comment fonctionne la réservation sur WhatsApp ?',
    },
    answer: {
      en: 'Pick your preferred tour, choose your date and number of travelers, and tap Book Now on WhatsApp. A pre-filled message opens directly with Momo (+212 714 974 093) so we confirm availability, pickup point, and exact final pricing personally in English or French.',
      fr: 'Choisissez votre excursion, votre date et le nombre de participants puis cliquez sur Réserver sur WhatsApp. Un message pré-rempli s’ouvre directement avec Momo (+212 714 974 093) pour confirmer la disponibilité, le lieu de prise en charge et le tarif final.',
    },
  },
  {
    id: 'riad-pickup',
    question: {
      en: 'Do you pick up from hotels and riads inside Marrakech Medina?',
      fr: 'La prise en charge est-elle incluse depuis les hôtels et riads de Marrakech ?',
    },
    answer: {
      en: 'Yes. All Marrakech excursions and airport transfers include door-to-door pickup. Because cars cannot enter narrow Medina alleys, our driver picks you up at the closest vehicle access gate to your riad and coordinates the exact meeting spot with your host or via WhatsApp.',
      fr: 'Oui. Toutes les excursions et transferts incluent la prise en charge à Marrakech. Lorsque votre riad se situe dans une ruelle piétonne de la Médina, le chauffeur vous retrouve au point d’accès voiture le plus proche en coordination avec vous sur WhatsApp.',
    },
  },
  {
    id: 'pricing-currency',
    question: {
      en: 'Are the listed EUR prices per person or per private group?',
      fr: 'Les tarifs indiqués en euros sont-ils par personne ou pour un tour privé ?',
    },
    answer: {
      en: 'Starting rates shown in EUR (€) indicate shared small-group day-trip or standard per-person prices (or per-transfer for private airport cars). Private vehicle upgrades, luxury desert camps, and multi-day routes are quoted transparently on WhatsApp based on your group size—no hidden fees.',
      fr: 'Les tarifs de départ affichés en euros (€) correspondent aux formules standard par personne (ou par transfert pour la voiture privée aéroport). Les options privatives, bivouacs supérieurs ou circuits sur mesure sont chiffrés en toute transparence sur WhatsApp selon votre groupe.',
    },
  },
  {
    id: 'cancellation',
    question: {
      en: 'Can I change my travel date or cancel if plans shift?',
      fr: 'Puis-je modifier ma date ou annuler en cas d’imprévu ?',
    },
    answer: {
      en: 'Yes. Most day excursions and private transfers offer flexible date changes or free cancellation up to 24 hours before pickup. For hot air balloon flights or multi-day Sahara tours, simply message us on WhatsApp as early as possible so we coordinate with local operators.',
      fr: 'Oui. La majorité des excursions à la journée et transferts privés sont modifiables ou annulables gratuitement jusqu’à 24 heures avant le départ. Pour la montgolfière ou le circuit Sahara 3 jours, prévenez-nous simplement dès que possible sur WhatsApp.',
    },
  },
  {
    id: 'agafay-vs-sahara',
    question: {
      en: 'Should I choose the Agafay Desert Trip or the 3-Day Sahara Tour?',
      fr: 'Vaut-il mieux choisir le désert d’Agafay ou le circuit Sahara 3 jours à Merzouga ?',
    },
    answer: {
      en: 'Choose Agafay Desert if you are short on time: it is a rocky desert 40 minutes from Marrakech ideal for a pool day pass, sunset camel ride, quad, and starlit dinner returning the same night. Choose Merzouga (3 Days / 2 Nights) if you want towering golden Erg Chebbi sand dunes and an overnight desert camp.',
      fr: 'Choisissez Agafay si vous manquez de temps : ce désert minéral à 40 minutes de Marrakech permet piscine, dromadaire, quad et dîner sous les étoiles avec retour le soir même. Optez pour Merzouga (3 Jours / 2 Nuits) pour découvrir les grandes dunes de sable doré de l’Erg Chebbi et dormir en bivouac.',
    },
  },
  {
    id: 'custom-itinerary',
    question: {
      en: 'Can I combine Chefchaouen, Sahara, and Marrakech Airport transfers?',
      fr: 'Peut-on combiner Chefchaouen, le Sahara et les transferts aéroport ?',
    },
    answer: {
      en: 'Yes. We organize custom private routes connecting Marrakech, Merzouga, Fes, Chefchaouen, Essaouira, and Casablanca. Send your arrival and departure dates on WhatsApp and we will design a seamless schedule.',
      fr: 'Tout à fait. Nous organisons des itinéraires privés sur mesure reliant Marrakech, Merzouga, Fès, Chefchaouen, Essaouira et Casablanca. Envoyez-nous vos dates d’arrivée et de départ sur WhatsApp pour recevoir une proposition adaptée.',
    },
  },
];
