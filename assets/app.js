/* Veliqa Live Catalog & Editorial UI Engine */
(function () {
  const FALLBACK_CATALOG = {
    books: [
      {
        id: 'dopamine-detox-overthinkers',
        title: 'Dopamine Detox for Overthinkers',
        subtitle: 'A Practical, Science-Backed Reset to Reclaim Deep Focus & Calm',
        tag: 'Self-Help · Amazon KDP',
        status: 'coming_soon',
        badge: 'Launching on Kindle',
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
        badge: 'Flagship India OS',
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
        badge: 'Live on Gumroad',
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
        badge: '100% Free · Browser Tool',
        price: 'Free',
        url: 'https://veliqaofficial.github.io/my-ai-tests-/tools/saas-alternative-stack-builder.html'
      },
      {
        id: 'veliqa-free-tools-hub',
        title: 'Veliqa Free Micro-Tools Hub',
        subtitle: 'Central directory of all free Veliqa calculators, planners, and lightweight creator utilities.',
        tag: 'Tools Directory',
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
      a: 'Yes. Digital products and books are distributed through Gumroad, Topmate, and Amazon KDP—supporting Indian UPI/Cards as well as international debit/credit cards and PayPal.'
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

  function resolveAssetUrl(path, rootPrefix) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || path.startsWith('data:')) return path;
    return rootPrefix + path.replace(/^\/+/, '');
  }

  function normalizeItem(raw, type, idx, rootPrefix) {
    const primaryUrl = raw.buy_link || raw.gumroad_url || raw.amazon_url || raw.topmate_url || raw.url || raw.link || (type === 'books' ? rootPrefix + 'books/' : rootPrefix);
    const secondaryUrl = raw.free_lite_url || raw.bonus_pdf_url || raw.bonus_link || null;
    const secondaryLabel = raw.free_lite_url ? 'Try Free Lite ($0) ↗' : (secondaryUrl ? 'Bonus PDF ↗' : null);
    const price = raw.price || (raw.price_inr ? `₹${raw.price_inr}` : (raw.price_usd ? `$${raw.price_usd}` : (type === 'tools' ? 'Free' : 'Digital')));
    const isFree = type === 'tools' || /free/i.test(String(price)) || Boolean(raw.free_lite_url);
    const theme = COVER_THEMES[idx % COVER_THEMES.length];

    let primaryLabel = 'View Details ↗';
    if (type === 'tools') primaryLabel = 'Launch Tool ↗';
    else if (/gumroad/i.test(primaryUrl)) primaryLabel = 'Get on Gumroad ↗';
    else if (/topmate/i.test(primaryUrl)) primaryLabel = 'Get on Topmate ↗';
    else if (/amazon|amzn/i.test(primaryUrl)) primaryLabel = 'Read on Kindle ↗';
    else if (raw.status === 'coming_soon') primaryLabel = 'Launch Details ↗';
    else if (type === 'products') primaryLabel = `Get System (${price}) ↗`;

    return {
      id: raw.id || `${type}-${idx}`,
      type,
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
    const pageType = (config && config.page) || 'home'; // 'home' | 'books' | 'products' | 'tools'
    const rootPrefix = (config && config.rootPrefix) || './';

    const state = {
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

    applyTheme(loadTheme());

    // Load live data/catalog.json with fallback
    let rawData = FALLBACK_CATALOG;
    try {
      const res = await fetch(rootPrefix + 'data/catalog.json?v=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const parsed = await res.json();
        if (parsed && (Array.isArray(parsed.books) || Array.isArray(parsed.products) || Array.isArray(parsed.tools))) {
          rawData = parsed;
        }
      }
    } catch (e) {}

    state.books = (rawData.books || []).map((b, i) => normalizeItem(b, 'books', i, rootPrefix));
    state.products = (rawData.products || []).map((p, i) => normalizeItem(p, 'products', i, rootPrefix));
    state.tools = (rawData.tools || []).map((t, i) => normalizeItem(t, 'tools', i, rootPrefix));
    state.allItems = [...state.books, ...state.products, ...state.tools];

    // Update filter pill counts if present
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

    // Detail Modal
    function openDetailModal(itemId) {
      const item = state.allItems.find(i => i.id === itemId);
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

    // Hero Book Showcase (Home only)
    function renderHeroBook() {
      const target = document.getElementById('heroBookRender');
      if (!target || state.books.length === 0) return;
      const book = state.books[state.heroBookIndex % state.books.length];
      target.innerHTML = renderBookJacketHTML(book, false);
      document.getElementById('heroBookTitle').textContent = book.title;
      document.getElementById('heroBookMeta').textContent = `${book.badge} · ${book.price}`;
      const dots = document.getElementById('heroBookDots');
      if (dots) {
        dots.innerHTML = state.books.map((b, idx) => `
          <button type="button" data-hero-dot="${idx}"
                  class="h-1.5 rounded-full transition-all ${idx === state.heroBookIndex ? 'w-5' : 'w-1.5 opacity-40'}"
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

      const countLabel = document.getElementById('catalogCountLabel');
      if (countLabel) countLabel.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`;

      document.querySelectorAll('#filterPills [data-filter]').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.filter === state.activeFilter);
      });

      if (items.length === 0) {
        container.innerHTML = `
          <div class="editorial-card rounded-2xl p-10 text-center space-y-3">
            <div class="font-serif-editorial text-2xl">No matching items found</div>
            <p class="text-sm" style="color: var(--ink-muted);">Try clearing your search term or switching filters.</p>
            <button type="button" id="resetFilterBtn" class="btn-outline px-4 py-2 rounded-xl text-xs font-semibold">Reset</button>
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
                    <button type="button" data-open-detail="${escapeHtml(book.id)}" class="btn-outline flex-1 py-2.5 rounded-xl text-xs font-semibold">Look Inside</button>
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
                      <button type="button" data-open-detail="${escapeHtml(prod.id)}" class="btn-outline py-2.5 px-3.5 rounded-xl text-xs font-semibold">Details</button>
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
                    <button type="button" data-open-detail="${escapeHtml(tool.id)}" class="btn-outline py-2.5 px-4 rounded-xl text-xs font-semibold">Overview</button>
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

    renderHeroBook();
    renderCatalog();
    renderFaqs();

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
    if (prevBook) prevBook.addEventListener('click', () => { state.heroBookIndex = (state.heroBookIndex - 1 + state.books.length) % state.books.length; renderHeroBook(); });
    if (nextBook) nextBook.addEventListener('click', () => { state.heroBookIndex = (state.heroBookIndex + 1) % state.books.length; renderHeroBook(); });
    if (inspectBook) inspectBook.addEventListener('click', () => state.books[state.heroBookIndex] && openDetailModal(state.books[state.heroBookIndex].id));
    if (heroBookRender) heroBookRender.addEventListener('click', () => state.books[state.heroBookIndex] && openDetailModal(state.books[state.heroBookIndex].id));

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
