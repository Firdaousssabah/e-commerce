const SLIDES = [
  {
    eyebrow: 'RENÉ FURTERER',
    title: 'Natural Care<br />for <em>Stronger Hair</em>',
    subtitle: 'The power of plants. The science of hair care.',
  },
  {
    eyebrow: 'FORTICEA · GUARANA',
    title: 'Energize Roots<br />with <em>Botanical Power</em>',
    subtitle: 'Biospheres of essential oils for resilient, fuller-looking hair.',
  },
  {
    eyebrow: 'TRIPHASIC · PARIS',
    title: 'Pure Rituals<br />for <em>Lasting Vitality</em>',
    subtitle: 'Clinically proven plant extracts to preserve hair density.',
  },
];

const PRODUCTS = [
  {
    id: 'forticea-shampoo',
    image: 'assets/1.jpg',
    name: 'Forticea Fortifying Shampoo',
    subtitle: 'With Guarana extract & essential oil biospheres',
    category: 'Shampoos',
    hairType: 'Hair Loss',
    price: 34,
    color: '#0f3d21',
  },
  {
    id: 'triphasic-serum',
    image: 'assets/2.jpg',
    name: 'Triphasic Progressive',
    subtitle: 'Concentrated botanical scalp treatment',
    category: 'Treatments',
    hairType: 'Hair Loss',
    price: 78,
    color: '#17482a',
  },
  {
    id: 'karite-hydra',
    image: 'assets/3.jpg',
    name: 'Karité Hydra Mask',
    subtitle: 'Deep shea butter hydration for dry strands',
    category: 'Masks & Care',
    hairType: 'Dry Hair',
    price: 46,
    color: '#254a28',
  },
  {
    id: 'okara-conditioner',
    image: 'assets/4.jpg',
    name: 'Okara Color Conditioner',
    subtitle: 'Witch hazel & okara protein radiance care',
    category: 'Conditioners',
    hairType: 'Color-Treated Hair',
    price: 32,
    color: '#1b3e2b',
  },
  {
    id: 'curbicia-shampoo',
    image: 'assets/5.jpg',
    name: 'Curbicia Purifying Shampoo',
    subtitle: 'Hydrolyzed squash seed extract for balanced scalp',
    category: 'Shampoos',
    hairType: 'Oily Hair',
    price: 30,
    color: '#14442c',
  },
  {
    id: 'astera-fresh',
    image: 'assets/6.jpg',
    name: 'Astera Fresh Soothing Serum',
    subtitle: 'Asteraceae & cooling mint for sensitive scalps',
    category: 'Treatments',
    hairType: 'Sensitive Scalp',
    price: 38,
    color: '#123a2c',
  },
  {
    id: 'style-mist',
    image: 'assets/7.jpg',
    name: 'Vegetal Texture Spray',
    subtitle: 'Jojoba-infused natural volume & flexible hold',
    category: 'Styling',
    hairType: 'Dry Hair',
    price: 29,
    color: '#1e3c23',
  },
  {
    id: 'absolue-keratine',
    image: 'assets/8.jpg',
    name: 'Absolue Kératine Mask',
    subtitle: 'Plant-based keratin repair for damaged hair',
    category: 'Masks & Care',
    hairType: 'Dry Hair',
    price: 52,
    color: '#203b21',
  },
];

const USD_TO_MAD = 10;
const FREE_DELIVERY_THRESHOLD_USD = 50;

function formatMad(usdAmount) {
  return `${Math.round(usdAmount * USD_TO_MAD)} MAD`;
}

let currentSlide = 0;
let activeFilter = 'All';
let searchQuery = '';
const wishlist = new Set(JSON.parse(localStorage.getItem('rf_wishlist') || '[]'));
const cart = new Map(JSON.parse(localStorage.getItem('rf_cart') || '[]'));
let currentUser = JSON.parse(localStorage.getItem('rf_user') || 'null');

