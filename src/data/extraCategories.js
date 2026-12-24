// ============================================================================
// Extra Rich Categories (Vegetables, Fruits, Transport, Galaxy/Space)
// + Varied Non-Repeating Praise Pools across AR / FR / DE / EN
// ============================================================================

export const PRAISE_POOLS = {
  ar: {
    great: ['ممتاز!', 'رائع!', 'جميل جدًا!', 'بطل!', 'مبدع!', 'عظيم!', 'ذكي جدًا!'],
    good: ['أحسنت!', 'جيد جدًا!', 'عمل حسن!', 'جميل!', 'تقدم رائع!'],
    retry: ['أعد المحاولة', 'جرّب مرة أخرى بهدوء', 'لنكتبها من جديد داخل الحرف']
  },
  fr: {
    great: ['Magnifique !', 'Excellent !', 'Superbe !', 'Champion !', 'Formidable !', 'Génial !'],
    good: ['Bien joué !', 'Très bien !', 'Beau travail !', 'Continue comme ça !'],
    retry: ['Essaie encore', 'Recommence doucement dans la lettre']
  },
  de: {
    great: ['Wunderbar!', 'Ausgezeichnet!', 'Fantastisch!', 'Spitze!', 'Großartig!', 'Super!'],
    good: ['Gut gemacht!', 'Sehr gut!', 'Prima!', 'Schön gemacht!'],
    retry: ['Versuch es noch einmal', 'Probier es ruhig nochmal']
  },
  en: {
    great: ['Wonderful!', 'Excellent!', 'Amazing!', 'Superstar!', 'Brilliant!', 'Awesome!'],
    good: ['Well done!', 'Good job!', 'Nice work!', 'Keep going!'],
    retry: ['Try again', 'Let’s try once more inside the letter']
  }
};

export const EXTRA_CATEGORY_LABELS = {
  ar: {
    catVegetables: 'خضار',
    catFruits: 'فواكه',
    catTransport: 'مواصلات',
    catGalaxy: 'الفضاء والمجرة'
  },
  fr: {
    catVegetables: 'Légumes',
    catFruits: 'Fruits',
    catTransport: 'Transports',
    catGalaxy: 'Galaxie'
  },
  de: {
    catVegetables: 'Gemüse',
    catFruits: 'Obst',
    catTransport: 'Fahrzeuge',
    catGalaxy: 'Weltraum'
  },
  en: {
    catVegetables: 'Vegetables',
    catFruits: 'Fruits',
    catTransport: 'Transport',
    catGalaxy: 'Galaxy'
  }
};

