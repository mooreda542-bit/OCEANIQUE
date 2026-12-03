import { Language, MenuCategoryId } from '../i18n/translations';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface DishItem {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  priceEgp: number;
  origin: LocalizedText;
  pairing: LocalizedText;
  image: string;
  category: MenuCategoryId;
  isSignature?: boolean;
}

export interface TastingCourse {
  course: LocalizedText;
  title: LocalizedText;
  note: LocalizedText;
}

export function formatPriceEgp(amount: number, lang: Language): string {
  if (lang === 'ar') {
    const formatted = new Intl.NumberFormat('ar-EG').format(amount);
    return `${formatted} ج.م`;
  }
  const formatted = new Intl.NumberFormat('en-US').format(amount);
  return `${formatted} EGP`;
}

export const ALL_MENU_DISHES: DishItem[] = [
  // ==================== 1. STARTERS & APPETIZERS (4) ====================
  {
    id: 'kumamoto-gillardeau-oysters',
    name: {
      en: 'Kumamoto & Gillardeau Oysters',
      ar: 'محار كوماموتو وجيلاردو الطازج',
    },
    subtitle: {
      en: 'Champagne mignonette & finger lime pearls',
      ar: 'صلصة المينيونيت ولآلئ الليمون الإصبعي',
    },
    description: {
      en: 'Half-dozen chilled coastal oysters served over crushed ice with aged vinegar mignonette, Australian finger lime pearls, and smoked sea salt.',
      ar: 'نصف دستة من المحار الساحلي المبرد يُقدّم على الثلج المجروش مع صلصة المينيونيت المعتقة ولآلئ الليمون الإصبعي وملح البحر المدخن.',
    },
    priceEgp: 980,
    origin: {
      en: 'Marennes-Oléron & Puget Sound',
      ar: 'مارين-أوليرون والمحيط الهادئ',
    },
    pairing: {
      en: 'Citrus Verjus & Crisp Mineral Blanc',
      ar: 'مشروب فيرجو الحمضيات والمعدنيات المنعشة',
    },
    image: '/images/hero-seafood-cloche.jpg',
    category: 'starters',
  },
  {
    id: 'bluefin-toro-crudo',
    name: {
      en: 'Bluefin Toro & Uni Crudo',
      ar: 'كرودو التونة الزرقاء وقنفذ البحر',
    },
    subtitle: {
      en: 'White soy ponzu, yuzu & crispy shallots',
      ar: 'بونزو الصويا البيضاء واليوزو والكراث المقرمش',
    },
    description: {
      en: 'Delicate sashimi-grade bluefin tuna belly dressed with white truffle ponzu, Hokkaido sea urchin, fresh yuzu zest, and toasted sesame oil.',
      ar: 'شرائح رقيقة من بطن التونة الزرقاء الفاخرة متبّلة بصلصة البونزو بالكمأة البيضاء وقنفذ البحر الياباني وبشر اليوزو وزيت السمسم المحمص.',
    },
    priceEgp: 1150,
    origin: {
      en: 'Mediterranean · Line-Caught',
      ar: 'البحر المتوسط · صيد بالصنارة',
    },
    pairing: {
      en: 'Chilled Yuzu & Bergamot Botanical Infusion',
      ar: 'منقوع اليوزو والبرغموت المثلج',
    },
    image: '/images/tasting-dish.jpg',
    category: 'starters',
  },
  {
    id: 'crispy-calamari-sea-salt',
    name: {
      en: 'Tempura Baby Calamari',
      ar: 'كاليماري تمبورا بملح البحر',
    },
    subtitle: {
      en: 'Saffron aioli, preserved lemon & squid ink',
      ar: 'أييولي الزعفران والليمون المخلل وحبر الحبار',
    },
    description: {
      en: 'Tender coastal calamari lightly dusted in rice flour, flash-crisped and paired with warm saffron aioli, charred lemon, and sea fennel.',
      ar: 'حبار ساحلي طري مغلف بدقيق الأرز الخفيف ومقرمش سريعاً، يُقدّم مع أييولي الزعفران الدافئ والليمون المشوي وشمر البحر.',
    },
    priceEgp: 690,
    origin: {
      en: 'Red Sea · Day-Boat Catch',
      ar: 'البحر الأحمر · صيد يومي طازج',
    },
    pairing: {
      en: 'Sparkling Green Apple & Rosemary Spritz',
      ar: 'فوّار التفاح الأخضر وإكليل الجبل',
    },
    image: '/images/menu-prawns.jpg',
    category: 'starters',
  },
  {
    id: 'king-crab-avocado-tartare',
    name: {
      en: 'Alaskan King Crab Tartare',
      ar: 'تارتار سلطعون ألاسكا الملكي',
    },
    subtitle: {
      en: 'Oscietra caviar, avocado mousse & brioche',
      ar: 'كافيار أوسيترا وموس الأفوكادو والبريوش',
    },
    description: {
      en: 'Sweet hand-picked king crab dressed in Meyer lemon emulsion, layered over silky avocado mousse and crowned with Oscietra caviar.',
      ar: 'لحم السلطعون الملكي الحلو المتبل بمستحلب ليمون ماير، فوق طبقة ناعمة من موس الأفوكادو ومتوج بلآلئ كافيار أوسيترا.',
    },
    priceEgp: 1380,
    origin: {
      en: 'Bering Sea · Wild-Caught',
      ar: 'بحر بيرينغ · صيد بري',
    },
    pairing: {
      en: '2021 Chablis Premier Cru Reserve',
      ar: 'شابلي بريميير كرو ريزيرف ٢٠٢١',
    },
    image: '/images/menu-scallops.jpg',
    category: 'starters',
  },

  // ==================== 2. SOUPS & SALADS (4) ====================
  {
    id: 'roasted-lobster-bisque',
    name: {
      en: 'Velvet Saffron Lobster Bisque',
      ar: 'حساء الاستاكوزا المخملي بالزعفران',
    },
    subtitle: {
      en: 'Poached lobster medallion & tarragon cream',
      ar: 'شريحة استاكوزا مسلوقة بالزبدة وكريمة الطرخون',
    },
    description: {
      en: 'Slow-simmered roasted shell reduction enriched with Spanish saffron, aged cream, and a tender butter-poached lobster medallion tableside.',
      ar: 'خلاصة قشور الاستاكوزا المحمصة المطهوة ببطء مع الزعفران الإسباني والكريمة الفاخرة وشريحة استاكوزا مطهوة بالزبدة تُضاف عند التقديم.',
    },
    priceEgp: 740,
    origin: {
      en: 'North Atlantic · Whole Shell Reduction',
      ar: 'شمال الأطلسي · خلاصة طازجة',
    },
    pairing: {
      en: 'Warm Brioche & Roasted Garlic Crisp',
      ar: 'خبز البريوش الدافئ ورقائق الثوم المحمص',
    },
    image: '/images/menu-lobster.jpg',
    category: 'soupsSalads',
  },
  {
    id: 'marseillaise-bouillabaisse',
    name: {
      en: 'Oceanique Bouillabaisse',
      ar: 'بويابيس أوشيانيك البحري',
    },
    subtitle: {
      en: 'Sea bass, mussels, prawns & saffron rouille',
      ar: 'قاروص، بلح البحر، جمبري وصلصة الروي بالزعفران',
    },
    description: {
      en: 'Aromatic coastal broth infused with fennel bulb, orange peel, and saffron, brimming with sea bass, wild tiger prawns, and black mussels.',
      ar: 'مرق ساحلي عطري بالشمر وقشر البرتقال والزعفران، غني بسمك القاروص والجمبري البري وبلح البحر مع صلصة الروي التقليدية.',
    },
    priceEgp: 1090,
    origin: {
      en: 'Mediterranean Coast · Mixed Catch',
      ar: 'ساحل المتوسط · تشكيلة بحرية يومية',
    },
    pairing: {
      en: 'Dry Coastal Rosé Reserve',
      ar: 'مختارات ساحلية وردية منعشة',
    },
    image: '/images/menu-risotto.jpg',
    category: 'soupsSalads',
  },
  {
    id: 'charred-octopus-fennel-salad',
    name: {
      en: 'Charred Octopus & Citrus Salad',
      ar: 'سلطة الأخطبوط المشوي والحمضيات',
    },
    subtitle: {
      en: 'Shaved baby fennel, blood orange & capers',
      ar: 'شمر صغير، برتقال دموي وكبر مقرمش',
    },
    description: {
      en: 'Tender grilled octopus ribbons tossed with crisp shaved fennel, blood orange segments, Taggiasca olives, and cold-pressed citrus vinaigrette.',
      ar: 'شرائط الأخطبوط المشوي الطرية مع شرائح الشمر المقرمش وفصوص البرتقال الدموي والزيتون وتتبيلة الحمضيات المعصورة على البارد.',
    },
    priceEgp: 780,
    origin: {
      en: 'Galicia · Wood-Fired',
      ar: 'غاليسيا · مشوي على الحطب',
    },
    pairing: {
      en: '2022 Assyrtiko Mineral White',
      ar: 'أسيرتيكو معدني أبيض ٢٠٢٢',
    },
    image: '/images/menu-octopus.jpg',
    category: 'soupsSalads',
  },
  {
    id: 'smoked-salmon-burrata-salad',
    name: {
      en: 'Oak-Smoked Salmon & Burrata',
      ar: 'سلطة السلمون المدخن والبوراتا',
    },
    subtitle: {
      en: 'Heirloom greens, dill oil & pickled shallots',
      ar: 'خضروات عضوية، زيت الشبت وكراث مخلل',
    },
    description: {
      en: 'House-cured oak-smoked Atlantic salmon paired with creamy Pugliese burrata, baby wild arugula, pistachio crumble, and aged white balsamic.',
      ar: 'سلمون أطلسي مدخن على خشب البلوط في مطبخنا مع جبنة البوراتا الكريمية والجرجير البري والفستق المحمص والبلسميك الأبيض المعتق.',
    },
    priceEgp: 720,
    origin: {
      en: 'Scottish Lochs · Cold-Smoked',
      ar: 'اسكتلندا · تدخين بارد',
    },
    pairing: {
      en: 'Elderflower & White Tea Sparkling Elixir',
      ar: 'إكسير البيلسان والشاي الأبيض الفوّار',
    },
    image: '/images/menu-seabass.jpg',
    category: 'soupsSalads',
  },

  // ==================== 3. SEAFOOD & SHELLFISH (4) ====================
  {
    id: 'butter-poached-lobster',
    name: {
      en: 'Lobster Thermidor',
      ar: 'استاكوزا ثيرميدور الملكية',
    },
    subtitle: {
      en: 'Saffron bisque & tarragon emulsion',
      ar: 'صلصة الزعفران ومستحلب الطرخون الفرنسي',
    },
    description: {
      en: 'Cold-water Maine lobster tail gently poached in cultured Normandy butter, glazed tableside with saffron reduction, coastal tarragon, and golden foam.',
      ar: 'ذيل استاكوزا المياه الباردة مطهو برفق في زبدة نورماندي الفاخرة ومغطى بصلصة الزعفران والطرخون الساحلي ورغوة البحر الذهبية.',
    },
    priceEgp: 2450,
    origin: {
      en: 'North Atlantic · Wild-Caught',
      ar: 'شمال الأطلسي · صيد بري',
    },
    pairing: {
      en: '2020 Meursault Premier Cru, Burgundy',
      ar: 'ميرسو بريميير كرو ٢٠٢٠، بورغندي',
    },
    image: '/images/menu-lobster.jpg',
    category: 'seafoodShellfish',
    isSignature: true,
  },
  {
    id: 'seared-king-scallops',
    name: {
      en: 'Seared King Scallops',
      ar: 'إسكالوب البحر الملكي المحمّر',
    },
    subtitle: {
      en: 'Cauliflower velouté & Oscietra caviar',
      ar: 'فيلوتيه القرنبيط وكافيار أوسيترا الفاخر',
    },
    description: {
      en: 'Hand-dived Hokkaido sea scallops caramelized in brown butter, nestled over silky roasted cauliflower velouté and finished with Imperial Oscietra caviar.',
      ar: 'إسكالوب هوكايدو البحري المقطوف يدوياً والمحمّر بالزبدة البنية، يُقدّم فوق فيلوتيه القرنبيط الحريري ومتوّج بكافيار أوسيترا الملكي.',
    },
    priceEgp: 1790,
    origin: {
      en: 'Hokkaido · Hand-Dived',
      ar: 'هوكايدو · غوص يدوي',
    },
    pairing: {
      en: '2016 Vintage Blanc de Blancs Reserve',
      ar: 'بلان دو بلان عتيق ٢٠١٦',
    },
    image: '/images/menu-scallops.jpg',
    category: 'seafoodShellfish',
    isSignature: true,
  },
  {
    id: 'grand-plateau-fruits-de-mer',
    name: {
      en: 'Grand Plateau de Fruits de Mer',
      ar: 'طبق أوشيانيك البحري الملكي الفاخر',
    },
    subtitle: {
      en: 'Whole lobster, oysters, king crab & jumbo prawns',
      ar: 'استاكوزا كاملة، محار، سلطعون ملكي وجمبري جامبو',
    },
    description: {
      en: 'Our iconic tiered shellfish showcase featuring chilled whole Maine lobster, Alaskan king crab claws, Gillardeau oysters, poached jumbo prawns, and house sauces.',
      ar: 'عرضنا البحري الأيقوني الفاخر يضم استاكوزا كاملة مبردة ومخالب السلطعون الملكي ومحار جيلاردو والجمبري الجامبو مع ثلاث صلصات مميزة.',
    },
    priceEgp: 4850,
    origin: {
      en: 'Atlantic & Red Sea · Royal Selection',
      ar: 'الأطلسي والبحر الأحمر · تشكيلة ملكية',
    },
    pairing: {
      en: 'Sommelier Prestige Bottle Service',
      ar: 'خدمة المنسّق الخاصة للمائدة',
    },
    image: '/images/hero-seafood-cloche.jpg',
    category: 'seafoodShellfish',
  },
  {
    id: 'butter-poached-king-crab-legs',
    name: {
      en: 'Butter-Poached King Crab Legs',
      ar: 'أرجل السلطعون الملكي بالزبدة العطرية',
    },
    subtitle: {
      en: 'Roasted garlic butter, yuzu & herb crumbs',
      ar: 'زبدة الثوم المشوي واليوزو والأعشاب',
    },
    description: {
      en: 'Succulent split king crab legs gently steamed and finished in browned Normandy butter infused with roasted garlic, yuzu juice, and charred lemon.',
      ar: 'أرجل السلطعون الملكي الطرية مطهوة على البخار ومغلفة بزبدة نورماندي المحمصة مع الثوم المشوي وعصير اليوزو والليمون.',
    },
    priceEgp: 2950,
    origin: {
      en: 'Norwegian Fjords · Sustainably Caught',
      ar: 'المضائق النرويجية · صيد مستدام',
    },
    pairing: {
      en: '2021 Puligny-Montrachet White',
      ar: 'بوليني مونراشيه الأبيض ٢٠٢١',
    },
    image: '/images/tasting-dish.jpg',
    category: 'seafoodShellfish',
  },

  // ==================== 4. SIGNATURE GRILLS (4) ====================
  {
    id: 'herb-crusted-salmon',
    name: {
      en: 'Herb-Crusted Salmon',
      ar: 'سلمون بري مقرمش بالأعشاب',
    },
    subtitle: {
      en: 'Citrus beurre blanc & sea herbs',
      ar: 'صلصة بور بلان بالحمضيات وأعشاب البحر',
    },
    description: {
      en: 'Line-caught King Salmon seared to crisp golden skin, brushed with Meyer lemon beurre blanc, wild sea fennel, and delicate edible coastal blossoms.',
      ar: 'فيليه سلمون الملك المصيد بالصنارة والمحمّر بجلد ذهبي مقرمش مع صلصة البور بلان بالليمون وشمر البحر والزهور الصالحة للأكل.',
    },
    priceEgp: 1390,
    origin: {
      en: 'Pacific Northwest · Line-Caught',
      ar: 'شمال غرب الهادئ · صيد بالصنارة',
    },
    pairing: {
      en: '2021 Chablis Grand Cru Les Clos',
      ar: 'شابلي غران كرو لي كلوس ٢٠٢١',
    },
    image: '/images/menu-salmon.jpg',
    category: 'signatureGrills',
    isSignature: true,
  },
  {
    id: 'charred-octopus-prawns',
    name: {
      en: 'Charred Octopus',
      ar: 'أخطبوط مشوي مع الجمبري البري',
    },
    subtitle: {
      en: 'Wild prawns & squid ink emulsion',
      ar: 'مستحلب حبر الحبار والطماطم المشوية',
    },
    description: {
      en: 'Binchotan-kissed Galician octopus and wild Mediterranean tiger prawns over glossy squid-ink emulsion, blistered heirloom tomatoes, and cold-pressed olive oil.',
      ar: 'أخطبوط غاليسيا المشوي على فحم البينشوتان مع الجمبري النمري البري فوق مستحلب حبر الحبار والطماطم الكرزية المشوية وزيت الزيتون البكر.',
    },
    priceEgp: 1580,
    origin: {
      en: 'Galicia & Mediterranean · Day-Boat',
      ar: 'غاليسيا والمتوسط · صيد يومي',
    },
    pairing: {
      en: '2022 Assyrtiko, Santorini',
      ar: 'أسيرتيكو سانتوريني ٢٠٢٢',
    },
    image: '/images/menu-octopus.jpg',
    category: 'signatureGrills',
    isSignature: true,
  },
  {
    id: 'grilled-wild-sea-bass',
    name: {
      en: 'Wood-Fired Mediterranean Sea Bass',
      ar: 'فيليه قاروص المتوسط المشوي على الحطب',
    },
    subtitle: {
      en: 'Smoked olive oil, sea asparagus & caper jus',
      ar: 'زيت زيتون مدخن وهليون بحري وصلصة الكبر',
    },
    description: {
      en: 'Thick-cut wild sea bass fillet charred over olive wood for crisp skin and flaky center, served with sea asparagus and warm lemon-caper jus.',
      ar: 'فيليه قاروص البحر الأبيض المتوسط المشوي على حطب الزيتون بقشرة مقرمشة وقلب طري مع الهليون البحري وصلصة الليمون والكبر الدافئة.',
    },
    priceEgp: 1490,
    origin: {
      en: 'Alexandrian & Aegean Waters · Wild',
      ar: 'المتوسط · صيد بري طازج',
    },
    pairing: {
      en: '2022 Vermentino di Sardegna',
      ar: 'فيرمينتينو سردينيا ٢٠٢٢',
    },
    image: '/images/menu-seabass.jpg',
    category: 'signatureGrills',
  },
  {
    id: 'charcoal-tiger-prawns-sole',
    name: {
      en: 'Charcoal Jumbo Prawns & Dover Sole',
      ar: 'جمبري جامبو مشوي وسمك موسى الملكي',
    },
    subtitle: {
      en: 'Noisette butter, smoked paprika & charred lime',
      ar: 'زبدة البندق والبابريكا المدخنة والليمون المشوي',
    },
    description: {
      en: 'Whole wild jumbo Red Sea prawns and pan-roasted Dover sole fillet finished over white charcoal with brown-butter noisette and sea herbs.',
      ar: 'جمبري البحر الأحمر الجامبو الكامل مع فيليه سمك موسى المحمّر على الفحم الأبيض بصلصة الزبدة البنية والأعشاب الساحلية.',
    },
    priceEgp: 1860,
    origin: {
      en: 'Red Sea & English Channel',
      ar: 'البحر الأحمر والقنال الإنجليزي',
    },
    pairing: {
      en: 'Smoked Sea Salt & Grapefruit Tonic',
      ar: 'منقوع الجريب فروت وملح البحر المدخن',
    },
    image: '/images/menu-prawns.jpg',
    category: 'signatureGrills',
  },

  // ==================== 5. PASTA & RISOTTO (4) ====================
  {
    id: 'saffron-langoustine-risotto',
    name: {
      en: 'Saffron & Langoustine Risotto',
      ar: 'ريزوتو الزعفران واللانغوستين',
    },
    subtitle: {
      en: 'Acquerello rice, sea urchin foam & herbs',
      ar: 'أرز أكويريلو المعتق ورغوة قنفذ البحر',
    },
    description: {
      en: 'Aged Carnaroli risotto slowly simmered in roasted shellfish fumet with sweet Scottish langoustines, sea urchin emulsion, and coastal herbs.',
      ar: 'أرز كارنارولي معتق مطهو ببطء في مرق القشريات المحمصة مع اللانغوستين الحلو ومستحلب قنفذ البحر والأعشاب الساحلية.',
    },
    priceEgp: 1320,
    origin: {
      en: 'Piedmont & Scottish Coast',
      ar: 'بييمونتي والساحل الاسكتلندي',
    },
    pairing: {
      en: '2021 Gavi di Gavi Reserve',
      ar: 'غافي دي غافي ريزيرف ٢٠٢١',
    },
    image: '/images/menu-risotto.jpg',
    category: 'pastaRisotto',
  },
  {
    id: 'squid-ink-lobster-tagliolini',
    name: {
      en: 'Black Truffle & Lobster Tagliolini',
      ar: 'تاغليوليني الاستاكوزا والكمأة السوداء',
    },
    subtitle: {
      en: 'Hand-rolled pasta, shellfish bisque & basil',
      ar: 'باستا طازجة يدوية مع بيسك الاستاكوزا والريحان',
    },
    description: {
      en: 'Silky artisanal egg tagliolini tossed with generous butter-poached lobster morsels, shaved black Périgord truffle, and velvety shellfish emulsion.',
      ar: 'شرائط باستا تاغليوليني طازجة مصنوعة يدوياً مع قطع الاستاكوزا المطهوة بالزبدة وشرائح الكمأة السوداء ومستحلب القشريات الغني.',
    },
    priceEgp: 1640,
    origin: {
      en: 'House Pasta Atelier · North Atlantic',
      ar: 'إعداد يدوي يومي · شمال الأطلسي',
    },
    pairing: {
      en: '2020 Barbaresco or Aged Oaked White',
      ar: 'معتق بالبلوط الفاخر ٢٠٢٠',
    },
    image: '/images/menu-lobster.jpg',
    category: 'pastaRisotto',
  },
  {
    id: 'seafood-fra-diavolo-linguine',
    name: {
      en: 'Coastal Seafood Linguine',
      ar: 'لينغويني المأكولات البحرية الساحلية',
    },
    subtitle: {
      en: 'Tiger prawns, clams, calamari & San Marzano',
      ar: 'جمبري نمري، محار، كاليماري وطماطم سان مارزانو',
    },
    description: {
      en: 'Bronze-die linguine glazed in spicy roasted San Marzano tomato and shellfish jus with wild tiger prawns, Manila clams, and charred octopus.',
      ar: 'باستا لينغويني مطهوة مع صلصة طماطم سان مارزانو الحارة وخلاصة البحر، مع الجمبري البري والمحار والأخطبوط المشوي.',
    },
    priceEgp: 1180,
    origin: {
      en: 'Amalfi Tradition · Red Sea Catch',
      ar: 'التقاليد الإيطالية · مصيد البحر الأحمر',
    },
    pairing: {
      en: 'Blood Orange & Basil Sparkling Aperitif',
      ar: 'فاتح شهية فوّار بالبرتقال الدموي والريحان',
    },
    image: '/images/menu-octopus.jpg',
    category: 'pastaRisotto',
  },
  {
    id: 'scallop-champagne-risotto',
    name: {
      en: 'Seared Scallop & Aged Parmesan Risotto',
      ar: 'ريزوتو الإسكالوب المحمّر والبارميزان المعتق',
    },
    subtitle: {
      en: '24-month Parmigiano, lemon thyme & caviar',
      ar: 'بارميزان ٢٤ شهراً وزعتر الليمون والكافيار',
    },
    description: {
      en: 'Creamy carnaroli risotto mantecato with aged Parmigiano Reggiano and lemon zest, crowned with caramelized king scallops and caviar.',
      ar: 'ريزوتو كريمي غني بجبنة البارميزان المعتقة وبشر الليمون، متوّج بقطع الإسكالوب الملكي المحمّر ولمسة من الكافيار.',
    },
    priceEgp: 1490,
    origin: {
      en: 'Emilia-Romagna & Hokkaido',
      ar: 'إيميليا رومانيا وهوكايدو',
    },
    pairing: {
      en: '2019 Franciacorta Satèn',
      ar: 'فرانتشاكورتا ساتين ٢٠١٩',
    },
    image: '/images/menu-scallops.jpg',
    category: 'pastaRisotto',
  },

  // ==================== 6. DESSERTS (4) ====================
  {
    id: 'yuzu-pearl-mille-feuille',
    name: {
      en: 'Yuzu Pearl & Caramel Mille-Feuille',
      ar: 'ميل فوي لؤلؤ اليوزو والكراميل المملح',
    },
    subtitle: {
      en: 'Tahitian vanilla Chantilly & sea salt crisp',
      ar: 'كريمة شانتيي الفانيليا التاهيتية ورقائق ملح البحر',
    },
    description: {
      en: 'Razor-thin caramelized puff pastry layered with silky Tahitian vanilla bean Chantilly, bright yuzu curd pearls, and delicate 24k gold leaf.',
      ar: 'طبقات مقرمشة رقيقة من عجينة الباف المكرملة محشوة بكريمة فانيليا تاهيتي الفاخرة ولآلئ اليوزو المنعشة وورق الذهب.',
    },
    priceEgp: 460,
    origin: {
      en: 'Pastry Atelier · Tahitian Vanilla',
      ar: 'مطبخ الحلويات · فانيليا تاهيتي',
    },
    pairing: {
      en: 'Single-Origin Espresso or Jasmine Oolong',
      ar: 'إسبريسو أحادي المصدر أو شاي أولونغ بالياسمين',
    },
    image: '/images/tasting-dish.jpg',
    category: 'desserts',
  },
  {
    id: 'dark-chocolate-sea-salt-souffle',
    name: {
      en: 'Valrhona Dark Chocolate & Sea Salt Dome',
      ar: 'قبة الشوكولاتة الداكنة وملح البحر',
    },
    subtitle: {
      en: 'Warm praline core & smoked caramel cream',
      ar: 'قلب البرالين الدافئ وكريمة الكراميل المدخن',
    },
    description: {
      en: '70% Guanaja dark chocolate sphere glazed in obsidian mirror ganache, filled with hazelnut praline mousse and flaky Fleur de Sel.',
      ar: 'قبة من شوكولاتة غواناخا الداكنة بنسبة ٧٠٪ مغلفة بغناش لامع، محشوة بموس برالين البندق ورشة من ملح فلور دو سيل.',
    },
    priceEgp: 520,
    origin: {
      en: 'Valrhona Reserve · Guérande Salt',
      ar: 'فالرونا الفاخرة · ملح غيراند',
    },
    pairing: {
      en: 'Aged Tawny Reserve or Roasted Chicory Latte',
      ar: 'مختارات داكنة معتقة أو لاتيه محمص',
    },
    image: '/images/hero-seafood-cloche.jpg',
    category: 'desserts',
  },
  {
    id: 'saffron-poached-pear-tart',
    name: {
      en: 'Saffron Poached Pear & Honey Tart',
      ar: 'تارت الكمثرى بالزعفران وعسل البرتقال',
    },
    subtitle: {
      en: 'Almond frangipane & cardamom ice cream',
      ar: 'فرانجيبان اللوز وآيس كريم الهيل الملكي',
    },
    description: {
      en: 'Comice pear gently poached in saffron blossom syrup atop baked almond frangipane, served with artisanal green cardamom gelato.',
      ar: 'كمثرى مطهوة برفق في شراب الزعفران والزهر فوق تارت اللوز المخبوز وتُقدّم مع جيلاتو الهيل الأخضر الحرفي.',
    },
    priceEgp: 440,
    origin: {
      en: 'Pastry Atelier · Wild Blossom Honey',
      ar: 'مطبخ الحلويات · عسل الزهور البري',
    },
    pairing: {
      en: 'Sauternes Late Harvest or Chamomile Infusion',
      ar: 'حصاد متأخر حلو أو منقوع البابونج الدافئ',
    },
    image: '/images/story-interior.jpg',
    category: 'desserts',
  },
  {
    id: 'coastal-citrus-panna-cotta',
    name: {
      en: 'Bergamot & Pistachio Panna Cotta',
      ar: 'بانا كوتا البرغموت والفستق الحلبي',
    },
    subtitle: {
      en: 'Orange blossom gelée & crisp tuile',
      ar: 'جيليه زهر البرتقال ورقائق التويل المقرمشة',
    },
    description: {
      en: 'Velvety Madagascar vanilla panna cotta infused with Calabrian bergamot, finished with orange blossom gelée and roasted Bronte pistachio.',
      ar: 'بانا كوتا مخملية بفانيليا مدغشقر ومنكّهة بالبرغموت، مزينة بجيليه زهر البرتقال والفستق الحلبي المحمص ورقائق التويل.',
    },
    priceEgp: 430,
    origin: {
      en: 'Calabria & Sicily · Pastry Atelier',
      ar: 'كالابريا وصقلية · مطبخ الحلويات',
    },
    pairing: {
      en: 'Chilled Mint & White Peach Tea',
      ar: 'شاي الخوخ الأبيض والنعناع المثلج',
    },
    image: '/images/tasting-dish.jpg',
    category: 'desserts',
  },
];