const LANGUAGES = {
  en: {
    flag: 'en', code: 'EN', name: 'English',
    free_delivery: 'Free delivery on orders over 500 MAD',
    natural_beauty: 'Natural beauty, naturally',
    track_order: 'Track Order', help: 'Help', search: 'Search products...',
    home: 'Home', shop: 'Shop', shop_category: 'Shop by Category', shop_hair_type: 'Shop by Hair Type',
    shampoos: 'Shampoos', conditioners: 'Conditioners', treatments: 'Treatments', masks_care: 'Masks & Care', styling: 'Styling',
    hair_loss: 'Hair Loss', dry_hair: 'Dry Hair', oily_hair: 'Oily Hair', color_hair: 'Color-Treated Hair', sensitive_scalp: 'Sensitive Scalp',
    collections: 'Collections', hair_concerns: 'Hair Concerns', about: 'About', journal: 'Journal', contact: 'Contact',
    discover_collection: 'Discover Our Collection', botanical_formulations: 'Botanical Formulations',
    signature_hair_rituals: 'Signature <em>Hair Rituals</em>', all: 'All',
    botanical_philosophy: 'OUR BOTANICAL PHILOSOPHY', beauty_nature: 'Beauty, rooted<br />in <em>nature.</em>',
    philosophy_text: 'Inspired by the richness of plants, our approach celebrates the connection between nature, care and the individual beauty of your hair.',
    philosophy_image_alt: 'Hands pouring a drop of botanical essential oil',
    discover_story: 'DISCOVER OUR STORY', nature_note: 'A NOTE FROM NATURE',
    join_world: 'Join our botanical <em>world.</em>', subscribe_subtitle: 'Receive thoughtful hair care inspiration and updates from our world.',
    email_address: 'Your email address', subscribe: 'SUBSCRIBE', subscribe_note: 'By subscribing, you agree to receive our updates.',
    footer_description: 'Luxury botanical hair care crafted in France. The power of plants, the science of hair care.',
    forticea_collection: 'Forticea Collection', triphasic_collection: 'Triphasic Anti-Hair Loss', karite_collection: 'Karité Hydration', okara_collection: 'Okara Color Care',
    maison: 'Maison', botanical_heritage: 'Our Botanical Heritage', scalp_diagnosis: 'Scalp Diagnosis', botanical_journal: 'Botanical Journal', paris_spa: 'Paris Hair Spa',
    client_care: 'Client Care', track_your_order: 'Track Your Order', complimentary_shipping: 'Complimentary Shipping', returns: 'Returns & Exchanges',
    whatsapp: 'WhatsApp', email_label: 'Email', instagram: 'Instagram',
    contact_whatsapp: 'Contact us on WhatsApp', follow_instagram: 'Follow us on Instagram',
    copyright: '© 2026 René Furterer Paris. All rights reserved.',
    wishlist: 'Your Wishlist', add_all_bag: 'Add All to Bag', your_bag: 'Your Bag', subtotal: 'Subtotal', checkout: 'Proceed to Checkout',
    welcome_back: 'Welcome Back', sign_in: 'Sign In', create_account: 'Create Account', full_name: 'Full Name', email_address: 'Email Address', password: 'Password',
  },
  fr: {
    flag: 'fr', code: 'FR', name: 'Français',
    free_delivery: 'Livraison gratuite dès 500 MAD d’achat',
    natural_beauty: 'Beauté naturelle, naturellement',
    track_order: 'Suivre la commande', help: 'Aide', search: 'Rechercher un produit...',
    home: 'Accueil', shop: 'Boutique', shop_category: 'Acheter par catégorie', shop_hair_type: 'Acheter par type de cheveux',
    shampoos: 'Shampooings', conditioners: 'Après-shampooings', treatments: 'Soins', masks_care: 'Masques & soins', styling: 'Coiffage',
    hair_loss: 'Chute des cheveux', dry_hair: 'Cheveux secs', oily_hair: 'Cheveux gras', color_hair: 'Cheveux colorés', sensitive_scalp: 'Cuir chevelu sensible',
    collections: 'Collections', hair_concerns: 'Problèmes capillaires', about: 'À propos', journal: 'Journal', contact: 'Contact',
    discover_collection: 'Découvrir notre collection', botanical_formulations: 'Formules botaniques',
    signature_hair_rituals: 'Rituels capillaires <em>signatures</em>', all: 'Tout',
    botanical_philosophy: 'NOTRE PHILOSOPHIE BOTANIQUE', beauty_nature: 'La beauté, ancrée<br />dans <em>la nature.</em>',
    philosophy_text: 'Inspirée par la richesse des plantes, notre approche célèbre le lien entre la nature, les soins et la beauté unique de vos cheveux.',
    philosophy_image_alt: 'Des mains versant une goutte d’huile essentielle botanique',
    discover_story: 'DÉCOUVRIR NOTRE HISTOIRE', nature_note: 'UNE NOTE DE LA NATURE',
    join_world: 'Rejoignez notre <em>univers botanique.</em>', subscribe_subtitle: 'Recevez nos inspirations et nouveautés pour prendre soin de vos cheveux.',
    email_address: 'Votre adresse e-mail', subscribe: 'S’ABONNER', subscribe_note: 'En vous abonnant, vous acceptez de recevoir nos actualités.',
    footer_description: 'Soins capillaires botaniques luxueux élaborés en France. La puissance des plantes, la science des cheveux.',
    forticea_collection: 'Collection Forticea', triphasic_collection: 'Triphasic Antichute', karite_collection: 'Hydratation Karité', okara_collection: 'Soin couleur Okara',
    maison: 'Maison', botanical_heritage: 'Notre héritage botanique', scalp_diagnosis: 'Diagnostic du cuir chevelu', botanical_journal: 'Journal botanique', paris_spa: 'Institut capillaire Paris',
    client_care: 'Service client', track_your_order: 'Suivre votre commande', complimentary_shipping: 'Livraison offerte', returns: 'Retours & échanges',
    whatsapp: 'WhatsApp', email_label: 'E-mail', instagram: 'Instagram',
    contact_whatsapp: 'Nous contacter sur WhatsApp', follow_instagram: 'Nous suivre sur Instagram',
    copyright: '© 2026 René Furterer Paris. Tous droits réservés.',
    wishlist: 'Vos favoris', add_all_bag: 'Tout ajouter au panier', your_bag: 'Votre panier', subtotal: 'Sous-total', checkout: 'Passer la commande',
    welcome_back: 'Bon retour', sign_in: 'Se connecter', create_account: 'Créer un compte', full_name: 'Nom complet', email_address: 'Adresse e-mail', password: 'Mot de passe',
  },
  ar: {
    flag: 'ar', code: 'AR', name: 'العربية',
    free_delivery: 'توصيل مجاني للطلبات التي تزيد عن 500 درهم',
    natural_beauty: 'جمال طبيعي، بطبيعته',
    track_order: 'تتبع الطلب', help: 'المساعدة', search: 'البحث عن المنتجات...',
    home: 'الرئيسية', shop: 'المتجر', shop_category: 'التسوق حسب الفئة', shop_hair_type: 'التسوق حسب نوع الشعر',
    shampoos: 'شامبوهات', conditioners: 'بلسم', treatments: 'علاجات', masks_care: 'أقنعة وعناية', styling: 'تصفيف الشعر',
    hair_loss: 'تساقط الشعر', dry_hair: 'شعر جاف', oily_hair: 'شعر دهني', color_hair: 'شعر مصبوغ', sensitive_scalp: 'فروة رأس حساسة',
    collections: 'المجموعات', hair_concerns: 'مشاكل الشعر', about: 'من نحن', journal: 'المجلة', contact: 'اتصل بنا',
    discover_collection: 'اكتشف مجموعتنا', botanical_formulations: 'تركيبات نباتية',
    signature_hair_rituals: 'طقوس <em>العناية المميزة</em>', all: 'الكل',
    botanical_philosophy: 'فلسفتنا النباتية', beauty_nature: 'الجمال متجذر<br />في <em>الطبيعة.</em>',
    philosophy_text: 'إلهامنا من غنى النباتات، ويحتفل نهجنا بالصلة بين الطبيعة والعناية والجمال الفردي لشعرك.',
    philosophy_image_alt: 'يدان تسكبان قطرة من الزيت العطري النباتي',
    discover_story: 'اكتشف قصتنا', nature_note: 'رسالة من الطبيعة',
    join_world: 'انضم إلى عالمنا <em>النباتي.</em>', subscribe_subtitle: 'احصل على نصائح للعناية بالشعر وآخر أخبار عالمنا.',
    email_address: 'عنوان بريدك الإلكتروني', subscribe: 'اشترك', subscribe_note: 'بالاشتراك، توافق على استقبال تحديثاتنا.',
    footer_description: 'عناية شعرية نباتية فاخرة مصنوعة في فرنسا. قوة النباتات، علم العناية بالشعر.',
    forticea_collection: 'مجموعة Forticea', triphasic_collection: 'Triphasic ضد تساقط الشعر', karite_collection: 'ترطيب Karité', okara_collection: 'عناية Okara للون الشعر',
    maison: 'الدار', botanical_heritage: 'تراثنا النباتي', scalp_diagnosis: 'تشخيص فروة الرأس', botanical_journal: 'المجلة النباتية', paris_spa: 'منتجع الشعر في باريس',
    client_care: 'خدمة العملاء', track_your_order: 'تتبع طلبك', complimentary_shipping: 'الشحن المجاني', returns: 'الإرجاع والاستبدال',
    whatsapp: 'واتساب', email_label: 'البريد الإلكتروني', instagram: 'إنستغرام',
    contact_whatsapp: 'تواصل معنا عبر واتساب', follow_instagram: 'تابعنا على إنستغرام',
    copyright: '© 2026 René Furterer Paris. جميع الحقوق محفوظة.',
    wishlist: 'قائمة رغباتك', add_all_bag: 'أضف الكل إلى الحقيبة', your_bag: 'حقيبتك', subtotal: 'المجموع الفرعي', checkout: 'المتابعة للدفع',
    welcome_back: 'مرحباً بعودتك', sign_in: 'تسجيل الدخول', create_account: 'إنشاء حساب', full_name: 'الاسم الكامل', email_address: 'عنوان البريد الإلكتروني', password: 'كلمة المرور',
  }
};

