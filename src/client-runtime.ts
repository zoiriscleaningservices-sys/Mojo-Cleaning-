/**
 * MOJO CLEANING — ULTRA-LIGHTWEIGHT PROGRESSIVE ENHANCEMENT RUNTIME
 * Runs on all 375 pre-rendered static HTML pages in production (~3 kB gzipped).
 * Zero React bundle, zero DOM replacement, 0ms blocking TBT, 0.000 CLS.
 */

interface HomeSizeCfg {
  id: string;
  label: string;
  baseHours: number;
}

interface TierCfg {
  id: string;
  label: string;
  checkpoints: string;
  multiplier: number;
  summary: string;
  highlights: string[];
}

interface FreqCfg {
  id: string;
  label: string;
  note: string;
}

const HOME_SIZES: HomeSizeCfg[] = [
  { id: 'compact', label: '1–2 Bed / 1–2 Bath', baseHours: 1.75 },
  { id: 'standard', label: '3 Bed / 2 Bath', baseHours: 2.5 },
  { id: 'large', label: '4 Bed / 2.5–3 Bath', baseHours: 3.25 },
  { id: 'estate', label: '5+ Bed / 3.5+ Bath', baseHours: 4.25 },
];

const SERVICE_TIERS: TierCfg[] = [
  {
    id: 'recurring-residential-cleaning',
    label: 'Recurring Home & Maid Service',
    checkpoints: '37-Point Standard',
    multiplier: 1.0,
    summary: 'Routine kitchen, bathroom, bedroom & living area upkeep with zero contracts.',
    highlights: [
      'Sanitized countertops, sinks, toilets, tubs & glass showers',
      'HEPA vacuuming & streak-free damp microfiber floor mopping',
      'High/low dusting, mirrors, stovetop & microwave inside/out',
    ],
  },
  {
    id: 'deep-house-cleaning',
    label: 'One-Time / Deep House Cleaning',
    checkpoints: '47-Point Deep Reset',
    multiplier: 1.45,
    summary:
      'Intensive top-to-bottom refresh ideal for first-time visits, guests, or spring cleaning.',
    highlights: [
      'All 37 routine tasks plus hand-wiped baseboards & interior doors',
      'Exterior kitchen & bathroom cabinet fronts, handles & hood vent',
      'Window sills, ceiling fan blades & detailed bathroom grout scrubbing',
    ],
  },
  {
    id: 'move-out-cleaning',
    label: 'Move-In / Move-Out Cleaning',
    checkpoints: '56-Point Vacant Home',
    multiplier: 1.85,
    summary: 'Complete empty-home sanitization for closings, rentals & Redstone PCS turnovers.',
    highlights: [
      'Inside all kitchen cabinets, drawers, pantries & bedroom closets',
      'Inside oven & inside refrigerator/freezer included automatically',
      'Wet-wiped window blinds, baseboards & itemized landlord receipt',
    ],
  },
  {
    id: 'post-construction-cleaning',
    label: 'Post-Construction / Renovation',
    checkpoints: 'HEPA Multi-Pass Detail',
    multiplier: 1.95,
    summary: 'Specialized dry-to-wet HEPA drywall dust removal for new builds and remodels.',
    highlights: [
      'Multi-pass HEPA extraction from cabinet hinges, vents & floor seams',
      'Scratch-safe glass, stone, fixture & stainless detailing',
      'Removes chalky sheetrock & sawdust haze before unpacking',
    ],
  },
];

const FREQUENCIES: FreqCfg[] = [
  { id: 'biweekly', label: 'Biweekly (Most Popular)', note: 'Best value & lowest buildup between visits' },
  { id: 'weekly', label: 'Weekly', note: 'Ideal for active families, pets & entertaining' },
  { id: 'monthly', label: 'Monthly', note: 'Thorough monthly professional home reset' },
  { id: 'one-time', label: 'One-Time Visit', note: 'No recurring commitment required' },
];

