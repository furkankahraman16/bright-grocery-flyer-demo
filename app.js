// EASY EDIT: Update store name, address, phone, hours, and weekly flyer deals here
const STORE_CONFIG = {
  name: 'Brampton Fresh Mart',
  shortCode: 'BFM',
  tagline: 'Food · Personal Care · Household',
  city: 'Brampton, ON',
  address: '245 Queen St E, Brampton, ON L6W 2B8',
  intersection: 'Near Queen St E & Hwy 410 · Free plaza parking',
  phoneDisplay: '(905) 555-0194',
  phoneHref: '+19055550194',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=245+Queen+St+E+Brampton+ON+L6W+2B8',
  timezone: 'America/Toronto',
  flyerPeriod: 'Weekly Specials · Valid This Week In-Store',
  departments: [
    {
      id: 'food',
      title: 'Food',
      ribbon: 'Fresh Daily',
      image: 'assets/food.jpg',
      alt: 'Fresh red apples, ripe mangoes, leafy greens, basmati rice and spices display',
      desc: 'Farm-fresh produce, aged basmati rice, pantry spices, dairy, bakery essentials and family snacks.'
    },
    {
      id: 'personal',
      title: 'Personal Care',
      ribbon: 'Everyday Care',
      image: 'assets/personal-care.jpg',
      alt: 'Bright supermarket personal care shelves with shampoos, soaps and skincare',
      desc: 'Botanical shampoos, gentle body wash, skincare creams, oral care and daily hygiene staples.'
    },
    {
      id: 'household',
      title: 'Household Care',
      ribbon: 'Home Value',
      image: 'assets/household-care.jpg',
      alt: 'Colorful laundry detergents, lemon dish soap and microfiber cleaning cloths',
      desc: 'Concentrated laundry detergents, dishwashing liquids, multi-surface cleaners and paper goods.'
    }
  ],
  hours: [
    { dayIndex: 1, label: 'Monday', open: '08:00', close: '21:00', display: '8:00 AM – 9:00 PM' },
    { dayIndex: 2, label: 'Tuesday', open: '08:00', close: '21:00', display: '8:00 AM – 9:00 PM' },
    { dayIndex: 3, label: 'Wednesday', open: '08:00', close: '21:00', display: '8:00 AM – 9:00 PM' },
    { dayIndex: 4, label: 'Thursday', open: '08:00', close: '22:00', display: '8:00 AM – 10:00 PM' },
    { dayIndex: 5, label: 'Friday', open: '08:00', close: '22:00', display: '8:00 AM – 10:00 PM' },
    { dayIndex: 6, label: 'Saturday', open: '08:00', close: '22:00', display: '8:00 AM – 10:00 PM' },
    { dayIndex: 0, label: 'Sunday', open: '09:00', close: '20:00', display: '9:00 AM – 8:00 PM' }
  ],
  deals: [
    {
      id: 'food-apples',
      dept: 'food',
      deptLabel: 'Food',
      title: 'Crisp Gala Apples & Ripe Mangoes',
      size: 'Fresh Produce · Picked Daily',
      priceDisplay: '$2.49 / lb',
      priceValue: 2.49,
      regularPrice: 3.99,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'food-rice',
      dept: 'food',
      deptLabel: 'Food',
      title: 'Aged Extra-Long Basmati Rice',
      size: '4.5 kg Family Bag',
      priceDisplay: '$11.99 ea',
      priceValue: 11.99,
      regularPrice: 16.99,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'food-spices',
      dept: 'food',
      deptLabel: 'Food',
      title: 'Whole Kitchen Spice Jars',
      size: 'Turmeric, Cumin or Chili · 200 g',
      priceDisplay: '2 FOR $5.00',
      priceValue: 5.00,
      regularPrice: 7.50,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'personal-shampoo',
      dept: 'personal',
      deptLabel: 'Personal Care',
      title: 'Botanical Daily Shampoo & Conditioner',
      size: '750 ml Pump Bottle',
      priceDisplay: '$6.99 ea',
      priceValue: 6.99,
      regularPrice: 10.49,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'personal-soap',
      dept: 'personal',
      deptLabel: 'Personal Care',
      title: 'Gentle Moisturizing Bath Soap Pack',
      size: '6 × 100 g Bars',
      priceDisplay: '$4.49 pk',
      priceValue: 4.49,
      regularPrice: 6.99,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'personal-oral',
      dept: 'personal',
      deptLabel: 'Personal Care',
      title: 'Fresh Care Toothpaste & Brush Duo',
      size: 'Family Value Combo',
      priceDisplay: '2 FOR $6.00',
      priceValue: 6.00,
      regularPrice: 9.00,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'household-laundry',
      dept: 'household',
      deptLabel: 'Household Care',
      title: 'High-Efficiency Liquid Laundry Detergent',
      size: '3.2 L Jug · 64 Loads',
      priceDisplay: '$9.99 ea',
      priceValue: 9.99,
      regularPrice: 15.99,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'household-dish',
      dept: 'household',
      deptLabel: 'Household Care',
      title: 'Lemon Burst Dishwashing Liquid',
      size: '900 ml Squeeze Bottle',
      priceDisplay: '$2.79 ea',
      priceValue: 2.79,
      regularPrice: 4.29,
      validUntil: 'Valid thru Sunday'
    },
    {
      id: 'household-cloths',
      dept: 'household',
      deptLabel: 'Household Care',
      title: 'Multi-Surface Microfiber Cloth Pack',
      size: '10-Pack Assorted Colors',
      priceDisplay: '$5.49 pk',
      priceValue: 5.49,
      regularPrice: 8.99,
      validUntil: 'Valid thru Sunday'
    }
  ]
};