const PRODUCT_TRANSLATIONS = {
  en: {},
  fr: {
    'forticea-shampoo': ['Shampooing fortifiant Forticea', 'Extrait de guarana & sphères d’huiles essentielles'],
    'triphasic-serum': ['Triphasic Progressif', 'Traitement botanique concentré du cuir chevelu'],
    'karite-hydra': ['Masque Hydra Karité', 'Hydratation intense au beurre de karité'],
    'okara-conditioner': ['Après-shampooing couleur Okara', 'Soin éclat à la noisette d’oranger et protéine Okara'],
    'curbicia-shampoo': ['Shampooing purifiant Curbicia', 'Extrait de pépins de courge pour équilibrer le cuir chevelu'],
    'astera-fresh': ['Sérum apaisant Astera Fresh', 'Astéracées & menthe fraîche pour cuir chevelu sensible'],
    'style-mist': ['Spray texture végétale', 'Volume naturel au jojoba & tenue souple'],
    'absolue-keratine': ['Masque Absolue Kératine', 'Réparation végétale pour cheveux abîmés'],
  },
  ar: {
    'forticea-shampoo': ['شامبو Forticea المقوي', 'بمستخلص الغوارانا وكريات الزيوت الأساسية'],
    'triphasic-serum': ['Triphasic Progressive', 'علاج نباتي مركز لفروة الرأس'],
    'karite-hydra': ['قناع Hydra بزبدة الشيا', 'ترطيب عميق بزبدة الشيا للشعر الجاف'],
    'okara-conditioner': ['بلسم Okara للون الشعر', 'عناية مشرقة ببروتين Okara'],
    'curbicia-shampoo': ['شامبو Curbicia المنقي', 'مستخلص بذور القرع لتوازن فروة الرأس'],
    'astera-fresh': ['سيروم Astera Fresh المهدئ', 'نباتات النجوم والنعناع لفروة رأس حساسة'],
    'style-mist': ['بخاخ النسيج النباتي', 'حجم طبيعي بخلاصة الجوجوبا وثبات مرن'],
    'absolue-keratine': ['قناع Absolue Kératine', 'ترميم نباتي للشعر التالف'],
  }
};