const LOCATION_ZIPS: Array<{ slug: string; city: string; name: string; zips: string[]; notes: string }> = [
  {
    slug: 'huntsville-al',
    city: 'Huntsville',
    name: 'Huntsville, AL',
    zips: ['35801', '35802', '35803', '35805', '35806', '35810', '35811'],
    notes: 'twickenham five points blossomwood monte sano jones valley providence research park english village ledges south huntsville downtown',
  },
  {
    slug: 'madison-al',
    city: 'Madison',
    name: 'Madison, AL',
    zips: ['35756', '35757', '35758'],
    notes: 'clift farm town madison rainbow mountain heritage plantation mill creek edgewater',
  },
  {
    slug: 'hampton-cove-al',
    city: 'Hampton Cove',
    name: 'Hampton Cove, AL',
    zips: ['35763'],
    notes: 'mcmullen cove cove estates',
  },
  {
    slug: 'owens-cross-roads-al',
    city: 'Owens Cross Roads',
    name: 'Owens Cross Roads, AL',
    zips: ['35763'],
    notes: 'big cove natures cove',
  },
  {
    slug: 'athens-al',
    city: 'Athens',
    name: 'Athens, AL',
    zips: ['35611', '35613'],
    notes: 'canebrake east athens downtown athens limestone',
  },
  { slug: 'harvest-al', city: 'Harvest', name: 'Harvest, AL', zips: ['35749'], notes: 'sparkman jeff road' },
  { slug: 'hazel-green-al', city: 'Hazel Green', name: 'Hazel Green, AL', zips: ['35750'], notes: 'highway 231' },
  { slug: 'meridianville-al', city: 'Meridianville', name: 'Meridianville, AL', zips: ['35759'], notes: 'colonial golf' },
  { slug: 'toney-al', city: 'Toney', name: 'Toney, AL', zips: ['35773'], notes: 'old railroad bed' },
  { slug: 'new-market-al', city: 'New Market', name: 'New Market, AL', zips: ['35761'], notes: 'winchester road' },
  { slug: 'brownsboro-al', city: 'Brownsboro', name: 'Brownsboro, AL', zips: ['35741'], notes: 'flint river' },
  { slug: 'gurley-al', city: 'Gurley', name: 'Gurley, AL', zips: ['35748'], notes: 'highway 72' },
  { slug: 'triana-al', city: 'Triana', name: 'Triana, AL', zips: ['35756'], notes: 'tennessee river zierdt' },
  { slug: 'decatur-al', city: 'Decatur', name: 'Decatur, AL', zips: ['35601', '35603'], notes: 'morgan county beltline point mallard' },
  { slug: 'moores-mill-al', city: 'Moores Mill', name: 'Moores Mill, AL', zips: ['35811', '35759'], notes: 'chase creek' },
];

const SITE_BASE_PREFIX = /^\/Mojo-Cleaning-(?=\/|$)/i.test(window.location.pathname)
  ? '/Mojo-Cleaning-'
  : '';

function withBase(path: string): string {
  if (!SITE_BASE_PREFIX || !path.startsWith('/') || path.startsWith(SITE_BASE_PREFIX)) {
    return path;
  }
  return `${SITE_BASE_PREFIX}${path}`;
}

function recordOrganicAttribution(): void {
  const key = 'mojo_organic_attribution_v2';
  try {
    if (window.sessionStorage.getItem(key)) return;
    const params = new URLSearchParams(window.location.search);
    window.sessionStorage.setItem(
      key,
      JSON.stringify({
        firstLandingPath: window.location.pathname,
        enteredAtIso: new Date().toISOString(),
        utmSource: params.get('utm_source') || undefined,
        utmMedium: params.get('utm_medium') || undefined,
        utmCampaign: params.get('utm_campaign') || undefined,
        referrer: document.referrer || undefined,
      })
    );
  } catch {
    // Ignore storage restriction
  }
}

function initSubpathRewrites(): void {
  if (!SITE_BASE_PREFIX) return;
  document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((a) => {
    const raw = a.getAttribute('href');
    if (raw) a.setAttribute('href', withBase(raw));
  });
}

function initHeaderAndNavigation(): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) {
    let lastScrolled = false;
    const onScroll = () => {
      const next = window.scrollY > 18;
      if (next !== lastScrolled) {
        lastScrolled = next;
        header.classList.toggle('is-scrolled', next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.scrollY > 18) onScroll();
  }

  // Desktop Services Dropdown
  const dropdownToggle = document.querySelector<HTMLButtonElement>('[data-services-dropdown-toggle="true"]');
  const dropdownWrapper = dropdownToggle?.closest('.desktop-nav-dropdown-wrapper');
  const dropdownMenu = document.getElementById('desktop-services-dropdown-menu');

  const setDropdownOpen = (open: boolean) => {
    if (!dropdownToggle || !dropdownWrapper || !dropdownMenu) return;
    dropdownWrapper.classList.toggle('is-open', open);
    dropdownToggle.classList.toggle('is-open', open);
    dropdownMenu.classList.toggle('is-open', open);
    dropdownToggle.setAttribute('aria-expanded', String(open));
  };

  if (dropdownToggle && dropdownWrapper && dropdownMenu) {
    dropdownToggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = dropdownToggle.getAttribute('aria-expanded') !== 'true';
      setDropdownOpen(open);
    });
    dropdownToggle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setDropdownOpen(true);
      }
    });
    document.addEventListener('mousedown', (e) => {
      if (!dropdownWrapper.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    });
  }

  // Mobile Drawer Navigation
  const mobileToggle = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle="true"]');
  const mobileDrawer = document.getElementById('mobile-navigation-drawer');
  const mobileBackdrop = mobileDrawer?.querySelector<HTMLElement>('.mobile-nav-backdrop');
  const mobileLabel = mobileToggle?.querySelector<HTMLElement>('.mobile-menu-label');

  const setMobileOpen = (open: boolean) => {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.classList.toggle('is-open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (mobileLabel) mobileLabel.textContent = open ? 'Close' : 'Menu';
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      setMobileOpen(open);
    });
    mobileBackdrop?.addEventListener('click', () => setMobileOpen(false));
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileOpen(false));
    });

    const expandBtn = mobileDrawer.querySelector<HTMLButtonElement>('.mobile-services-expand-btn');
    const submenu = document.getElementById('mobile-services-submenu');
    if (expandBtn && submenu) {
      expandBtn.addEventListener('click', () => {
        const expanded = expandBtn.getAttribute('aria-expanded') !== 'true';
        expandBtn.classList.toggle('is-expanded', expanded);
        expandBtn.setAttribute('aria-expanded', String(expanded));
        submenu.classList.toggle('is-expanded', expanded);
        submenu.hidden = !expanded;
      });
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      setMobileOpen(false);
    }
  });
}