export const EXTRA_CATEGORIES = {
  ar: {
    vegetables: [
      { id: 'ar-v-1', word: 'جَزَر', speak: 'جَزَر', art: 'carrot' },
      { id: 'ar-v-2', word: 'طَمَاطِم', speak: 'طَمَاطِم', art: 'tomato' },
      { id: 'ar-v-3', word: 'خِيَار', speak: 'خِيَار', art: 'cucumber' },
      { id: 'ar-v-4', word: 'بَطَاطِس', speak: 'بَطَاطِس', art: 'potato' },
      { id: 'ar-v-5', word: 'بْرُوكْلِي', speak: 'بْرُوكْلِي', art: 'broccoli' },
      { id: 'ar-v-6', word: 'بَاذِنْجَان', speak: 'بَاذِنْجَان', art: 'eggplant' },
      { id: 'ar-v-7', word: 'فُلْفُل', speak: 'فُلْفُل', art: 'pepper' },
      { id: 'ar-v-8', word: 'ذُرَة', speak: 'ذُرَة', art: 'corn' }
    ],
    fruits: [
      { id: 'ar-f-1', word: 'تُفَّاحَة', speak: 'تُفَّاحَة', art: 'apple' },
      { id: 'ar-f-2', word: 'مَوْز', speak: 'مَوْز', art: 'banana' },
      { id: 'ar-f-3', word: 'فَرَاوِلَة', speak: 'فَرَاوِلَة', art: 'strawberry' },
      { id: 'ar-f-4', word: 'بُرْتُقَال', speak: 'بُرْتُقَال', art: 'orange' },
      { id: 'ar-f-5', word: 'بِطِّيخ', speak: 'بِطِّيخ', art: 'watermelon' },
      { id: 'ar-f-6', word: 'عِنَب', speak: 'عِنَب', art: 'grapes' },
      { id: 'ar-f-7', word: 'إِجَاص', speak: 'إِجَاص', art: 'pear' },
      { id: 'ar-f-8', word: 'كَرَز', speak: 'كَرَز', art: 'cherry' }
    ],
    transport: [
      { id: 'ar-t-1', word: 'سَيَّارَة', speak: 'سَيَّارَة', art: 'car' },
      { id: 'ar-t-2', word: 'طَائِرَة', speak: 'طَائِرَة', art: 'plane' },
      { id: 'ar-t-3', word: 'قِطَار', speak: 'قِطَار', art: 'train' },
      { id: 'ar-t-4', word: 'سَفِينَة', speak: 'سَفِينَة', art: 'boat' },
      { id: 'ar-t-5', word: 'حَافِلَة', speak: 'حَافِلَة', art: 'bus' },
      { id: 'ar-t-6', word: 'دَرَّاجَة', speak: 'دَرَّاجَة', art: 'bicycle' },
      { id: 'ar-t-7', word: 'مِرْوَحِيَّة', speak: 'مِرْوَحِيَّة', art: 'helicopter' },
      { id: 'ar-t-8', word: 'صَارُوخ', speak: 'صَارُوخ', art: 'rocket' }
    ],
    galaxy: [
      { id: 'ar-g-1', word: 'الأَرْض', speak: 'الأَرْض', art: 'earth' },
      { id: 'ar-g-2', word: 'القَمَر', speak: 'القَمَر', art: 'moon' },
      { id: 'ar-g-3', word: 'الشَّمْس', speak: 'الشَّمْس', art: 'sun' },
      { id: 'ar-g-4', word: 'كَوْكَبُ زُحَل', speak: 'كَوْكَبُ زُحَل', art: 'saturn' },
      { id: 'ar-g-5', word: 'نَجْمَة', speak: 'نَجْمَة', art: 'star' },
      { id: 'ar-g-6', word: 'صَارُوخٌ فَضَائِيّ', speak: 'صَارُوخٌ فَضَائِيّ', art: 'rocket' },
      { id: 'ar-g-7', word: 'رَائِدُ فَضَاء', speak: 'رَائِدُ فَضَاء', art: 'astronaut' },
      { id: 'ar-g-8', word: 'مَجَرَّة', speak: 'مَجَرَّة', art: 'galaxy' }
    ]
  },
  fr: {
    vegetables: [
      { id: 'fr-v-1', word: 'Carotte', speak: 'Carotte', art: 'carrot' },
      { id: 'fr-v-2', word: 'Tomate', speak: 'Tomate', art: 'tomato' },
      { id: 'fr-v-3', word: 'Concombre', speak: 'Concombre', art: 'cucumber' },
      { id: 'fr-v-4', word: 'Pomme de terre', speak: 'Pomme de terre', art: 'potato' },
      { id: 'fr-v-5', word: 'Brocoli', speak: 'Brocoli', art: 'broccoli' },
      { id: 'fr-v-6', word: 'Aubergine', speak: 'Aubergine', art: 'eggplant' },
      { id: 'fr-v-7', word: 'Poivron', speak: 'Poivron', art: 'pepper' },
      { id: 'fr-v-8', word: 'Maïs', speak: 'Maïs', art: 'corn' }
    ],
    fruits: [
      { id: 'fr-f-1', word: 'Pomme', speak: 'Pomme', art: 'apple' },
      { id: 'fr-f-2', word: 'Banane', speak: 'Banane', art: 'banana' },
      { id: 'fr-f-3', word: 'Fraise', speak: 'Fraise', art: 'strawberry' },
      { id: 'fr-f-4', word: 'Orange', speak: 'Orange', art: 'orange' },
      { id: 'fr-f-5', word: 'Pastèque', speak: 'Pastèque', art: 'watermelon' },
      { id: 'fr-f-6', word: 'Raisin', speak: 'Raisin', art: 'grapes' },
      { id: 'fr-f-7', word: 'Poire', speak: 'Poire', art: 'pear' },
      { id: 'fr-f-8', word: 'Cerise', speak: 'Cerise', art: 'cherry' }
    ],
    transport: [
      { id: 'fr-t-1', word: 'Voiture', speak: 'Voiture', art: 'car' },
      { id: 'fr-t-2', word: 'Avion', speak: 'Avion', art: 'plane' },
      { id: 'fr-t-3', word: 'Train', speak: 'Train', art: 'train' },
      { id: 'fr-t-4', word: 'Bateau', speak: 'Bateau', art: 'boat' },
      { id: 'fr-t-5', word: 'Bus', speak: 'Bus', art: 'bus' },
      { id: 'fr-t-6', word: 'Vélo', speak: 'Vélo', art: 'bicycle' },
      { id: 'fr-t-7', word: 'Hélicoptère', speak: 'Hélicoptère', art: 'helicopter' },
      { id: 'fr-t-8', word: 'Fusée', speak: 'Fusée', art: 'rocket' }
    ],
    galaxy: [
      { id: 'fr-g-1', word: 'La Terre', speak: 'La Terre', art: 'earth' },
      { id: 'fr-g-2', word: 'La Lune', speak: 'La Lune', art: 'moon' },
      { id: 'fr-g-3', word: 'Le Soleil', speak: 'Le Soleil', art: 'sun' },
      { id: 'fr-g-4', word: 'Saturne', speak: 'Saturne', art: 'saturn' },
      { id: 'fr-g-5', word: 'Étoile', speak: 'Étoile', art: 'star' },
      { id: 'fr-g-6', word: 'Fusée', speak: 'Fusée', art: 'rocket' },
      { id: 'fr-g-7', word: 'Astronaute', speak: 'Astronaute', art: 'astronaut' },
      { id: 'fr-g-8', word: 'Galaxie', speak: 'Galaxie', art: 'galaxy' }
    ]
  },
  de: {
    vegetables: [
      { id: 'de-v-1', word: 'Karotte', speak: 'Karotte', art: 'carrot' },
      { id: 'de-v-2', word: 'Tomate', speak: 'Tomate', art: 'tomato' },
      { id: 'de-v-3', word: 'Gurke', speak: 'Gurke', art: 'cucumber' },
      { id: 'de-v-4', word: 'Kartoffel', speak: 'Kartoffel', art: 'potato' },
      { id: 'de-v-5', word: 'Brokkoli', speak: 'Brokkoli', art: 'broccoli' },
      { id: 'de-v-6', word: 'Aubergine', speak: 'Aubergine', art: 'eggplant' },
      { id: 'de-v-7', word: 'Paprika', speak: 'Paprika', art: 'pepper' },
      { id: 'de-v-8', word: 'Mais', speak: 'Mais', art: 'corn' }
    ],
    fruits: [
      { id: 'de-f-1', word: 'Apfel', speak: 'Apfel', art: 'apple' },
      { id: 'de-f-2', word: 'Banane', speak: 'Banane', art: 'banana' },
      { id: 'de-f-3', word: 'Erdbeere', speak: 'Erdbeere', art: 'strawberry' },
      { id: 'de-f-4', word: 'Orange', speak: 'Orange', art: 'orange' },
      { id: 'de-f-5', word: 'Wassermelone', speak: 'Wassermelone', art: 'watermelon' },
      { id: 'de-f-6', word: 'Trauben', speak: 'Trauben', art: 'grapes' },
      { id: 'de-f-7', word: 'Birne', speak: 'Birne', art: 'pear' },
      { id: 'de-f-8', word: 'Kirsche', speak: 'Kirsche', art: 'cherry' }
    ],
    transport: [
      { id: 'de-t-1', word: 'Auto', speak: 'Auto', art: 'car' },
      { id: 'de-t-2', word: 'Flugzeug', speak: 'Flugzeug', art: 'plane' },
      { id: 'de-t-3', word: 'Zug', speak: 'Zug', art: 'train' },
      { id: 'de-t-4', word: 'Schiff', speak: 'Schiff', art: 'boat' },
      { id: 'de-t-5', word: 'Bus', speak: 'Bus', art: 'bus' },
      { id: 'de-t-6', word: 'Fahrrad', speak: 'Fahrrad', art: 'bicycle' },
      { id: 'de-t-7', word: 'Hubschrauber', speak: 'Hubschrauber', art: 'helicopter' },
      { id: 'de-t-8', word: 'Rakete', speak: 'Rakete', art: 'rocket' }
    ],
    galaxy: [
      { id: 'de-g-1', word: 'Erde', speak: 'Erde', art: 'earth' },
      { id: 'de-g-2', word: 'Mond', speak: 'Mond', art: 'moon' },
      { id: 'de-g-3', word: 'Sonne', speak: 'Sonne', art: 'sun' },
      { id: 'de-g-4', word: 'Saturn', speak: 'Saturn', art: 'saturn' },
      { id: 'de-g-5', word: 'Stern', speak: 'Stern', art: 'star' },
      { id: 'de-g-6', word: 'Rakete', speak: 'Rakete', art: 'rocket' },
      { id: 'de-g-7', word: 'Astronaut', speak: 'Astronaut', art: 'astronaut' },
      { id: 'de-g-8', word: 'Galaxie', speak: 'Galaxie', art: 'galaxy' }
    ]
  },
  en: {
    vegetables: [
      { id: 'en-v-1', word: 'Carrot', speak: 'Carrot', art: 'carrot' },
      { id: 'en-v-2', word: 'Tomato', speak: 'Tomato', art: 'tomato' },
      { id: 'en-v-3', word: 'Cucumber', speak: 'Cucumber', art: 'cucumber' },
      { id: 'en-v-4', word: 'Potato', speak: 'Potato', art: 'potato' },
      { id: 'en-v-5', word: 'Broccoli', speak: 'Broccoli', art: 'broccoli' },
      { id: 'en-v-6', word: 'Eggplant', speak: 'Eggplant', art: 'eggplant' },
      { id: 'en-v-7', word: 'Pepper', speak: 'Pepper', art: 'pepper' },
      { id: 'en-v-8', word: 'Corn', speak: 'Corn', art: 'corn' }
    ],
    fruits: [
      { id: 'en-f-1', word: 'Apple', speak: 'Apple', art: 'apple' },
      { id: 'en-f-2', word: 'Banana', speak: 'Banana', art: 'banana' },
      { id: 'en-f-3', word: 'Strawberry', speak: 'Strawberry', art: 'strawberry' },
      { id: 'en-f-4', word: 'Orange', speak: 'Orange', art: 'orange' },
      { id: 'en-f-5', word: 'Watermelon', speak: 'Watermelon', art: 'watermelon' },
      { id: 'en-f-6', word: 'Grapes', speak: 'Grapes', art: 'grapes' },
      { id: 'en-f-7', word: 'Pear', speak: 'Pear', art: 'pear' },
      { id: 'en-f-8', word: 'Cherry', speak: 'Cherry', art: 'cherry' }
    ],
    transport: [
      { id: 'en-t-1', word: 'Car', speak: 'Car', art: 'car' },
      { id: 'en-t-2', word: 'Airplane', speak: 'Airplane', art: 'plane' },
      { id: 'en-t-3', word: 'Train', speak: 'Train', art: 'train' },
      { id: 'en-t-4', word: 'Boat', speak: 'Boat', art: 'boat' },
      { id: 'en-t-5', word: 'Bus', speak: 'Bus', art: 'bus' },
      { id: 'en-t-6', word: 'Bicycle', speak: 'Bicycle', art: 'bicycle' },
      { id: 'en-t-7', word: 'Helicopter', speak: 'Helicopter', art: 'helicopter' },
      { id: 'en-t-8', word: 'Rocket', speak: 'Rocket', art: 'rocket' }
    ],
    galaxy: [
      { id: 'en-g-1', word: 'Earth', speak: 'Earth', art: 'earth' },
      { id: 'en-g-2', word: 'Moon', speak: 'Moon', art: 'moon' },
      { id: 'en-g-3', word: 'Sun', speak: 'Sun', art: 'sun' },
      { id: 'en-g-4', word: 'Saturn', speak: 'Saturn', art: 'saturn' },
      { id: 'en-g-5', word: 'Star', speak: 'Star', art: 'star' },
      { id: 'en-g-6', word: 'Rocket', speak: 'Rocket', art: 'rocket' },
      { id: 'en-g-7', word: 'Astronaut', speak: 'Astronaut', art: 'astronaut' },
      { id: 'en-g-8', word: 'Galaxy', speak: 'Galaxy', art: 'galaxy' }
    ]
  }
};