let currentLanguage = localStorage.getItem('rf_language') || 'en';

function saveState() {
  localStorage.setItem('rf_wishlist', JSON.stringify([...wishlist]));
  localStorage.setItem('rf_cart', JSON.stringify([...cart.entries()]));
}

function setLanguage(language) {
  if (!LANGUAGES[language]) language = 'en';
  currentLanguage = language;
  localStorage.setItem('rf_language', language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langLabel').textContent = LANGUAGES[language].code;
  document.getElementById('langFlag').className = `lang-flag lang-flag--${LANGUAGES[language].flag}`;

  document.querySelectorAll('.lang-option').forEach((option) => {
    option.classList.toggle('is-active', option.dataset.lang === language);
  });

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const text = LANGUAGES[language][element.dataset.i18n];
    if (text !== undefined) element.textContent = text;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    const text = LANGUAGES[language][element.dataset.i18nHtml];
    if (text !== undefined) element.innerHTML = text;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const text = LANGUAGES[language][element.dataset.i18nPlaceholder];
    if (text !== undefined) element.placeholder = text;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const text = LANGUAGES[language][element.dataset.i18nAlt];
    if (text !== undefined) element.alt = text;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const text = LANGUAGES[language][element.dataset.i18nAriaLabel];
    if (text !== undefined) element.setAttribute('aria-label', text);
  });

  updateSlide(currentSlide);
  renderProducts();
  updateWishlistUI();
  updateCartUI();
  updateAccountUI();
}

// Elements
const shopMenuBtn = document.getElementById('shopMenuBtn');
const shopDropdown = document.getElementById('shopDropdown');
const shopMenuWrapper = document.getElementById('shopMenuWrapper');
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const filterPills = document.getElementById('filterPills');
const wishCountEl = document.getElementById('wishCount');
const cartCountEl = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');

// Dropdown behavior (open on click or hover)
function setDropdown(open) {
  shopDropdown.classList.toggle('is-visible', open);
  shopMenuBtn.classList.toggle('is-open', open);
  shopMenuBtn.setAttribute('aria-expanded', String(open));
}

shopMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = shopDropdown.classList.contains('is-visible');
  setDropdown(!isOpen);
});

shopMenuWrapper.addEventListener('mouseenter', () => setDropdown(true));
shopMenuWrapper.addEventListener('mouseleave', () => setDropdown(false));

document.addEventListener('click', (e) => {
  if (!shopMenuWrapper.contains(e.target)) {
    setDropdown(false);
  }
});