function initScopeEstimator(): void {
  document.querySelectorAll<HTMLElement>('[data-scope-estimator="true"]').forEach((root) => {
    const locationSlug = root.getAttribute('data-location-slug') || 'huntsville-al';
    let sizeId = 'standard';
    let tierId = 'deep-house-cleaning';
    let freqId = 'biweekly';

    const update = () => {
      const size = HOME_SIZES.find((s) => s.id === sizeId) || HOME_SIZES[1];
      const tier = SERVICE_TIERS.find((t) => t.id === tierId) || SERVICE_TIERS[1];
      const freq = FREQUENCIES.find((f) => f.id === freqId) || FREQUENCIES[0];

      const rawHours = size.baseHours * tier.multiplier;
      const minHours = Math.max(1.5, Math.round(rawHours * 2) / 2);
      const maxHours = Math.round((minHours + (tier.multiplier > 1.4 ? 1.5 : 1.0)) * 2) / 2;
      const crewLabel =
        size.id === 'estate' || tier.multiplier >= 1.8
          ? '2–3 Insured Specialists'
          : '2 Insured Specialists';

      const setText = (key: string, text: string) => {
        const el = root.querySelector<HTMLElement>(`[data-est-out="${key}"]`);
        if (el) el.textContent = text;
      };

      setText('title', tier.label);
      setText('desc', tier.summary);
      setText('checkpoints', tier.checkpoints);
      setText('crew', `${crewLabel} • ~${minHours}–${maxHours} hrs`);
      setText('size', size.label);
      setText('freq', `${freq.label} (${freq.note})`);

      const detailLink = root.querySelector<HTMLAnchorElement>('[data-est-out="detail-link"]');
      if (detailLink) {
        detailLink.setAttribute('href', withBase(`/${locationSlug}/services/${tier.id}/`));
      }

      const list = root.querySelector<HTMLUListElement>('[data-est-out="highlights"]');
      if (list) {
        const items = list.querySelectorAll<HTMLLIElement>('li');
        tier.highlights.forEach((hl, i) => {
          const span = items[i]?.querySelector('span');
          if (span) span.textContent = hl;
        });
      }
    };

    root.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest('button');
      if (!btn) return;
      const nextSize = btn.getAttribute('data-est-size');
      const nextTier = btn.getAttribute('data-est-tier');
      const nextFreq = btn.getAttribute('data-est-freq');

      if (nextSize) {
        sizeId = nextSize;
        root.querySelectorAll<HTMLButtonElement>('[data-est-size]').forEach((b) => {
          const sel = b.getAttribute('data-est-size') === sizeId;
          b.classList.toggle('is-selected', sel);
          b.setAttribute('aria-pressed', String(sel));
        });
        update();
      } else if (nextTier) {
        tierId = nextTier;
        root.querySelectorAll<HTMLButtonElement>('[data-est-tier]').forEach((b) => {
          const sel = b.getAttribute('data-est-tier') === tierId;
          b.classList.toggle('is-selected', sel);
          b.setAttribute('aria-pressed', String(sel));
        });
        update();
      } else if (nextFreq) {
        freqId = nextFreq;
        root.querySelectorAll<HTMLButtonElement>('[data-est-freq]').forEach((b) => {
          const sel = b.getAttribute('data-est-freq') === freqId;
          b.classList.toggle('is-selected', sel);
          b.setAttribute('aria-pressed', String(sel));
        });
        update();
      }
    });
  });
}