/* ---------- App State ---------- */
let activeDept = 'all';
let searchQuery = '';
const shoppingList = new Set();

/* ---------- Timezone Helpers ---------- */
function getStoreNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: STORE_CONFIG.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(new Date());

  const map = {};
  parts.forEach((p) => { map[p.type] = p.value; });
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    dayIndex: dayMap[map.weekday],
    minutes: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10)
  };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

/* ---------- Hydrate Store Info ---------- */
function hydrateStoreDetails() {
  document.querySelectorAll('[data-store-name]').forEach((el) => {
    el.textContent = STORE_CONFIG.name;
  });
  document.querySelectorAll('[data-store-address]').forEach((el) => {
    el.textContent = STORE_CONFIG.address;
  });
  document.querySelectorAll('[data-store-phone]').forEach((el) => {
    el.textContent = STORE_CONFIG.phoneDisplay;
  });
  document.querySelectorAll('[data-phone-href]').forEach((el) => {
    el.setAttribute('href', `tel:${STORE_CONFIG.phoneHref}`);
  });
  document.querySelectorAll('[data-maps-href]').forEach((el) => {
    el.setAttribute('href', STORE_CONFIG.mapsUrl);
  });
  document.querySelectorAll('[data-store-intersection]').forEach((el) => {
    el.textContent = STORE_CONFIG.intersection;
  });
}