// Hero Slider
function updateSlide(index) {
  currentSlide = (index + SLIDES.length) % SLIDES.length;
  const slide = SLIDES[currentSlide];
  const slideTranslations = {
    fr: [
      ['RENÉ FURTERER', 'Soins naturels<br />pour des <em>cheveux plus forts</em>', 'La puissance des plantes. La science des soins capillaires.'],
      ['FORTICEA · GUARANA', 'Revitalisez les racines<br />avec la <em>puissance botanique</em>', 'Sphères d’huiles essentielles pour des cheveux plus résistants et plus denses.'],
      ['TRIPHASIC · PARIS', 'Rituels purs<br />pour une <em>vitalité durable</em>', 'Extraits végétaux cliniquement éprouvés pour préserver la densité capillaire.'],
    ],
    ar: [
      ['RENÉ FURTERER', 'عناية طبيعية<br />لـ <em>شعر أقوى</em>', 'قوة النباتات. علم العناية بالشعر.'],
      ['FORTICEA · GUARANA', 'نشّط الجذور<br />بقوة <em>المكونات النباتية</em>', 'كرات من الزيوت الأساسية لشعر أكثر قوة ومظهر كثيف.'],
      ['TRIPHASIC · PARIS', 'طقوس نقية<br />لـ <em>حيوية تدوم</em>', 'مستخلصات نباتية مثبتة سريرياً للحفاظ على كثافة الشعر.'],
    ]
  };
  const localized = currentLanguage === 'en' ? null : slideTranslations[currentLanguage][currentSlide];
  document.getElementById('heroEyebrow').textContent = localized ? localized[0] : slide.eyebrow;
  document.getElementById('heroTitle').innerHTML = localized ? localized[1] : slide.title;
  document.getElementById('heroSubtitle').textContent = localized ? localized[2] : slide.subtitle;

  document.querySelectorAll('.hero__num').forEach((btn, idx) => {
    btn.classList.toggle('is-active', idx === currentSlide);
  });
}

document.querySelectorAll('.hero__num').forEach((btn) => {
  btn.addEventListener('click', () => updateSlide(Number(btn.dataset.slide)));
});
document.getElementById('prevSlideBtn').addEventListener('click', () => updateSlide(currentSlide - 1));
document.getElementById('nextSlideBtn').addEventListener('click', () => updateSlide(currentSlide + 1));

// Scroll Reveal Observer & 3D Tilt Setup
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function attachCardInteractions() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, idx) => {
    card.style.setProperty('--reveal-delay', `${(idx % 4) * 80}ms`);
    revealObserver.observe(card);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 12).toFixed(2);
      const rotateY = (x * 12).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