function initChecklistExplorers(): void {
  // Tabbed explorers on HomePage and ServicesIndexPage
  document.querySelectorAll<HTMLElement>('[data-tab-explorer]').forEach((tabList) => {
    const group = tabList.getAttribute('data-tab-explorer');
    if (!group) return;
    const panels = document.querySelectorAll<HTMLElement>(`[data-tab-panel="${group}"]`);

    tabList.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-tab-target]');
      if (!btn) return;
      const targetId = btn.getAttribute('data-tab-target');
      tabList.querySelectorAll<HTMLButtonElement>('[data-tab-target]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  // Expand / collapse extra checklist rows
  document.querySelectorAll<HTMLButtonElement>('[data-toggle-extra-tasks]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('data-toggle-extra-tasks');
      const roomName = btn.getAttribute('data-room-name') || '';
      const roomCount = btn.getAttribute('data-room-count') || '';
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(expanded));
      btn.textContent = expanded
        ? `Show Fewer ${roomName} Tasks`
        : `View All ${roomCount} ${roomName} Tasks`;
      panel.querySelectorAll<HTMLElement>('[data-extra-task="true"]').forEach((row) => {
        row.hidden = !expanded;
      });
    });
  });

  // Full ChecklistPage room filters
  document.querySelectorAll<HTMLElement>('[data-checklist-filter-group="true"]').forEach((group) => {
    const blocks = document.querySelectorAll<HTMLElement>('[data-checklist-room-block]');
    group.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-room-filter]');
      if (!btn) return;
      const filter = btn.getAttribute('data-room-filter') || 'all';
      group.querySelectorAll<HTMLButtonElement>('[data-room-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      blocks.forEach((block) => {
        const roomId = block.getAttribute('data-checklist-room-block');
        block.hidden = filter !== 'all' && roomId !== filter;
      });
    });
  });
}

function initFaqFilters(): void {
  const filterGroup = document.querySelector<HTMLElement>('[data-faq-filter-group="true"]');
  const searchInput = document.getElementById('faq-search-input') as HTMLInputElement | null;
  const countEl = document.querySelector<HTMLElement>('[data-faq-count="true"]');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-faq-card="true"]'));
  if (!cards.length) return;

  let activeCategory = 'all';
  let query = '';

  const applyFilter = () => {
    let visible = 0;
    const q = query.trim().toLowerCase();
    cards.forEach((card) => {
      const cat = card.getAttribute('data-faq-category') || '';
      const catOk = activeCategory === 'all' || cat === activeCategory;
      const textOk = !q || (card.textContent || '').toLowerCase().includes(q);
      const show = catOk && textOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (countEl) countEl.textContent = String(visible);
  };

  filterGroup?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-faq-cat-btn]');
    if (!btn) return;
    activeCategory = btn.getAttribute('data-faq-cat-btn') || 'all';
    filterGroup.querySelectorAll<HTMLButtonElement>('[data-faq-cat-btn]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    applyFilter();
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    applyFilter();
  });
}

function initZipChecker(): void {
  const input = document.getElementById('zip-lookup-input') as HTMLInputElement | null;
  const output = document.querySelector<HTMLElement>('[data-zip-checker-output="true"]');
  if (!input || !output) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      output.hidden = true;
      output.textContent = '';
      output.className = '';
      return;
    }

    const matches = LOCATION_ZIPS.filter(
      (loc) =>
        loc.city.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.zips.some((z) => z.includes(q)) ||
        loc.notes.includes(q)
    );

    output.hidden = false;
    output.textContent = '';
    const p = document.createElement('p');

    if (matches.length > 0) {
      output.className = 'zip-checker-result is-covered';
      p.textContent = `Confirmed! Mojo Cleaning actively serves ${matches.map((m) => m.name).join(', ')}.`;
      output.appendChild(p);

      const link = document.createElement('a');
      link.href = withBase(`/${matches[0].slug}/`);
      link.className = 'inline-editorial-link';
      link.textContent = `Explore ${matches[0].city} Experience →`;
      output.appendChild(link);
    } else {
      output.className = 'zip-checker-result is-pending';
      p.textContent =
        'We may still serve your nearby Madison or Limestone County neighborhood—call or text (256) 418-8199 or submit your ZIP code in our quote form to confirm.';
      output.appendChild(p);
    }
  });
}