/* ---------- Render Departments ---------- */
function renderDepartments() {
  const grid = document.getElementById('departments-grid');
  if (!grid) return;

  grid.innerHTML = STORE_CONFIG.departments.map((dept) => `
    <article class="dept-card">
      <div class="dept-image-wrap">
        <img src="${dept.image}" alt="${dept.alt}" loading="lazy" width="1200" height="900" />
        <span class="dept-ribbon is-${dept.id}">${dept.ribbon}</span>
      </div>
      <div class="dept-body">
        <div>
          <h3>${dept.title}</h3>
          <p>${dept.desc}</p>
        </div>
        <button type="button" class="dept-link-btn" id="dept-jump-${dept.id}" data-jump-dept="${dept.id}">
          See Department Deals <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-jump-dept]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetDept = btn.getAttribute('data-jump-dept');
      setActiveDepartment(targetDept);
      document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ---------- Filter & Render Weekly Deals ---------- */
function setActiveDepartment(deptId) {
  activeDept = deptId;
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const isMatch = btn.getAttribute('data-dept') === deptId;
    btn.classList.toggle('is-active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });
  renderDeals();
}

function renderDeals() {
  const grid = document.getElementById('deals-grid');
  if (!grid) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = STORE_CONFIG.deals.filter((deal) => {
    const matchesDept = activeDept === 'all' || deal.dept === activeDept;
    const matchesText = !q ||
      deal.title.toLowerCase().includes(q) ||
      deal.size.toLowerCase().includes(q) ||
      deal.deptLabel.toLowerCase().includes(q);
    return matchesDept && matchesText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="deals-empty">
        <p><strong>No offers matched "${searchQuery}".</strong> Try another keyword or switch departments.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((deal) => {
    const savings = deal.regularPrice - deal.priceValue;
    const added = shoppingList.has(deal.id);
    return `
      <article class="deal-card ${added ? 'in-list' : ''}">
        <div>
          <div class="deal-top">
            <span class="dept-chip is-${deal.dept}">${deal.deptLabel}</span>
            <span class="save-chip">SAVE ${formatMoney(savings)}</span>
          </div>
          <h3 class="deal-title">${deal.title}</h3>
          <p class="deal-size">${deal.size}</p>
        </div>

        <div class="deal-price-row">
          <span class="deal-price">${deal.priceDisplay}</span>
          <div class="deal-price-meta">
            <span class="deal-regular">Reg. ${formatMoney(deal.regularPrice)}</span>
            <span>In-Store Flyer</span>
          </div>
        </div>

        <div class="deal-bottom">
          <span class="deal-valid">${deal.validUntil}</span>
          <button
            type="button"
            class="deal-add-btn ${added ? 'is-added' : ''}"
            id="add-deal-${deal.id}"
            data-deal-id="${deal.id}"
            aria-pressed="${added ? 'true' : 'false'}"
          >
            ${added ? '✓ Added' : '+ Add to List'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-deal-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleShoppingListItem(btn.getAttribute('data-deal-id'));
    });
  });
}

/* ---------- In-Store Shopping List ---------- */
function toggleShoppingListItem(dealId) {
  if (shoppingList.has(dealId)) {
    shoppingList.delete(dealId);
  } else {
    shoppingList.add(dealId);
  }
  renderDeals();
  renderShoppingList();
}

function getSelectedDeals() {
  return STORE_CONFIG.deals.filter((d) => shoppingList.has(d.id));
}

function renderShoppingList() {
  const countEl = document.getElementById('list-count-badge');
  const bodyEl = document.getElementById('flyer-list-items');
  const totalEl = document.getElementById('list-est-total');
  const savingsEl = document.getElementById('list-est-savings');
  const feedbackEl = document.getElementById('copy-feedback');

  const items = getSelectedDeals();
  if (countEl) countEl.textContent = String(items.length);
  if (feedbackEl) feedbackEl.textContent = '';

  const estTotal = items.reduce((sum, item) => sum + item.priceValue, 0);
  const estSavings = items.reduce((sum, item) => sum + (item.regularPrice - item.priceValue), 0);

  if (totalEl) totalEl.textContent = formatMoney(estTotal);
  if (savingsEl) savingsEl.textContent = formatMoney(estSavings);

  if (!bodyEl) return;
  if (items.length === 0) {
    bodyEl.innerHTML = `
      <div class="list-empty">
        <p><strong>Your in-store list is empty.</strong></p>
        <p>Tap <em>+ Add to List</em> on any weekly flyer offer to save deals before visiting us.</p>
      </div>
    `;
    return;
  }

  bodyEl.innerHTML = items.map((item) => `
    <div class="list-item">
      <div class="list-item-info">
        <strong>${item.title}</strong>
        <span>${item.priceDisplay} · Save ${formatMoney(item.regularPrice - item.priceValue)}</span>
      </div>
      <button type="button" class="list-remove-btn" data-remove-id="${item.id}">Remove</button>
    </div>
  `).join('');

  bodyEl.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleShoppingListItem(btn.getAttribute('data-remove-id'));
    });
  });
}