export const SIGNATURE_DISHES: DishItem[] = ALL_MENU_DISHES.filter(
  (dish) => dish.isSignature
);

export const TASTING_COURSES: TastingCourse[] = [
  {
    course: { en: 'First Tide', ar: 'الموجة الأولى' },
    title: {
      en: 'Gillardeau Oyster & Oscietra Caviar',
      ar: 'محار جيلاردو وكافيار أوسيترا',
    },
    note: {
      en: 'Chilled citrus sabayon, sea lettuce crisp',
      ar: 'سابايون الحمضيات المبرد، رقاقة خس البحر',
    },
  },
  {
    course: { en: 'Second Tide', ar: 'الموجة الثانية' },
    title: {
      en: 'Bluefin Toro & Hokkaido Uni Tartlet',
      ar: 'تارتليت التونة الزرقاء وقنفذ البحر',
    },
    note: {
      en: 'Aged white soy, smoked dashi pearls, gold leaf',
      ar: 'صويا بيضاء معتقة، لآلئ الداشي المدخن، ورق الذهب',
    },
  },
  {
    course: { en: 'Third Tide', ar: 'الموجة الثالثة' },
    title: {
      en: 'Caramelized King Sea Scallop',
      ar: 'إسكالوب البحر الملكي المكرمل',
    },
    note: {
      en: 'Roasted cauliflower velouté, black truffle',
      ar: 'فيلوتيه القرنبيط المحمص، كمأة سوداء',
    },
  },
  {
    course: { en: 'Fourth Tide', ar: 'الموجة الرابعة' },
    title: {
      en: 'Butter-Poached Maine Lobster',
      ar: 'استاكوزا ماين المطهوة بالزبدة',
    },
    note: {
      en: 'Saffron bisque, sea fennel, tarragon glaze',
      ar: 'بيسك الزعفران، شمر البحر، طلاء الطرخون',
    },
  },
  {
    course: { en: 'Fifth Tide', ar: 'الموجة الخامسة' },
    title: {
      en: 'Wood-Fired Wild Sea Bass & Prawns',
      ar: 'قاروص مشوي على الحطب مع الجمبري',
    },
    note: {
      en: 'Smoked mussel beurre blanc, sea asparagus',
      ar: 'صلصة بلح البحر المدخنة، هليون بحري',
    },
  },
  {
    course: { en: 'Final Note', ar: 'الختام' },
    title: {
      en: 'Yuzu Pearl & Sea Salt Mille-Feuille',
      ar: 'ميل فوي لؤلؤ اليوزو وملح البحر',
    },
    note: {
      en: 'Tahitian vanilla Chantilly, caramelized puff pastry',
      ar: 'كريمة فانيليا تاهيتي، رقائق مكرملة مقرمشة',
    },
  },
];