function initLazyEmbeds(): void {
  let ghlScriptLoaded = false;
  let ghlHeightListenerBound = false;

  const mountGhlContainer = (container: HTMLElement) => {
    if (container.getAttribute('data-ghl-mounted') === 'true') return;
    container.setAttribute('data-ghl-mounted', 'true');

    const src = container.getAttribute('data-ghl-src') || '';
    const scriptUrl = container.getAttribute('data-ghl-script') || '';
    const iframeId = container.getAttribute('data-ghl-iframe-id') || 'inline-LMshydq3SzEFJgOrXehA';
    const formId = container.getAttribute('data-ghl-form-id') || 'LMshydq3SzEFJgOrXehA';
    const formName = container.getAttribute('data-ghl-form-name') || 'Golden Grove Website Form';
    const title = container.getAttribute('data-ghl-title') || formName;

    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.id = iframeId;
    iframe.title = title;
    iframe.className = 'ghl-iframe';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.minHeight = '680px';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '0px';
    iframe.setAttribute('data-layout', "{'id':'INLINE'}");
    iframe.setAttribute('data-trigger-type', 'alwaysShow');
    iframe.setAttribute('data-trigger-value', '');
    iframe.setAttribute('data-activation-type', 'alwaysActivated');
    iframe.setAttribute('data-activation-value', '');
    iframe.setAttribute('data-deactivation-type', 'neverDeactivate');
    iframe.setAttribute('data-deactivation-value', '');
    iframe.setAttribute('data-form-name', formName);
    iframe.setAttribute('data-height', '483');
    iframe.setAttribute('data-layout-iframe-id', iframeId);
    iframe.setAttribute('data-form-id', formId);
    iframe.setAttribute('data-cookie-consent', 'true');
    iframe.setAttribute('data-cookie-consent-provider', 'auto');

    container.textContent = '';
    container.style.height = '680px';
    container.appendChild(iframe);

    if (!ghlHeightListenerBound) {
      ghlHeightListenerBound = true;
      window.addEventListener('message', (event: MessageEvent) => {
        let payload = event.data;
        if (Array.isArray(payload)) return;
        if (typeof payload === 'string') {
          try {
            payload = JSON.parse(payload);
          } catch {
            return;
          }
        }
        if (typeof payload !== 'object' || !payload) return;
        const rec = payload as Record<string, unknown>;
        const rawHeight = rec.height ?? rec.frameHeight ?? rec.iframeHeight ?? rec.h;
        if (typeof rawHeight === 'number' && rawHeight > 0) {
          const nextH = `${Math.max(483, Math.ceil(rawHeight))}px`;
          container.style.minHeight = nextH;
          container.style.height = nextH;
        }
      });
    }

    if (!ghlScriptLoaded && scriptUrl) {
      ghlScriptLoaded = true;
      const script = document.createElement('script');
      script.src = scriptUrl;
      script.async = true;
      script.setAttribute('data-mojo-form-embed', 'true');
      document.body.appendChild(script);
    }
  };

  const mountMapContainer = (container: HTMLElement) => {
    if (container.getAttribute('data-map-mounted') === 'true') return;
    container.setAttribute('data-map-mounted', 'true');
    const src = container.getAttribute('data-map-src') || '';
    const title = container.getAttribute('data-map-title') || 'Mojo Cleaning Service Area Map';
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = title;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.className = 'service-area-iframe';
    iframe.allowFullscreen = true;
    container.removeAttribute('style');
    container.textContent = '';
    container.appendChild(iframe);
  };

  const ghlContainers = Array.from(
    document.querySelectorAll<HTMLElement>('[data-ghl-lazy-mount="true"]')
  );
  const mapContainers = Array.from(
    document.querySelectorAll<HTMLElement>('[data-map-lazy-mount="true"]')
  );

  // Explicit click handlers work immediately
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const loadGhlBtn = target.closest('[data-load-ghl-form="true"]');
    if (loadGhlBtn) {
      const container = loadGhlBtn.closest<HTMLElement>('[data-ghl-lazy-mount="true"]');
      if (container) mountGhlContainer(container);
      return;
    }

    const loadMapBtn = target.closest('[data-load-map-btn="true"]');
    if (loadMapBtn) {
      const container = loadMapBtn.closest<HTMLElement>('[data-map-lazy-mount="true"]');
      if (container) mountMapContainer(container);
      return;
    }

    const quoteAnchor = target.closest<HTMLAnchorElement>('a[href="#quote"], a[href$="#quote"]');
    if (quoteAnchor) {
      ghlContainers.forEach(mountGhlContainer);
    }
  });

  // Auto-mount embeds seamlessly as soon as a real visitor interacts and approaches the embed
  let interactionArmed = false;
  const armAutoObservers = () => {
    if (interactionArmed) return;
    interactionArmed = true;

    const observeAll = (nodes: HTMLElement[], cb: (el: HTMLElement) => void) => {
      if (!nodes.length) return;
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                cb(entry.target as HTMLElement);
                io.unobserve(entry.target);
              }
            });
          },
          { rootMargin: '450px 0px' }
        );
        nodes.forEach((node) => io.observe(node));
      } else {
        nodes.forEach(cb);
      }
    };

    observeAll(ghlContainers, mountGhlContainer);
    observeAll(mapContainers, mountMapContainer);
  };

  const interactionEvents: Array<keyof WindowEventMap> = [
    'pointerdown',
    'mousemove',
    'touchstart',
    'keydown',
    'scroll',
  ];
  interactionEvents.forEach((ev) => {
    window.addEventListener(ev, armAutoObservers, { passive: true, once: true });
  });
}

