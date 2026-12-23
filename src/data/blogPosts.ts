import { BlogCategory, BlogPost, Language } from '../types/tour';

export const BLOG_CATEGORY_LABELS: Record<BlogCategory | 'all', { en: string; fr: string }> = {
  all: { en: 'All Articles', fr: 'Tous les Articles' },
  marrakech: { en: 'Marrakech', fr: 'Marrakech' },
  desert: { en: 'Sahara & Agafay', fr: 'Sahara & Agafay' },
  daytrips: { en: 'Day Trips & North', fr: 'Excursions & Nord' },
  tips: { en: 'Travel Tips', fr: 'Conseils Voyage' },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: {
      en: 'first-timers-guide-marrakech-bahia-souks-jemaa-el-fna',
      fr: 'guide-marrakech-palais-bahia-souks-jemaa-el-fna',
    },
    category: 'marrakech',
    publishedAt: '2026-03-18',
    publishedLabel: { en: 'March 2026', fr: 'Mars 2026' },
    readMinutes: 5,
    title: {
      en: 'First-Timer’s Guide to Marrakech: Bahia Palace, Souks & Jemaa el-Fna',
      fr: 'Guide Marrakech : Palais Bahia, Souks & Place Jemaa el-Fna',
    },
    excerpt: {
      en: 'How to pace your first day inside the Red City—from tranquil zellige courtyards at morning opening to brass lantern alleys and sunset rooftop tea overlooking the Koutoubia.',
      fr: 'Comment organiser votre première journée dans la Ville Ocre : patios calmes du Palais Bahia dès l’ouverture, ruelles des souks et coucher de soleil face à la Koutoubia.',
    },
    author: 'Momo Morocco Tours',
    coverImage: {
      src: '/assets/aistudio/marrakech-activities-2__2__b8d2245b.jpeg',
      alt: {
        en: 'Place Jemaa el-Fna Marrakech at sunset with the Koutoubia minaret and horse carriage',
        fr: 'Place Jemaa el-Fna à Marrakech au coucher du soleil devant le minaret de la Koutoubia',
      },
    },
    sections: [
      {
        heading: {
          en: 'Start Early at Palais Bahia Before the Midday Sun',
          fr: 'Commencer tôt au Palais Bahia avant la chaleur de midi',
        },
        paragraphs: {
          en: [
            'Built in the late 19th century, Bahia Palace rewards visitors who arrive close to the 09:00 opening. Without crowds, sunlight slants cleanly across Carrara marble courtyards, carved cedarwood ceilings, and tranquil orange-tree gardens.',
            'Give yourself roughly an hour to trace the intricate geometric zellige tilework and painted zouak motifs before stepping north into the quieter backstreets of the Mellah and Riad Zitoun.',
          ],
          fr: [
            'Édifié à la fin du XIXe siècle, le Palais Bahia révèle toute sa beauté dès l’ouverture vers 09h00. Sans foule, la lumière matinale caresse les cours de marbre, les plafonds sculptés en cèdre et les jardins d’orangers.',
            'Prévoyez environ une heure pour admirer les zelliges géométriques et bois peints avant de rejoindre les ruelles animées de Riad Zitoun.',
          ],
        },
        image: {
          src: '/assets/aistudio/marrakech-activities-2__1__9aa744a3.jpeg',
          alt: {
            en: 'Sunlit marble courtyard, fountain, and carved Moroccan arches inside Palais Bahia',
            fr: 'Cour en marbre, fontaine et arches sculptées du Palais Bahia à Marrakech',
          },
        },
        figureCaption: {
          en: 'Fig. 1 — Central marble courtyard inside Palais Bahia in Marrakech Medina.',
          fr: 'Fig. 1 — La grande cour d’honneur en marbre du Palais Bahia à Marrakech.',
        },
      },
      {
        heading: {
          en: 'Navigating the Artisan Souks & Jardin Majorelle',
          fr: 'Flâner dans les Souks d’Artisans & le Jardin Majorelle',
        },
        paragraphs: {
          en: [
            'Rather than rushing through the covered souk galleries, divide the maze by craft guild: spice stalls near Rahba Kedima, dyed wool around Souk des Teinturiers, and hammered brass lanterns glowing near Souk Haddadine.',
            'In the afternoon, step outside the Medina walls to Gueliz for Jardin Majorelle—pairing shaded bamboo paths and desert cacti with Yves Saint Laurent’s cobalt-blue studio.',
          ],
          fr: [
            'Plutôt que de traverser les souks au pas de course, explorez-les par corps de métier : épices autour de Rahba Kedima, laine teinte au souk des teinturiers et lanternes en laiton vers Souk Haddadine.',
            'L’après-midi, sortez des remparts vers Guéliz pour découvrir le Jardin Majorelle, ses allées de bambous et sa célèbre villa bleu cobalt.',
          ],
        },
        tip: {
          en: 'Local tip: Book a trusted local guide for your first Medina walk so you skip confusing dead-ends and focus directly on authentic workshops.',
          fr: 'Conseil local : faites appel à un guide local agréé lors de votre première visite pour éviter les impasses et découvrir les véritables ateliers d’artisans.',
        },
        image: {
          src: '/assets/aistudio/marrakech-activities-2__4__8ac53a6c.jpeg',
          alt: {
            en: 'Handmade brass lanterns and vibrant Moroccan spice cones inside the Marrakech souks',
            fr: 'Lanternes en laiton et cônes d’épices colorées dans les souks de Marrakech',
          },
        },
        figureCaption: {
          en: 'Fig. 2 — Brass lantern makers and spice stalls along the Medina routes.',
          fr: 'Fig. 2 — Échoppes de lanternes artisanales et épices au cœur de la Médina.',
        },
      },
      {
        heading: {
          en: 'Golden Hour on Place Jemaa el-Fna',
          fr: 'L’heure dorée sur la Place Jemaa el-Fna',
        },
        paragraphs: {
          en: [
            'As afternoon cools, Place Jemaa el-Fna transforms completely. Freshly pressed orange juice carts line the perimeter, Gnaoua musicians tune their instruments, and the scent of grilled skewers drifts beneath the Koutoubia minaret.',
            'Watch the square shift from a rooftop terrace overlooking the plaza before strolling through the open-air stalls after dusk.',
          ],
          fr: [
            'À la tombée du jour, la place Jemaa el-Fna change totalement de visage : jus d’orange frais, musiciens gnaoua et étals fumants s’animent au pied de la Koutoubia.',
            'Observez le spectacle depuis une terrasse panoramique au coucher du soleil avant de déambuler au cœur de la place illuminée.',
          ],
        },
      },
    ],
    relatedTourIds: [3, 1, 10],
    seo: {
      title: {
        en: 'First-Timer Guide to Marrakech: Bahia Palace & Souks | Momo Morocco Tours',
        fr: 'Guide Marrakech : Palais Bahia, Souks & Jemaa el-Fna | Momo Morocco Tours',
      },
      description: {
        en: 'Plan your first day in Marrakech with our local guide to Bahia Palace, the artisan souks, Jardin Majorelle, and Place Jemaa el-Fna.',
        fr: 'Préparez votre visite de Marrakech : Palais Bahia, souks artisanaux, Jardin Majorelle et place Jemaa el-Fna avec nos conseils locaux.',
      },
      keywords: {
        en: 'Marrakech travel guide, Bahia Palace Marrakech, Marrakech souks, Jemaa el-Fna tips',
        fr: 'guide Marrakech, visiter Palais Bahia, souks Marrakech, place Jemaa el-Fna',
      },
    },
  },
  {
    id: 2,
    slug: {
      en: 'agafay-desert-vs-merzouga-sahara-which-desert-trip',
      fr: 'desert-agafay-ou-sahara-merzouga-quel-desert-choisir',
    },
    category: 'desert',
    publishedAt: '2026-03-14',
    publishedLabel: { en: 'March 2026', fr: 'Mars 2026' },
    readMinutes: 6,
    title: {
      en: 'Agafay Desert vs. Merzouga Sahara: Which Moroccan Desert Fits Your Trip?',
      fr: 'Désert d’Agafay ou Sahara de Merzouga : lequel choisir au Maroc ?',
    },
    excerpt: {
      en: 'Short on time in Marrakech or dreaming of towering golden Erg Chebbi dunes? Compare drive times, landscapes, camel treks, and desert camps side by side.',
      fr: 'Séjour court à Marrakech ou rêve de grandes dunes dorées à Erg Chebbi ? Comparatif concret des trajets, paysages, dromadaires et bivouacs.',
    },
    author: 'Momo Morocco Tours',
    coverImage: {
      src: '/assets/aistudio/sahara-tour-cover_0e54220c.jpg',
      alt: {
        en: 'Camel caravan crossing the golden sand dunes of Erg Chebbi in Merzouga Sahara',
        fr: 'Caravane de dromadaires sur les dunes dorées d’Erg Chebbi à Merzouga',
      },
    },
    sections: [
      {
        heading: {
          en: 'Agafay: The Stone Desert 40 Minutes From Marrakech',
          fr: 'Agafay : le désert minéral à 40 minutes de Marrakech',
        },
        paragraphs: {
          en: [
            'Many travelers are surprised to learn you do not need three days to experience desert silence outside Marrakech. Just forty minutes southwest of the city, the arid, moon-like hills of the Agafay plateau open out toward the snow-capped High Atlas.',
            'Agafay has rocky white-ochre dunes rather than soft Sahara sand—making it ideal for an afternoon pool pass, quad biking across dry canyons, sunset camel rides, and candlelit Berber dinners under a clear sky before sleeping back in your Marrakech riad.',
          ],
          fr: [
            'Beaucoup de voyageurs ignorent qu’il suffit de 40 minutes depuis Marrakech pour goûter au calme du désert. Le plateau rocailleux d’Agafay offre des collines ocres spectaculaires face aux sommets enneigés du Haut Atlas.',
            'Bien qu’il s’agisse d’un désert de pierre sans grandes dunes de sable, Agafay séduit par ses camps avec piscine, ses balades en quad ou à dromadaire au coucher du soleil et ses dîners berbères sous les étoiles avec retour le soir même.',
          ],
        },
        image: {
          src: '/assets/aistudio/agafay_2__3__63872db2.jpeg',
          alt: {
            en: 'Illuminated swimming pool and traditional Moroccan carpets at night in an Agafay desert camp',
            fr: 'Piscine illuminée et tapis marocains la nuit dans un camp du désert d’Agafay',
          },
        },
        figureCaption: {
          en: 'Fig. 1 — Evening poolside lanterns at a rocky Agafay Desert camp near Marrakech.',
          fr: 'Fig. 1 — Soirée aux lanternes au bord de la piscine dans un camp d’Agafay.',
        },
      },
      {
        heading: {
          en: 'Merzouga (Erg Chebbi): The Classic Golden Sand Dunes',
          fr: 'Merzouga (Erg Chebbi) : les grandes dunes de sable doré du Sahara',
        },
        paragraphs: {
          en: [
            'If your heart is set on sweeping, wind-sculpted orange sand dunes rising 150 meters above the horizon, Merzouga is worth every kilometer. Located roughly 9 hours southeast of Marrakech across the High Atlas, the journey itself is half the magic.',
            'Our classic 3 Days / 2 Nights Sahara expedition turns the drive into an unforgettable itinerary—stopping at the UNESCO mud-brick ksar of Ait Benhaddou, Ouarzazate, Dades Valley, and towering Todra Gorge before reaching Erg Chebbi for a sunset camel trek and overnight desert camp.',
          ],
          fr: [
            'Si vous rêvez d’immenses vagues de sable fin atteignant 150 mètres de hauteur, Merzouga reste irremplaçable. Situé à environ 9 heures de route au sud-est de Marrakech, le trajet fait partie intégrante de l’aventure.',
            'Notre circuit 3 Jours / 2 Nuits relie Marrakech aux dunes d’Erg Chebbi en passant par le col du Tizi n’Tichka, le ksar UNESCO d’Aït Ben Haddou, la vallée du Dadès et les gorges du Todra avant la méharée et la nuit en bivouac.',
          ],
        },
        tip: {
          en: 'Decision rule: Have fewer than 3 free days? Choose Agafay Sunset & Dinner. Have 3+ days and traveling between Marrakech and Fes? Book the Merzouga 3-Day Sahara Tour.',
          fr: 'Comment trancher : moins de 3 jours disponibles ? Optez pour le coucher de soleil à Agafay. Vous disposez de 3 jours ou reliez Marrakech à Fès ? Partez à Merzouga.',
        },
        image: {
          src: '/assets/aistudio/sahara-tour-2__3__13d16176.jpeg',
          alt: {
            en: 'Desert camp Berber tents overlooking golden Merzouga Sahara sand dunes at dusk',
            fr: 'Tentes berbères d’un bivouac face aux dunes dorées de Merzouga au crépuscule',
          },
        },
        figureCaption: {
          en: 'Fig. 2 — Sunset camp overlooking the Erg Chebbi sand dunes in Merzouga.',
          fr: 'Fig. 2 — Bivouac au pied des dunes dorées de l’Erg Chebbi à Merzouga.',
        },
      },
    ],
    relatedTourIds: [12, 11],
    seo: {
      title: {
        en: 'Agafay Desert vs Merzouga Sahara Comparison | Momo Morocco Tours',
        fr: 'Désert d’Agafay ou Merzouga Sahara : Comparatif | Momo Morocco Tours',
      },
      description: {
        en: 'Compare Agafay Desert day/evening trips from Marrakech with 3-day Merzouga Sahara dune tours to choose the best Moroccan desert experience.',
        fr: 'Comparez le désert d’Agafay près de Marrakech et le circuit Sahara de Merzouga 3 jours pour choisir votre excursion idéale au Maroc.',
      },
      keywords: {
        en: 'Agafay vs Sahara, Agafay desert Marrakech, Merzouga 3 days tour, Morocco desert comparison',
        fr: 'Agafay ou Merzouga, désert Agafay Marrakech, circuit Sahara 3 jours, bivouac Maroc',
      },
    },
  },
  {
    id: 3,
    slug: {
      en: 'best-day-trips-from-marrakech-ourika-ouzoud-essaouira',
      fr: 'meilleures-excursions-journee-marrakech-ourika-ouzoud-essaouira',
    },
    category: 'daytrips',
    publishedAt: '2026-03-09',
    publishedLabel: { en: 'March 2026', fr: 'Mars 2026' },
    readMinutes: 5,
    title: {
      en: 'Best Day Trips From Marrakech: Ourika Valley, Ouzoud Waterfalls & Essaouira',
      fr: 'Les Meilleures Excursions depuis Marrakech : Ourika, Ouzoud & Essaouira',
    },
    excerpt: {
      en: 'Swap the busy Medina for cool mountain waterfalls, Atlantic sea breezes, or Berber terraced valleys—and learn which day trip matches your pace.',
      fr: 'Échappez à l’effervescence de la médina le temps d’une journée entre cascades de l’Atlas, brise atlantique et villages berbères.',
    },
    author: 'Momo Morocco Tours',
    coverImage: {
      src: '/assets/aistudio/ouzoud-2__2__0e0989ff.jpg',
      alt: {
        en: 'Towering 110-meter Ouzoud Waterfalls surrounded by olive cliffs and wooden boats',
        fr: 'Les chutes spectaculaires d’Ouzoud hautes de 110 mètres avec barques traditionnelles',
      },
    },
    sections: [
      {
        heading: {
          en: 'Ourika Valley: Closest Escape Into the High Atlas (1 Hour)',
          fr: 'Vallée de l’Ourika : l’évasion la plus proche dans l’Atlas (1h)',
        },
        paragraphs: {
          en: [
            'If you want mountain air without a long drive, the Ourika Valley sits just 60 kilometers south of Marrakech. Following the river into Setti Fatma takes you past olive groves, traditional clay villages, and aromatic Berber gardens.',
            'Hike with a local guide up shaded rock steps to the cascading mountain falls, then dine at low riverside tables cooled by the stream.',
          ],
          fr: [
            'À seulement 1 heure au sud de Marrakech, la vallée de l’Ourika offre un dépaysement immédiat. En longeant la rivière jusqu’à Setti Fatma, vous traversez vergers verdoyants, maisons traditionnelles et jardins de plantes aromatiques.',
            'Une courte randonnée guidée mène aux cascades avant un déjeuner convivial au bord de l’eau.',
          ],
        },
        image: {
          src: '/assets/aistudio/ourika-2__5__a2359f47.jpg',
          alt: {
            en: 'Lush green Ourika Valley river flowing below snow-dusted High Atlas mountain peaks',
            fr: 'Rivière verte de la vallée de l’Ourika face aux sommets enneigés du Haut Atlas',
          },
        },
        figureCaption: {
          en: 'Fig. 1 — The green Ourika Valley river valley with High Atlas snow peaks beyond.',
          fr: 'Fig. 1 — La vallée verdoyante de l’Ourika au pied des sommets du Haut Atlas.',
        },
      },
      {
        heading: {
          en: 'Ouzoud Waterfalls: North Africa’s Tallest Cascades (2.5 Hours)',
          fr: 'Cascades d’Ouzoud : les plus hautes chutes d’Afrique du Nord (2h30)',
        },
        paragraphs: {
          en: [
            'At 110 meters high, Ouzoud offers dramatic triple-tiered falls plunging into red-rock pools framed by ancient olive trees. Along the shaded rim, troops of wild Barbary macaques regularly greet visitors.',
            'Take one of the small wooden rowboats right up to the spray zone before climbing to a sunlit terrace overlooking the entire gorge.',
          ],
          fr: [
            'Culminant à 110 mètres, les cascades d’Ouzoud déversent leurs eaux rouges le long de falaises entourées d’oliviers. Sur les sentiers ombragés, il est fréquent d’apercevoir des macaques de Barbarie en liberté.',
            'Embarquez en barque traditionnelle jusqu’au pied de la brume avant de déjeuner face aux chutes.',
          ],
        },
      },
      {
        heading: {
          en: 'Essaouira: Atlantic Sea Walls & Blue Boats (2.5 Hours)',
          fr: 'Essaouira : remparts sur l’Atlantique & port bleu (2h30)',
        },
        paragraphs: {
          en: [
            'When Marrakech summer temperatures climb, head west to Essaouira—known historically as Mogador. Ocean breezes keep the UNESCO medina refreshingly cool all year.',
            'Stroll past cannon-lined Portuguese ramparts, watch fishermen unload blue wooden boats beside swirling seagulls, and sample fresh sea bream and prawns grilled near the harbor.',
          ],
          fr: [
            'Lorsque la chaleur monte à Marrakech, cap à l’ouest vers Essaouira. Grâce aux alizés atlantiques, l’ancienne Mogador profite d’un climat doux toute l’année.',
            'Promenez-vous sur les remparts de la Skala, photographiez les barques bleues du port et savourez poissons et fruits de mer grillés sur place.',
          ],
        },
        image: {
          src: '/assets/aistudio/essaouira-2__2__c72ad753.jpeg',
          alt: {
            en: 'Blue wooden fishing boats moored beside stone sea rampart arches in Essaouira',
            fr: 'Barques bleues traditionnelles devant les arches des remparts d’Essaouira',
          },
        },
        figureCaption: {
          en: 'Fig. 2 — Traditional blue fishing boats beneath the sea walls of Essaouira harbor.',
          fr: 'Fig. 2 — Barques de pêche bleues au pied des remparts maritimes d’Essaouira.',
        },
      },
    ],
    relatedTourIds: [4, 7, 6],
    seo: {
      title: {
        en: 'Best Day Trips From Marrakech: Ourika, Ouzoud, Essaouira | Momo Morocco Tours',
        fr: 'Meilleures Excursions depuis Marrakech : Ourika, Ouzoud & Essaouira',
      },
      description: {
        en: 'Compare Marrakech’s top day excursions: Ourika Valley waterfalls, 110m Ouzoud cascades, and Essaouira Atlantic harbor with private or small-group transport.',
        fr: 'Découvrez les meilleures excursions à la journée au départ de Marrakech : vallée de l’Ourika, cascades d’Ouzoud et côte d’Essaouira.',
      },
      keywords: {
        en: 'day trips from Marrakech, Ourika vs Ouzoud, Essaouira day trip, Marrakech excursions',
        fr: 'excursions depuis Marrakech, vallée Ourika, cascades Ouzoud, journée Essaouira',
      },
    },
  },
  {
    id: 4,
    slug: {
      en: 'sunrise-over-marrakech-hot-air-balloon-and-kik-plateau-paragliding',
      fr: 'lever-du-soleil-marrakech-montgolfiere-et-parapente-kik',
    },
    category: 'tips',
    publishedAt: '2026-03-03',
    publishedLabel: { en: 'March 2026', fr: 'Mars 2026' },
    readMinutes: 4,
    title: {
      en: 'Sunrise & Sky Over Marrakech: Hot Air Balloon vs. Kik Plateau Paragliding',
      fr: 'Prendre de la hauteur à Marrakech : Montgolfière ou Parapente au Plateau du Kik',
    },
    excerpt: {
      en: 'What to wear, when pickup arrives, and how floating gently above desert palm groves compares with tandem paragliding above Lalla Takerkoust.',
      fr: 'Tenue idéale, horaires de départ et sensations comparées entre un vol matinal en montgolfière et un baptême en parapente biplace.',
    },
    author: 'Momo Morocco Tours',
    coverImage: {
      src: '/assets/aistudio/balloon-2__4__282d6438.jpeg',
      alt: {
        en: 'Colorful hot air balloons drifting above Marrakech desert plains at dawn',
        fr: 'Montgolfières colorées s’élevant dans le ciel de Marrakech au lever du soleil',
      },
    },
    sections: [
      {
        heading: {
          en: 'Floating Above the Jbilets at Dawn by Hot Air Balloon',
          fr: 'Survolez Marrakech à l’aube en montgolfière',
        },
        paragraphs: {
          en: [
            'Hot air balloon mornings start before daybreak—typically between 05:30 and 06:00 depending on the season. As burners roar to life at the desert launch field, guests sip hot Moroccan tea and coffee while giant envelopes glow in the twilight.',
            'Once airborne, the basket rises smoothly to panoramic altitude facing snow-dusted Atlas ridges and quiet red-earth Berber hamlets, followed by a relaxed Moroccan breakfast inside a Caidal tent.',
          ],
          fr: [
            'L’expérience montgolfière débute avant l’aube, entre 05h30 et 06h00 selon la saison. Sur le terrain d’envol, le spectacle du gonflage aux lueurs des brûleurs s’accompagne d’un café et thé chauds.',
            'En vol, le silence est saisissant face aux crêtes de l’Atlas et aux villages en pisé, avant un petit-déjeuner berbère servi sous tente caïdale après l’atterrissage.',
          ],
        },
        tip: {
          en: 'What to wear: Bring a light windbreaker or sweater for the 06:00 desert chill, flat closed shoes, sunglasses, and a fully charged phone.',
          fr: 'Tenue conseillée : prévoyez un coupe-vent ou pull léger pour la fraîcheur de 06h00, des chaussures fermées et vos lunettes de soleil.',
        },
      },
      {
        heading: {
          en: 'Tandem Paragliding Over Kik Plateau & Lalla Takerkoust',
          fr: 'Baptême en parapente biplace au Plateau du Kik',
        },
        paragraphs: {
          en: [
            'Prefer daytime flight flexibility and sweeping mountain ridge thermals? Head 45 minutes south of Marrakech to Aguergour ridge on the Kik Plateau.',
            'No previous experience is needed—your certified tandem instructor handles inflation and steering while you take a few short steps down the grassy slope and soar high above Lalla Takerkoust Lake.',
          ],
          fr: [
            'Si vous préférez un horaire en milieu de journée et la sensation du vol libre face à un lac de montagne, direction les crêtes d’Aguergour sur le plateau du Kik.',
            'Aucune expérience n’est requise : votre moniteur diplômé gère tout le décollage en douceur jusqu’au survol panoramique du lac Lalla Takerkoust.',
          ],
        },
        image: {
          src: '/assets/aistudio/paragliding-cover_6667ceec.jpg',
          alt: {
            en: 'Tandem paragliding wing soaring above red Atlas ridges on the Kik Plateau',
            fr: 'Parapente biplace volant au-dessus des crêtes du plateau du Kik près de Marrakech',
          },
        },
        figureCaption: {
          en: 'Fig. 1 — Tandem paragliding ridge launch overlooking the Atlas foothills.',
          fr: 'Fig. 1 — Vol en parapente biplace face aux reliefs du plateau du Kik.',
        },
      },
    ],
    relatedTourIds: [2, 9],
    seo: {
      title: {
        en: 'Hot Air Balloon vs Paragliding in Marrakech | Momo Morocco Tours',
        fr: 'Montgolfière ou Parapente à Marrakech : Le Guide | Momo Morocco Tours',
      },
      description: {
        en: 'Everything you need to know before booking a sunrise hot air balloon flight or Kik Plateau tandem paragliding experience near Marrakech.',
        fr: 'Tout savoir avant de réserver votre vol en montgolfière au lever du soleil ou votre baptême en parapente au plateau du Kik près de Marrakech.',
      },
      keywords: {
        en: 'Marrakech hot air balloon tips, Kik Plateau paragliding, aerial experiences Marrakech',
        fr: 'conseils montgolfière Marrakech, parapente plateau du Kik, activités aériennes Maroc',
      },
    },
  },
  {
    id: 5,
    slug: {
      en: 'private-transfers-and-hammam-recovery-marrakech-tips',
      fr: 'transferts-prives-et-hammam-traditionnel-conseils-marrakech',
    },
    category: 'tips',
    publishedAt: '2026-02-26',
    publishedLabel: { en: 'February 2026', fr: 'Février 2026' },
    readMinutes: 4,
    title: {
      en: 'Smooth Arrivals in Morocco: Private Airport Transfers & Traditional Hammam Recovery',
      fr: 'Arrivée sereine au Maroc : Chauffeur Privé & Pause Hammam Traditionnel',
    },
    excerpt: {
      en: 'Skip Marrakech airport taxi haggling with a pre-booked 24/7 private vehicle—then pair your first or final day with an authentic Savon Noir hammam and argan oil massage.',
      fr: 'Évitez les négociations à l’aéroport grâce à un transfert privé 24h/24, et récupérez du voyage avec un rituel hammam au savon noir et massage à l’argan.',
    },
    author: 'Momo Morocco Tours',
    coverImage: {
      src: '/assets/aistudio/private-car-cover__1__4c4c27c6.jpg',
      alt: {
        en: 'Luxury black Mercedes V-Class private transfer minivan ready for Marrakech pickup',
        fr: 'Van privé Mercedes Classe V noir avec chauffeur prêt pour votre prise en charge à Marrakech',
      },
    },
    sections: [
      {
        heading: {
          en: 'Why Pre-Book a 24/7 Private Chauffeur From RAK Airport',
          fr: 'Pourquoi réserver un chauffeur privé 24h/24 à l’aéroport de Marrakech',
        },
        paragraphs: {
          en: [
            'Marrakech Menara Airport arrivals can feel hectic, especially after late-night flights or when your riad sits deep inside a pedestrian-only Medina alley.',
            'Booking a licensed 24/7 private vehicle guarantees flight tracking, bottled water, clear WhatsApp coordination, and direct drop-off at the closest vehicle gate—with staff guiding you safely to your riad door.',
          ],
          fr: [
            'L’arrivée à l’aéroport Marrakech-Ménara peut surprendre, surtout tard le soir ou lorsque votre riad se situe dans les ruelles piétonnes de la médina.',
            'Un transfert privé réservé à l’avance garantit suivi de vol, véhicule climatisé confortable, contact direct WhatsApp et dépose à la porte d’accès la plus proche de votre hébergement.',
          ],
        },
      },
      {
        heading: {
          en: 'Recover From Long Travel With a Traditional Moroccan Hammam',
          fr: 'Récupérer du voyage grâce au rituel du Hammam marocain',
        },
        paragraphs: {
          en: [
            'Whether you have just stepped off an international flight or returned dusty from three days in the Sahara, few rituals restore energy faster than a traditional hammam and massage.',
            'Warm eucalyptus steam softens the skin before a kessa-glove exfoliation with Savon Noir, a mineral Atlas ghassoul clay wrap, and a calm 50-minute full-body massage with pure Moroccan argan oil.',
          ],
          fr: [
            'Après un vol international ou au retour d’une excursion dans le Sahara, rien n’apaise mieux le corps qu’un authentique hammam marocain suivi d’un massage.',
            'Vapeur douce à l’eucalyptus, gommage au savon noir et gant kessa, enveloppement au ghassoul de l’Atlas et massage de 50 minutes à l’huile d’argan vous remettent instantanément sur pied.',
          ],
        },
        image: {
          src: '/assets/aistudio/hammam-2__4__c9f5d166.jpeg',
          alt: {
            en: 'Ornate zellige-tiled Moroccan hammam sanctuary with brass lanterns and rose petals',
            fr: 'Salle de hammam marocain en zellige décorée de lanternes en laiton et pétales de rose',
          },
        },
        figureCaption: {
          en: 'Fig. 1 — Zellige mosaic bath chamber prepared for a private Moroccan hammam ritual.',
          fr: 'Fig. 1 — Salle de hammam en mosaïque zellige préparée pour un soin traditionnel.',
        },
      },
    ],
    relatedTourIds: [1, 10, 5],
    seo: {
      title: {
        en: 'Marrakech Private Airport Transfers & Hammam Guide | Momo Morocco Tours',
        fr: 'Transfert Aéroport Marrakech & Hammam Traditionnel | Momo Morocco Tours',
      },
      description: {
        en: 'Practical arrival tips for Marrakech: 24/7 private car transfers from RAK Airport, riad gate drop-offs, and authentic Moroccan hammam & argan massage recovery.',
        fr: 'Conseils pratiques à Marrakech : transfert privé aéroport 24h/24, accès riad et bienfaits du hammam traditionnel au savon noir et huile d’argan.',
      },
      keywords: {
        en: 'Marrakech airport transfer guide, private driver Morocco, traditional hammam Marrakech',
        fr: 'transfert aéroport Marrakech conseils, chauffeur privé Maroc, hammam savon noir Marrakech',
      },
    },
  },
  {
    id: 6,
    slug: {
      en: 'chefchaouen-and-high-atlas-three-valleys-beyond-marrakech',
      fr: 'chefchaouen-et-trois-vallees-haut-atlas-maroc-authentique',
    },
    category: 'daytrips',
    publishedAt: '2026-02-19',
    publishedLabel: { en: 'February 2026', fr: 'Février 2026' },
    readMinutes: 5,
    title: {
      en: 'Beyond the Red City: Chefchaouen’s Blue Alleys & High Atlas Mountain Loops',
      fr: 'Au-delà de Marrakech : la Perle Bleue de Chefchaouen & les Trois Vallées de l’Atlas',
    },
    excerpt: {
      en: 'See Morocco’s striking color contrasts—from cedar-framed Amazigh villages in the snowy High Atlas to the indigo stairways of northern Chefchaouen.',
      fr: 'Explorez les contrastes du Maroc, des villages amazighs enneigés du Haut Atlas aux escaliers bleu indigo de Chefchaouen dans le Rif.',
    },
    author: 'Momo Morocco Tours',
    coverImage: {
      src: '/assets/aistudio/chefchaouen-2__2__f95b45d6.jpeg',
      alt: {
        en: 'Cobalt-blue stone staircase lined with bright flower pots in Chefchaouen Morocco',
        fr: 'Escalier bleu de Chefchaouen bordé de pots de fleurs colorés au Maroc',
      },
    },
    sections: [
      {
        heading: {
          en: 'The Three Valleys Loop: Amazigh Hospitality Beneath Mount Toubkal',
          fr: 'La boucle des Trois Vallées : accueil amazigh face au Toubkal',
        },
        paragraphs: {
          en: [
            'For travelers staying in Marrakech who want a fuller taste of mountain life, the Three Valleys route stitches together Ourika, Sidi Fares, Asni, and the panoramic Kik Plateau in a single relaxed circuit.',
            'Along high-altitude mountain passes, terraced mud-brick hamlets cling to walnut groves facing 4,167-meter Mount Toubkal—culminating in a home-cooked Berber tagine lunch served on a sunny family terrace.',
          ],
          fr: [
            'Pour découvrir la vie de montagne authentique en une journée depuis Marrakech, le circuit des Trois Vallées relie l’Ourika, Sidi Fares, Asni et le plateau du Kik.',
            'Entre cols panoramiques et vergers en terrasses face au mont Toubkal (4 167 m), l’étape incontournable reste le déjeuner fait maison partagé chez une famille berbère.',
          ],
        },
        image: {
          src: '/assets/aistudio/three-valleys-cover_03783385.jpg',
          alt: {
            en: 'Terraced High Atlas Berber village perched beneath snow-capped Moroccan peaks',
            fr: 'Village berbère en terrasses niché sous les sommets enneigés du Haut Atlas',
          },
        },
        figureCaption: {
          en: 'Fig. 1 — Terraced stone and earth Amazigh village along the Three Valleys route.',
          fr: 'Fig. 1 — Village amazigh en terrasses sur la route des Trois Vallées du Haut Atlas.',
        },
      },
      {
        heading: {
          en: 'Chefchaouen: Morocco’s Indigo Pearl in the Rif Mountains',
          fr: 'Chefchaouen : la Perle Bleue nichée dans les montagnes du Rif',
        },
        paragraphs: {
          en: [
            'Farther north in the Rif range, Chefchaouen trades Marrakech’s warm terracotta hues for tranquil washes of cobalt, sky blue, and chalk white.',
            'Wander unhurriedly past flower-potted stairs, artisan blanket weavers in Outa El Hammam square, and the cascading Ras El Maa spring—easily reached via private transport from Fes, Tangier, or as part of a custom multi-city Morocco route.',
          ],
          fr: [
            'Plus au nord dans le massif du Rif, Chefchaouen troque l’ocre de Marrakech pour une palette apaisante de bleu cobalt, azur et blanc.',
            'Flânez dans ses escaliers fleuris, découvrez les ateliers de tissage sur la place Outa El Hammam et rejoignez la source Ras El Maa depuis Fès, Tanger ou en itinéraire privé sur mesure.',
          ],
        },
      },
    ],
    relatedTourIds: [5, 8, 12],
    seo: {
      title: {
        en: 'Chefchaouen Blue Pearl & High Atlas Three Valleys Guide | Momo Morocco Tours',
        fr: 'Chefchaouen & Trois Vallées du Haut Atlas : Guide | Momo Morocco Tours',
      },
      description: {
        en: 'Discover Morocco beyond Marrakech with our guide to Chefchaouen’s Blue Medina and the High Atlas Three Valleys Berber villages.',
        fr: 'Découvrez le Maroc authentique entre la Perle Bleue de Chefchaouen dans le Rif et les villages berbères des Trois Vallées du Haut Atlas.',
      },
      keywords: {
        en: 'Chefchaouen travel guide, Three Valleys Atlas Mountains, Berber villages Morocco',
        fr: 'visiter Chefchaouen Maroc, excursion trois vallées Atlas, villages berbères Maroc',
      },
    },
  },
];

export function findBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(
    (post) => post.slug.en === slug || post.slug.fr === slug
  );
}

export function getBlogIndexPath(lang: Language): string {
  return lang === 'fr' ? '/fr/blog' : '/en/blog';
}

export function getBlogPostUrlPath(post: BlogPost, lang: Language): string {
  return lang === 'fr'
    ? `/fr/blog/${post.slug.fr}`
    : `/en/blog/${post.slug.en}`;
}