function openDrawer() {
  document.getElementById('flyer-list-drawer')?.classList.add('is-open');
  document.getElementById('drawer-backdrop')?.classList.add('is-open');
  document.getElementById('open-list-btn')?.setAttribute('aria-expanded', 'true');
}

function closeDrawer() {
  document.getElementById('flyer-list-drawer')?.classList.remove('is-open');
  document.getElementById('drawer-backdrop')?.classList.remove('is-open');
  document.getElementById('open-list-btn')?.setAttribute('aria-expanded', 'false');
}

async function copyShoppingList() {
  const feedbackEl = document.getElementById('copy-feedback');
  const items = getSelectedDeals();
  if (items.length === 0) {
    if (feedbackEl) feedbackEl.textContent = 'Add at least one flyer deal first.';
    return;
  }
  const total = items.reduce((s, d) => s + d.priceValue, 0);
  const savings = items.reduce((s, d) => s + (d.regularPrice - d.priceValue), 0);
  const lines = [
    `${STORE_CONFIG.name} — My In-Store Flyer List`,
    STORE_CONFIG.address,
    '-----------------------------------',
    ...items.map((d) => `• ${d.title} (${d.priceDisplay})`),
    '-----------------------------------',
    `Estimated Total: ${formatMoney(total)} | Savings: ${formatMoney(savings)}`
  ];
  const text = lines.join('\n');

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (feedbackEl) feedbackEl.textContent = 'Copied! Ready to paste into Notes or Messages.';
  } catch {
    if (feedbackEl) feedbackEl.textContent = 'Could not copy automatically — please copy manually.';
  }
}

/* ---------- Live Store Hours (America/Toronto) ---------- */
function renderStoreHours() {
  const now = getStoreNow();
  const todayRule = STORE_CONFIG.hours.find((h) => h.dayIndex === now.dayIndex);
  const isOpenNow = Boolean(
    todayRule &&
    now.minutes >= toMinutes(todayRule.open) &&
    now.minutes < toMinutes(todayRule.close)
  );

  const topStatus = document.getElementById('top-open-status');
  if (topStatus) {
    topStatus.innerHTML = `
      <span class="status-dot ${isOpenNow ? '' : 'is-closed'}"></span>
      ${isOpenNow ? `Open Now until ${todayRule.close}` : 'Currently Closed · Check Hours'}
    `;
  }

  const cardStatus = document.getElementById('hours-status-pill');
  if (cardStatus) {
    cardStatus.className = `hours-status-pill ${isOpenNow ? '' : 'is-closed'}`;
    cardStatus.textContent = isOpenNow
      ? `Open Now · Closes at ${todayRule.display.split('–')[1].trim()}`
      : 'Closed Now · Opens at 8:00 AM (Sun 9:00 AM)';
  }

  const tbody = document.getElementById('hours-tbody');
  if (tbody) {
    tbody.innerHTML = STORE_CONFIG.hours.map((h) => `
      <tr class="${h.dayIndex === now.dayIndex ? 'is-today' : ''}">
        <td>${h.label}${h.dayIndex === now.dayIndex ? ' (Today)' : ''}</td>
        <td>${h.display}</td>
      </tr>
    `).join('');
  }
}

/* ---------- Init Events ---------- */
function initEvents() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveDepartment(btn.getAttribute('data-dept'));
    });
  });

  const searchInput = document.getElementById('deal-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderDeals();
    });
  }

  document.getElementById('open-list-btn')?.addEventListener('click', openDrawer);
  document.getElementById('close-list-btn')?.addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);
  document.getElementById('copy-list-btn')?.addEventListener('click', copyShoppingList);
  document.getElementById('clear-list-btn')?.addEventListener('click', () => {
    shoppingList.clear();
    renderDeals();
    renderShoppingList();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStoreDetails();
  renderDepartments();
  renderDeals();
  renderShoppingList();
  renderStoreHours();
  initEvents();
});