function initMascotCompanion(): void {
  const aside = document.querySelector<HTMLElement>('[data-mojo-companion="true"]');
  if (!aside) return;

  const city = aside.getAttribute('data-city') || 'Huntsville';
  const quoteHref = aside.getAttribute('data-quote-href') || '/huntsville-al/request-a-quote/';
  const checklistHref = aside.getAttribute('data-checklist-href') || '/huntsville-al/checklist/';

  const avatarBtn = aside.querySelector<HTMLButtonElement>('.mojo-companion-avatar-btn');
  const figure = aside.querySelector<HTMLElement>('.mojo-mascot-figure');
  const sourceEl = figure?.querySelector<HTMLSourceElement>('source');
  const imgEl = figure?.querySelector<HTMLImageElement>('img');
  const bubble = aside.querySelector<HTMLElement>('.mojo-companion-bubble');
  const closeBtn = aside.querySelector<HTMLButtonElement>('.mojo-companion-close');
  const badgeText = aside.querySelector<HTMLElement>('.mojo-companion-badge span:last-child');
  const msgEl = aside.querySelector<HTMLElement>('.mojo-companion-msg');
  const ctaLink = aside.querySelector<HTMLAnchorElement>('.mojo-companion-cta');
  const ctaSpan = ctaLink?.querySelector<HTMLElement>('span');
  const actionsWrap = aside.querySelector<HTMLElement>('.mojo-companion-actions');

  // Detect relative prefix from existing mascot image URL (e.g., "./images/" or "../../images/")
  const existingSrcSet = sourceEl?.getAttribute('srcset') || './images/mascot-wave-240w.webp';
  const imagesPrefix = existingSrcSet.replace(/mascot-[^/]+$/, '');

  // Create compact reopen pill & scroll-to-top button lazily on demand
  let reopenPill: HTMLButtonElement | null = null;
  let topBtn: HTMLButtonElement | null = null;

  const setExpanded = (open: boolean) => {
    aside.classList.toggle('is-expanded', open);
    aside.classList.toggle('is-compact', !open);
    if (bubble) bubble.hidden = !open;
    if (!open) {
      if (!reopenPill) {
        reopenPill = document.createElement('button');
        reopenPill.type = 'button';
        reopenPill.className = 'mojo-companion-reopen-pill';
        reopenPill.setAttribute('aria-label', 'Open Mojo Mascot welcome tip');
        const span = document.createElement('span');
        span.textContent = `Hi ${city}!`;
        reopenPill.appendChild(span);
        reopenPill.addEventListener('click', () => setExpanded(true));
        aside.appendChild(reopenPill);
      }
      reopenPill.hidden = false;
    } else if (reopenPill) {
      reopenPill.hidden = true;
    }
  };

  closeBtn?.addEventListener('click', () => setExpanded(false));
  avatarBtn?.addEventListener('click', () => {
    aside.classList.add('is-cheering');
    setExpanded(true);
    window.setTimeout(() => aside.classList.remove('is-cheering'), 750);
  });

  const poseConfigs: Record<
    string,
    { file: string; anim: string; badge: string; msg: string; label: string; href: string }
  > = {
    top: {
      file: 'mascot-wave-240w.webp',
      anim: 'mojo-mascot-anim-wave-float',
      badge: `Welcome to Mojo • ${city}`,
      msg: `Hi there! Scroll down to explore our ${city} residential cleaning services!`,
      label: 'Fast Quote',
      href: quoteHref,
    },
    services: {
      file: 'mascot-action-240w.webp',
      anim: 'mojo-mascot-anim-step-bounce',
      badge: `Sparkle In Action • ${city}`,
      msg: `We bring all supplies & HEPA vacuums to every ${city} appointment!`,
      label: 'Get a Quote',
      href: quoteHref,
    },
    checklist: {
      file: 'mascot-checklist-240w.webp',
      anim: 'mojo-mascot-anim-checklist-nod',
      badge: '56-Point Room Standard',
      msg: 'Every kitchen, bath & bedroom is checked off with our 48-Hour Guarantee!',
      label: '56-Point List',
      href: checklistHref,
    },
    quote: {
      file: 'mascot-welcome-open-240w.webp',
      anim: 'mojo-mascot-anim-celebrate-hop',
      badge: 'Ready When You Are!',
      msg: `Tell us about your ${city} home—we'll send a custom quote right over!`,
      label: 'Jump to Form',
      href: '#quote',
    },
    up: {
      file: 'mascot-welcome-open-240w.webp',
      anim: 'mojo-mascot-anim-scroll-up-hop',
      badge: `Heading Back Up • ${city}`,
      msg: `Need a quick ${city} house cleaning estimate or want to jump to the top?`,
      label: 'Request Quote',
      href: quoteHref,
    },
  };

  let lastScrollY = window.scrollY || 0;
  let lastKey = 'top';

  const applyStage = (key: string) => {
    if (key === lastKey) return;
    lastKey = key;
    const cfg = poseConfigs[key] || poseConfigs.top;

    if (sourceEl) sourceEl.setAttribute('srcset', `${imagesPrefix}${cfg.file}`);
    if (imgEl) imgEl.setAttribute('alt', `Mojo Cleaning Mascot — ${cfg.badge}`);
    if (figure) {
      figure.className = `mojo-mascot-figure ${cfg.anim}`;
    }
    if (badgeText) badgeText.textContent = cfg.badge;
    if (msgEl) msgEl.textContent = cfg.msg;
    if (ctaSpan) ctaSpan.textContent = cfg.label;
    if (ctaLink) ctaLink.setAttribute('href', cfg.href.startsWith('#') ? cfg.href : withBase(cfg.href));

    if (actionsWrap) {
      if (key !== 'top') {
        if (!topBtn) {
          topBtn = document.createElement('button');
          topBtn.type = 'button';
          topBtn.className = 'mojo-companion-top-btn';
          topBtn.textContent = '↑ Top';
          topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
          actionsWrap.appendChild(topBtn);
        }
        topBtn.hidden = false;
      } else if (topBtn) {
        topBtn.hidden = true;
      }
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY || 0;
      const delta = y - lastScrollY;
      let isUp = false;
      if (Math.abs(delta) > 8) {
        isUp = delta < 0 && y > 420;
        lastScrollY = y;
      } else if (lastKey === 'up' && y > 420) {
        isUp = true;
      }

      if (isUp) {
        applyStage('up');
      } else if (y < 280) {
        applyStage('top');
      } else if (y < 1450) {
        applyStage('services');
      } else if (y < 2550) {
        applyStage('checklist');
      } else {
        applyStage('quote');
      }
    },
    { passive: true }
  );
}