// Render Products
function renderProducts() {
  const filtered = PRODUCTS.filter((p) => {
    const matchesFilter =
      activeFilter === 'All' || p.category === activeFilter || p.hairType === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML =
      `<p style="color: var(--text-muted); grid-column: 1 / -1;">${currentLanguage === 'fr' ? 'Aucun produit botanique ne correspond à votre sélection.' : currentLanguage === 'ar' ? 'لا توجد منتجات نباتية تطابق اختيارك.' : 'No botanical products match your selection.'}</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map((p) => {
      const wished = wishlist.has(p.id);
      const localizedProduct = PRODUCT_TRANSLATIONS[currentLanguage]?.[p.id];
      const productName = localizedProduct?.[0] || p.name;
      const productSubtitle = localizedProduct?.[1] || p.subtitle;
      const categoryKey = {
        'Shampoos': 'shampoos',
        'Conditioners': 'conditioners',
        'Treatments': 'treatments',
        'Masks & Care': 'masks_care',
        'Styling': 'styling',
      }[p.category];
      const productCategory = categoryKey ? LANGUAGES[currentLanguage][categoryKey] : p.category;
      const addText = currentLanguage === 'fr' ? 'Ajouter au panier' : currentLanguage === 'ar' ? 'أضف إلى الحقيبة' : 'Add to Bag';
      return `
      <article class="product-card">
        <div class="product-card__top">
          <span class="product-card__tag">${productCategory}</span>
          <button class="product-card__wish ${wished ? 'is-wished' : ''}" data-wish="${p.id}" aria-label="Toggle wishlist">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6">
              <path d="M12 20.5s-7.5-4.7-9.2-9C1.5 8.1 3.7 4.5 7.3 4.5c2 0 3.6 1 4.7 2.5 1.1-1.5 2.7-2.5 4.7-2.5 3.6 0 5.8 3.6 4.5 7-1.7 4.3-9.2 9-9.2 9z" />
            </svg>
          </button>
        </div>




        <div class="product-card__visual">
  <img
    src="${p.image}"
    alt="${productName}"
    class="bottle-svg"
    loading="lazy"
  />
</div>




        <h3 class="product-card__name">${productName}</h3>
        <p class="product-card__sub">${productSubtitle}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${formatMad(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">${addText}</button>
        </div>
      </article>
    `;
    })
    .join('');

  attachCardInteractions();
}

// Filters & Search
filterPills.addEventListener('click', (e) => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  activeFilter = pill.dataset.filter;
  document.querySelectorAll('.filter-pill').forEach((el) => el.classList.remove('is-active'));
  pill.classList.add('is-active');
  setLanguage(currentLanguage);
});

document.querySelectorAll('.mega-dropdown__link').forEach((link) => {
  link.addEventListener('click', () => {
    activeFilter = link.dataset.filter;
    document.querySelectorAll('.filter-pill').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.filter === activeFilter);
    });
    setDropdown(false);
    setLanguage(currentLanguage);
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  setLanguage(currentLanguage);
});

const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistItemsEl = document.getElementById('wishlistItems');
const accountModal = document.getElementById('accountModal');
const accountBtn = document.getElementById('accountBtn');
const accountForm = document.getElementById('accountForm');
const accountProfile = document.getElementById('accountProfile');
const accountTabs = document.getElementById('accountTabs');
const accNameField = document.getElementById('accNameField');
const accNameInput = document.getElementById('accName');
const accountSubmitBtn = document.getElementById('accountSubmitBtn');
const accountError = document.getElementById('accountError');

let authMode = 'signin';
const usersDB = JSON.parse(localStorage.getItem('rf_users') || '[]');
const ordersDB = JSON.parse(localStorage.getItem('rf_orders') || '[]');

// Wishlist & Cart Actions
productGrid.addEventListener('click', (e) => {
  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    if (wishlist.has(id)) wishlist.delete(id);
    else wishlist.add(id);
    saveState();
    updateWishlistUI();
    updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
    return;
  }

  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const id = addBtn.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveState();
    updateCartUI();

    addBtn.classList.add('is-added');
    addBtn.textContent = currentLanguage === 'fr' ? 'Ajouté ✓' : currentLanguage === 'ar' ? 'تمت الإضافة ✓' : 'Added ✓';
    setTimeout(() => {
      addBtn.classList.remove('is-added');
      addBtn.textContent = currentLanguage === 'fr' ? 'Ajouter au panier' : currentLanguage === 'ar' ? 'أضف إلى الحقيبة' : 'Add to Bag';
    }, 900);

    openCart();
  }
});

function updateWishlistUI() {
  wishCountEl.textContent = String(wishlist.size);
  const accWishStat = document.getElementById('accWishStat');
  if (accWishStat) accWishStat.textContent = String(wishlist.size);

  if (wishlist.size === 0) {
    wishlistItemsEl.innerHTML =
      `<p style="color: var(--text-muted); font-size: 13.5px;">${currentLanguage === 'fr' ? 'Aucun rituel enregistré. Touchez le cœur sur un produit.' : currentLanguage === 'ar' ? 'لا توجد منتجات محفوظة. اضغط أيقونة القلب على أي منتج.' : 'No saved rituals yet. Tap the heart icon on any product.'}</p>`;
    return;
  }

  const rows = [];
  wishlist.forEach((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    rows.push(`
      <div class="cart-item">
        <div>
          <div class="cart-item__title">${p.name}</div>
          <div class="cart-item__price">${formatMad(p.price)}</div>
        </div>
        <div class="wish-actions">
          <button class="add-btn" data-wish-add="${p.id}" style="padding: 5px 10px; font-size: 11px;">Add</button>
          <button data-wish-remove="${p.id}" aria-label="Remove from wishlist" style="color: var(--text-muted); font-size: 14px;">✕</button>
        </div>
      </div>
    `);
  });
  wishlistItemsEl.innerHTML = rows.join('');
}

wishlistItemsEl.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-wish-add]');
  const removeBtn = e.target.closest('[data-wish-remove]');
  if (addBtn) {
    const id = addBtn.dataset.wishAdd;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveState();
    updateCartUI();
    openCart();
  } else if (removeBtn) {
    wishlist.delete(removeBtn.dataset.wishRemove);
    saveState();
    updateWishlistUI();
    updateWishlistUI();
updateCartUI();
updateAccountUI();
renderProducts();
  }
});

document.getElementById('moveAllToBagBtn').addEventListener('click', () => {
  if (wishlist.size === 0) return;
  wishlist.forEach((id) => {
    cart.set(id, (cart.get(id) || 0) + 1);
  });
  saveState();
  updateCartUI();
  openCart();
});

function updateCartUI() {
  let totalQty = 0;
  let subtotal = 0;
  const rows = [];

  cart.forEach((qty, id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    totalQty += qty;
    subtotal += product.price * qty;
    rows.push(`
      <div class="cart-item">
        <div>
          <div class="cart-item__title">${product.name}</div>
          <div class="cart-item__price">${formatMad(product.price)}</div>
        </div>
        <div class="cart-item__qty">
          <button data-qty-dec="${id}" aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button data-qty-inc="${id}" aria-label="Increase">+</button>
        </div>
      </div>
    `);
  });

  cartCountEl.textContent = String(totalQty);
  const accBagStat = document.getElementById('accBagStat');
  if (accBagStat) accBagStat.textContent = String(totalQty);

  cartSubtotalEl.textContent = formatMad(subtotal);
  cartItemsEl.innerHTML = rows.length
    ? rows.join('')
    : `<p style="color: var(--text-muted); font-size: 13.5px;">${currentLanguage === 'fr' ? 'Votre panier est actuellement vide.' : currentLanguage === 'ar' ? 'حقيبتك فارغة حالياً.' : 'Your bag is currently empty.'}</p>`;

  const shippingText = document.getElementById('shippingText');
  const shippingFill = document.getElementById('shippingFill');
  if (shippingText && shippingFill) {
    const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD_USD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD_USD) * 100);
    shippingFill.style.width = `${pct}%`;
    if (remaining === 0) {
      shippingText.textContent =
        currentLanguage === 'fr'
          ? 'Vous avez débloqué la livraison gratuite !'
          : currentLanguage === 'ar'
            ? 'لقد حصلت على التوصيل المجاني!'
            : 'You unlocked complimentary delivery!';
    } else {
      shippingText.textContent =
        currentLanguage === 'fr'
          ? `Ajoutez ${formatMad(remaining)} pour obtenir la livraison gratuite`
          : currentLanguage === 'ar'
            ? `أضف ${formatMad(remaining)} للحصول على التوصيل المجاني`
            : `Add ${formatMad(remaining)} more for complimentary delivery`;
    }
  }
}

cartItemsEl.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-qty-inc]');
  const dec = e.target.closest('[data-qty-dec]');
  if (inc) {
    const id = inc.dataset.qtyInc;
    cart.set(id, (cart.get(id) || 0) + 1);
    saveState();
    updateCartUI();
  } else if (dec) {
    const id = dec.dataset.qtyDec;
    const next = (cart.get(id) || 1) - 1;
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
    saveState();
    updateCartUI();
  }
});

function closeAllPanels() {
  cartDrawer.classList.remove('is-open');
  wishlistDrawer.classList.remove('is-open');
  accountModal.classList.remove('is-open');
  drawerBackdrop.classList.remove('is-open');
}

function openCart() {
  closeAllPanels();
  cartDrawer.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
}

function openWishlist() {
  closeAllPanels();
  updateWishlistUI();
  wishlistDrawer.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
}

function openAccount() {
  closeAllPanels();
  updateAccountUI();
  accountModal.classList.add('is-open');
  drawerBackdrop.classList.add('is-open');
}

function setAuthMode(mode) {
  authMode = mode;
  accountError.textContent = '';
  document.querySelectorAll('.account-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.authTab === mode);
  });
  const isSignup = mode === 'signup';
  accNameField.hidden = !isSignup;
  accNameInput.required = isSignup;
  accountSubmitBtn.textContent = isSignup ? 'Create Account' : 'Sign In';
  document.getElementById('accountTitle').textContent = isSignup ? 'Join the Maison' : 'Welcome Back';
}

accountTabs.addEventListener('click', (e) => {
  const tab = e.target.closest('[data-auth-tab]');
  if (tab) setAuthMode(tab.dataset.authTab);
});

function updateAccountUI() {
  const titleEl = document.getElementById('accountTitle');
  if (currentUser) {
    titleEl.textContent = 'Your Account';
    accountTabs.hidden = true;
    accountForm.hidden = true;
    accountProfile.hidden = false;
    document.getElementById('accDisplayName').textContent = currentUser.name;
    document.getElementById('accDisplayEmail').textContent = currentUser.email;
    document.getElementById('accAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
    document.getElementById('accWishStat').textContent = String(wishlist.size);
    document.getElementById('accBagStat').textContent = cartCountEl.textContent;

    const userOrders = ordersDB.filter((o) => o.email === currentUser.email);
    document.getElementById('accOrdersStat').textContent = String(userOrders.length);
    const ordersEl = document.getElementById('accountOrders');
    ordersEl.innerHTML = userOrders.length
      ? userOrders
          .map(
            (o) =>
              `<div class="account-order-row"><span>Order #${o.id} · ${o.items} items</span><strong style="color: var(--gold-light);">${formatMad(o.total)}</strong></div>`
          )
          .join('')
      : '<p style="font-size: 12px; color: var(--text-muted); text-align: center;">No orders placed yet.</p>';

    accountBtn.classList.add('is-active');
  } else {
    accountTabs.hidden = false;
    accountForm.hidden = false;
    accountProfile.hidden = true;
    accountBtn.classList.remove('is-active');
    setAuthMode(authMode);
  }
}

accountForm.addEventListener('submit', (e) => {
  e.preventDefault();
  accountError.textContent = '';
  const name = accNameInput.value.trim();
  const email = document.getElementById('accEmail').value.trim().toLowerCase();
  const pass = document.getElementById('accPass').value;

  if (authMode === 'signup') {
    if (usersDB.some((u) => u.email === email)) {
      accountError.textContent = 'An account with this email already exists. Please Sign In.';
      return;
    }
    const newUser = { name: name || email.split('@')[0], email, pass };
    usersDB.push(newUser);
    localStorage.setItem('rf_users', JSON.stringify(usersDB));
    currentUser = { name: newUser.name, email: newUser.email };
  } else {
    const existing = usersDB.find((u) => u.email === email);
    if (existing) {
      if (existing.pass !== pass) {
        accountError.textContent = 'Incorrect password. Please try again.';
        return;
      }
      currentUser = { name: existing.name, email: existing.email };
    } else {
      // Auto-register quick demo sign-in if email is new
      const fallbackName = email.split('@')[0];
      const newUser = { name: fallbackName, email, pass };
      usersDB.push(newUser);
      localStorage.setItem('rf_users', JSON.stringify(usersDB));
      currentUser = { name: fallbackName, email };
    }
  }

  localStorage.setItem('rf_user', JSON.stringify(currentUser));
  accountForm.reset();
  updateAccountUI();
});

document.getElementById('signOutBtn').addEventListener('click', () => {
  currentUser = null;
  localStorage.removeItem('rf_user');
  accountForm.reset();
  setAuthMode('signin');
  updateAccountUI();
});

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeAllPanels);
document.getElementById('wishlistBtn').addEventListener('click', openWishlist);
document.getElementById('wishlistCloseBtn').addEventListener('click', closeAllPanels);
accountBtn.addEventListener('click', openAccount);
document.getElementById('accountCloseBtn').addEventListener('click', closeAllPanels);
drawerBackdrop.addEventListener('click', closeAllPanels);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  const feedback = document.getElementById('checkoutFeedback');
  if (cart.size === 0) {
    feedback.textContent = 'Your bag is empty.';
    return;
  }
  let itemCount = 0;
  let total = 0;
  cart.forEach((qty, id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (p) {
      itemCount += qty;
      total += p.price * qty;
    }
  });
  if (currentUser) {
    ordersDB.unshift({
      id: Math.floor(1000 + Math.random() * 9000),
      email: currentUser.email,
      items: itemCount,
      total,
    });
    localStorage.setItem('rf_orders', JSON.stringify(ordersDB));
  }
  feedback.textContent = 'Order confirmed! Thank you for choosing René Furterer Paris.';
  cart.clear();
  saveState();
  updateCartUI();
  updateAccountUI();
  setTimeout(() => {
    feedback.textContent = '';
    closeAllPanels();
  }, 1800);
});

