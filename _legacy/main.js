/* ============================================================
   KRAYON — JavaScript
   - Navbar scroll behavior
   - Mobile nav toggle
   - Scroll reveal animations
   - Commodity grid rendering
   - Landed Cost Calculator
   - CTA Modal
   ============================================================ */

/* ── Navbar scroll ─────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ── Mobile nav ────────────────────────────────────────────── */
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('is-open');
}

/* ── Scroll Reveal ─────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal-up').forEach((el) => revealObserver.observe(el));

/* ── Commodity Data ────────────────────────────────────────── */
const commodities = [
  { name: 'Copper',   price: '$9,234.0',  change: '+1.2%', dir: 'up'   },
  { name: 'Aluminum', price: '$2,456.5',  change: '-0.4%', dir: 'down' },
  { name: 'Zinc',     price: '$2,812.0',  change: '+0.8%', dir: 'up'   },
  { name: 'Nickel',   price: '$16,740',   change: 'Stable', dir: 'flat' },
  { name: 'Lead',     price: '$2,089.5',  change: '-0.1%', dir: 'down' },
  { name: 'Tin',      price: '$31,245',   change: '+2.4%', dir: 'up'   },
];

function renderCommodities() {
  const grid = document.getElementById('commodityGrid');
  if (!grid) return;
  grid.innerHTML = commodities
    .map(({ name, price, change, dir }) => {
      const cls =
        dir === 'up' ? 'commodity-change--up' :
        dir === 'down' ? 'commodity-change--down' : 'commodity-change--flat';
      const icon =
        dir === 'up' ? 'trending_up' :
        dir === 'down' ? 'trending_down' : 'remove';
      return `
        <div class="commodity-card">
          <div class="commodity-name">${name}</div>
          <div class="commodity-price">${price}</div>
          <div class="commodity-change ${cls}">
            <span class="material-symbols-outlined" style="font-size:0.9rem;font-variation-settings:'FILL' 0">${icon}</span>
            ${change}
          </div>
        </div>`;
    })
    .join('');
}
renderCommodities();

// Timestamp update
(function updateTimestamp() {
  const el = document.getElementById('updateTime');
  if (!el) return;
  const mins = Math.floor(Math.random() * 12) + 2;
  el.textContent = `${mins} mins ago`;
})();

/* ── Landed Cost Calculator ────────────────────────────────── */
function formatINR(n) {
  // Format to Indian lacs/cr notation with commas
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);
}

function toShortINR(n) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)} Lacs`;
  return `₹${formatINR(n)}`;
}

function calculateCost() {
  const base     = parseFloat(document.getElementById('basePrice').value)   || 150000;
  const qty      = parseFloat(document.getElementById('qty').value)         || 10;
  const freight  = parseFloat(document.getElementById('freight').value)     || 2.5;
  const gst      = parseFloat(document.getElementById('gst').value)         || 18;
  const ins      = parseFloat(document.getElementById('insurance').value)   || 0.5;
  const disc     = parseFloat(document.getElementById('krayanDiscount').value) || 5;

  const totalBase     = base * qty;
  const freightAmt    = totalBase * (freight / 100);
  const insAmt        = totalBase * (ins / 100);
  const gstAmt        = (totalBase + freightAmt) * (gst / 100);
  const currentTotal  = totalBase + freightAmt + insAmt + gstAmt;

  // Krayan optimised values
  const kBase     = totalBase * (1 - disc / 100);
  const kFreight  = freightAmt * 0.85;        // 15% logistics saving
  const kIns      = insAmt * 0.95;           // minor saving
  const kGst      = (kBase + kFreight) * (gst / 100);  // GST on lower base
  const kTotal    = kBase + kFreight + kIns + kGst;

  const savings   = currentTotal - kTotal;

  // Update badge
  document.getElementById('simSavingsBadge').textContent = `Est. Savings: ${toShortINR(savings)}`;

  // Render table
  const rows = [
    { label: 'Base Material',    current: totalBase,  opt: kBase   },
    { label: 'Inbound Freight',  current: freightAmt, opt: kFreight },
    { label: 'Insurance',        current: insAmt,     opt: kIns    },
    { label: 'GST',              current: gstAmt,     opt: kGst    },
    { label: 'Total Landed Cost',current: currentTotal,opt: kTotal, bold: true },
  ];

  const tbody = document.getElementById('simTableBody');
  tbody.innerHTML = rows.map(r => `
    <tr${r.bold ? ' class="total-row"' : ''}>
      <td style="${r.bold ? 'font-weight:700' : ''}">${r.label}</td>
      <td style="text-align:right;${r.bold ? 'font-weight:700' : ''}">${formatINR(r.current)}</td>
      <td style="text-align:right;color:var(--primary);font-weight:${r.bold ? 700 : 600}">${formatINR(r.opt)}</td>
    </tr>`).join('');

  // Render bar chart comparison
  const maxVal = currentTotal;
  const chartRows = [
    { label: 'Current',  value: currentTotal, cls: 'sim-bar-fill--current' },
    { label: 'Krayan',   value: kTotal,       cls: 'sim-bar-fill--opt'     },
  ];
  const chart = document.getElementById('simChart');
  chart.innerHTML = chartRows.map(r => `
    <div class="sim-bar-group">
      <div class="sim-bar-label">${r.label}</div>
      <div class="sim-bar-track">
        <div class="sim-bar-fill ${r.cls}" style="width:${(r.value / maxVal * 100).toFixed(1)}%"></div>
      </div>
      <div class="sim-bar-val">${toShortINR(r.value)}</div>
    </div>`).join('');
}

// Run on load
calculateCost();

// Recalculate on input change in real-time
['basePrice', 'qty', 'freight', 'gst', 'insurance', 'krayanDiscount'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', calculateCost);
});

/* ── CTA Modal ─────────────────────────────────────────────── */
function openCta() {
  document.getElementById('ctaModal').classList.add('is-open');
  document.body.style.overflow = 'hidden';
}
function closeCta(evt) {
  if (evt && evt.target !== evt.currentTarget) return;
  document.getElementById('ctaModal').classList.remove('is-open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCta();
});

function submitCta(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = '✓ Request Sent!';
  btn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
  btn.disabled = true;
  setTimeout(() => {
    closeCta();
    e.target.reset();
    btn.textContent = 'Schedule My Call';
    btn.style.background = '';
    btn.disabled = false;
  }, 2000);
}

/* ── Animate bar chart on analytics reveal ─────────────────── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.spend-bar').forEach((bar) => {
        const w = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = w; }, 100);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const spendCard = document.querySelector('.spend-card');
if (spendCard) barObserver.observe(spendCard);

/* ── Active nav link on scroll ─────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'nav-link--active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { threshold: 0.4 }
);
sections.forEach((s) => sectionObserver.observe(s));