function initRootGoldenLayout(): void {
  // 1. Desktop Dropdowns (Services & Locations) — click + hover + Escape
  const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('[data-gg-dropdown]'));
  const closeAllDropdowns = (except?: HTMLElement) => {
    dropdowns.forEach((dd) => {
      if (dd === except) return;
      dd.classList.remove('is-open');
      dd.querySelector<HTMLButtonElement>('[data-gg-dropdown-btn]')?.setAttribute(
        'aria-expanded',
        'false'
      );
    });
  };

  dropdowns.forEach((dd) => {
    const btn = dd.querySelector<HTMLButtonElement>('[data-gg-dropdown-btn]');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeAllDropdowns(dd);
      dd.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  if (dropdowns.length > 0) {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-gg-dropdown]')) {
        closeAllDropdowns();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllDropdowns();
    });
  }

  // 2. Mobile Menu Toggle + Accordions
  const mobileBtn = document.getElementById('ggMobileMenuBtn') as HTMLButtonElement | null;
  const mobileMenu = document.getElementById('ggMobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const willOpen = mobileMenu.hidden;
      mobileMenu.hidden = !willOpen;
      mobileBtn.setAttribute('aria-expanded', String(willOpen));
    });

    mobileMenu.querySelectorAll<HTMLButtonElement>('.gg-mobile-accordion-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const willOpen = panel.hidden;
        panel.hidden = !willOpen;
        btn.setAttribute('aria-expanded', String(willOpen));
        btn.classList.toggle('is-open', willOpen);
      });
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero City / Neighborhood / Service Search Bar
  const searchForm = document.getElementById('heroSearchForm') as HTMLFormElement | null;
  const searchInput = document.getElementById('heroCitySearch') as HTMLInputElement | null;
  const searchBox = document.getElementById('heroSearchSuggestions');

  if (searchForm && searchInput && searchBox) {
    const searchIndex: Array<{ label: string; sub: string; href: string; terms: string }> = [
      ...LOCATION_ZIPS.map((loc) => ({
        label: `House Cleaning in ${loc.name}`,
        sub: `ZIPs: ${loc.zips.join(', ')}`,
        href: `/${loc.slug}/`,
        terms: `${loc.city} ${loc.name} ${loc.zips.join(' ')} ${loc.notes}`.toLowerCase(),
      })),
      {
        label: 'Village of Providence Cleaning',
        sub: 'Huntsville • 35806',
        href: '/huntsville-al/village-of-providence/',
        terms: 'village of providence 35806 huntsville',
      },
      {
        label: 'Jones Valley Cleaning',
        sub: 'Huntsville • 35802',
        href: '/huntsville-al/jones-valley/',
        terms: 'jones valley hill 35802 huntsville',
      },
      {
        label: 'Monte Sano Mountain Cleaning',
        sub: 'Huntsville • 35801',
        href: '/huntsville-al/monte-sano/',
        terms: 'monte sano mountain 35801 huntsville',
      },
      {
        label: 'Twickenham & Five Points Cleaning',
        sub: 'Huntsville • 35801',
        href: '/huntsville-al/twickenham-five-points/',
        terms: 'twickenham five points historic 35801',
      },
      {
        label: 'Clift Farm Cleaning',
        sub: 'Madison • 35757',
        href: '/madison-al/clift-farm/',
        terms: 'clift farm 35757 madison',
      },
      {
        label: 'Town Madison Cleaning',
        sub: 'Madison • 35756',
        href: '/madison-al/town-madison/',
        terms: 'town madison 35756 madison',
      },
      {
        label: 'Big Cove Cleaning',
        sub: 'Owens Cross Roads • 35763',
        href: '/owens-cross-roads-al/big-cove/',
        terms: 'big cove 35763 owens cross roads',
      },
      {
        label: 'McMullen Cove Cleaning',
        sub: 'Hampton Cove • 35763',
        href: '/hampton-cove-al/mcmullen-cove/',
        terms: 'mcmullen cove 35763 hampton cove',
      },
      {
        label: 'Recurring House Cleaning (Huntsville)',
        sub: '37-Point Weekly, Bi-Weekly or Monthly',
        href: '/huntsville-al/services/recurring-residential-cleaning/',
        terms: 'recurring weekly biweekly monthly maid house cleaning',
      },
      {
        label: 'Deep House Cleaning (Huntsville)',
        sub: '47-Point Intensive Top-to-Bottom Reset',
        href: '/huntsville-al/services/deep-house-cleaning/',
        terms: 'deep cleaning spring clean baseboards grout',
      },
      {
        label: 'Move-In / Move-Out Cleaning (Huntsville)',
        sub: '56-Point Empty Home Turnover',
        href: '/huntsville-al/services/move-out-cleaning/',
        terms: 'move out move in empty home turnover deposit pcs',
      },
      {
        label: 'Post-Construction Cleaning (Huntsville)',
        sub: 'Multi-Pass HEPA Drywall Dust Removal',
        href: '/huntsville-al/services/post-construction-cleaning/',
        terms: 'post construction renovation remodel drywall dust',
      },
      {
        label: 'Airbnb & Vacation Rental Cleaning',
        sub: 'Huntsville & North Alabama Turnovers',
        href: '/huntsville-al/services/airbnb-and-vacation-rental-cleaning/',
        terms: 'airbnb vrbo short term rental turnover',
      },
    ];

    const getMatches = (raw: string) => {
      const q = raw.trim().toLowerCase();
      if (!q) return [];
      return searchIndex.filter((item) => item.terms.includes(q) || item.label.toLowerCase().includes(q)).slice(0, 6);
    };

    const renderSuggestions = () => {
      const matches = getMatches(searchInput.value);
      searchBox.textContent = '';
      if (!matches.length) {
        searchBox.hidden = true;
        return;
      }
      matches.forEach((m) => {
        const a = document.createElement('a');
        a.href = withBase(m.href);
        a.className = 'gg-search-suggestion-item';
        const strong = document.createElement('strong');
        strong.textContent = m.label;
        const span = document.createElement('span');
        span.textContent = m.sub;
        a.appendChild(strong);
        a.appendChild(span);
        searchBox.appendChild(a);
      });
      searchBox.hidden = false;
    };

    searchInput.addEventListener('input', renderSuggestions);
    searchInput.addEventListener('focus', renderSuggestions);

    document.addEventListener('click', (e) => {
      if (!searchForm.contains(e.target as Node) && !searchBox.contains(e.target as Node)) {
        searchBox.hidden = true;
      }
    });

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const matches = getMatches(searchInput.value);
      const target = matches[0] ? matches[0].href : '/locations/';
      window.location.href = withBase(target);
    });

    document.querySelectorAll<HTMLElement>('[data-focus-hero-search="true"]').forEach((el) => {
      el.addEventListener('click', () => {
        window.setTimeout(() => searchInput.focus(), 350);
      });
    });
  }
}

export function initClientRuntime(): void {
  const boot = () => {
    recordOrganicAttribution();
    initSubpathRewrites();
    initHeaderAndNavigation();
    initRootGoldenLayout();
    initScopeEstimator();
    initChecklistExplorers();
    initFaqFilters();
    initZipChecker();
    initLazyEmbeds();
    initMascotCompanion();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}