const langToggle = document.getElementById('langToggle');
const langMenu = document.getElementById('langMenu');
const langSwitcher = document.getElementById('langSwitcher');

langToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = langMenu.classList.toggle('is-visible');
  langToggle.setAttribute('aria-expanded', String(open));
});

langMenu.addEventListener('click', (e) => {
  const option = e.target.closest('[data-lang]');
  if (!option) return;
  setLanguage(option.dataset.lang);
  langMenu.classList.remove('is-visible');
  langToggle.setAttribute('aria-expanded', 'false');
});

document.addEventListener('click', (e) => {
  if (!langSwitcher.contains(e.target)) {
    langMenu.classList.remove('is-visible');
    langToggle.setAttribute('aria-expanded', 'false');
  }
});

// Put your Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx') to receive real emails in your inbox
const FORMSPREE_ENDPOINT = '';

const subscribeForm = document.getElementById('subscribeForm');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('subscribeEmail');
    const note = document.getElementById('subscribeNote');
    const btn = subscribeForm.querySelector('.subscribe-btn');
    const email = emailInput.value.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = 'Please enter a valid email address.';
      note.style.color = '#f08a7e';
      return;
    }

    const subscribers = JSON.parse(localStorage.getItem('rf_subscribers') || '[]');
    if (subscribers.includes(email)) {
      note.textContent = 'You are already subscribed to our botanical world.';
      note.style.color = 'var(--gold-main)';
      return;
    }

    const originalBtnHTML = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'SENDING...';

    try {
      if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error('Request failed');
      }

      subscribers.push(email);
      localStorage.setItem('rf_subscribers', JSON.stringify(subscribers));
      note.textContent = 'Thank you for joining our botanical world.';
      note.style.color = 'var(--gold-light)';
      emailInput.value = '';
    } catch {
      note.textContent = 'Something went wrong. Please try again.';
      note.style.color = '#f08a7e';
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalBtnHTML;
    }
  });
}

setLanguage(currentLanguage);