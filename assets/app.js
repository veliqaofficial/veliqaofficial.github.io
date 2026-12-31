/* Veliqa Live Catalog, Smart Geo-Routing & Universal Amazon ASIN Engine */
(function () {
  const AMAZON_DOMAINS = {
    IN: { domain: 'amazon.in', label: 'Amazon.in' },
    US: { domain: 'amazon.com', label: 'Amazon.com' },
    GB: { domain: 'amazon.co.uk', label: 'Amazon.co.uk' },
    UK: { domain: 'amazon.co.uk', label: 'Amazon.co.uk' },
    CA: { domain: 'amazon.ca', label: 'Amazon.ca' },
    AU: { domain: 'amazon.com.au', label: 'Amazon.com.au' },
    DE: { domain: 'amazon.de', label: 'Amazon.de' },
    FR: { domain: 'amazon.fr', label: 'Amazon.fr' },
    ES: { domain: 'amazon.es', label: 'Amazon.es' },
    IT: { domain: 'amazon.it', label: 'Amazon.it' },
    JP: { domain: 'amazon.co.jp', label: 'Amazon.co.jp' },
    NL: { domain: 'amazon.nl', label: 'Amazon.nl' },
    SE: { domain: 'amazon.se', label: 'Amazon.se' },
    PL: { domain: 'amazon.pl', label: 'Amazon.pl' },
    BR: { domain: 'amazon.com.br', label: 'Amazon.com.br' },
    MX: { domain: 'amazon.com.mx', label: 'Amazon.com.mx' },
    SG: { domain: 'amazon.sg', label: 'Amazon.sg' },
    AE: { domain: 'amazon.ae', label: 'Amazon.ae' }
  };

  const GEO_CACHE_KEY = 'veliqa_geo_country_v1';
  const REGION_OVERRIDE_KEY = 'veliqa_user_region_v1';
  const GEO_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

  const FALLBACK_CATALOG = {
    books: [
      {
        id: 'dopamine-detox-overthinkers',
        title: 'Dopamine Detox for Overthinkers',
        subtitle: 'A Practical, Science-Backed Reset to Reclaim Deep Focus & Calm',
        tag: 'Self-Help · Amazon KDP',
        market: 'BOTH',
        status: 'coming_soon',
        badge: 'Launching on Kindle',
        price_inr: '₹199',
        price_usd: '$2.99',
        price: '$2.99',
        description: 'Break the infinite scroll loop, quiet mental noise, and rebuild sustained focus in 14 practical days without extreme monk-mode rules.',
        highlights: [
          '14-day realistic daily reset protocol (no extreme isolation)',
          'Minimalist visual frameworks & printable companion checklist',
          'Built for overthinkers, creators, and knowledge workers'
        ],
        url: '/books/'
      },
      {
        id: 'ultimate-ai-prompt-bible',
        title: 'The Ultimate AI Prompt Bible',
        subtitle: 'High-Leverage Frameworks & Tested Prompts for Creators and Solopreneurs',
        tag: 'AI & Productivity',
        market: 'BOTH',
        status: 'live',
        badge: 'Available Now',
        price: 'Gumroad',
        description: 'Field-tested prompt architectures for writing, research, digital product creation, and workflow automation—organized for fast daily reuse.',
        highlights: [
          'Copy-ready prompt frameworks for content, research & ops',
          'Structured for solo creators, writers, and indie builders',
          'Instant digital download via Gumroad'
        ],
        gumroad_url: 'https://veliqaailab.gumroad.com/'
      },
      {
        id: 'screen-free-parenting',
        title: 'The 14-Day Screen-Free Parenting Blueprint',
        subtitle: 'Calm, Practical Daily Routines to Reduce Kids’ Screen Battles',
        tag: 'Parenting · Blueprint',
        market: 'IN',
        status: 'live',
        badge: 'Available Now',
        price: 'Topmate',
        description: 'Replace daily screen-time arguments with predictable, calm routines and engaging offline play habits over 14 structured days.',
        highlights: [
          'Step-by-step 14-day transition plan without guilt or shouting',
          'Practical replacement rituals for evenings & weekends',
          'Instant digital access on Topmate'
        ],
        url: 'https://topmate.io/veliqa'
      }
    ],
    products: [
      {
        id: 'indian-seller-profit-os',
        title: 'Indian E-commerce & Instagram Seller Profit OS',
        subtitle: '7-Tab Google Sheet OS + Dual-Language (English & Hindi) Delivery Kit',
        tag: 'Google Sheets · India D2C / Meesho / Shopify',
        market: 'IN',
        badge: 'Flagship India OS',
        price_inr: '₹499 (UPI / Card)',
        price: '₹499 (UPI / Card)',
        description: 'Built specifically for Indian D2C, Meesho, Shopify, and Instagram sellers to track real net profit after COD fees, RTO losses, ad spend, and courier leakage.',
        highlights: [
          '7 Automated Tabs + Mobile Form Entry',
          'Prepaid vs COD Cashflow & RTO Leakage Alerts',
          'English + Hindi Setup Guide & Courier Claim Scripts'
        ],
        gumroad_url: 'https://veliqaailab.gumroad.com/'
      },
      {
        id: 'micro-saas-ops-ledger',
        title: 'The $0-to-$1k MRR Micro-SaaS Operations Ledger',
        subtitle: 'Complete Indie Founder Financial & Growth Tracking System',
        tag: 'Digital System · Global',
        market: 'BOTH',
        badge: 'Live on Gumroad',
        price_usd: '$9 (Free Lite Available)',
        price: '$9 (Free Lite Available)',
        description: 'A clean, founder-first operations ledger to track Monthly Recurring Revenue, churn, SaaS tool expenses, and runway clarity from $0 to $1,000 MRR.',
        highlights: [
          'MRR, Churn & Runway Clarity in One Sheet',
          'Includes Free Lite Tracker Version',
          'Instant Digital Access on Gumroad'
        ],
        gumroad_url: 'https://veliqaailab.gumroad.com/l/micro-saas-operations-ledger',
        free_lite_url: 'https://veliqaailab.gumroad.com/l/free-micro-saas-mrr-tracker'
      }
    ],
    tools: [
      {
        id: 'saas-alternative-stack-builder',
        title: 'SaaS Alternative Stack Builder & Migration Planner',
        subtitle: 'Compare costly SaaS subscriptions against lean, budget-friendly alternatives and plan your migration.',
        tag: 'Free Interactive Tool',
        market: 'BOTH',
        badge: '100% Free · Browser Tool',
        price: 'Free',
        url: 'https://veliqaofficial.github.io/my-ai-tests-/tools/saas-alternative-stack-builder.html'
      },
      {
        id: 'veliqa-free-tools-hub',
        title: 'Veliqa Free Micro-Tools Hub',
        subtitle: 'Central directory of all free Veliqa calculators, planners, and lightweight creator utilities.',
        tag: 'Tools Directory',
        market: 'BOTH',
        badge: '100% Free · Live Hub',
        price: 'Free',
        url: 'https://veliqa-free-tools.veliqa-official1.workers.dev/'
      }
    ]
  };

  const FAQS = [
    {
      q: 'Do Veliqa Digital Operating Systems require any paid software or monthly subscription?',
      a: 'No. Both the Indian Seller Profit OS and the Micro-SaaS Operations Ledger run cleanly inside a standard free Google Account (Google Sheets). You pay once and own your copy forever.'
    },
    {
      q: 'Can I pay using UPI in India or international cards?',
      a: 'Yes. Digital products and books are distributed through Amazon KDP (automatically routed to your local Amazon.in, Amazon.com, or regional store), Razorpay, Topmate, and Gumroad—supporting Indian UPI/Cards as well as international cards and PayPal.'
    },
    {
      q: 'How quickly do I receive my files after purchasing?',
      a: 'Delivery is instant. Right after checkout you receive direct access to copy the Google Sheet template to your Drive along with the setup guide and bonus kit.'
    },
    {
      q: 'Can I try something for free before buying?',
      a: 'Yes—start with the Free Lite MRR Tracker, the SaaS Alternative Stack Builder, or the Veliqa Free Micro-Tools Hub. Everything marked Free requires zero signup.'
    },
    {
      q: 'How do the companion checklists inside Veliqa Books work?',
      a: 'Every Veliqa Books title is paired with a clean printable checklist or framework PDF so you can apply the book’s daily system immediately without taking notes from scratch.'
    }
  ];

  const COVER_THEMES = [
    { cls: 'book-cover-forest', accent: '#D8B979' },
    { cls: 'book-cover-indigo', accent: '#93C5FD' },
    { cls: 'book-cover-terracotta', accent: '#FCD34D' },
    { cls: 'book-cover-charcoal', accent: '#DBC895' }
  ];

  function extractAsin(input) {
    if (!input) return '';
    const str = String(input).trim();
    if (/^[A-Z0-9]{10}$/i.test(str) && /^B0|^\d{9}[0-9X]/i.test(str)) {
      return str.toUpperCase();
    }
    const patterns = [
      /\/dp\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /\/gp\/product\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /\/product\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /\/ASIN\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /[?&]asin=([A-Z0-9]{10})(?:&|$)/i
    ];
    for (const rx of patterns) {
      const m = str.match(rx);
      if (m && m[1]) return m[1].toUpperCase();
    }
    return '';
  }

  function getAmazonStore(countryCode, region) {
    const cc = String(countryCode || '').toUpperCase();
    if (region === 'IN') return AMAZON_DOMAINS.IN;
    if (cc && cc !== 'IN' && AMAZON_DOMAINS[cc]) return AMAZON_DOMAINS[cc];
    return AMAZON_DOMAINS.US;
  }

  function buildLocalizedAmazonUrl(asin, countryCode, region) {
    if (!asin) return '';
    const store = getAmazonStore(countryCode, region);
    return `https://www.${store.domain}/dp/${asin}`;
  }

  function detectInitialRegion() {
    // Layer 0: Explicit URL override for paid ads (?region=IN or ?region=GLOBAL or ?country=GB)
    try {
      const params = new URLSearchParams(window.location.search);
      const qRegion = (params.get('region') || '').toUpperCase();
      const qCountry = (params.get('country') || '').toUpperCase();
      if (qRegion === 'IN' || qRegion === 'INDIA') {
        return { region: 'IN', country: 'IN', source: 'url' };
      }
      if (qRegion === 'GLOBAL' || qRegion === 'US' || qRegion === 'INTL') {
        return { region: 'GLOBAL', country: qCountry || 'US', source: 'url' };
      }
      if (qCountry) {
        return { region: qCountry === 'IN' ? 'IN' : 'GLOBAL', country: qCountry, source: 'url' };
      }
    } catch (e) {}

    // Layer 1: Saved manual user switch
    try {
      const saved = localStorage.getItem(REGION_OVERRIDE_KEY);
      if (saved === 'IN') return { region: 'IN', country: 'IN', source: 'manual' };
      if (saved === 'GLOBAL') return { region: 'GLOBAL', country: getCachedCountry() || 'US', source: 'manual' };
    } catch (e) {}

    // Layer 2: Cached Geo-IP country
    const cachedCC = getCachedCountry();
    if (cachedCC) {
      return { region: cachedCC === 'IN' ? 'IN' : 'GLOBAL', country: cachedCC, source: 'cache' };
    }

    // Layer 3: Instant 0ms Timezone check (zero flicker for India visitors)
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (/^(Asia\/Kolkata|Asia\/Calcutta)$/i.test(tz)) {
        return { region: 'IN', country: 'IN', source: 'timezone' };
      }
    } catch (e) {}

    return { region: 'GLOBAL', country: 'US', source: 'default' };
  }

  function getCachedCountry() {
    try {
      const raw = localStorage.getItem(GEO_CACHE_KEY);
      if (!raw) return '';
      const parsed = JSON.parse(raw);
      if (parsed && parsed.country && (Date.now() - parsed.ts) < GEO_CACHE_TTL_MS) {
        return String(parsed.country).toUpperCase();
      }
    } catch (e) {}
    return '';
  }

  async function fetchGeoCountryIfNeeded(currentGeo) {
    if (currentGeo.source === 'url' || currentGeo.source === 'manual' || currentGeo.source === 'cache') {
      return null;
    }
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 3200) : null;
      const res = await fetch('https://get.geojs.io/v1/ip/country.json', {
        signal: ctrl ? ctrl.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (!res.ok) return null;
      const data = await res.json();
      const cc = String(data && data.country || '').toUpperCase().trim();
      if (!cc || cc.length !== 2) return null;
      try {
        localStorage.setItem(GEO_CACHE_KEY, JSON.stringify({ country: cc, ts: Date.now() }));
      } catch (e) {}
      return { region: cc === 'IN' ? 'IN' : 'GLOBAL', country: cc, source: 'geoip' };
    } catch (e) {
      return null;
    }
  }

  function inferMarket(raw, type) {
    const explicit = String(raw.market || '').toUpperCase().trim();
    if (explicit === 'IN' || explicit === 'GLOBAL' || explicit === 'BOTH') return explicit;
    if (type === 'tools') return 'BOTH';

    const hasAmazon = Boolean(raw.amazon_asin || extractAsin(raw.amazon_url || raw.buy_link || raw.url || ''));
    if (hasAmazon) return 'BOTH';

    const text = [raw.id, raw.title, raw.tag, raw.badge].join(' ').toLowerCase();
    const priceStr = String(raw.price_display || raw.price || '');
    const hasInrOnly = Boolean(raw.price_inr || /₹|inr|upi/i.test(priceStr)) && !Boolean(raw.price_usd || /\$/i.test(priceStr));
    const hasIndiaCheckoutOnly = Boolean(raw.razorpay_url || /topmate\.io/i.test(raw.url || raw.buy_link || '')) && !Boolean(raw.gumroad_url);

    if (/\b(indian|india|meesho|hindi|hinglish|rupee|upi)\b/i.test(text) && !raw.price_usd) {
      return 'IN';
    }
    if (hasInrOnly || hasIndiaCheckoutOnly) return 'IN';
    return 'BOTH';
  }

  function resolveAssetUrl(path, rootPrefix) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || path.startsWith('data:')) return path;
    return rootPrefix + path.replace(/^\/+/, '');
  }

  function formatPriceVal(val, sym) {
    if (!val) return '';
    const s = String(val).trim();
    if (!s) return '';
    return /^[0-9]/.test(s) ? `${sym}${s}` : s;
  }

  function normalizeItem(raw, type, idx, rootPrefix, geo) {
    const region = (geo && geo.region) || 'GLOBAL';
    const country = (geo && geo.country) || (region === 'IN' ? 'IN' : 'US');
    const market = inferMarket(raw, type);

    const asin = extractAsin(raw.amazon_asin || raw.amazon_url || raw.buy_link || raw.url || '');
    const localizedAmazonUrl = asin ? buildLocalizedAmazonUrl(asin, country, region) : '';
    const amazonStore = getAmazonStore(country, region);

    const basePrice = raw.price_display || raw.price || '';
    const inrPrice = formatPriceVal(raw.price_inr, '₹');
    const usdPrice = formatPriceVal(raw.price_usd, '$');
    let price = basePrice;
    if (region === 'IN') {
      price = inrPrice || basePrice || usdPrice || (type === 'tools' ? 'Free' : 'Digital');
    } else {
      price = usdPrice || basePrice || inrPrice || (type === 'tools' ? 'Free' : 'Digital');
    }

    let primaryUrl = '';
    if (type === 'tools') {
      primaryUrl = raw.url || raw.buy_link || raw.link || rootPrefix + 'tools/';
    } else if (type === 'books') {
      if (localizedAmazonUrl) {
        primaryUrl = localizedAmazonUrl;
      } else if (region === 'IN') {
        primaryUrl = raw.razorpay_url || raw.topmate_url || raw.amazon_url || raw.buy_link || raw.gumroad_url || raw.url || (rootPrefix + 'books/');
      } else {
        primaryUrl = raw.amazon_url || raw.gumroad_url || raw.buy_link || raw.url || raw.razorpay_url || (rootPrefix + 'books/');
      }
    } else {
      // Digital OS / Products
      if (region === 'IN') {
        primaryUrl = raw.razorpay_url || raw.topmate_url || localizedAmazonUrl || raw.buy_link || raw.gumroad_url || raw.url || rootPrefix;
      } else {
        primaryUrl = raw.gumroad_url || localizedAmazonUrl || raw.buy_link || raw.url || raw.razorpay_url || rootPrefix;
      }
    }

    const secondaryUrl = raw.free_lite_url || raw.free_url || raw.bonus_pdf_url || raw.bonus_link || null;
    const secondaryLabel = (raw.free_lite_url || raw.free_url)
      ? (region === 'IN' ? 'Try Free Lite (₹0) ↗' : 'Try Free Lite ($0) ↗')
      : (secondaryUrl ? 'Bonus PDF ↗' : null);

    const isFree = type === 'tools' || /free/i.test(String(price)) || Boolean(raw.free_lite_url || raw.free_url);
    const theme = COVER_THEMES[idx % COVER_THEMES.length];

    let primaryLabel = 'View Details ↗';
    if (type === 'tools') primaryLabel = 'Launch Tool ↗';
    else if (localizedAmazonUrl && primaryUrl === localizedAmazonUrl) primaryLabel = `Buy on ${amazonStore.label} ↗`;
    else if (/amazon|amzn/i.test(primaryUrl)) primaryLabel = `Read on ${amazonStore.label} ↗`;
    else if (/rzp\.io|razorpay/i.test(primaryUrl)) primaryLabel = `Get via UPI / Card (${price}) ↗`;
    else if (/gumroad/i.test(primaryUrl)) primaryLabel = 'Get on Gumroad ↗';
    else if (/topmate/i.test(primaryUrl)) primaryLabel = 'Get on Topmate ↗';
    else if (raw.status === 'coming_soon') primaryLabel = 'Launch Details ↗';
    else if (type === 'products') primaryLabel = `Get System (${price}) ↗`;

    return {
      id: raw.id || `${type}-${idx}`,
      type,
      market,
      asin,
      title: raw.title || 'Untitled',
      subtitle: raw.subtitle || raw.short_description || raw.description || '',
      description: raw.description || raw.short_description || raw.subtitle || '',
      tag: raw.tag || (type === 'books' ? 'Veliqa Books' : type === 'products' ? 'Digital OS' : 'Free Tool'),
      status: raw.status || 'live',
      badge: raw.badge || (raw.status === 'coming_soon' ? 'Coming Soon' : type === 'tools' ? '100% Free' : 'Available Now'),
      price,
      isFree,
      highlights: Array.isArray(raw.highlights) && raw.highlights.length > 0 ? raw.highlights : [
        type === 'books' ? 'Practical, fluff-free nonfiction by Tarun Sharma' :
        type === 'products' ? 'One-time payment · Instant Google Sheets access' :
        '100% free browser utility · No signup required'
      ],
      coverImage: resolveAssetUrl(raw.cover_image || raw.image || '', rootPrefix),
      coverClass: theme.cls,
      accentHex: theme.accent,
      shortLabel: (raw.tag || 'VELIQA EDITION').split('·')[0].split('•')[0].trim().toUpperCase().slice(0, 22),
      primaryUrl,
      primaryLabel,
      secondaryUrl,
      secondaryLabel,
      longDescription: raw.long_description || raw.description || raw.subtitle || '',
      galleryImages: Array.isArray(raw.gallery_images)
        ? raw.gallery_images.map(u => resolveAssetUrl(u, rootPrefix)).filter(Boolean)
        : [],
      usps: Array.isArray(raw.usps) ? raw.usps : [],
      whatsInside: Array.isArray(raw.whats_inside) && raw.whats_inside.length > 0 ? raw.whats_inside : [],
      itemFaqs: Array.isArray(raw.faqs) ? raw.faqs : [],
      reviews: Array.isArray(raw.reviews) ? raw.reviews : [],
      detailPageUrl: `${rootPrefix}item/?id=${encodeURIComponent(raw.id || `${type}-${idx}`)}`,
      previewType: /saas|mrr/i.test(raw.id || raw.title || '') ? 'saas-ledger' : 'profit-os'
    };
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function renderBookJacketHTML(book, compact) {
    if (book.coverImage) {
      return `
        <div class="book-3d ${book.coverClass} w-full h-full relative">
          <img src="${escapeHtml(book.coverImage)}" alt="${escapeHtml(book.title)}" class="w-full h-full object-cover" loading="lazy" />
        </div>
      `;
    }
    return `
      <div class="book-3d ${book.coverClass} w-full h-full flex flex-col justify-between ${compact ? 'p-4' : 'p-5'} select-none">
        <div class="relative z-10 flex items-center justify-between gap-2">
          <span class="font-mono-meta text-[9px] uppercase tracking-[0.16em] opacity-80 truncate">${escapeHtml(book.shortLabel)}</span>
          <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background-color: ${book.accentHex};"></span>
        </div>
        <div class="relative z-10 my-auto py-2">
          <div class="w-7 h-0.5 mb-2.5" style="background-color: ${book.accentHex};"></div>
          <div class="font-serif-editorial ${compact ? 'text-lg leading-snug' : 'text-xl leading-snug'} font-medium tracking-tight">
            ${escapeHtml(book.title)}
          </div>
          <div class="text-[10px] mt-2 opacity-75 line-clamp-2 leading-relaxed">
            ${escapeHtml(book.subtitle)}
          </div>
        </div>
        <div class="relative z-10 pt-2.5 border-t border-white/15 flex items-center justify-between text-[9px] font-mono-meta tracking-wider uppercase opacity-80">
          <span>Tarun Sharma</span>
          <span style="color: ${book.accentHex};">Veliqa</span>
        </div>
      </div>
    `;
  }

  function renderOSPreview(prod) {
    if (prod.coverImage) {
      return `
        <div class="rounded-xl overflow-hidden border aspect-[16/9]" style="border-color: var(--border-hairline); background-color: var(--bg-subtle);">
          <img src="${escapeHtml(prod.coverImage)}" alt="${escapeHtml(prod.title)}" class="w-full h-full object-cover" loading="lazy" />
        </div>
      `;
    }
    if (prod.previewType === 'profit-os') {
      return `
        <div class="rounded-xl p-4 border overflow-hidden" style="background-color: var(--bg-subtle); border-color: var(--border-hairline);">
          <div class="flex items-center justify-between mb-3">
            <span class="font-mono-meta text-[10px] uppercase tracking-wider" style="color: var(--ink-muted);">Profit OS · Live P&amp;L View</span>
            <span class="font-mono-meta text-[10px] px-2 py-0.5 rounded" style="background-color: var(--trust-soft); color: var(--trust-emerald);">7 Tabs Synced</span>
          </div>
          <div class="grid grid-cols-3 gap-2 mb-3">
            <div class="p-2.5 rounded-lg border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
              <div class="text-[10px]" style="color: var(--ink-muted);">Net Margin</div>
              <div class="font-mono-meta text-sm font-semibold mt-0.5" style="color: var(--trust-emerald);">+24.8%</div>
            </div>
            <div class="p-2.5 rounded-lg border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
              <div class="text-[10px]" style="color: var(--ink-muted);">COD vs Pre</div>
              <div class="font-mono-meta text-sm font-semibold mt-0.5">62 / 38%</div>
            </div>
            <div class="p-2.5 rounded-lg border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
              <div class="text-[10px]" style="color: var(--ink-muted);">RTO Alert</div>
              <div class="font-mono-meta text-sm font-semibold mt-0.5" style="color: var(--accent-primary);">Tracked</div>
            </div>
          </div>
          <svg viewBox="0 0 280 54" class="w-full h-12" fill="none" aria-hidden="true">
            <path d="M4 44 L44 36 L86 38 L130 24 L176 28 L224 14 L276 8" stroke="var(--trust-emerald)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 44 L44 36 L86 38 L130 24 L176 28 L224 14 L276 8 L276 52 L4 52 Z" fill="var(--trust-emerald)" fill-opacity="0.1"/>
            <circle cx="276" cy="8" r="3.5" fill="var(--trust-emerald)"/>
          </svg>
        </div>
      `;
    }
    return `
      <div class="rounded-xl p-4 border overflow-hidden" style="background-color: var(--bg-subtle); border-color: var(--border-hairline);">
        <div class="flex items-center justify-between mb-3">
          <span class="font-mono-meta text-[10px] uppercase tracking-wider" style="color: var(--ink-muted);">Ops Ledger · $0→$1k MRR</span>
          <span class="font-mono-meta text-[10px] px-2 py-0.5 rounded" style="background-color: var(--accent-soft); color: var(--accent-soft-ink);">Free Lite Included</span>
        </div>
        <div class="grid grid-cols-3 gap-2 mb-3">
          <div class="p-2.5 rounded-lg border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
            <div class="text-[10px]" style="color: var(--ink-muted);">Target MRR</div>
            <div class="font-mono-meta text-sm font-semibold mt-0.5">$1,000</div>
          </div>
          <div class="p-2.5 rounded-lg border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
            <div class="text-[10px]" style="color: var(--ink-muted);">Churn</div>
            <div class="font-mono-meta text-sm font-semibold mt-0.5" style="color: var(--trust-emerald);">Monitored</div>
          </div>
          <div class="p-2.5 rounded-lg border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
            <div class="text-[10px]" style="color: var(--ink-muted);">Runway</div>
            <div class="font-mono-meta text-sm font-semibold mt-0.5" style="color: var(--accent-primary);">Auto-Calc</div>
          </div>
        </div>
        <svg viewBox="0 0 280 54" class="w-full h-12" fill="none" aria-hidden="true">
          <rect x="8" y="34" width="26" height="16" rx="3" fill="var(--accent-primary)" fill-opacity="0.28"/>
          <rect x="48" y="28" width="26" height="22" rx="3" fill="var(--accent-primary)" fill-opacity="0.42"/>
          <rect x="88" y="24" width="26" height="26" rx="3" fill="var(--accent-primary)" fill-opacity="0.56"/>
          <rect x="128" y="18" width="26" height="32" rx="3" fill="var(--accent-primary)" fill-opacity="0.7"/>
          <rect x="168" y="13" width="26" height="37" rx="3" fill="var(--accent-primary)" fill-opacity="0.85"/>
          <rect x="208" y="7" width="26" height="43" rx="3" fill="var(--accent-primary)"/>
          <rect x="248" y="4" width="24" height="46" rx="3" fill="var(--trust-emerald)"/>
        </svg>
      </div>
    `;
  }

  window.initVeliqaSite = async function (config) {
    const pageType = (config && config.page) || 'home';
    const rootPrefix = (config && config.rootPrefix) || './';

    const state = {
      rawData: FALLBACK_CATALOG,
      geo: detectInitialRegion(),
      books: [],
      products: [],
      tools: [],
      allItems: [],
      activeFilter: pageType === 'home' ? 'all' : pageType,
      searchQuery: '',
      heroBookIndex: 0,
      openFaqIndex: 0,
      cmdSelectedIndex: 0,
      theme: 'light'
    };

    // Theme
    function loadTheme() {
      try {
        const s = localStorage.getItem('veliqa_editorial_theme');
        if (s === 'dark' || s === 'light') return s;
      } catch (e) {}
      return 'light';
    }

    function applyTheme(theme) {
      state.theme = theme;
      document.documentElement.classList.toggle('dark', theme === 'dark');
      const iconEl = document.getElementById('themeIcon');
      const labelEl = document.getElementById('themeLabel');
      if (iconEl) iconEl.textContent = theme === 'dark' ? '☀' : '☾';
      if (labelEl) labelEl.textContent = theme === 'dark' ? 'Paper' : 'Dark';
      try { localStorage.setItem('veliqa_editorial_theme', theme); } catch (e) {}
    }

    function showToast(msg) {
      const container = document.getElementById('toastContainer');
      if (!container) return;
      const el = document.createElement('div');
      el.className = 'toast-enter pointer-events-auto px-4 py-3 rounded-xl text-xs font-medium shadow-lg border';
      el.style.backgroundColor = 'var(--ink-primary)';
      el.style.color = 'var(--bg-canvas)';
      el.style.borderColor = 'var(--border-strong)';
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 260); }, 2800);
    }

    function ensureRegionButton() {
      let btn = document.getElementById('regionToggleBtn');
      if (!btn) {
        const themeBtn = document.getElementById('themeToggleBtn');
        if (themeBtn && themeBtn.parentNode) {
          btn = document.createElement('button');
          btn.id = 'regionToggleBtn';
          btn.type = 'button';
          btn.className = 'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border';
          btn.style.backgroundColor = 'var(--bg-surface)';
          btn.style.borderColor = 'var(--border-hairline)';
          btn.style.color = 'var(--ink-secondary)';
          btn.setAttribute('aria-label', 'Switch store region');
          btn.innerHTML = '<span id="regionFlag" aria-hidden="true">🌍</span><span id="regionLabel" class="font-mono-meta text-[11px]">Global</span>';
          themeBtn.parentNode.insertBefore(btn, themeBtn);
        }
      }
      return btn;
    }

    function updateRegionUI() {
      const isIN = state.geo.region === 'IN';
      const flagEl = document.getElementById('regionFlag');
      const labelEl = document.getElementById('regionLabel');
      const store = getAmazonStore(state.geo.country, state.geo.region);
      if (flagEl) flagEl.textContent = isIN ? '🇮🇳' : '🌍';
      if (labelEl) labelEl.textContent = isIN ? 'India' : (state.geo.country && state.geo.country !== 'US' && AMAZON_DOMAINS[state.geo.country] ? state.geo.country : 'Global');
      const btn = document.getElementById('regionToggleBtn');
      if (btn) {
        btn.title = isIN
          ? 'Showing India Store (₹ · Amazon.in). Click to switch to Global.'
          : `Showing Global Store ($ · ${store.label}). Click to switch to India.`;
      }
    }

    function rebuildRegionalCatalog() {
      const region = state.geo.region;
      const matchesRegion = (item) => item.market === 'BOTH' || item.market === region;

      const allBooks = (state.rawData.books || []).map((b, i) => normalizeItem(b, 'books', i, rootPrefix, state.geo));
      const allProducts = (state.rawData.products || []).map((p, i) => normalizeItem(p, 'products', i, rootPrefix, state.geo));
      const allTools = (state.rawData.tools || []).map((t, i) => normalizeItem(t, 'tools', i, rootPrefix, state.geo));

      state.books = allBooks.filter(matchesRegion);
      state.products = allProducts.filter(matchesRegion);
      state.tools = allTools.filter(matchesRegion);
      state.allItems = [...state.books, ...state.products, ...state.tools];

      const countMap = {
        all: state.allItems.length,
        books: state.books.length,
        products: state.products.length,
        tools: state.tools.length,
        free: state.allItems.filter(i => i.isFree).length
      };
      document.querySelectorAll('[data-pill-count]').forEach(el => {
        const k = el.dataset.pillCount;
        if (countMap[k] !== undefined) el.textContent = String(countMap[k]);
      });

      if (state.heroBookIndex >= state.books.length) state.heroBookIndex = 0;
      updateRegionUI();
      if (pageType === 'item') {
        renderItemPage();
      } else {
        renderHeroBook();
        renderCatalog();
      }
    }

    function toggleRegion() {
      const nextRegion = state.geo.region === 'IN' ? 'GLOBAL' : 'IN';
      const cachedCC = getCachedCountry();
      const nextCountry = nextRegion === 'IN' ? 'IN' : (cachedCC && cachedCC !== 'IN' ? cachedCC : 'US');
      state.geo = { region: nextRegion, country: nextCountry, source: 'manual' };
      try { localStorage.setItem(REGION_OVERRIDE_KEY, nextRegion); } catch (e) {}
      rebuildRegionalCatalog();
      const store = getAmazonStore(nextCountry, nextRegion);
      showToast(nextRegion === 'IN'
        ? '🇮🇳 Switched to India Store (₹ · Amazon.in)'
        : `🌍 Switched to Global Store ($ · ${store.label})`);
    }

    applyTheme(loadTheme());
    const regionBtn = ensureRegionButton();
    if (regionBtn) regionBtn.addEventListener('click', toggleRegion);

    // Load live data/catalog.json with fallback
    try {
      const res = await fetch(rootPrefix + 'data/catalog.json?v=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const parsed = await res.json();
        if (parsed && (Array.isArray(parsed.books) || Array.isArray(parsed.products) || Array.isArray(parsed.tools))) {
          state.rawData = parsed;
        }
      }
    } catch (e) {}

    // Dedicated Sales Page Navigation (replaces thin popup modal)
    function openDetailModal(itemId) {
      const item = state.allItems.find(i => i.id === itemId) || (state.allUnfiltered || []).find(i => i.id === itemId);
      if (item && item.detailPageUrl) {
        window.location.href = item.detailPageUrl;
        return;
      }
      window.location.href = `${rootPrefix}item/?id=${encodeURIComponent(itemId)}`;
      return;
      const modal = document.getElementById('detailModal');
      if (!item || !modal) return;
      document.getElementById('modalEyebrow').textContent = `${item.tag} · ${item.price}`;
      document.getElementById('modalBody').innerHTML = `
        <div class="space-y-4">
          <div>
            <span class="font-mono-meta text-[11px] px-2.5 py-1 rounded-full inline-block mb-2"
                  style="background-color: var(--bg-subtle); color: var(--ink-secondary);">${escapeHtml(item.badge)}</span>
            <h3 id="modalTitle" class="font-serif-editorial text-2xl sm:text-3xl font-medium leading-tight">${escapeHtml(item.title)}</h3>
            <p class="text-sm mt-1.5" style="color: var(--ink-muted);">${escapeHtml(item.subtitle)}</p>
          </div>
          <p class="text-sm leading-relaxed" style="color: var(--ink-secondary);">${escapeHtml(item.description)}</p>
          <div class="p-4 rounded-xl border space-y-2" style="background-color: var(--bg-subtle); border-color: var(--border-hairline);">
            <div class="font-mono-meta text-[11px] uppercase tracking-wider" style="color: var(--ink-muted);">What’s Included</div>
            <ul class="space-y-1.5 text-sm">
              ${item.highlights.map(h => `<li class="flex items-start gap-2"><span style="color: var(--trust-emerald);">✓</span><span>${escapeHtml(h)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="flex flex-wrap items-center gap-2.5 pt-2">
            <a href="${escapeHtml(item.primaryUrl)}" target="_blank" rel="noopener noreferrer"
               class="btn-accent flex-1 min-w-[160px] py-3 px-4 rounded-xl text-sm font-semibold text-center">${escapeHtml(item.primaryLabel)}</a>
            ${item.secondaryUrl ? `<a href="${escapeHtml(item.secondaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline py-3 px-4 rounded-xl text-sm font-semibold text-center">${escapeHtml(item.secondaryLabel)}</a>` : ''}
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeDetailModal() {
      const modal = document.getElementById('detailModal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    // Hero 3-Book Coverflow Showcase (Home only — 3 covers visible, center pops up, swipe & side-click)
    function renderHeroBook() {
      const target = document.getElementById('heroBookRender');
      if (!target) return;
      const books = state.books || [];
      if (books.length === 0) {
        target.innerHTML = `<div class="text-xs font-mono-meta" style="color: var(--ink-muted);">No books in this region yet.</div>`;
        return;
      }

      const n = books.length;
      const curIdx = ((state.heroBookIndex % n) + n) % n;
      state.heroBookIndex = curIdx;
      const activeBook = books[curIdx];

      let slots = [];
      if (n === 1) {
        slots = [{ idx: 0, pos: 'center' }];
      } else if (n === 2) {
        slots = [
          { idx: curIdx, pos: 'center' },
          { idx: (curIdx + 1) % 2, pos: 'right' }
        ];
      } else {
        slots = [
          { idx: (curIdx - 1 + n) % n, pos: 'left' },
          { idx: curIdx, pos: 'center' },
          { idx: (curIdx + 1) % n, pos: 'right' }
        ];
      }

      target.innerHTML = slots.map(slot => {
        const b = books[slot.idx];
        const isCenter = slot.pos === 'center';
        const sizeCls = isCenter
          ? 'w-36 sm:w-44 z-20 scale-105 opacity-100'
          : 'w-24 sm:w-28 z-10 scale-90 opacity-70 hover:opacity-95';
        const tiltStyle = slot.pos === 'left'
          ? 'transform: perspective(700px) rotateY(14deg) translateX(6px);'
          : slot.pos === 'right'
            ? 'transform: perspective(700px) rotateY(-14deg) translateX(-6px);'
            : 'transform: translateY(-6px); filter: drop-shadow(0 18px 26px rgba(20, 20, 19, 0.28));';
        const ringStyle = isCenter ? 'box-shadow: 0 0 0 2px var(--accent-primary); border-radius: 10px;' : '';
        return `
          <div data-coverflow-idx="${slot.idx}" data-coverflow-pos="${slot.pos}"
               role="button" tabindex="0" aria-label="${escapeHtml(b.title)}"
               class="aspect-[2/3] shrink-0 cursor-pointer transition-all duration-300 ease-out ${sizeCls}"
               style="${tiltStyle} ${ringStyle}">
            ${renderBookJacketHTML(b, !isCenter)}
          </div>
        `;
      }).join('');

      target.querySelectorAll('[data-coverflow-idx]').forEach(el => {
        el.addEventListener('click', () => {
          const clickedIdx = Number(el.dataset.coverflowIdx);
          if (el.dataset.coverflowPos === 'center') {
            openDetailModal(books[clickedIdx].id);
          } else {
            state.heroBookIndex = clickedIdx;
            renderHeroBook();
          }
        });
      });

      const titleEl = document.getElementById('heroBookTitle');
      const metaEl = document.getElementById('heroBookMeta');
      if (titleEl) titleEl.textContent = activeBook.title;
      if (metaEl) metaEl.textContent = `${activeBook.badge} · ${activeBook.price}`;

      const dots = document.getElementById('heroBookDots');
      if (dots) {
        dots.innerHTML = books.map((b, idx) => `
          <button type="button" data-hero-dot="${idx}"
                  class="h-1.5 rounded-full transition-all ${idx === curIdx ? 'w-5' : 'w-1.5 opacity-40'}"
                  style="background-color: var(--ink-primary);" aria-label="Show ${escapeHtml(b.title)}"></button>
        `).join('');
        dots.querySelectorAll('[data-hero-dot]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.heroBookIndex = Number(btn.dataset.heroDot);
            renderHeroBook();
          });
        });
      }
    }

    function parsePairList(arr, defaultTitlePrefix) {
      return (arr || []).map((entry, idx) => {
        if (entry && typeof entry === 'object') {
          return {
            title: entry.title || entry.q || `${defaultTitlePrefix} ${idx + 1}`,
            detail: entry.detail || entry.a || entry.text || ''
          };
        }
        const s = String(entry || '').trim();
        if (!s) return null;
        if (s.includes('|')) {
          const parts = s.split('|');
          return { title: parts[0].trim(), detail: parts.slice(1).join('|').trim() };
        }
        return { title: s, detail: '' };
      }).filter(Boolean);
    }

    function getDefaultUsps(item) {
      if (item.type === 'books') {
        return [
          { title: 'Zero Fluff, Action-First', detail: 'Every chapter ends with a concrete daily step, script, or checklist you can execute in under 10 minutes.' },
          { title: 'Built for Real Schedules', detail: 'Designed for busy adults and creators—no extreme monk-mode rules or unrealistic spreadsheets required.' },
          { title: 'Kindle, Paperback & Companion Tools', detail: 'Read cleanly on any phone, Kindle E-Ink, or print copy, paired with free Veliqa digital utilities.' },
          { title: 'One-Time Purchase, Yours Forever', detail: 'No recurring subscriptions or upsell traps—instant delivery directly via Amazon or Veliqa.' }
        ];
      }
      if (item.type === 'products') {
        return [
          { title: 'Runs on Free Google Sheets', detail: 'Zero paid software or monthly SaaS subscriptions. Make your own private copy in 30 seconds.' },
          { title: 'Mobile & Desktop Ready', detail: 'Log daily entries from your Android/iPhone and review automated dashboards on any screen.' },
          { title: 'Plug-and-Play Formulas', detail: 'Pre-wired profit, margin, cashflow, and alert formulas—just type your numbers in the input cells.' },
          { title: 'Instant Lifetime Delivery', detail: 'Receive direct access immediately after checkout along with setup instructions and bonus templates.' }
        ];
      }
      return [
        { title: '100% Free Browser Utility', detail: 'Opens directly in your phone or desktop browser—zero signups, zero credit cards, zero paywalls.' },
        { title: 'Private by Design', detail: 'All calculations run locally on your device so your numbers never leave your browser.' }
      ];
    }

    function getDefaultItemFaqs(item, store) {
      const title = item.title || 'this Veliqa edition';
      const price = item.price || 'a one-time payment';
      const storeName = (store && store.label) || 'Amazon';
      const highlightText = (item.highlights && item.highlights.length)
        ? item.highlights.slice(0, 3).join('; ') + '.'
        : (item.description || 'Step-by-step practical frameworks built for immediate daily execution.');

      if (item.type === 'books') {
        return [
          {
            title: `What will I actually get inside "${title}"?`,
            detail: `${item.description || item.subtitle} Key takeaways inside include: ${highlightText}`
          },
          {
            title: `How do I buy and read "${title}" on my phone or Kindle?`,
            detail: `Clicking Buy routes you automatically to your local store (${storeName} or Veliqa checkout). You can read it immediately on the free Kindle app (Android/iOS), any Kindle device, or order the printed edition where available.`
          },
          {
            title: `Who is "${title}" best suited for?`,
            detail: `It is written specifically for readers looking for ${item.tag || 'practical, fluff-free guidance'}—designed to fit real busy schedules with short, actionable daily steps rather than dense theory.`
          },
          {
            title: `Is ${price} a one-time purchase with zero hidden fees?`,
            detail: `Yes. You pay once and keep "${title}" permanently in your library, with free access to Veliqa companion web utilities anytime.`
          },
          {
            title: `Do I need any prior background before starting?`,
            detail: `Not at all. Every chapter uses plain, non-judgmental language with checklists and scripts you can apply on Day 1.`
          }
        ];
      }
      if (item.type === 'products') {
        return [
          {
            title: `What does "${title}" include?`,
            detail: `${item.description || item.subtitle} Core highlights: ${highlightText}`
          },
          {
            title: `Do I need paid software or a monthly subscription to run "${title}"?`,
            detail: `No. "${title}" runs cleanly inside a standard free Google Account (Google Sheets) on both Android/iOS and desktop. ${price} is a one-time payment with lifetime access.`
          },
          {
            title: `How quickly do I get access after checkout?`,
            detail: `Delivery is instant. Right after completing payment via UPI, Card, or PayPal, you receive your direct access link and quick-start setup instructions.`
          },
          {
            title: `How do I save my own editable copy on an Android phone?`,
            detail: `Open the template link in the Google Sheets app, tap the 3-dot menu (⋮) in the top right → Share & export → Make a copy. That creates your own private editable version in Google Drive.`
          },
          {
            title: `Can I customize the categories and numbers for my own business?`,
            detail: `Yes—every input cell is clearly marked so you can enter your own products, pricing, and daily metrics while all dashboards and formulas calculate automatically.`
          }
        ];
      }
      return [
        {
          title: `Is "${title}" completely free to use?`,
          detail: `Yes—100% free forever with zero account signup, zero credit card, and zero paywalls.`
        },
        {
          title: `What problem does "${title}" help solve?`,
          detail: `${item.subtitle || item.description} It opens directly in your browser so you can get answers in under 2 minutes.`
        },
        {
          title: `Does it work smoothly on Android and iPhone?`,
          detail: `Yes, all Veliqa micro-tools are built mobile-first and run locally in your browser without storing your private numbers on a server.`
        }
      ];
    }

    function renderItemPage() {
      const root = document.getElementById('itemPageRoot');
      if (!root) return;

      const params = new URLSearchParams(window.location.search);
      const itemId = (params.get('id') || '').trim();
      const pool = state.allUnfiltered && state.allUnfiltered.length ? state.allUnfiltered : state.allItems;
      const item = pool.find(i => i.id === itemId) || state.allItems[0];

      if (!item) {
        root.innerHTML = `
          <div class="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
            <h1 class="font-serif-editorial text-3xl font-medium">Item not found</h1>
            <p class="text-sm" style="color: var(--ink-muted);">This edition may have moved or been updated.</p>
            <a href="${rootPrefix}" class="btn-primary inline-block px-5 py-3 rounded-xl text-sm font-semibold">Back to Veliqa Catalog</a>
          </div>
        `;
        return;
      }

      document.title = `${item.title} — Veliqa`;
      const sectionLabel = item.type === 'books' ? 'Books' : item.type === 'products' ? 'Digital OS' : 'Free Tools';
      const sectionUrl = `${rootPrefix}${item.type}/`;

      // Build media gallery list (coverImage + galleryImages, deduplicated)
      const mediaList = [];
      if (item.coverImage) mediaList.push(item.coverImage);
      (item.galleryImages || []).forEach(img => {
        if (img && !mediaList.includes(img)) mediaList.push(img);
      });

      const usps = item.usps && item.usps.length ? parsePairList(item.usps, 'Key Benefit') : getDefaultUsps(item);
      const insideItems = (item.whatsInside && item.whatsInside.length ? item.whatsInside : item.highlights) || [];
      const store = getAmazonStore(state.geo.country, state.geo.region);
      const faqs = item.itemFaqs && item.itemFaqs.length ? parsePairList(item.itemFaqs, 'Question') : getDefaultItemFaqs(item, store);
      const reviews = (item.reviews || []).map(r => {
        if (r && typeof r === 'object') return r;
        const parts = String(r || '').split('|').map(s => s.trim());
        if (parts.length >= 3) return { name: parts[0], rating: Number(parts[1]) || 5, text: parts.slice(2).join(' | ') };
        return parts[0] ? { name: 'Verified Reader', rating: 5, text: parts[0] } : null;
      }).filter(Boolean);

      const related = state.allItems.filter(x => x.id !== item.id).slice(0, 3);
      const regionNote = state.geo.region === 'IN'
        ? '🇮🇳 Showing India Store pricing & local checkout'
        : `🌍 Showing Global Store (${store.label} / USD)`;

      const mainVisualHtml = mediaList.length > 0
        ? `
          <div class="editorial-card rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center" style="background-color: var(--bg-subtle);">
            <div class="${item.type === 'books' ? 'w-60 sm:w-72 aspect-[2/3]' : 'w-full aspect-[16/10]'} rounded-xl overflow-hidden shadow-2xl border" style="border-color: var(--border-strong); background-color: var(--bg-surface);">
              <img id="mainGalleryImg" src="${escapeHtml(mediaList[0])}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover" />
            </div>
            ${mediaList.length > 1 ? `
              <div class="flex items-center justify-center gap-2.5 mt-4 flex-wrap">
                ${mediaList.map((src, idx) => `
                  <button type="button" data-gallery-src="${escapeHtml(src)}"
                          class="w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${idx === 0 ? 'opacity-100 scale-105' : 'opacity-65 hover:opacity-100'}"
                          style="border-color: ${idx === 0 ? 'var(--accent-primary)' : 'var(--border-hairline)'};">
                    <img src="${escapeHtml(src)}" alt="Preview ${idx + 1}" class="w-full h-full object-cover" />
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `
        : (item.type === 'books'
            ? `<div class="editorial-card rounded-2xl p-8 flex justify-center" style="background-color: var(--bg-subtle);"><div class="w-60 sm:w-64 aspect-[2/3]">${renderBookJacketHTML(item, false)}</div></div>`
            : `<div class="editorial-card rounded-2xl p-5">${renderOSPreview(item)}</div>`
          );

      root.innerHTML = `
        <!-- Breadcrumb -->
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-meta" style="color: var(--ink-muted);">
          <div class="flex items-center gap-2">
            <a href="${rootPrefix}" class="hover:underline">Home</a>
            <span>/</span>
            <a href="${sectionUrl}" class="hover:underline">${sectionLabel}</a>
            <span>/</span>
            <span class="truncate max-w-[200px] sm:max-w-xs" style="color: var(--ink-primary);">${escapeHtml(item.title)}</span>
          </div>
          <button id="copyItemLinkBtn" type="button" class="px-2.5 py-1 rounded-lg border hover:opacity-80" style="border-color: var(--border-hairline); color: var(--ink-secondary);">🔗 Share Page</button>
        </div>

        <!-- Hero Product Split -->
        <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div class="lg:col-span-5 space-y-3">
              ${mainVisualHtml}
              <div class="text-center font-mono-meta text-[11px]" style="color: var(--ink-muted);">${regionNote}</div>
            </div>

            <div class="lg:col-span-7 space-y-5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono-meta text-[11px] px-2.5 py-1 rounded-full" style="background-color: var(--trust-soft); color: var(--trust-emerald);">${escapeHtml(item.badge)}</span>
                <span class="font-mono-meta text-[11px] px-2.5 py-1 rounded-full" style="background-color: var(--bg-subtle); color: var(--ink-secondary);">${escapeHtml(item.tag)}</span>
              </div>

              <div>
                <h1 class="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-medium">${escapeHtml(item.title)}</h1>
                ${item.subtitle ? `<p class="text-base sm:text-lg mt-2.5 leading-relaxed" style="color: var(--ink-secondary);">${escapeHtml(item.subtitle)}</p>` : ''}
              </div>

              <div class="flex items-baseline gap-3 pt-1">
                <span class="font-serif-editorial text-3xl font-semibold" style="color: var(--ink-primary);">${escapeHtml(item.price)}</span>
                <span class="font-mono-meta text-xs" style="color: var(--ink-muted);">${item.isFree ? 'Free Forever · No Signup' : 'One-Time Payment · Instant Access'}</span>
              </div>

              <p class="text-sm sm:text-base leading-relaxed" style="color: var(--ink-secondary);">${escapeHtml(item.longDescription)}</p>

              <!-- Primary Action Buttons -->
              <div class="flex flex-wrap items-center gap-3 pt-2">
                <a href="${escapeHtml(item.primaryUrl)}" target="_blank" rel="noopener noreferrer"
                   class="btn-accent flex-1 min-w-[200px] py-3.5 px-6 rounded-xl text-sm font-semibold text-center shadow-md">
                  ${escapeHtml(item.primaryLabel)}
                </a>
                ${item.secondaryUrl ? `
                  <a href="${escapeHtml(item.secondaryUrl)}" target="_blank" rel="noopener noreferrer"
                     class="btn-outline py-3.5 px-5 rounded-xl text-sm font-semibold text-center">
                    ${escapeHtml(item.secondaryLabel)}
                  </a>
                ` : ''}
              </div>

              <!-- Trust Strip -->
              <div class="grid grid-cols-3 gap-3 pt-4 border-t" style="border-color: var(--border-hairline);">
                <div class="p-3 rounded-xl border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
                  <div class="font-mono-meta text-[11px] font-semibold">Instant Delivery</div>
                  <div class="text-[11px] mt-0.5" style="color: var(--ink-muted);">Immediate digital access</div>
                </div>
                <div class="p-3 rounded-xl border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
                  <div class="font-mono-meta text-[11px] font-semibold">Zero Subscriptions</div>
                  <div class="text-[11px] mt-0.5" style="color: var(--ink-muted);">Own it for life</div>
                </div>
                <div class="p-3 rounded-xl border" style="background-color: var(--bg-surface); border-color: var(--border-hairline);">
                  <div class="font-mono-meta text-[11px] font-semibold">By Tarun Sharma</div>
                  <div class="text-[11px] mt-0.5" style="color: var(--ink-muted);">Veliqa Edition</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 1: Key USPs (Why This Works) -->
        <section class="paper-band py-12 border-y" style="border-color: var(--border-hairline);">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="mb-7">
              <span class="font-mono-meta text-[11px] uppercase tracking-widest" style="color: var(--accent-primary);">Why This Stands Out</span>
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-medium mt-1">Built for Real Execution, Not Shelfware</h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              ${usps.map((u, idx) => `
                <div class="editorial-card rounded-2xl p-5 flex items-start gap-3.5">
                  <span class="font-mono-meta text-xs font-bold w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background-color: var(--accent-soft); color: var(--accent-soft-ink);">0${idx + 1}</span>
                  <div>
                    <h3 class="font-semibold text-base">${escapeHtml(u.title)}</h3>
                    ${u.detail ? `<p class="text-sm mt-1 leading-relaxed" style="color: var(--ink-secondary);">${escapeHtml(u.detail)}</p>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Section 2: What's Inside / Preview -->
        <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-5">
              <span class="font-mono-meta text-[11px] uppercase tracking-widest" style="color: var(--trust-emerald);">Inside Preview</span>
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-medium mt-1">What You Get Inside</h2>
              <p class="text-sm mt-2.5 leading-relaxed" style="color: var(--ink-secondary);">
                Every section is structured so you can apply it on Day 1 without wading through filler theory.
              </p>
              <div class="mt-5">
                <a href="${escapeHtml(item.primaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary inline-block px-5 py-3 rounded-xl text-xs font-semibold">${escapeHtml(item.primaryLabel)}</a>
              </div>
            </div>
            <div class="lg:col-span-7 space-y-3">
              ${insideItems.map((h, i) => `
                <div class="editorial-card rounded-xl p-4 flex items-start gap-3.5">
                  <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5" style="background-color: var(--trust-soft); color: var(--trust-emerald);">✓</span>
                  <div class="text-sm leading-relaxed" style="color: var(--ink-primary);">${escapeHtml(h)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- Section 3: Verified Customer Reviews / Reader Promise -->
        <section class="paper-band py-12 border-y" style="border-color: var(--border-hairline);">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="mb-7">
              <span class="font-mono-meta text-[11px] uppercase tracking-widest" style="color: var(--accent-primary);">Reader &amp; Buyer Feedback</span>
              <h2 class="font-serif-editorial text-2xl sm:text-3xl font-medium mt-1">${reviews.length ? 'What Buyers Are Saying' : 'Verified Platform Guarantee'}</h2>
            </div>
            ${reviews.length ? `
              <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                ${reviews.map(r => `
                  <article class="editorial-card rounded-2xl p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div class="text-sm tracking-widest mb-2" style="color: var(--accent-primary);">${'★'.repeat(Math.min(5, Math.max(1, r.rating || 5)))}</div>
                      <p class="text-sm leading-relaxed" style="color: var(--ink-secondary);">“${escapeHtml(r.text)}”</p>
                    </div>
                    <div class="pt-3 border-t flex items-center justify-between text-xs" style="border-color: var(--border-hairline);">
                      <span class="font-semibold">${escapeHtml(r.name || 'Verified Buyer')}</span>
                      <span class="font-mono-meta text-[10px]" style="color: var(--trust-emerald);">✓ Verified</span>
                    </div>
                  </article>
                `).join('')}
              </div>
            ` : `
              <div class="editorial-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div class="space-y-2 max-w-2xl">
                  <div class="font-mono-meta text-xs font-semibold" style="color: var(--trust-emerald);">✓ 100% Authentic Publishing · Zero Fake Reviews</div>
                  <h3 class="font-serif-editorial text-xl sm:text-2xl font-medium">Read verified ratings directly on Amazon, Gumroad, or Topmate</h3>
                  <p class="text-sm leading-relaxed" style="color: var(--ink-secondary);">
                    We only publish real, verified reader reviews here. Check live buyer ratings and leave your honest feedback directly on the checkout platform after trying this edition.
                  </p>
                </div>
                <a href="${escapeHtml(item.primaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-accent shrink-0 px-5 py-3 rounded-xl text-xs font-semibold">${escapeHtml(item.primaryLabel)}</a>
              </div>
            `}
          </div>
        </section>

        <!-- Section 4: Product-Specific FAQs -->
        <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="mb-6">
            <span class="font-mono-meta text-[11px] uppercase tracking-widest" style="color: var(--accent-primary);">Questions Answered</span>
            <h2 class="font-serif-editorial text-2xl sm:text-3xl font-medium mt-1">Frequently Asked Questions</h2>
          </div>
          <div id="itemFaqList" class="space-y-3">
            ${faqs.map((f, idx) => `
              <div class="editorial-card rounded-xl overflow-hidden">
                <button type="button" data-item-faq="${idx}" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4" aria-expanded="${idx === 0}">
                  <span class="font-medium text-sm sm:text-base">${escapeHtml(f.title)}</span>
                  <span class="font-mono-meta text-lg shrink-0 transition-transform ${idx === 0 ? 'rotate-45' : ''}" style="color: var(--accent-primary);">+</span>
                </button>
                <div class="${idx === 0 ? 'block' : 'hidden'} px-5 pb-4 text-sm leading-relaxed border-t pt-3" style="color: var(--ink-secondary); border-color: var(--border-hairline);">
                  ${escapeHtml(f.detail)}
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Section 5: Related Items -->
        ${related.length ? `
          <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <div class="flex items-center justify-between border-b pb-3 mb-6" style="border-color: var(--border-hairline);">
              <h2 class="font-serif-editorial text-2xl font-medium">More from Veliqa</h2>
              <a href="${rootPrefix}" class="font-mono-meta text-xs hover:underline" style="color: var(--accent-primary);">View Full Catalog →</a>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${related.map(rel => `
                <a href="${escapeHtml(rel.detailPageUrl)}" class="editorial-card rounded-2xl p-5 flex flex-col justify-between gap-3 block">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <span class="font-mono-meta text-[10px] px-2 py-0.5 rounded-full" style="background-color: var(--bg-subtle); color: var(--ink-secondary);">${escapeHtml(rel.badge)}</span>
                      <span class="font-mono-meta text-xs font-semibold">${escapeHtml(rel.price)}</span>
                    </div>
                    <h3 class="font-serif-editorial text-lg font-medium leading-snug">${escapeHtml(rel.title)}</h3>
                    <p class="text-xs mt-1.5 line-clamp-2" style="color: var(--ink-secondary);">${escapeHtml(rel.description)}</p>
                  </div>
                  <div class="font-mono-meta text-xs font-semibold pt-2" style="color: var(--accent-primary);">View Full Page →</div>
                </a>
              `).join('')}
            </div>
          </section>
        ` : ''}
      `;

      // Wire gallery thumbnails
      root.querySelectorAll('[data-gallery-src]').forEach(btn => {
        btn.addEventListener('click', () => {
          const mainImg = document.getElementById('mainGalleryImg');
          if (mainImg) mainImg.src = btn.dataset.gallerySrc;
          root.querySelectorAll('[data-gallery-src]').forEach(b => {
            const active = b === btn;
            b.style.borderColor = active ? 'var(--accent-primary)' : 'var(--border-hairline)';
            b.classList.toggle('opacity-100', active);
            b.classList.toggle('scale-105', active);
            b.classList.toggle('opacity-65', !active);
          });
        });
      });

      // Wire FAQ toggles
      root.querySelectorAll('[data-item-faq]').forEach(btn => {
        btn.addEventListener('click', () => {
          const body = btn.nextElementSibling;
          const plus = btn.querySelector('span:last-child');
          const isHidden = body.classList.toggle('hidden');
          body.classList.toggle('block', !isHidden);
          if (plus) plus.classList.toggle('rotate-45', !isHidden);
          btn.setAttribute('aria-expanded', String(!isHidden));
        });
      });

      // Wire share link copy
      const copyBtn = document.getElementById('copyItemLinkBtn');
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const shareUrl = window.location.href;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareUrl).then(() => showToast('Sales page link copied!'));
          } else {
            showToast('Link ready: ' + shareUrl);
          }
        });
      }

      // Wire Sticky Mobile Buy Bar
      const stickyBar = document.getElementById('stickyMobileBuyBar');
      if (stickyBar) {
        document.getElementById('stickyItemTitle').textContent = item.title;
        document.getElementById('stickyItemPrice').textContent = item.price;
        const cta = document.getElementById('stickyItemCta');
        cta.href = item.primaryUrl;
        cta.textContent = item.primaryLabel;
        stickyBar.classList.remove('hidden');
      }
    }

    // Render Catalog
    function renderCatalog() {
      const container = document.getElementById('catalogContainer');
      if (!container) return;

      const q = state.searchQuery.trim().toLowerCase();
      const items = state.allItems.filter(item => {
        if (state.activeFilter === 'books' && item.type !== 'books') return false;
        if (state.activeFilter === 'products' && item.type !== 'products') return false;
        if (state.activeFilter === 'tools' && item.type !== 'tools') return false;
        if (state.activeFilter === 'free' && !item.isFree) return false;
        if (!q) return true;
        return [item.title, item.subtitle, item.tag, item.badge, item.description, ...item.highlights].join(' ').toLowerCase().includes(q);
      });

      const store = getAmazonStore(state.geo.country, state.geo.region);
      const regionTag = state.geo.region === 'IN' ? '🇮🇳 India Store' : `🌍 Global Store (${store.label})`;
      const countLabel = document.getElementById('catalogCountLabel');
      if (countLabel) {
        countLabel.innerHTML = `${regionTag} · Showing ${items.length} ${items.length === 1 ? 'item' : 'items'} · <button type="button" id="inlineRegionSwitch" class="underline hover:opacity-80" style="color: var(--accent-primary);">Switch to ${state.geo.region === 'IN' ? 'Global' : 'India'}</button>`;
        const inlineBtn = document.getElementById('inlineRegionSwitch');
        if (inlineBtn) inlineBtn.addEventListener('click', toggleRegion);
      }

      document.querySelectorAll('#filterPills [data-filter]').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.filter === state.activeFilter);
      });

      if (items.length === 0) {
        container.innerHTML = `
          <div class="editorial-card rounded-2xl p-10 text-center space-y-3">
            <div class="font-serif-editorial text-2xl">No matching items in ${state.geo.region === 'IN' ? 'India' : 'Global'} view</div>
            <p class="text-sm" style="color: var(--ink-muted);">Try clearing your search, resetting filters, or switching store regions.</p>
            <div class="flex items-center justify-center gap-2">
              <button type="button" id="resetFilterBtn" class="btn-outline px-4 py-2 rounded-xl text-xs font-semibold">Reset Filter</button>
              <button type="button" id="emptySwitchRegionBtn" class="btn-primary px-4 py-2 rounded-xl text-xs font-semibold">Switch to ${state.geo.region === 'IN' ? 'Global' : 'India'}</button>
            </div>
          </div>
        `;
        const resetBtn = document.getElementById('resetFilterBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            state.activeFilter = pageType === 'home' ? 'all' : pageType;
            state.searchQuery = '';
            const inp = document.getElementById('catalogSearchInput');
            if (inp) inp.value = '';
            renderCatalog();
          });
        }
        const swBtn = document.getElementById('emptySwitchRegionBtn');
        if (swBtn) swBtn.addEventListener('click', toggleRegion);
        return;
      }

      const books = items.filter(i => i.type === 'books');
      const products = items.filter(i => i.type === 'products');
      const tools = items.filter(i => i.type === 'tools');
      let html = '';

      if (books.length > 0) {
        html += `
          <div class="space-y-5">
            ${pageType === 'home' ? `<div class="flex items-center justify-between border-b pb-3" style="border-color: var(--border-hairline);"><h3 class="font-serif-editorial text-2xl font-medium">Veliqa Books</h3><a href="${rootPrefix}books/" class="font-mono-meta text-xs hover:underline" style="color: var(--accent-primary);">All Books →</a></div>` : ''}
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${books.map(book => `
                <article class="editorial-card rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-5">
                      <span class="font-mono-meta text-[11px] px-2.5 py-1 rounded-full"
                            style="background-color: ${book.status === 'live' ? 'var(--trust-soft)' : 'var(--accent-soft)'}; color: ${book.status === 'live' ? 'var(--trust-emerald)' : 'var(--accent-soft-ink)'};">${escapeHtml(book.badge)}</span>
                      <span class="font-mono-meta text-xs font-semibold">${escapeHtml(book.price)}</span>
                    </div>
                    <div class="book-stage flex justify-center mb-5">
                      <div class="w-36 aspect-[2/3] cursor-pointer" data-open-detail="${escapeHtml(book.id)}">
                        ${renderBookJacketHTML(book, true)}
                      </div>
                    </div>
                    <div class="font-mono-meta text-[11px] mb-1" style="color: var(--ink-muted);">${escapeHtml(book.tag)}</div>
                    <h4 class="font-serif-editorial text-xl font-medium leading-snug">${escapeHtml(book.title)}</h4>
                    <p class="text-xs leading-relaxed mt-2" style="color: var(--ink-secondary);">${escapeHtml(book.description)}</p>
                  </div>
                  <div class="mt-5 pt-4 border-t flex items-center gap-2" style="border-color: var(--border-hairline);">
                    <a href="${escapeHtml(book.detailPageUrl)}" class="btn-outline flex-1 py-2.5 rounded-xl text-xs font-semibold text-center">Full Details</a>
                    <a href="${escapeHtml(book.primaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary flex-1 py-2.5 rounded-xl text-xs font-semibold text-center">${escapeHtml(book.primaryLabel)}</a>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (products.length > 0) {
        html += `
          <div class="space-y-5">
            ${pageType === 'home' ? `<div class="flex items-center justify-between border-b pb-3" style="border-color: var(--border-hairline);"><h3 class="font-serif-editorial text-2xl font-medium">Digital Operating Systems</h3><a href="${rootPrefix}products/" class="font-mono-meta text-xs hover:underline" style="color: var(--accent-primary);">All Systems →</a></div>` : ''}
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              ${products.map(prod => `
                <article class="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-5">
                  <div class="space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="font-mono-meta text-[11px] px-2.5 py-1 rounded-full" style="background-color: var(--accent-soft); color: var(--accent-soft-ink);">${escapeHtml(prod.badge)}</span>
                      <span class="font-mono-meta text-sm font-semibold">${escapeHtml(prod.price)}</span>
                    </div>
                    ${renderOSPreview(prod)}
                    <div>
                      <div class="font-mono-meta text-[11px]" style="color: var(--ink-muted);">${escapeHtml(prod.tag)}</div>
                      <h4 class="font-serif-editorial text-2xl font-medium mt-1 leading-snug">${escapeHtml(prod.title)}</h4>
                      <p class="text-sm mt-2 leading-relaxed" style="color: var(--ink-secondary);">${escapeHtml(prod.subtitle)}</p>
                    </div>
                    <ul class="space-y-1.5 text-xs" style="color: var(--ink-secondary);">
                      ${prod.highlights.map(h => `<li class="flex items-start gap-2"><span style="color: var(--trust-emerald);">✓</span><span>${escapeHtml(h)}</span></li>`).join('')}
                    </ul>
                  </div>
                  <div class="pt-4 border-t space-y-3" style="border-color: var(--border-hairline);">
                    <div class="flex flex-wrap items-center gap-2">
                      <a href="${escapeHtml(prod.primaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-accent flex-1 min-w-[160px] py-2.5 px-4 rounded-xl text-xs font-semibold text-center">${escapeHtml(prod.primaryLabel)}</a>
                      ${prod.secondaryUrl ? `<a href="${escapeHtml(prod.secondaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline py-2.5 px-4 rounded-xl text-xs font-semibold text-center">${escapeHtml(prod.secondaryLabel)}</a>` : ''}
                      <a href="${escapeHtml(prod.detailPageUrl)}" class="btn-outline py-2.5 px-3.5 rounded-xl text-xs font-semibold text-center">Full Details</a>
                    </div>
                    <div class="font-mono-meta text-[11px]" style="color: var(--ink-muted);">Works on free Google Accounts · Instant access · Zero monthly fees</div>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (tools.length > 0) {
        html += `
          <div class="space-y-5">
            ${pageType === 'home' ? `<div class="flex items-center justify-between border-b pb-3" style="border-color: var(--border-hairline);"><h3 class="font-serif-editorial text-2xl font-medium">Free Micro-Tools</h3><a href="${rootPrefix}tools/" class="font-mono-meta text-xs hover:underline" style="color: var(--trust-emerald);">All Free Tools →</a></div>` : ''}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              ${tools.map(tool => `
                <article class="editorial-card rounded-2xl p-6 flex flex-col justify-between gap-4">
                  <div class="space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-mono-meta text-[11px] px-2.5 py-1 rounded-full" style="background-color: var(--trust-soft); color: var(--trust-emerald);">${escapeHtml(tool.badge)}</span>
                      <span class="font-mono-meta text-xs" style="color: var(--ink-muted);">${escapeHtml(tool.tag)}</span>
                    </div>
                    <h4 class="font-serif-editorial text-xl font-medium leading-snug">${escapeHtml(tool.title)}</h4>
                    <p class="text-sm leading-relaxed" style="color: var(--ink-secondary);">${escapeHtml(tool.subtitle)}</p>
                  </div>
                  <div class="pt-4 border-t flex items-center gap-2.5" style="border-color: var(--border-hairline);">
                    <a href="${escapeHtml(tool.primaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-center">${escapeHtml(tool.primaryLabel)}</a>
                    <a href="${escapeHtml(tool.detailPageUrl)}" class="btn-outline py-2.5 px-4 rounded-xl text-xs font-semibold text-center">Full Details</a>
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      }

      container.innerHTML = html;
      container.querySelectorAll('[data-open-detail]').forEach(el => {
        el.addEventListener('click', () => openDetailModal(el.dataset.openDetail));
      });
    }

    // FAQ
    function renderFaqs() {
      const container = document.getElementById('faqList');
      if (!container) return;
      container.innerHTML = FAQS.map((item, idx) => {
        const isOpen = state.openFaqIndex === idx;
        return `
          <div class="editorial-card rounded-xl overflow-hidden">
            <button type="button" data-faq-idx="${idx}" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4" aria-expanded="${isOpen}">
              <span class="font-medium text-sm sm:text-base">${escapeHtml(item.q)}</span>
              <span class="font-mono-meta text-lg shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}" style="color: var(--accent-primary);">+</span>
            </button>
            <div class="${isOpen ? 'block' : 'hidden'} px-5 pb-4 text-sm leading-relaxed border-t pt-3" style="color: var(--ink-secondary); border-color: var(--border-hairline);">
              ${escapeHtml(item.a)}
            </div>
          </div>
        `;
      }).join('');
      container.querySelectorAll('[data-faq-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.faqIdx);
          state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
          renderFaqs();
        });
      });
    }

    // Command Search
    function openSearchModal() {
      const modal = document.getElementById('searchModal');
      if (!modal) return;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      const input = document.getElementById('cmdSearchInput');
      input.value = '';
      state.cmdSelectedIndex = 0;
      renderCmdResults('');
      setTimeout(() => input.focus(), 30);
    }

    function closeSearchModal() {
      const modal = document.getElementById('searchModal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function renderCmdResults(query) {
      const container = document.getElementById('cmdSearchResults');
      if (!container) return;
      const q = query.trim().toLowerCase();
      const matches = state.allItems.filter(i => !q || (i.title + ' ' + i.subtitle + ' ' + i.tag).toLowerCase().includes(q));
      if (matches.length === 0) {
        container.innerHTML = `<div class="p-6 text-center text-sm" style="color: var(--ink-muted);">No results for "${escapeHtml(query)}"</div>`;
        return;
      }
      if (state.cmdSelectedIndex >= matches.length) state.cmdSelectedIndex = 0;
      container.innerHTML = matches.map((item, idx) => `
        <button type="button" data-cmd-id="${escapeHtml(item.id)}"
                class="w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between gap-3 transition-colors"
                style="background-color: ${idx === state.cmdSelectedIndex ? 'var(--bg-subtle)' : 'transparent'};">
          <div class="min-w-0">
            <div class="text-sm font-medium truncate">${escapeHtml(item.title)}</div>
            <div class="text-xs truncate mt-0.5" style="color: var(--ink-muted);">${escapeHtml(item.tag)}</div>
          </div>
          <span class="font-mono-meta text-xs shrink-0 px-2 py-0.5 rounded" style="background-color: var(--bg-canvas); color: var(--ink-secondary);">${escapeHtml(item.price)}</span>
        </button>
      `).join('');
      container.querySelectorAll('[data-cmd-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          closeSearchModal();
          openDetailModal(btn.dataset.cmdId);
        });
      });
    }

    // Initial instant render (0ms timezone/cache/url)
    rebuildRegionalCatalog();
    renderFaqs();

    // Non-blocking background Geo-IP refinement (for exact UK/CA/AU/EU Amazon routing or VPN accuracy)
    fetchGeoCountryIfNeeded(state.geo).then(detected => {
      if (!detected) return;
      if (detected.region !== state.geo.region || detected.country !== state.geo.country) {
        state.geo = detected;
        rebuildRegionalCatalog();
      }
    });

    // Wire events
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = state.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        showToast(next === 'dark' ? 'Editorial Dark Mode enabled' : 'Warm Paper Mode enabled');
      });
    }

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        const hidden = mobileMenu.classList.toggle('hidden');
        mobileBtn.setAttribute('aria-expanded', String(!hidden));
      });
    }

    const prevBook = document.getElementById('heroPrevBook');
    const nextBook = document.getElementById('heroNextBook');
    const inspectBook = document.getElementById('heroInspectBook');
    const heroBookRender = document.getElementById('heroBookRender');
    if (prevBook) prevBook.addEventListener('click', () => { if (!state.books.length) return; state.heroBookIndex = (state.heroBookIndex - 1 + state.books.length) % state.books.length; renderHeroBook(); });
    if (nextBook) nextBook.addEventListener('click', () => { if (!state.books.length) return; state.heroBookIndex = (state.heroBookIndex + 1) % state.books.length; renderHeroBook(); });
    if (inspectBook) inspectBook.addEventListener('click', () => state.books[state.heroBookIndex] && openDetailModal(state.books[state.heroBookIndex].id));
    const heroStage = document.getElementById('heroBookStage');
    if (heroStage) {
      let touchStartX = 0;
      let touchStartY = 0;
      heroStage.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      heroStage.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches.length || state.books.length < 2) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) state.heroBookIndex = (state.heroBookIndex + 1) % state.books.length;
          else state.heroBookIndex = (state.heroBookIndex - 1 + state.books.length) % state.books.length;
          renderHeroBook();
        }
      }, { passive: true });
    }

    document.querySelectorAll('#filterPills [data-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        state.activeFilter = pill.dataset.filter;
        renderCatalog();
      });
    });

    document.querySelectorAll('[data-path-filter]').forEach(card => {
      card.addEventListener('click', () => {
        state.activeFilter = card.dataset.pathFilter;
        renderCatalog();
        const cat = document.getElementById('catalog');
        if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const heroFreeBtn = document.getElementById('heroFreeToolsBtn');
    if (heroFreeBtn) {
      heroFreeBtn.addEventListener('click', () => {
        state.activeFilter = 'tools';
        renderCatalog();
        const cat = document.getElementById('catalog');
        if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const searchInp = document.getElementById('catalogSearchInput');
    if (searchInp) {
      searchInp.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderCatalog();
      });
    }

    const closeDetail = document.getElementById('closeDetailModal');
    const detailModal = document.getElementById('detailModal');
    if (closeDetail) closeDetail.addEventListener('click', closeDetailModal);
    if (detailModal) detailModal.addEventListener('click', (e) => { if (e.target.id === 'detailModal') closeDetailModal(); });

    const openSearch = document.getElementById('openSearchBtn');
    const closeSearch = document.getElementById('closeSearchModal');
    const searchModal = document.getElementById('searchModal');
    const cmdInput = document.getElementById('cmdSearchInput');
    if (openSearch) openSearch.addEventListener('click', openSearchModal);
    if (closeSearch) closeSearch.addEventListener('click', closeSearchModal);
    if (searchModal) searchModal.addEventListener('click', (e) => { if (e.target.id === 'searchModal') closeSearchModal(); });
    if (cmdInput) {
      cmdInput.addEventListener('input', (e) => { state.cmdSelectedIndex = 0; renderCmdResults(e.target.value); });
      cmdInput.addEventListener('keydown', (e) => {
        const btns = document.querySelectorAll('#cmdSearchResults [data-cmd-id]');
        if (!btns.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % btns.length; renderCmdResults(cmdInput.value); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + btns.length) % btns.length; renderCmdResults(cmdInput.value); }
        else if (e.key === 'Enter') { e.preventDefault(); btns[state.cmdSelectedIndex].click(); }
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearchModal(); }
      else if (e.key === 'Escape') { closeDetailModal(); closeSearchModal(); }
    });

    const bonusForm = document.getElementById('bonusForm');
    if (bonusForm) {
      bonusForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInp = document.getElementById('bonusEmail');
        const msgEl = document.getElementById('bonusFormMsg');
        const val = (emailInp.value || '').trim();
        if (!val || !val.includes('@') || !val.includes('.')) {
          msgEl.textContent = 'Please enter a valid email address to unlock the free bonus kit.';
          msgEl.style.color = 'var(--accent-primary)';
          return;
        }
        msgEl.textContent = `Confirmed for ${val} — your Veliqa Companion Checklist kit is ready!`;
        msgEl.style.color = 'var(--trust-emerald)';
        emailInp.value = '';
        showToast('Bonus Checklist Kit unlocked!');
      });
    }
  };
})();
