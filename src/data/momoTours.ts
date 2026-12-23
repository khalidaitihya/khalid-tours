import { Language, MomoTour } from '../types/tour';

export const WHATSAPP_NUMBER_RAW = '212714974093';
export const WHATSAPP_NUMBER_DISPLAY = '+212 714 974 093';
export const BRAND_NAME = 'Momo Morocco Tours';
export const SITE_BASE_URL = 'https://momomoroccotours.com';

export function buildWhatsAppDirectLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export const MOMO_TOURS: MomoTour[] = [
  {
    id: 1,
    slug: {
      en: 'private-car-driver-marrakech',
      fr: 'voiture-privee-chauffeur-marrakech',
    },
    whatsappCatalogUrl: 'https://wa.me/p/30638894809032647/212714974093',
    category: 'transport_wellness',
    city: 'Marrakech',
    duration: { en: '24/7 On-Demand', fr: '24h/24 et 7j/7' },
    format: { en: 'Private Vehicle & Driver', fr: 'Véhicule Privé & Chauffeur' },
    pricing: {
      amountEur: 18,
      priceType: 'per_transfer',
      unit: { en: 'per transfer', fr: 'par transfert' },
      note: {
        en: 'RAK Airport sedan (1–3 pax) · Vans & intercity quoted on WhatsApp',
        fr: 'Berline aéroport (1–3 pers.) · Vans & trajets sur devis WhatsApp',
      },
    },
    title: {
      en: '24/7 Private Car with Driver in Marrakech',
      fr: 'Voiture Privée avec Chauffeur 24h/24 à Marrakech',
    },
    summary: {
      en: 'Reliable air-conditioned private transfers for Marrakech airport, riads, intercity journeys, and custom day routes at any hour.',
      fr: 'Transferts privés climatisés 24h/24 pour l’aéroport de Marrakech, les riads, les trajets interurbains et vos circuits sur mesure.',
    },
    description: {
      en: 'Travel comfortably across Marrakech and throughout Morocco with a dedicated licensed chauffeur available day and night. Ideal for Marrakech Menara Airport pickups, evening restaurant transfers, business travel, or custom multi-city transfers to Essaouira, Casablanca, Agadir, and Ouarzazate.',
      fr: 'Déplacez-vous sereinement à Marrakech et partout au Maroc avec un chauffeur professionnel dédié disponible jour et nuit. Idéal pour les transferts aéroport Marrakech-Ménara, vos soirées au restaurant ou vos trajets privés vers Essaouira, Casablanca, Agadir et Ouarzazate.',
    },
    meetingPoint: {
      en: 'Marrakech Menara Airport (RAK), Hotel, or Riad Gate',
      fr: 'Aéroport Marrakech-Ménara (RAK), Hôtel ou Riad',
    },
    highlights: {
      en: [
        '24/7 punctual pickup with live flight tracking at Marrakech Airport',
        'Modern air-conditioned SUV, sedan, or Mercedes minivan',
        'Multilingual local Moroccan driver (English, French, Arabic)',
        'Flexible city-to-city transfers and custom sightseeing stops',
      ],
      fr: [
        'Prise en charge ponctuelle 24h/24 avec suivi de vol à l’aéroport',
        'Véhicule moderne climatisé : berline, SUV ou van Mercedes',
        'Chauffeur local multilingue (français, anglais, arabe)',
        'Trajets interurbains flexibles et arrêts panoramiques sur demande',
      ],
    },
    included: {
      en: [
        'Private air-conditioned vehicle and fuel',
        'Experienced licensed Moroccan driver',
        'Door-to-door pickup and luggage assistance',
        'Bottled mineral water on board',
      ],
      fr: [
        'Véhicule privé climatisé et carburant inclus',
        'Chauffeur marocain expérimenté et agréé',
        'Prise en charge porte-à-porte et aide aux bagages',
        'Bouteilles d’eau minérale à bord',
      ],
    },
    itinerary: [
      {
        time: { en: 'Pickup', fr: 'Prise en charge' },
        title: { en: 'Meet & Greet at Your Location', fr: 'Accueil à Votre Adresse' },
        detail: {
          en: 'Your driver awaits with a name sign at Marrakech Menara Airport arrivals or directly at the nearest vehicle gate of your riad.',
          fr: 'Votre chauffeur vous accueille avec une pancarte à l’aéroport ou au point d’accès le plus proche de votre riad.',
        },
      },
      {
        time: { en: 'Transfer', fr: 'Trajet' },
        title: { en: 'Direct, Unhurried Route', fr: 'Itinéraire Direct et Confortable' },
        detail: {
          en: 'Enjoy smooth door-to-door transport with optional scenic stops, ATM breaks, or local recommendations along the way.',
          fr: 'Profitez d’un transport fluide porte-à-porte avec possibilité d’arrêts photo ou conseils locaux sur le parcours.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/private-car-cover__1__4c4c27c6.jpg',
      alt: {
        en: 'Black luxury Mercedes V-Class private transfer minivan parked outside Marrakech hotel gardens',
        fr: 'Van Mercedes Classe V noir privé avec chauffeur devant un hôtel à Marrakech',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/private-car-cover__1__4c4c27c6.jpg',
        alt: {
          en: 'Luxury Mercedes V-Class private vehicle for Marrakech airport and intercity transfers',
          fr: 'Véhicule privé Mercedes Classe V pour transferts aéroport et circuits au Maroc',
        },
      },
      {
        src: '/assets/aistudio/-private-car-2__1__27d39532.jpg',
        alt: {
          en: 'Professional Moroccan chauffeur standing beside a black Mercedes minivan in Marrakech',
          fr: 'Chauffeur professionnel marocain à côté du van Mercedes privé à Marrakech',
        },
      },
      {
        src: '/assets/aistudio/-private-car-2__2__b0d4c3a7.jpg',
        alt: {
          en: 'Private driver pickup service directly at your Marrakech hotel entrance',
          fr: 'Prise en charge par chauffeur privé directement devant votre hôtel à Marrakech',
        },
      },
    ],
    seo: {
      title: {
        en: '24/7 Private Car with Driver Marrakech | Momo Morocco Tours',
        fr: 'Voiture Privée avec Chauffeur Marrakech 24/7 | Momo Morocco Tours',
      },
      description: {
        en: 'Book a 24/7 private car with driver in Marrakech for airport transfers, riad pickups, and Morocco intercity trips via WhatsApp.',
        fr: 'Réservez une voiture privée avec chauffeur 24h/24 à Marrakech pour l’aéroport, votre riad ou vos trajets au Maroc sur WhatsApp.',
      },
      keywords: {
        en: 'private car Marrakech, Marrakech airport transfer, private driver Morocco',
        fr: 'chauffeur privé Marrakech, transfert aéroport Marrakech, voiture avec chauffeur Maroc',
      },
    },
  },
  {
    id: 2,
    slug: {
      en: 'hot-air-balloon-marrakech',
      fr: 'montgolfiere-marrakech',
    },
    whatsappCatalogUrl: 'https://wa.me/p/30215910131327180/212714974093',
    category: 'marrakech',
    city: 'Marrakech',
    duration: { en: '4 – 5 Hours (Sunrise)', fr: '4 à 5 Heures (Lever du soleil)' },
    format: { en: 'Sunrise Flight & Breakfast', fr: 'Vol au Lever du Soleil & Petit-Déjeuner' },
    pricing: {
      amountEur: 90,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Includes hotel pickup, sunrise flight & Berber breakfast · Private flight available',
        fr: 'Transfert hôtel, vol et petit-déjeuner berbère inclus · Option vol privé',
      },
    },
    title: {
      en: 'Hot Air Balloon Experience in Marrakech',
      fr: 'Vol en Montgolfière à Marrakech',
    },
    summary: {
      en: 'Float silently above Marrakech’s palm groves and desert foothills at dawn with the snow-capped High Atlas on the horizon.',
      fr: 'Survolez les palmeraies et les collines de Marrakech à l’aube face aux sommets de l’Atlas, suivi d’un petit-déjeuner berbère.',
    },
    description: {
      en: 'Watch the desert sky shift from indigo to amber as our launch crew inflates the balloons at daybreak. After an unforgettable 50-to-60-minute flight over Berber villages and Marrakech’s Palmeraie, touch down gently and celebrate with fresh Moroccan pastries, msemen, and mint tea in a traditional Caidal tent.',
      fr: 'Assistez au gonflage des montgolfières aux premières lueurs du jour avant un vol paisible de 50 à 60 minutes au-dessus des villages berbères et de la palmeraie. À l’atterrissage, savourez un petit-déjeuner marocain traditionnel sous tente caïdale avec thé à la menthe.',
    },
    meetingPoint: {
      en: 'Early Morning Hotel / Riad Pickup in Marrakech (05:30 – 06:00)',
      fr: 'Prise en charge tôt le matin à votre Hôtel / Riad (05h30 – 06h00)',
    },
    highlights: {
      en: [
        'Witness dawn balloon inflation with tea and coffee at launch',
        'Panoramic 1-hour flight facing the High Atlas mountain range',
        'Traditional Moroccan breakfast served inside a desert tent',
        'Commemorative flight certificate signed by your pilot',
      ],
      fr: [
        'Préparation et gonflage des ballons avec thé et café à l’accueil',
        'Vol panoramique d’environ 1 heure face à la chaîne du Haut Atlas',
        'Petit-déjeuner berbère servi sous tente traditionnelle',
        'Certificat de vol commémoratif remis après l’atterrissage',
      ],
    },
    included: {
      en: [
        'Round-trip 4x4 or minivan transfer from Marrakech',
        'Certified pilot and safety briefing',
        'Approx. 1-hour sunrise hot air balloon flight',
        'Berber breakfast and official flight certificate',
      ],
      fr: [
        'Transfert aller-retour en 4x4 ou minibus depuis Marrakech',
        'Pilote certifié et briefing sécurité complet',
        'Vol en montgolfière d’environ 1 heure au lever du soleil',
        'Petit-déjeuner traditionnel et certificat de vol',
      ],
    },
    itinerary: [
      {
        time: { en: '05:45', fr: '05h45' },
        title: { en: 'Marrakech Pickup & Launch Site', fr: 'Départ & Site d’Envol' },
        detail: {
          en: 'Drive north of Marrakech while enjoying welcome coffee and watching the burners illuminate the balloons.',
          fr: 'Transfert au nord de Marrakech, café d’accueil et spectacle du gonflage des ballons à l’aube.',
        },
      },
      {
        time: { en: '06:45', fr: '06h45' },
        title: { en: 'Sunrise Ascent Over the Atlas Foothills', fr: 'Vol au Lever du Soleil' },
        detail: {
          en: 'Glide smoothly above red-earth villages, olive orchards, and dry riverbeds illuminated by morning light.',
          fr: 'Survolez les villages en pisé, oliveraies et oueds baignés par la lumière dorée du matin.',
        },
      },
      {
        time: { en: '08:15', fr: '08h15' },
        title: { en: 'Caidal Tent Breakfast & Return', fr: 'Petit-Déjeuner Berbère & Retour' },
        detail: {
          en: 'Enjoy freshly baked bread, honey, olive oil, and mint tea before returning to your hotel around 10:00.',
          fr: 'Dégustez msemen, miel, huile d’olive et thé à la menthe avant le retour à votre hébergement vers 10h00.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/balloon-2__4__282d6438.jpeg',
      alt: {
        en: 'Hot air balloons flying at sunrise over Marrakech plains with 4x4 support vehicles below',
        fr: 'Montgolfières en plein vol au lever du soleil au-dessus de Marrakech',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/balloon-2__4__282d6438.jpeg',
        alt: {
          en: 'Multiple hot air balloons soaring above Marrakech at dawn',
          fr: 'Plusieurs montgolfières dans le ciel de Marrakech à l’aube',
        },
      },
      {
        src: '/assets/aistudio/balloon-2__2__ba2c95a5.jpeg',
        alt: {
          en: 'Red Moroccan star hot air balloon preparing for takeoff in Marrakech',
          fr: 'Montgolfière aux couleurs du drapeau marocain prête au décollage',
        },
      },
      {
        src: '/assets/aistudio/balloon-2__1__ac65e171.jpeg',
        alt: {
          en: 'Hot air balloon inflation with golden burner flame before sunrise',
          fr: 'Gonflage des montgolfières à la flamme avant le lever du soleil',
        },
      },
      {
        src: '/assets/aistudio/balloon-2__3__09ad3d93.jpeg',
        alt: {
          en: 'Travelers smiling inside a hot air balloon basket during Marrakech sunrise flight',
          fr: 'Voyageurs souriants dans la nacelle d’une montgolfière à Marrakech',
        },
      },
    ],
    seo: {
      title: {
        en: 'Hot Air Balloon Marrakech Sunrise Flight | Momo Morocco Tours',
        fr: 'Vol en Montgolfière Marrakech au Lever du Soleil | Momo Morocco Tours',
      },
      description: {
        en: 'Book a sunrise hot air balloon experience in Marrakech with Berber breakfast, hotel pickup, and flight certificate via WhatsApp.',
        fr: 'Réservez votre vol en montgolfière à Marrakech avec transfert hôtel, petit-déjeuner berbère et certificat sur WhatsApp.',
      },
      keywords: {
        en: 'hot air balloon Marrakech, Marrakech balloon ride, sunrise flight Morocco',
        fr: 'montgolfière Marrakech, vol montgolfière Maroc, excursion lever du soleil Marrakech',
      },
    },
  },
  {
    id: 3,
    slug: {
      en: 'marrakech-experiences-activities',
      fr: 'experiences-activites-marrakech',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29885209024436909/212714974093',
    category: 'marrakech',
    city: 'Marrakech',
    duration: { en: 'Half-Day or Full Day', fr: 'Demi-Journée ou Journée Complète' },
    format: { en: 'Palaces, Gardens & Souks', fr: 'Palais, Jardins & Souks' },
    pricing: {
      amountEur: 60,
      priceType: 'per_transfer',
      unit: { en: 'per car', fr: 'par voiture' },
      note: {
        en: 'Half-day private car tour · Licensed guide option quoted on WhatsApp',
        fr: 'Visite demi-journée en voiture privée · Option guide agréé sur WhatsApp',
      },
    },
    title: {
      en: 'Marrakech Experiences & Activities',
      fr: 'Expériences & Activités à Marrakech (Palais, Souks & Jardins)',
    },
    summary: {
      en: 'Discover Marrakech’s signature highlights: Bahia Palace, the artisan souks, Jardin Majorelle, and lively Place Jemaa el-Fna.',
      fr: 'Découvrez les incontournables de Marrakech : Palais Bahia, visite des souks, Jardin Majorelle et place Jemaa el-Fna.',
    },
    description: {
      en: 'Experience the cultural heart of the Red City with curated local excursions across Marrakech’s must-see landmarks. Step into the ornate courtyards of Palais Bahia, explore cobalt-blue Jardin Majorelle, wander spice-scented souks with brass lanterns and handmade crafts, and soak up the vibrant evening atmosphere of Place Jemaa el-Fna.',
      fr: 'Vivez toute la richesse culturelle de la Ville Ocre à travers ses sites emblématiques : admirez l’architecture marocaine du Palais Bahia, flânez dans les allées exotiques du Jardin Majorelle, explorez les souks colorés et profitez de l’ambiance unique de la place Jemaa el-Fna.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (Morning or Afternoon)',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (Matin ou Après-midi)',
    },
    highlights: {
      en: [
        'Guided visit of Palais Bahia courtyards, fountains, and Moroccan zellige',
        'Colorful walk through Marrakech’s spice, lantern, and artisan souks',
        'Jardin Majorelle botanical oasis with iconic cobalt-blue architecture',
        'Evening promenade across UNESCO-listed Place Jemaa el-Fna at sunset',
      ],
      fr: [
        'Visite guidée des patios, fontaines et zelliges du Palais Bahia',
        'Découverte des souks de Marrakech entre lanternes, épices et artisanat',
        'Balade au Jardin Majorelle entre plantes exotiques et bleu emblématique',
        'Immersion sur la place Jemaa el-Fna au coucher du soleil',
      ],
    },
    included: {
      en: [
        'Flexible private transport or licensed local Marrakech guide',
        'Custom routing tailored to Palais Bahia, Majorelle, and the souks',
        'Hotel or riad pickup and drop-off in Marrakech',
        'Local artisan and restaurant recommendations on request',
      ],
      fr: [
        'Transport privé flexible ou visite avec guide local agréé',
        'Itinéraire sur mesure : Palais Bahia, Jardin Majorelle et souks',
        'Prise en charge et retour à votre hôtel ou riad à Marrakech',
        'Conseils d’artisanat local et bonnes adresses sur demande',
      ],
    },
    itinerary: [
      {
        time: { en: 'Stop 01', fr: 'Étape 01' },
        title: { en: 'Palais Bahia & Historic Medina', fr: 'Palais Bahia & Médina Historique' },
        detail: {
          en: 'Explore carved cedarwood ceilings, marble courtyards, and serene fountains inside Bahia Palace.',
          fr: 'Visite des cours en marbre, fontaines et plafonds sculptés du Palais Bahia.',
        },
      },
      {
        time: { en: 'Stop 02', fr: 'Étape 02' },
        title: { en: 'Marrakech Souks & Jardin Majorelle', fr: 'Souks de Marrakech & Jardin Majorelle' },
        detail: {
          en: 'Browse traditional craft stalls and unwind in the lush exotic gardens of Jardin Majorelle.',
          fr: 'Flânerie dans les souks artisanaux puis visite de la villa bleue du Jardin Majorelle.',
        },
      },
      {
        time: { en: 'Stop 03', fr: 'Étape 03' },
        title: { en: 'Place Jemaa el-Fna at Sunset', fr: 'Place Jemaa el-Fna au Coucher du Soleil' },
        detail: {
          en: 'Conclude as lanterns glow beneath the Koutoubia minaret and lively street culture comes alive.',
          fr: 'Fin de parcours face à la Koutoubia lorsque les lanternes illuminent Jemaa el-Fna.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/marrakech-activities-2__2__b8d2245b.jpeg',
      alt: {
        en: 'Place Jemaa el-Fna Marrakech at golden sunset with the Koutoubia minaret and horse carriage',
        fr: 'Place Jemaa el-Fna à Marrakech au coucher du soleil devant la Koutoubia',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/marrakech-activities-2__2__b8d2245b.jpeg',
        alt: {
          en: 'Place Jemaa el-Fna Marrakech evening market and Koutoubia skyline',
          fr: 'Place Jemaa el-Fna de Marrakech et minaret de la Koutoubia',
        },
      },
      {
        src: '/assets/aistudio/marrakech-activities-2__1__9aa744a3.jpeg',
        alt: {
          en: 'Palais Bahia Marrakech sunlit courtyard, fountain, and zellige arches',
          fr: 'Cour intérieure, fontaine et architecture marocaine du Palais Bahia à Marrakech',
        },
      },
      {
        src: '/assets/aistudio/marrakech-activities-2__4__8ac53a6c.jpeg',
        alt: {
          en: 'Marrakech artisan souks filled with glowing brass lanterns and colorful spices',
          fr: 'Visite des souks de Marrakech avec lanternes en laiton et épices colorées',
        },
      },
      {
        src: '/assets/aistudio/marrakech-activities-2__3__d98308bd.jpeg',
        alt: {
          en: 'Jardin Majorelle Marrakech cobalt-blue villa surrounded by cacti and palms',
          fr: 'Villa bleue et jardins botaniques du Jardin Majorelle à Marrakech',
        },
      },
    ],
    seo: {
      title: {
        en: 'Marrakech Experiences: Bahia Palace, Souks & Majorelle | Momo Morocco Tours',
        fr: 'Activités Marrakech : Palais Bahia, Souks & Majorelle | Momo Morocco Tours',
      },
      description: {
        en: 'Book top Marrakech experiences including Palais Bahia, Jemaa el-Fna, Jardin Majorelle, and guided souks walks on WhatsApp.',
        fr: 'Réservez vos expériences à Marrakech : Palais Bahia, visite des souks, Jardin Majorelle et place Jemaa el-Fna sur WhatsApp.',
      },
      keywords: {
        en: 'Marrakech activities, Palais Bahia Marrakech, Jardin Majorelle, Marrakech souks, Jemaa el-Fna',
        fr: 'activités Marrakech, Palais Bahia, Jardin Majorelle, visite souks Marrakech, Jemaa el-Fna',
      },
    },
  },
  {
    id: 4,
    slug: {
      en: 'ouzoud-waterfalls-day-trip',
      fr: 'excursion-cascades-ouzoud',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29782311048030294/212714974093',
    category: 'daytrips',
    city: 'Ouzoud',
    duration: { en: 'Full Day (10 Hours)', fr: 'Journée Complète (10 Heures)' },
    format: { en: 'Day Trip from Marrakech', fr: 'Excursion depuis Marrakech' },
    pricing: {
      amountEur: 15,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Shared group with A/C transport · Private vehicle from €85',
        fr: 'Excursion en petit groupe · Véhicule privé dès 85 €',
      },
    },
    title: {
      en: 'Ouzoud Waterfalls Day Trip from Marrakech',
      fr: 'Excursion aux Cascades d’Ouzoud depuis Marrakech',
    },
    summary: {
      en: 'Visit North Africa’s tallest 110-meter cascading waterfalls, spot wild Barbary macaques, and take a wooden boat below the falls.',
      fr: 'Découvrez les plus hautes cascades d’Afrique du Nord (110 m), observez les macaques de Barbarie et embarquez près des chutes.',
    },
    description: {
      en: 'Escape Marrakech for a refreshing day in the Middle Atlas foothills. Follow olive-lined trails down to the dramatic 110-meter red-cliff cascades of Ouzoud, meet friendly wild Barbary macaques along the rim, ride a hand-built wooden boat into the mist, and enjoy a leisurely tagine lunch overlooking the falls.',
      fr: 'Évadez-vous de Marrakech pour une journée rafraîchissante au cœur du Moyen Atlas. Empruntez les sentiers bordés d’oliviers jusqu’aux impressionnantes chutes de 110 mètres, observez les macaques de Barbarie en liberté, approchez les cascades en barque traditionnelle et déjeunez face à la vallée.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (08:00)',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (08h00)',
    },
    highlights: {
      en: [
        '110-meter triple-tier Ouzoud cascades surrounded by olive groves',
        'Spot wild Barbary macaques in their natural cliffside habitat',
        'Optional traditional wooden boat ride right beneath the falls',
        'Riverside lunch terraces with panoramic waterfall views',
      ],
      fr: [
        'Chutes spectaculaires d’Ouzoud hautes de 110 mètres au milieu des oliviers',
        'Observation des macaques de Barbarie dans leur habitat naturel',
        'Option traversée en barque traditionnelle au pied des cascades',
        'Déjeuner en terrasse panoramique face aux chutes',
      ],
    },
    included: {
      en: [
        'Air-conditioned round-trip transport from Marrakech',
        'Local mountain guide for the waterfalls trail',
        'Free time for boat ride and riverside photos',
      ],
      fr: [
        'Transport aller-retour climatisé depuis Marrakech',
        'Guide local pour le sentier des cascades',
        'Temps libre pour la barque et les photos au bord de l’eau',
      ],
    },
    itinerary: [
      {
        time: { en: '08:00', fr: '08h00' },
        title: { en: 'Marrakech Departure Through Olive Plains', fr: 'Départ de Marrakech' },
        detail: {
          en: 'Scenic 2.5-hour drive northeast across the Haouz plains and red-earth villages.',
          fr: 'Trajet panoramique de 2h30 à travers les plaines et villages du Moyen Atlas.',
        },
      },
      {
        time: { en: '10:45', fr: '10h45' },
        title: { en: 'Waterfalls Trail & Barbary Macaques', fr: 'Sentier des Cascades & Macaques' },
        detail: {
          en: 'Walk scenic viewpoints, meet wild macaques, and take a short boat ride into the misty basin.',
          fr: 'Descente vers les belvédères, rencontre avec les singes macaques et promenade en barque.',
        },
      },
      {
        time: { en: '13:30', fr: '13h30' },
        title: { en: 'Terrace Tagine Lunch & Return', fr: 'Déjeuner en Terrasse & Retour' },
        detail: {
          en: 'Relax over Moroccan tagine beside the water before returning to Marrakech around 18:00.',
          fr: 'Déjeuner marocain face aux chutes avant le retour à Marrakech vers 18h00.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/ouzoud-2__2__0e0989ff.jpg',
      alt: {
        en: 'Ouzoud Waterfalls cascading down red rock cliffs with wooden boats in the lagoon below',
        fr: 'Cascades d’Ouzoud tombant le long des falaises rouges avec barques traditionnelles en contrebas',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/ouzoud-2__2__0e0989ff.jpg',
        alt: {
          en: 'Tall multi-tiered Ouzoud cascades and excursion boats beneath the mist',
          fr: 'Grandes chutes des cascades d’Ouzoud et promenade en barque au pied des eaux',
        },
      },
      {
        src: '/assets/aistudio/ouzoud-2__1__92fc1235.jpeg',
        alt: {
          en: 'Wild Barbary macaque sitting on a wooden railing overlooking Ouzoud Waterfalls',
          fr: 'Macaque de Barbarie perché face aux cascades d’Ouzoud',
        },
      },
      {
        src: '/assets/aistudio/ouzoud-2__1__20673f64.jpg',
        alt: {
          en: 'Barbary macaque family beside the flowing cascades of Ouzoud',
          fr: 'Macaques de Barbarie au bord des chutes d’Ouzoud',
        },
      },
    ],
    seo: {
      title: {
        en: 'Ouzoud Waterfalls Day Trip from Marrakech | Momo Morocco Tours',
        fr: 'Excursion Cascades d’Ouzoud depuis Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book a full-day Ouzoud Waterfalls excursion from Marrakech with local guide, Barbary macaques, and boat ride via WhatsApp.',
        fr: 'Réservez votre excursion aux cascades d’Ouzoud depuis Marrakech avec guide local et barque sur WhatsApp.',
      },
      keywords: {
        en: 'Ouzoud Waterfalls day trip, Marrakech to Ouzoud, Ouzoud excursion Morocco',
        fr: 'cascades d’Ouzoud, excursion Ouzoud Marrakech, journée Ouzoud Maroc',
      },
    },
  },
  {
    id: 5,
    slug: {
      en: 'chefchaouen-blue-pearl-morocco',
      fr: 'chefchaouen-perle-bleue-maroc',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29706981432246427/212714974093',
    category: 'desert_north',
    city: 'Chefchaouen',
    duration: { en: 'Full Day / Custom Multi-Day', fr: 'Journée ou Circuit Sur Mesure' },
    format: { en: 'Rif Mountains Heritage Tour', fr: 'Circuit Patrimoine du Rif' },
    pricing: {
      amountEur: 110,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Custom excursion / private transfer leg · Multi-day routes on WhatsApp',
        fr: 'Excursion privée ou étape circuit · Devis multi-jours sur WhatsApp',
      },
    },
    title: {
      en: 'Chefchaouen – The Blue Pearl of Morocco',
      fr: 'Chefchaouen – La Perle Bleue du Maroc',
    },
    summary: {
      en: 'Explore the indigo-washed stairways, vibrant artisan shops, Ras El Maa spring, and panoramic viewpoints of Chefchaouen.',
      fr: 'Parcourez les ruelles peintes en bleu indigo, l’artisanat local, la source Ras El Maa et les points de vue de Chefchaouen.',
    },
    description: {
      en: 'Nestled high in the Rif Mountains, Chefchaouen is famed worldwide for its soothing shades of cobalt and powder blue. Stroll photogenic stepped alleyways lined with hand-painted flower pots, browse woven blankets and leather bags in Outa El Hammam square, and take in sweeping sunset views over the medina.',
      fr: 'Nichée dans les montagnes du Rif, Chefchaouen séduit par ses façades et escaliers déclinés dans toutes les nuances de bleu. Flânez dans les ruelles fleuries, découvrez les ateliers de tissage et maroquinerie autour de la place Outa El Hammam et admirez la vue panoramique sur la médina.',
    },
    meetingPoint: {
      en: 'Pickup from Fes, Tangier, or Custom Marrakech Departure',
      fr: 'Départ depuis Fès, Tanger ou sur mesure depuis Marrakech',
    },
    highlights: {
      en: [
        'Walk the famous blue-washed stepped alleys and hidden courtyards',
        'Visit Outa El Hammam square, the Kasbah garden, and Grand Mosque',
        'Browse handmade Moroccan carpets, leather goods, and woven textiles',
        'Pause beside Ras El Maa mountain spring and panoramic ridge',
      ],
      fr: [
        'Découverte des célèbres escaliers et ruelles bleues fleuries',
        'Visite de la place Outa El Hammam et des remparts de la Kasbah',
        'Temps libre dans les boutiques d’artisanat, tapis et maroquinerie',
        'Halte à la source Ras El Maa et point de vue panoramique',
      ],
    },
    included: {
      en: [
        'Private air-conditioned vehicle and driver',
        'Dedicated medina walking time and photo stops',
        'Flexible pickup from Fes, Tangier, or multi-day Morocco route',
      ],
      fr: [
        'Véhicule privé climatisé avec chauffeur',
        'Temps libre et arrêts photo au cœur de la médina bleue',
        'Départ flexible depuis Fès, Tanger ou en circuit combiné',
      ],
    },
    itinerary: [
      {
        time: { en: 'Morning', fr: 'Matin' },
        title: { en: 'Scenic Rif Mountain Drive', fr: 'Route des Montagnes du Rif' },
        detail: {
          en: 'Travel through rolling olive groves and mountain passes into northern Morocco.',
          fr: 'Traversée des collines d’oliviers et des cols pittoresques du Rif.',
        },
      },
      {
        time: { en: 'Midday', fr: 'Midi' },
        title: { en: 'Blue Medina & Artisan Alleys', fr: 'Médina Bleue & Quartier des Artisans' },
        detail: {
          en: 'Explore Chefchaouen’s quiet blue fountains, flower-lined staircases, and woven wool shops.',
          fr: 'Explorez les fontaines bleues, escaliers fleuris et échoppes traditionnelles.',
        },
      },
      {
        time: { en: 'Afternoon', fr: 'Après-midi' },
        title: { en: 'Ras El Maa & Viewpoint Overlook', fr: 'Source Ras El Maa & Panorama' },
        detail: {
          en: 'Enjoy fresh orange juice by the stream and panoramic views before your return journey.',
          fr: 'Pause rafraîchissante au bord de l’oued et panorama sur toute la ville bleue.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/chefchaouen-2__2__f95b45d6.jpeg',
      alt: {
        en: 'Bright cobalt-blue washed stone staircase with colorful flower pots in Chefchaouen Morocco',
        fr: 'Escalier bleu de Chefchaouen décoré de pots de fleurs colorés au Maroc',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/chefchaouen-2__2__f95b45d6.jpeg',
        alt: {
          en: 'Chefchaouen blue alleyway with hanging flower pots',
          fr: 'Ruelle bleue de Chefchaouen avec pots de fleurs',
        },
      },
      {
        src: '/assets/aistudio/chefchaouen-2__1__5a1d304a.jpeg',
          alt: {
          en: 'Traveler admiring blue painted stairs in Chefchaouen Medina',
          fr: 'Voyageuse découvrant les escaliers bleus de Chefchaouen',
        },
      },
      {
        src: '/assets/aistudio/chefchaouen-2__3__93614926.jpeg',
        alt: {
          en: 'Decorated blue Moroccan fountain square in Chefchaouen',
          fr: 'Fontaine traditionnelle bleue sur une place de Chefchaouen',
        },
      },
      {
        src: '/assets/aistudio/chefchaouen-2__4__4d21518e.jpeg',
        alt: {
          en: 'Colorful artisan rugs and leather bags along a blue street in Chefchaouen',
          fr: 'Tapis artisanaux et sacs en cuir dans une rue bleue de Chefchaouen',
        },
      },
    ],
    seo: {
      title: {
        en: 'Chefchaouen Blue Pearl Tour Morocco | Momo Morocco Tours',
        fr: 'Excursion Chefchaouen la Perle Bleue du Maroc | Momo Morocco Tours',
      },
      description: {
        en: 'Discover Chefchaouen, the Blue Pearl of Morocco, with private transport, medina highlights, and direct WhatsApp booking.',
        fr: 'Visitez Chefchaouen, la Perle Bleue du Maroc, avec transport privé et réservation directe sur WhatsApp.',
      },
      keywords: {
        en: 'Chefchaouen tour, Blue Pearl Morocco, Chefchaouen excursion',
        fr: 'Chefchaouen Maroc, visite Perle Bleue, excursion Chefchaouen',
      },
    },
  },
  {
    id: 6,
    slug: {
      en: 'essaouira-day-trip-marrakech',
      fr: 'excursion-essaouira-marrakech',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29281817044844528/212714974093',
    category: 'daytrips',
    city: 'Essaouira',
    duration: { en: 'Full Day (10 Hours)', fr: 'Journée Complète (10 Heures)' },
    format: { en: 'Atlantic Coast Day Trip', fr: 'Excursion Côte Atlantique' },
    pricing: {
      amountEur: 22,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Shared A/C day trip · Private car from €95',
        fr: 'Excursion partagée climatisée · Voiture privée dès 95 €',
      },
    },
    title: {
      en: 'Essaouira Day Trip from Marrakech',
      fr: 'Excursion à Essaouira depuis Marrakech',
    },
    summary: {
      en: 'Breathe in Atlantic ocean air at Essaouira’s 18th-century stone ramparts, blue fishing harbor, fresh seafood grill, and UNESCO medina.',
      fr: 'Profitez de l’air marin sur les remparts d’Essaouira, du port aux barques bleues, du marché aux poissons et de la médina UNESCO.',
    },
    description: {
      en: 'Head west from Marrakech through groves of endemic argan trees to the relaxed coastal city of Essaouira (ancient Mogador). Walk along the cannon-lined sea walls of Skala du Port, watch blue wooden fishing boats unload fresh catch, browse thuya wood artisans, and enjoy grilled seafood overlooking the Atlantic.',
      fr: 'Quittez Marrakech vers la côte atlantique à travers les forêts d’arganiers jusqu’à l’ancienne Mogador. Promenez-vous sur les remparts de la Skala face aux vagues, observez les barques bleues du port de pêche, savourez des fruits de mer fraîchement grillés et flânez dans la médina classée UNESCO.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (08:00)',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (08h00)',
    },
    highlights: {
      en: [
        'Walk the historic Skala stone arches and Portuguese sea bastions',
        'Watch traditional blue fishing boats and seagulls in the lively port',
        'Sample fresh Atlantic crab, prawns, and sea bream grilled to order',
        'Stop at a women-run organic argan oil cooperative en route',
      ],
      fr: [
        'Promenade sur les remparts historiques de la Skala et ses arches',
        'Découverte du port pittoresque aux barques bleues',
        'Dégustation de poissons et fruits de mer frais au port ou en terrasse',
        'Arrêt dans une coopérative féminine d’huile d’argan sur la route',
      ],
    },
    included: {
      en: [
        'Round-trip air-conditioned transport from Marrakech',
        'Stop at an argan oil cooperative in the Haouz plains',
        'Full free time to explore Essaouira Medina, port, and beach',
      ],
      fr: [
        'Transport aller-retour climatisé depuis Marrakech',
        'Visite d’une coopérative locale d’huile d’argan',
        'Journée complète pour découvrir la médina, le port et la plage',
      ],
    },
    itinerary: [
      {
        time: { en: '08:00', fr: '08h00' },
        title: { en: 'Marrakech to Atlantic Argan Groves', fr: 'Départ & Coopérative d’Argan' },
        detail: {
          en: 'Travel west across Morocco’s plains with an optional coffee and argan oil stop.',
          fr: 'Route vers l’Atlantique avec halte café et découverte de la fabrication de l’huile d’argan.',
        },
      },
      {
        time: { en: '11:00', fr: '11h00' },
        title: { en: 'Skala Ramparts, Blue Boats & Medina', fr: 'Remparts, Port aux Barques & Médina' },
        detail: {
          en: 'Stroll the harbor bridges, brass cannon ramparts, and white-and-blue artisan streets.',
          fr: 'Visite des bastions, du port animé et des ruelles blanches et bleues de la médina.',
        },
      },
      {
        time: { en: '13:30', fr: '13h30' },
        title: { en: 'Harbor Seafood Lunch & Beach Walk', fr: 'Déjeuner Fruits de Mer & Retour' },
        detail: {
          en: 'Enjoy fresh ocean seafood and coastal cafés before returning to Marrakech by 18:30.',
          fr: 'Déjeuner de poissons frais face à l’océan avant le retour à Marrakech vers 18h30.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/essaouira-2__2__c72ad753.jpeg',
      alt: {
        en: 'Traditional blue wooden fishing boats docked beside stone rampart arches in Essaouira',
        fr: 'Barques bleues traditionnelles devant les arches des remparts d’Essaouira',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/essaouira-2__2__c72ad753.jpeg',
        alt: {
          en: 'Essaouira stone sea bridge arches and blue wooden fishing boats',
          fr: 'Arches en pierre et barques bleues à Essaouira',
        },
      },
      {
        src: '/assets/aistudio/essaouira_2_2bee1b2e.jpeg',
        alt: {
          en: 'Essaouira harbor filled with blue fishing boats and seagulls',
          fr: 'Port d’Essaouira avec ses barques bleues et mouettes',
        },
      },
      {
        src: '/assets/aistudio/essaouira-2__1__bc93a9ce.jpeg',
        alt: {
          en: 'Freshly caught crabs, prawns, and fish at Essaouira harbor market',
          fr: 'Poissons frais, crabes et crevettes au marché du port d’Essaouira',
        },
      },
      {
        src: '/assets/aistudio/essaouira-2__4__71ee5e56.jpeg',
        alt: {
          en: 'Sunny coastal terrace restaurant overlooking the Atlantic Ocean in Essaouira',
          fr: 'Terrasse ensoleillée face à l’océan Atlantique à Essaouira',
        },
      },
      {
        src: '/assets/aistudio/essaouira-2__3__b0b0c888.jpeg',
        alt: {
          en: 'Lively evening street in Essaouira Medina with whitewashed walls and minaret',
          fr: 'Rue animée de la médina d’Essaouira au crépuscule',
        },
      },
    ],
    seo: {
      title: {
        en: 'Essaouira Day Trip from Marrakech | Momo Morocco Tours',
        fr: 'Excursion Essaouira depuis Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book an Essaouira day trip from Marrakech to explore Atlantic ramparts, blue fishing harbor, medina, and argan cooperatives via WhatsApp.',
        fr: 'Réservez votre excursion d’une journée à Essaouira depuis Marrakech : remparts, port bleu, médina et coopérative d’argan sur WhatsApp.',
      },
      keywords: {
        en: 'Essaouira day trip, Marrakech to Essaouira, Essaouira tour Morocco',
        fr: 'excursion Essaouira Marrakech, journée Essaouira, visiter Essaouira Maroc',
      },
    },
  },
  {
    id: 7,
    slug: {
      en: 'ourika-valley-day-trip',
      fr: 'excursion-vallee-ourika',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29835996246033241/212714974093',
    category: 'daytrips',
    city: 'Ourika Valley',
    duration: { en: 'Full Day (09:00 – 17:00)', fr: 'Journée (09h00 – 17h00)' },
    format: { en: 'Atlas Foothills & Cascades', fr: 'Piémont de l’Atlas & Cascades' },
    pricing: {
      amountEur: 12,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Shared group day trip · Private vehicle from €65',
        fr: 'Excursion en groupe · Véhicule privé dès 65 €',
      },
    },
    title: {
      en: 'Ourika Valley Day Trip',
      fr: 'Excursion dans la Vallée de l’Ourika',
    },
    summary: {
      en: 'Escape to lush riverside gardens, Setti Fatma mountain cascades, traditional Berber homes, and shaded riverfront dining just 1 hour from Marrakech.',
      fr: 'Évadez-vous à 1 heure de Marrakech entre jardins verdoyants, cascades de Setti Fatma, villages berbères et déjeuner au bord de l’eau.',
    },
    description: {
      en: 'Follow the winding Ourika River upward into the green foothills of the High Atlas. Visit an aromatic herbal garden and Amazigh family house, walk across wooden suspension bridges in Setti Fatma toward mountain waterfalls, and dine with your feet beside cool mountain streams.',
      fr: 'Remontez la rivière de l’Ourika au cœur des vallées verdoyantes du Haut Atlas. Visitez un jardin aromatique et une maison berbère traditionnelle, traversez les ponts suspendus de Setti Fatma jusqu’aux cascades et savourez un tajine au frais au bord de la rivière.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (09:00)',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (09h00)',
    },
    highlights: {
      en: [
        'Short 60-minute drive from Marrakech into green Atlas valleys',
        'Guided hike to the Setti Fatma mountain waterfalls',
        'Visit a traditional Berber home and argan/saffron garden',
        'Riverside lunch tables set in the cool valley shade',
      ],
      fr: [
        'À seulement 1 heure de Marrakech dans une vallée verdoyante',
        'Randonnée guidée jusqu’aux cascades de Setti Fatma',
        'Visite d’une maison berbère traditionnelle et jardin aromatique',
        'Déjeuner convivial les pieds au frais au bord de la rivière',
      ],
    },
    included: {
      en: [
        'Round-trip air-conditioned transport from Marrakech',
        'Berber family hospitality & mint tea stop',
        'Local mountain guide in Setti Fatma',
      ],
      fr: [
        'Transport aller-retour climatisé depuis Marrakech',
        'Accueil berbère traditionnel avec thé à la menthe',
        'Guide local de montagne à Setti Fatma',
      ],
    },
    itinerary: [
      {
        time: { en: '09:00', fr: '09h00' },
        title: { en: 'Marrakech to Ourika Foothills', fr: 'Départ vers la Vallée de l’Ourika' },
        detail: {
          en: 'Drive past red-clay villages and stop at an organic Berber herb garden and argan workshop.',
          fr: 'Route vers les villages berbères avec arrêt dans un jardin bio de plantes aromatiques.',
        },
      },
      {
        time: { en: '11:15', fr: '11h15' },
        title: { en: 'Setti Fatma Village & Cascades Hike', fr: 'Randonnée aux Cascades de Setti Fatma' },
        detail: {
          en: 'Climb stone paths with a local guide to cool mountain cascades and walnut terraces.',
          fr: 'Balade guidée sur les sentiers rocheux jusqu’aux cascades rafraîchissantes.',
        },
      },
      {
        time: { en: '13:30', fr: '13h30' },
        title: { en: 'Riverside Tagine & Return', fr: 'Déjeuner au Bord de l’Eau & Retour' },
        detail: {
          en: 'Enjoy slow-cooked Moroccan tagine beside the stream before returning to Marrakech.',
          fr: 'Déjeuner traditionnel au bord du torrent avant le retour à Marrakech vers 17h00.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/ourika-2__5__a2359f47.jpg',
      alt: {
        en: 'Ourika Valley river flowing past lush green orchards beneath snow-capped High Atlas peaks',
        fr: 'Rivière de la vallée de l’Ourika bordée de verdure face aux sommets enneigés du Haut Atlas',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/ourika-2__5__a2359f47.jpg',
        alt: {
          en: 'Green Ourika Valley river canyon and snow-dusted Atlas mountains',
          fr: 'Vallée verdoyante de l’Ourika et montagnes enneigées de l’Atlas',
        },
      },
      {
        src: '/assets/aistudio/ourika-2__1__622534d0.jpg',
        alt: {
          en: 'Clear mountain stream and suspension bridge in Setti Fatma, Ourika Valley',
          fr: 'Torrent limpide de montagne et pont suspendu à Setti Fatma dans l’Ourika',
        },
      },
      {
        src: '/assets/aistudio/ourika-2__4__e2d4fe03.jpg',
        alt: {
          en: 'Berber women cooperative demonstrating traditional stone-mill argan oil pressing',
          fr: 'Coopérative féminine berbère préparant l’huile d’argan artisanale sur meule en pierre',
        },
      },
      {
        src: '/assets/aistudio/ourika-2__3__50cef435.jpg',
        alt: {
          en: 'Traditional Moroccan potter guiding a visitor at a clay wheel in the Ourika foothills',
          fr: 'Atelier de poterie traditionnelle marocaine au pied de la vallée de l’Ourika',
        },
      },
      {
        src: '/assets/aistudio/ourika-2__2__a7fb6daa.jpg',
        alt: {
          en: 'Shaded wooden cedar terrace with colorful Moroccan rugs overlooking the valley',
          fr: 'Terrasse traditionnelle en bois et tapis berbères face aux montagnes',
        },
      },
    ],
    seo: {
      title: {
        en: 'Ourika Valley Day Trip from Marrakech | Momo Morocco Tours',
        fr: 'Excursion Vallée de l’Ourika Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book an Ourika Valley day trip from Marrakech to Setti Fatma waterfalls, Berber villages, and riverside lunch via WhatsApp.',
        fr: 'Réservez votre excursion dans la vallée de l’Ourika depuis Marrakech : cascades de Setti Fatma et déjeuner au bord de l’eau.',
      },
      keywords: {
        en: 'Ourika Valley day trip, Setti Fatma waterfalls, Marrakech Atlas excursion',
        fr: 'vallée de l’Ourika, cascades Setti Fatma, excursion Atlas Marrakech',
      },
    },
  },
  {
    id: 8,
    slug: {
      en: 'three-valleys-atlas-mountains',
      fr: 'trois-vallees-haut-atlas',
    },
    whatsappCatalogUrl: 'https://wa.me/p/30051312691128420/212714974093',
    category: 'daytrips',
    city: 'High Atlas Mountains',
    duration: { en: 'Full Day (08:30 – 17:30)', fr: 'Journée Complète (08h30 – 17h30)' },
    format: { en: 'Mountain Valleys & Berber Lunch', fr: 'Vallées de Montagne & Déjeuner Berbère' },
    pricing: {
      amountEur: 20,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Includes Berber lunch & guide · Private 4x4/van from €95',
        fr: 'Déjeuner berbère et guide inclus · Véhicule privé dès 95 €',
      },
    },
    title: {
      en: 'Three Valleys Day Trip – Atlas Mountains',
      fr: 'Excursion des Trois Vallées – Haut Atlas',
    },
    summary: {
      en: 'Traverse Ourika, Asni, and Kik Plateau valleys in one scenic High Atlas loop with Berber terrace dining and Toubkal views.',
      fr: 'Parcourez l’Ourika, Asni et le plateau du Kik en une journée panoramique avec déjeuner berbère face au massif du Toubkal.',
    },
    description: {
      en: 'Experience the full diversity of the High Atlas in a single panoramic circuit. Wind from the lush Ourika River over mountain passes toward Sidi Fares and Asni, visit traditional stone villages overlooking Mount Toubkal, and share an authentic homemade Amazigh lunch on a family terrace.',
      fr: 'Découvrez toute la richesse du Haut Atlas en une seule boucle panoramique : des vergers de l’Ourika aux cols d’altitude vers Sidi Fares et Asni, traversez des villages amazighs authentiques face au mont Toubkal et partagez un déjeuner fait maison sur une terrasse panoramique.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (08:30)',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (08h30)',
    },
    highlights: {
      en: [
        'Explore three distinct valleys: Ourika, Sidi Fares, and Asni',
        'Panoramic views of Mount Toubkal (4,167m), North Africa’s highest peak',
        'Visit a weekly Berber souk (Tuesdays & Saturdays) and Amazigh village',
        'Homemade multi-course Berber lunch with mint tea included',
      ],
      fr: [
        'Découverte de trois vallées : Ourika, Sidi Fares et Asni',
        'Vues spectaculaires sur le mont Toubkal (4 167 m)',
        'Découverte des villages amazighs et souk hebdomadaire selon le jour',
        'Déjeuner berbère traditionnel fait maison inclus',
      ],
    },
    included: {
      en: [
        'Private or small-group 4x4 / A/C vehicle and driver',
        'Homemade Berber lunch in an Atlas village home',
        'Local mountain guide for village walks',
      ],
      fr: [
        'Véhicule climatisé / 4x4 avec chauffeur expérimenté',
        'Déjeuner traditionnel chez l’habitant dans l’Atlas',
        'Guide local pour la découverte des villages',
      ],
    },
    itinerary: [
      {
        time: { en: '08:30', fr: '08h30' },
        title: { en: 'Marrakech to Ourika & Sidi Fares', fr: 'Vallée de l’Ourika & Col de Sidi Fares' },
        detail: {
          en: 'Ascend through terraced apple and walnut orchards with panoramic ridge stops.',
          fr: 'Montée à travers les vergers de pommiers et noyers avec arrêts panoramiques.',
        },
      },
      {
        time: { en: '12:30', fr: '12h30' },
        title: { en: 'Asni Valley & Homemade Amazigh Lunch', fr: 'Vallée d’Asni & Déjeuner Berbère' },
        detail: {
          en: 'Dine on fresh couscous, tagine, and wood-fired bread facing the snow-dusted Atlas peaks.',
          fr: 'Savourez couscous, tajine et pain chaud face aux sommets du Haut Atlas.',
        },
      },
      {
        time: { en: '15:00', fr: '15h00' },
        title: { en: 'Kik Plateau & Return to Marrakech', fr: 'Plateau du Kik & Retour Marrakech' },
        detail: {
          en: 'Cross the sweeping Kik Plateau above Lalla Takerkoust lake before returning at 17:30.',
          fr: 'Traversée du plateau du Kik au-dessus du lac Lalla Takerkoust avant le retour.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/three-valleys-cover_03783385.jpg',
      alt: {
        en: 'Terraced Berber mountain village resting beneath snow-dusted High Atlas ridges',
        fr: 'Village berbère en terrasses niché au cœur des sommets enneigés du Haut Atlas',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/three-valleys-cover_03783385.jpg',
        alt: {
          en: 'Scenic High Atlas mountain valley and earthen Amazigh village',
          fr: 'Paysage du Haut Atlas et village amazigh traditionnel',
        },
      },
      {
        src: '/assets/aistudio/three-valleys-2__1__c26608b4.jpg',
        alt: {
          en: 'Guests and private driver celebrating on a snowy High Atlas mountain pass',
          fr: 'Voyageurs et guide dans la neige sur les hauteurs du Haut Atlas avec van privé',
        },
      },
      {
        src: '/assets/aistudio/three-valleys-2__4__27473b5a.jpg',
        alt: {
          en: 'Travelers sharing a homemade Moroccan tagine lunch in a sunlit Atlas family home',
          fr: 'Déjeuner convivial chez l’habitant avec tajines et pain frais dans l’Atlas',
        },
      },
      {
        src: '/assets/aistudio/three-valleys-2__2__777ed056.jpg',
        alt: {
          en: 'Guests seated for traditional mint tea and fresh fruit inside an earthen Berber room',
          fr: 'Table traditionnelle marocaine avec thé à la menthe dans une maison berbère',
        },
      },
      {
        src: '/assets/aistudio/three-valleys-2__3__9575b493.jpg',
        alt: {
          en: 'Travelers riding a decorated dromedary camel in the red Atlas valley foothills',
          fr: 'Balade à dromadaire dans les vallées rouges du piémont de l’Atlas',
        },
      },
    ],
    seo: {
      title: {
        en: 'Three Valleys Atlas Mountains Day Trip | Momo Morocco Tours',
        fr: 'Excursion Trois Vallées Haut Atlas Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book the Three Valleys Atlas Mountains day trip from Marrakech with Berber lunch, Asni, Ourika, and Kik Plateau on WhatsApp.',
        fr: 'Réservez l’excursion des Trois Vallées du Haut Atlas depuis Marrakech avec déjeuner berbère inclus sur WhatsApp.',
      },
      keywords: {
        en: 'Three Valleys day trip, Atlas Mountains tour Marrakech, Berber villages Morocco',
        fr: 'excursion trois vallées Marrakech, Haut Atlas Maroc, déjeuner berbère Atlas',
      },
    },
  },
  {
    id: 9,
    slug: {
      en: 'paragliding-kik-plateau',
      fr: 'parapente-plateau-du-kik',
    },
    whatsappCatalogUrl: 'https://wa.me/p/40562917520023272/212714974093',
    category: 'marrakech',
    city: 'Kik Plateau (Marrakech)',
    duration: { en: 'Half-Day (4 Hours)', fr: 'Demi-Journée (4 Heures)' },
    format: { en: 'Tandem Flight with Pilot', fr: 'Vol Biplace avec Moniteur' },
    pricing: {
      amountEur: 110,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Certified tandem flight + Marrakech pickup · Optional GoPro video',
        fr: 'Vol biplace certifié + transfert Marrakech · Vidéo GoPro en option',
      },
    },
    title: {
      en: 'Paragliding Experience – Kik Plateau',
      fr: 'Baptême en Parapente – Plateau du Kik',
    },
    summary: {
      en: 'Soar in tandem with a certified pilot above the Kik Plateau, Lalla Takerkoust Lake, and the High Atlas foothills.',
      fr: 'Prenez votre envol en tandem avec un moniteur certifié au-dessus du plateau du Kik, du lac Lalla Takerkoust et du Haut Atlas.',
    },
    description: {
      en: 'Take off smoothly from the elevated ridge of Aguergour on the Kik Plateau—no prior experience required. Guided by a certified tandem paragliding pilot, glide silently on warm mountain thermals with sweeping aerial views over Lalla Takerkoust Lake, Berber villages, and the snow-dusted Atlas peaks.',
      fr: 'Décollez en douceur depuis les crêtes d’Aguergour sur le plateau du Kik, aucune expérience préalable requise. Accompagné d’un pilote diplômé d’État, planez en silence face au lac Lalla Takerkoust, aux villages berbères et aux sommets du Haut Atlas.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (Morning or Afternoon Slot)',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (Matin ou Après-midi)',
    },
    highlights: {
      en: [
        '15–25 minute tandem paragliding flight depending on wind conditions',
        'Panoramic aerial views of Lalla Takerkoust Lake and Atlas peaks',
        'Certified English & French-speaking tandem pilots',
        'Optional GoPro flight video and photo package',
      ],
      fr: [
        'Vol biplace de 15 à 25 minutes selon les conditions aérologiques',
        'Vue aérienne panoramique sur le lac Lalla Takerkoust et le Haut Atlas',
        'Moniteurs diplômés parlant français et anglais',
        'Photos et vidéo GoPro du vol disponibles sur place',
      ],
    },
    included: {
      en: [
        'Round-trip transfer from Marrakech to Kik Plateau (Aguergour)',
        'All certified flight equipment, harness, and helmet',
        'Pre-flight briefing and Moroccan mint tea on the plateau',
      ],
      fr: [
        'Transfert aller-retour depuis Marrakech jusqu’au plateau du Kik',
        'Équipement complet homologué, sellette et casque',
        'Briefing complet et thé à la menthe d’accueil sur le plateau',
      ],
    },
    itinerary: [
      {
        time: { en: 'Transfer', fr: 'Trajet' },
        title: { en: 'Marrakech to Aguergour Takeoff Ridge', fr: 'Départ vers le Site d’Aguergour' },
        detail: {
          en: '45-minute scenic drive south of Marrakech past Lalla Takerkoust reservoir.',
          fr: 'Trajet panoramique de 45 minutes au sud de Marrakech jusqu’au plateau.',
        },
      },
      {
        time: { en: 'Flight', fr: 'Vol' },
        title: { en: 'Tandem Paragliding Above the Plateau', fr: 'Vol Biplace Face à l’Atlas' },
        detail: {
          en: 'Gear up with your pilot, take a few steps down the gentle slope, and soar over the valley.',
          fr: 'Équipement avec votre moniteur, décollage en douceur et vol panoramique au-dessus de la vallée.',
        },
      },
      {
        time: { en: 'Landing', fr: 'Atterrissage' },
        title: { en: 'Mint Tea & Return to Marrakech', fr: 'Thé à la Menthe & Retour' },
        detail: {
          en: 'Relax with refreshments after landing before heading back to your Marrakech riad.',
          fr: 'Moment de détente autour d’un thé à la menthe avant le retour à votre hôtel.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/paragliding-cover_6667ceec.jpg',
      alt: {
        en: 'Tandem paragliding flight above the sunlit ridges of Kik Plateau near Marrakech',
        fr: 'Vol en parapente biplace au-dessus des crêtes du plateau du Kik près de Marrakech',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/paragliding-cover_6667ceec.jpg',
        alt: {
          en: 'Colorful tandem paraglider soaring high over the Kik Plateau foothills',
          fr: 'Parapente coloré en plein vol au-dessus du plateau du Kik',
        },
      },
      {
        src: '/assets/aistudio/paragliding-2__4__b63ba55f.jpg',
        alt: {
          en: 'Aerial GoPro perspective of pilot and passenger flying over red Moroccan canyons',
          fr: 'Vue aérienne en plein vol biplace au-dessus des vallées de l’Atlas',
        },
      },
      {
        src: '/assets/aistudio/paragliding-2__2__f626ddb1.jpg',
        alt: {
          en: 'Certified tandem paragliding pilot gliding gently over Aguergour ridge',
          fr: 'Moniteur diplômé et passager planant face au panorama d’Aguergour',
        },
      },
      {
        src: '/assets/aistudio/paragliding-2__1__58f5a028.jpg',
        alt: {
          en: 'Smiling passenger looking up at the yellow paragliding wing against deep blue sky',
          fr: 'Passagère souriante en vol sous l’aile de parapente dans un ciel bleu limpide',
        },
      },
      {
        src: '/assets/aistudio/paragliding-2__3__65b33dac.jpg',
        alt: {
          en: 'Group of travelers and certified flight instructors suited up at Kik Plateau takeoff site',
          fr: 'Équipe de moniteurs et voyageurs prêts au décollage sur le plateau du Kik',
        },
      },
    ],
    seo: {
      title: {
        en: 'Paragliding Kik Plateau Marrakech | Momo Morocco Tours',
        fr: 'Parapente Plateau du Kik Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book a tandem paragliding experience at Kik Plateau near Marrakech with certified pilots and transfers on WhatsApp.',
        fr: 'Réservez votre baptême en parapente au plateau du Kik près de Marrakech avec moniteur certifié et transfert sur WhatsApp.',
      },
      keywords: {
        en: 'paragliding Marrakech, Kik Plateau paragliding, tandem flight Morocco',
        fr: 'parapente Marrakech, parapente plateau du Kik, vol biplace Maroc',
      },
    },
  },
  {
    id: 10,
    slug: {
      en: 'moroccan-hammam-massage',
      fr: 'hammam-massage-marocain',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29340430472279497/212714974093',
    category: 'transport_wellness',
    city: 'Marrakech',
    duration: { en: '2 Hours (Hammam + Massage)', fr: '2 Heures (Hammam + Massage)' },
    format: { en: 'Private Spa Sanctuary', fr: 'Spa Traditionnel Privatif' },
    pricing: {
      amountEur: 40,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Traditional 45-min Hammam + 50-min argan oil massage · Riad transfer option',
        fr: 'Hammam 45 min + massage à l’argan 50 min · Transfert riad en option',
      },
    },
    title: {
      en: 'Moroccan Hammam & Massage Experience',
      fr: 'Expérience Hammam Traditionnel & Massage Marocain',
    },
    summary: {
      en: 'Unwind in a serene zellige-tiled Marrakech spa with traditional black soap scrub, ghassoul clay wrap, and warm argan oil massage.',
      fr: 'Détendez-vous dans un spa marocain authentique avec gommage au savon noir, enveloppement au ghassoul et massage à l’huile d’argan.',
    },
    description: {
      en: 'Restore your energy after desert travel or exploring Marrakech’s souks. Step into a warm, rose-petal-scented marble hammam for a traditional eucalyptus black soap exfoliation with a kessa glove, followed by a soothing 50-minute full-body massage using pure Moroccan argan oil.',
      fr: 'Offrez-vous une parenthèse de bien-être absolu à Marrakech. Profitez d’un hammam chaud parfumé aux pétales de rose avec gommage traditionnel au savon noir et gant kessa, suivi d’un massage relaxant du corps entier à l’huile d’argan pure.',
    },
    meetingPoint: {
      en: 'Marrakech Spa Pickup Available from Your Hotel or Riad',
      fr: 'Transfert inclus depuis votre Hôtel ou Riad à Marrakech',
    },
    highlights: {
      en: [
        'Traditional Moroccan steam bath in ornate zellige & marble rooms',
        'Authentic Savon Noir (black olive soap) and Kessa glove exfoliation',
        '50-minute relaxing argan & essential oil full-body massage',
        'Herbal mint tea and rose-water refreshment in the lounge',
      ],
      fr: [
        'Bain de vapeur traditionnel dans des salles en zellige et marbre',
        'Gommage authentique au savon noir à l’eucalyptus et gant kessa',
        'Massage relaxant de 50 minutes à l’huile d’argan marocaine',
        'Thé à la menthe et eau de rose offerts en salle de repos',
      ],
    },
    included: {
      en: [
        '45-minute traditional Hammam ritual with scrub & clay mask',
        '50-minute full-body relaxing argan oil massage',
        'Private changing room, towels, slippers, and herbal tea',
        'Optional round-trip riad transfer in Marrakech',
      ],
      fr: [
        '45 minutes de rituel Hammam traditionnel avec gommage et masque',
        '50 minutes de massage relaxant à l’huile d’argan',
        'Serviettes, peignoir, chaussons et thé à la menthe inclus',
        'Transfert aller-retour possible depuis votre hébergement',
      ],
    },
    itinerary: [
      {
        time: { en: 'Step 01', fr: 'Étape 01' },
        title: { en: 'Steam Room & Black Soap Exfoliation', fr: 'Vapeur & Gommage au Savon Noir' },
        detail: {
          en: 'Relax in gentle eucalyptus steam while your attendant performs a revitalizing traditional scrub.',
          fr: 'Détente dans la chaleur douce avant un gommage purifiant au savon noir et gant kessa.',
        },
      },
      {
        time: { en: 'Step 02', fr: 'Étape 02' },
        title: { en: 'Atlas Ghassoul Clay & Rose Water Rinse', fr: 'Enveloppement au Ghassoul' },
        detail: {
          en: 'Nourish skin with mineral-rich Atlas mountain clay infused with orange blossom water.',
          fr: 'Soin minéral nourrissant à l’argile de l’Atlas et à la fleur d’oranger.',
        },
      },
      {
        time: { en: 'Step 03', fr: 'Étape 03' },
        title: { en: 'Warm Argan Oil Massage & Mint Tea', fr: 'Massage à l’Argan & Thé à la Menthe' },
        detail: {
          en: 'Unwind in a candlelit treatment room with pure argan oil before enjoying warm mint tea.',
          fr: 'Massage complet en cabine apaisante suivi d’une pause thé traditionnelle.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/hammam-2__4__c9f5d166.jpeg',
      alt: {
        en: 'Traditional zellige-tiled Moroccan Hammam interior illuminated by brass lanterns and rose petals',
        fr: 'Intérieur d’un hammam marocain traditionnel en zellige décoré de pétales de rose',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/hammam-2__4__c9f5d166.jpeg',
        alt: {
          en: 'Zellige-tiled Moroccan hammam chamber with brass fountain and rose petals',
          fr: 'Salle de hammam marocain en zellige et fontaine en laiton',
        },
      },
      {
        src: '/assets/aistudio/hammam-2__1__7dc63665.jpeg',
        alt: {
          en: 'Intimate traditional Moroccan hammam room with kessa gloves and copper bowls',
          fr: 'Cabine de hammam traditionnel avec gants kessa et seau en cuivre',
        },
      },
      {
        src: '/assets/aistudio/hammam-2__3__7ce7cf95.jpeg',
        alt: {
          en: 'Spa therapist pouring warm water from a copper bowl inside a Moroccan mosaic bath',
          fr: 'Soin traditionnel à l’eau tiède dans un bassin en mosaïque',
        },
      },
      {
        src: '/assets/aistudio/hammam-2__2__1f5fbfd9.jpeg',
        alt: {
          en: 'Relaxing Moroccan argan oil back massage in a tranquil spa room',
          fr: 'Massage relaxant à l’huile d’argan dans un spa à Marrakech',
        },
      },
      {
        src: '/assets/aistudio/hammam-2__5__37edddf5.jpeg',
        alt: {
          en: 'Spa & Massage Marrakech candlelit relaxation suite',
          fr: 'Espace détente Spa & Massage Marrakech aux chandelles',
        },
      },
    ],
    seo: {
      title: {
        en: 'Moroccan Hammam & Massage Marrakech | Momo Morocco Tours',
        fr: 'Hammam & Massage Traditionnel Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book an authentic Moroccan Hammam & argan oil massage in Marrakech with black soap scrub and spa transfers via WhatsApp.',
        fr: 'Réservez votre hammam traditionnel et massage à l’huile d’argan à Marrakech avec prise en charge sur WhatsApp.',
      },
      keywords: {
        en: 'Moroccan hammam Marrakech, spa massage Marrakech, traditional hammam',
        fr: 'hammam Marrakech, massage argan Marrakech, spa traditionnel Maroc',
      },
    },
  },
  {
    id: 11,
    slug: {
      en: 'agafay-desert-trip',
      fr: 'excursion-desert-agafay',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29706981432246427/212714974093',
    category: 'marrakech',
    city: 'Agafay Desert (Marrakech)',
    duration: { en: 'Half-Day or Sunset Evening', fr: 'Demi-Journée ou Soirée Coucher de Soleil' },
    format: { en: 'Desert Camp, Pool, Camel & Dinner', fr: 'Camp Désert, Piscine, Chameau & Dîner' },
    pricing: {
      amountEur: 50,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Sunset camel + Berber dinner · Pool pass & quad add-ons on WhatsApp',
        fr: 'Dromadaire + dîner berbère · Options piscine & quad sur WhatsApp',
      },
    },
    title: {
      en: 'Agafay Desert Trip',
      fr: 'Excursion dans le Désert d’Agafay',
    },
    summary: {
      en: 'Escape to the stone dunes of Agafay Desert just outside Marrakech: desert camp pool day pass, sunset camel ride, optional quad, and Berber dinner under the stars.',
      fr: 'Évadez-vous dans les dunes minérales du désert d’Agafay près de Marrakech : journée piscine en camp du désert, balade à dromadaire au coucher du soleil, quad en option et dîner berbère sous les étoiles.',
    },
    description: {
      en: 'Just 40 minutes from Marrakech, the sweeping rocky hills of the Agafay Desert offer a serene desert escape facing the High Atlas Mountains. Spend the afternoon by a panoramic desert camp pool, ride camels across the golden ridge at sunset, add an optional quad bike adventure, and gather around the campfire for a lantern-lit Moroccan dinner with live traditional music.',
      fr: 'À seulement 40 minutes de Marrakech, les collines rocailleuses du désert d’Agafay offrent une véritable évasion désertique face aux sommets du Haut Atlas. Profitez d’une piscine panoramique au cœur du désert, d’une promenade à dromadaire au coucher du soleil, d’une session quad en option et d’un dîner marocain aux chandelles avec musique traditionnelle autour du feu.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel / Riad Pickup (Morning Pool Pass or 16:00 Sunset Departure)',
      fr: 'Prise en charge à votre Hôtel / Riad à Marrakech (Journée Piscine ou Départ 16h00)',
    },
    highlights: {
      en: [
        'Scenic round-trip transfer from Marrakech to the Agafay stone desert',
        'Sunset camel ride across rocky dunes overlooking the High Atlas',
        'Traditional lantern-lit Moroccan dinner under Berber tents with live folk music',
        'Optional daytime desert infinity pool access and ATV quad biking',
      ],
      fr: [
        'Transfert aller-retour depuis Marrakech vers le désert minéral d’Agafay',
        'Balade à dos de dromadaire au coucher du soleil face au Haut Atlas',
        'Dîner marocain aux lanternes sous tente berbère avec musique live',
        'Options journée piscine panoramique et randonnée en quad',
      ],
    },
    included: {
      en: [
        'Air-conditioned pickup and drop-off at your Marrakech hotel or riad',
        'Welcome Moroccan mint tea and pastries at the desert camp',
        'Sunset camel trek (or chosen camp formula) with local hosts',
        '3-course traditional Moroccan dinner with evening entertainment',
      ],
      fr: [
        'Transfert climatisé aller-retour depuis votre hôtel ou riad à Marrakech',
        'Thé à la menthe de bienvenue et pâtisseries marocaines au camp',
        'Balade à dromadaire au coucher du soleil (selon la formule choisie)',
        'Dîner marocain 3 plats sous les étoiles avec animation musicale',
      ],
    },
    itinerary: [
      {
        time: { en: '16:00', fr: '16h00' },
        title: { en: 'Marrakech Pickup & Drive to Agafay', fr: 'Départ de Marrakech vers Agafay' },
        detail: {
          en: 'Depart your accommodation for a comfortable 40-minute drive into the arid desert plateau.',
          fr: 'Prise en charge à votre hébergement et trajet confortable de 40 minutes vers le plateau désertique.',
        },
      },
      {
        time: { en: '17:15', fr: '17h15' },
        title: { en: 'Sunset Camel Ride & Desert Views', fr: 'Balade à Dromadaire & Coucher de Soleil' },
        detail: {
          en: 'Dress in traditional nomadic scarves and ride camels across the ridge as golden hour lights the Atlas peaks.',
          fr: 'Partez pour une promenade à dromadaire sur les crêtes dorées face aux sommets de l’Atlas.',
        },
      },
      {
        time: { en: '19:30', fr: '19h30' },
        title: { en: 'Starlit Moroccan Dinner & Campfire', fr: 'Dîner sous les Étoiles & Feu de Camp' },
        detail: {
          en: 'Dine poolside or under a candlelit Berber tent on slow-cooked tagines with Gnawa rhythms and fire show before returning to Marrakech.',
          fr: 'Savourez tajines et spécialités marocaines au bord de la piscine ou sous tente berbère avec spectacle avant le retour.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/agafay_2__3__63872db2.jpeg',
      alt: {
        en: 'Agafay Desert luxury camp illuminated swimming pool, lanterns, and Moroccan carpets at night',
        fr: 'Piscine illuminée, lanternes et tapis marocains de nuit dans un camp du désert d’Agafay',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/agafay_2__3__63872db2.jpeg',
        alt: {
          en: 'Illuminated desert camp pool and Moroccan rugs at night in Agafay',
          fr: 'Piscine illuminée et tapis marocains au camp du désert d’Agafay',
        },
      },
      {
        src: '/assets/aistudio/agafay_2__5__7f29b096.jpeg',
        alt: {
          en: 'Camel caravan crossing the stone dunes of Agafay Desert near Marrakech',
          fr: 'Caravane de dromadaires dans les dunes rocheuses d’Agafay près de Marrakech',
        },
      },
      {
        src: '/assets/aistudio/agafay_2__1__66775578.jpeg',
        alt: {
          en: 'Quad biking trail overlooking the rocky Agafay Desert hills',
          fr: 'Excursion en quad sur les pistes du désert d’Agafay',
        },
      },
      {
        src: '/assets/aistudio/agafay_2__2__9763ee29.jpeg',
        alt: {
          en: 'Traditional Gnawa musicians playing castanets and drums at sunset in Agafay',
          fr: 'Musiciens Gnawa traditionnels jouant au coucher du soleil dans le désert d’Agafay',
        },
      },
      {
        src: '/assets/aistudio/agafay_2__4__ee1bdc7a.jpeg',
        alt: {
          en: 'Evening campfire celebration with guests in the Agafay Desert',
          fr: 'Soirée festive autour du feu de camp dans le désert d’Agafay',
        },
      },
    ],
    seo: {
      title: {
        en: 'Agafay Desert Trip from Marrakech | Momo Morocco Tours',
        fr: 'Excursion Désert d’Agafay depuis Marrakech | Momo Morocco Tours',
      },
      description: {
        en: 'Book an Agafay Desert trip from Marrakech with sunset camel ride, desert camp pool, optional quad biking, and Berber dinner on WhatsApp.',
        fr: 'Réservez votre excursion dans le désert d’Agafay depuis Marrakech : dromadaire au coucher du soleil, piscine, quad et dîner berbère sur WhatsApp.',
      },
      keywords: {
        en: 'Agafay Desert trip, Agafay desert dinner Marrakech, Agafay camel ride, Marrakech desert camp',
        fr: 'excursion désert Agafay, dîner désert Agafay Marrakech, chameau Agafay, camp désert Marrakech',
      },
    },
  },
  {
    id: 12,
    slug: {
      en: '3-days-2-nights-sahara-desert-tour',
      fr: 'circuit-desert-sahara-3-jours',
    },
    whatsappCatalogUrl: 'https://wa.me/p/29659300793689762/212714974093',
    category: 'desert_north',
    city: 'Merzouga Sahara',
    duration: { en: '3 Days / 2 Nights', fr: '3 Jours / 2 Nuits' },
    format: { en: 'Marrakech to Sahara Expedition', fr: 'Circuit Désert depuis Marrakech' },
    pricing: {
      amountEur: 95,
      priceType: 'per_person',
      unit: { en: 'per person', fr: 'par personne' },
      note: {
        en: 'Standard 3D/2N camp + camel trek · Luxury camp & private 4x4 from €260',
        fr: 'Circuit 3J/2N bivouac standard · Option camp de luxe ou 4x4 privé dès 260 €',
      },
    },
    title: {
      en: '3 Days / 2 Nights Sahara Desert Tour',
      fr: 'Circuit Désert du Sahara 3 Jours / 2 Nuits (Merzouga)',
    },
    summary: {
      en: 'Journey across the High Atlas, Ait Benhaddou, Todra Gorge, and Dades Valley to Merzouga’s Erg Chebbi dunes and luxury desert camp.',
      fr: 'Traversez le Haut Atlas, Aït Ben Haddou, les gorges du Todra et la vallée du Dadès jusqu’aux dunes de Merzouga et bivouac.',
    },
    description: {
      en: 'Our flagship Moroccan expedition connects Marrakech with the towering golden dunes of Merzouga (Erg Chebbi). Cross the Tizi n’Tichka pass, walk the UNESCO mud-brick citadel of Ait Benhaddou, pass Ouarzazate’s Kasbah Taourirt and Atlas Film Studios, hike beneath 300-meter Todra Canyon walls, and sleep in a desert camp after a sunset camel caravan.',
      fr: 'Notre circuit phare entre Marrakech et les majestueuses dunes dorées de Merzouga (Erg Chebbi). Franchissez le col du Tizi n’Tichka, visitez le ksar UNESCO d’Aït Ben Haddou, Ouarzazate et ses studios, marchez dans les gorges du Todra et passez une nuit magique en camp du désert après une balade à dos de dromadaire.',
    },
    meetingPoint: {
      en: 'Marrakech Hotel or Riad Pickup (07:30) — Drop-off in Marrakech or Fes',
      fr: 'Prise en charge Hôtel ou Riad à Marrakech (07h30) — Retour Marrakech ou Fès',
    },
    highlights: {
      en: [
        'UNESCO ksar of Ait Benhaddou, Kasbah Taourirt, and Ouarzazate',
        'Scenic hairpin bends of Dades Gorge and towering Todra Canyon',
        'Sunset camel caravan into Erg Chebbi golden sand dunes',
        'Starlit Saharan dinner, campfire drums, and desert camp stay',
      ],
      fr: [
        'Ksar UNESCO d’Aït Ben Haddou, Kasbah Taourirt et Ouarzazate',
        'Routes panoramiques du Dadès et impressionnantes gorges du Todra',
        'Méharée à dos de dromadaire au coucher du soleil dans l’Erg Chebbi',
        'Dîner au bivouac, musique autour du feu et nuit dans le désert',
      ],
    },
    included: {
      en: [
        '3 days air-conditioned A/C minivan or 4x4 with experienced driver',
        '2 nights accommodation (1 night Dades Valley hotel + 1 night Merzouga desert camp)',
        'Sunset & sunrise camel trek in Erg Chebbi dunes',
        '2 dinners and 2 Moroccan breakfasts',
      ],
      fr: [
        '3 jours de transport climatisé (minibus ou 4x4) avec chauffeur-guide',
        '2 nuits d’hébergement (1 nuit vallée du Dadès + 1 nuit bivouac Merzouga)',
        'Balade à dromadaire coucher et lever du soleil à Erg Chebbi',
        '2 dîners et 2 petits-déjeuners inclus',
      ],
    },
    itinerary: [
      {
        time: { en: 'Day 01', fr: 'Jour 01' },
        title: {
          en: 'Marrakech → High Atlas → Ait Benhaddou → Dades Valley',
          fr: 'Marrakech → Haut Atlas → Aït Ben Haddou → Vallée du Dadès',
        },
        detail: {
          en: 'Cross Tizi n’Tichka (2,260m), tour Ait Benhaddou and Ouarzazate, and overnight in Dades Gorge.',
          fr: 'Passage du col du Tizi n’Tichka (2 260 m), visite d’Aït Ben Haddou et Ouarzazate, nuit dans le Dadès.',
        },
      },
      {
        time: { en: 'Day 02', fr: 'Jour 02' },
        title: {
          en: 'Todra Gorge → Merzouga Camel Caravan & Desert Camp',
          fr: 'Gorges du Todra → Méharée à Merzouga & Bivouac',
        },
        detail: {
          en: 'Walk beneath Todra Canyon cliffs, reach Erg Chebbi, ride camels at sunset, and enjoy campfire music.',
          fr: 'Balade dans les gorges du Todra, arrivée à Erg Chebbi, dromadaires au coucher du soleil et soirée nomade.',
        },
      },
      {
        time: { en: 'Day 03', fr: 'Jour 03' },
        title: {
          en: 'Sahara Sunrise → Draa / Ouarzazate → Marrakech or Fes',
          fr: 'Lever du Soleil sur les Dunes → Retour Marrakech ou Fès',
        },
        detail: {
          en: 'Watch sunrise over the dunes, enjoy breakfast at camp, and return via Ouarzazate or transfer north to Fes.',
          fr: 'Lever du soleil sur les dunes, petit-déjeuner au camp puis retour vers Marrakech ou transfert vers Fès.',
        },
      },
    ],
    primaryImage: {
      src: '/assets/aistudio/sahara-tour-cover_0e54220c.jpg',
      alt: {
        en: 'Camel caravan crossing golden Erg Chebbi Sahara sand dunes in Merzouga under clear blue skies',
        fr: 'Caravane de dromadaires traversant les dunes dorées du Sahara à Merzouga (Erg Chebbi)',
      },
    },
    gallery: [
      {
        src: '/assets/aistudio/sahara-tour-cover_0e54220c.jpg',
        alt: {
          en: 'Sunset camel caravan across golden Merzouga Sahara sand dunes',
          fr: 'Méharée à dos de dromadaire sur les dunes dorées de Merzouga',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__1__1c487ea3.jpeg',
        alt: {
          en: 'Erg Chebbi golden Sahara sand dunes and desert tracks in Merzouga',
          fr: 'Hautes dunes dorées d’Erg Chebbi et pistes du Sahara à Merzouga',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__3__13d16176.jpeg',
        alt: {
          en: 'Sahara Desert camp tents with Moroccan rugs and cushions at sunset',
          fr: 'Campement de tentes et tapis marocains dans le Sahara au coucher du soleil',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__2__36b72f05.jpeg',
        alt: {
          en: 'Candlelit Berber tent dinner with Moroccan tagines and live evening performance',
          fr: 'Dîner aux chandelles sous tente berbère avec tajines et animation traditionnelle',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__14__cf48321c.jpeg',
        alt: {
          en: 'Wide panoramic view of the fortified mud-brick ksar of Ait Benhaddou',
          fr: 'Vue panoramique sur le ksar fortifié d’Aït Ben Haddou inscrit à l’UNESCO',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__11__e984ae72.jpeg',
        alt: {
          en: 'UNESCO earthen fortress of Ait Benhaddou glowing in golden sunset light',
          fr: 'Ksar d’Aït Ben Haddou illuminé par le soleil couchant',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__12__528dd5b7.jpeg',
        alt: {
          en: 'Dramatic winding canyon road through the Dades Gorge valleys',
          fr: 'Route sinueuse spectaculaire des gorges du Dadès',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__4__bf579f8f.jpeg',
        alt: {
          en: 'Towering red canyon walls in Todra Gorge, Morocco',
          fr: 'Impressionnantes falaises rouges des gorges du Todra',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__7__601098df.jpeg',
        alt: {
          en: 'Historic Kasbah Taourirt in Ouarzazate along the Sahara route',
          fr: 'Kasbah Taourirt historique à Ouarzazate sur la route du Sahara',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__9__16efec62.jpeg',
        alt: {
          en: 'Iconic Atlas Film Studios entrance gate in Ouarzazate, Morocco',
          fr: 'Entrée des célèbres Atlas Studios de cinéma à Ouarzazate',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__8__4880cc96.jpeg',
        alt: {
          en: 'Monumental ancient film set statues at Atlas Studios in Ouarzazate',
          fr: 'Décors monumentaux de cinéma aux studios de Ouarzazate',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__10__08974902.jpeg',
        alt: {
          en: 'Earthen kasbahs rising above lush palm oasis groves beneath the Atlas Mountains',
          fr: 'Kasbahs en terre surplombant les palmeraies verdoyantes sur la route du désert',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__6__1048336c.jpeg',
        alt: {
          en: 'Verdant valley oasis along the southern Moroccan desert route',
          fr: 'Oasis verdoyante le long de l’itinéraire vers le Sahara',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__5__a0c2d4cd.jpeg',
        alt: {
          en: 'Ancient mud-brick towers and desert pathways of Ait Benhaddou ksar',
          fr: 'Tours en pisé et ruelles historiques du ksar d’Aït Ben Haddou',
        },
      },
      {
        src: '/assets/aistudio/sahara-tour-2__13__be7e95ca.jpeg',
        alt: {
          en: 'Scenic desert lodge poolside oasis along the southern Morocco tour',
          fr: 'Piscine d’oasis face aux collines désertiques sur la route du Sahara',
        },
      },
    ],
    seo: {
      title: {
        en: '3 Days 2 Nights Sahara Desert Tour Merzouga | Momo Morocco Tours',
        fr: 'Circuit Désert Sahara 3 Jours 2 Nuits Merzouga | Momo Morocco Tours',
      },
      description: {
        en: 'Book the 3-day Sahara Desert tour from Marrakech to Merzouga via Ait Benhaddou, Todra Gorge, camel trek, and desert camp on WhatsApp.',
        fr: 'Réservez le circuit Sahara 3 jours / 2 nuits depuis Marrakech : Aït Ben Haddou, Todra, Merzouga et nuit en bivouac sur WhatsApp.',
      },
      keywords: {
        en: 'Sahara desert tour, 3 days Merzouga tour, Marrakech to Sahara, Ait Benhaddou',
        fr: 'circuit désert Sahara, Merzouga 3 jours, Marrakech Sahara, bivouac désert Maroc',
      },
    },
  },
];

export function findTourBySlug(slug: string): MomoTour | undefined {
  return MOMO_TOURS.find(
    (tour) => tour.slug.en === slug || tour.slug.fr === slug
  );
}

export function getTourUrlPath(tour: MomoTour, lang: Language): string {
  return lang === 'fr'
    ? `/fr/circuits/${tour.slug.fr}`
    : `/en/tours/${tour.slug.en}`;
}
