const icons = {
  excavator: '<svg viewBox="0 0 48 48"><path d="M4 35h39M8 35v-8l7-3 4-12h11l7 12 6 3v8M17 24h18M21 12v10m9-10 5 10M13 35a4 4 0 1 0 8 0m13 0a4 4 0 1 0 8 0M4 35h4"/><path d="m14 24 4 3m17-3 4 3"/></svg>',
  loader: '<svg viewBox="0 0 48 48"><path d="M5 34h38M9 34v-9l7-2 4-12h12l6 12 5 3v8M19 23h18M22 13v9m10-9 5 9M14 34a4 4 0 1 0 8 0m12 0a4 4 0 1 0 8 0"/><path d="M5 25h8"/></svg>',
  truck: '<svg viewBox="0 0 48 48"><path d="M4 14h25v21H4zM29 21h8l7 7v7H29z"/><circle cx="13" cy="36" r="4"/><circle cx="36" cy="36" r="4"/><path d="M10 20h12M10 25h8"/></svg>',
  roller: '<svg viewBox="0 0 48 48"><path d="M6 18h25v8H6zM31 20h7v4h-7M13 26v6h21l4-8M11 38a5 5 0 1 0 10 0m9 0a5 5 0 1 0 10 0"/><path d="M9 14h19"/></svg>',
  forklift: '<svg viewBox="0 0 48 48"><path d="M7 12h14v22H7zM21 22h12l5 8v4H21zM39 10v24m4-24v24M36 34h10M11 38a4 4 0 1 0 8 0m12 0a4 4 0 1 0 8 0"/><path d="M11 17h6"/></svg>',
  generator: '<svg viewBox="0 0 48 48"><rect x="7" y="12" width="34" height="23" rx="3"/><path d="M14 18h14v11H14zM33 19h3m-3 5h3m-3 5h3M17 35v4m14-4v4M23 22v4l4-3h-3v-3"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14m-7-7h14"/></svg>',
  arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
};

const seed = {
  assets: [
    { id: 'EQ-1042', name: 'CAT 320 Excavator', category: 'Excavators', type: '20-ton hydraulic excavator', rate: 680, status: 'Rented', location: 'North Yard', hours: 2180, icon: 'excavator', image: 'photo-1580901368919-7738efb0f87e' },
    { id: 'EQ-1038', name: 'John Deere 644 P-Tier', category: 'Loaders', type: 'Wheel loader · 4.2 yd³', rate: 520, status: 'Available', location: 'North Yard', hours: 1240, icon: 'loader', image: 'photo-1580901368919-7738efb0f87e' },
    { id: 'EQ-1021', name: 'Volvo A30G Hauler', category: 'Trucks', type: 'Articulated dump truck', rate: 740, status: 'Available', location: 'East Depot', hours: 980, icon: 'truck', image: 'photo-1580901368919-7738efb0f87e' },
    { id: 'EQ-1016', name: 'Bomag BW 211 Roller', category: 'Compaction', type: 'Single drum roller · 11 t', rate: 390, status: 'Available', location: 'South Yard', hours: 1630, icon: 'roller', image: 'photo-1580901368919-7738efb0f87e' },
    { id: 'EQ-1009', name: 'JCB 525-60 Telehandler', category: 'Material handling', type: 'Compact telehandler · 2.5 t', rate: 310, status: 'Maintenance', location: 'Service Bay 2', hours: 3040, icon: 'forklift', image: 'photo-1580901368919-7738efb0f87e' },
    { id: 'EQ-1004', name: 'Wacker G25 Generator', category: 'Power', type: '25 kVA mobile generator', rate: 125, status: 'Available', location: 'East Depot', hours: 760, icon: 'generator', image: 'photo-1580901368919-7738efb0f87e' }
  ],
  rentals: [
    { id: 'RN-2841', assetId: 'EQ-1042', customer: 'Apex Civil Group', site: 'Riverside Bridge Project', start: '2026-11-26', end: '2026-12-03', status: 'Out for delivery', driver: 'Luis Ortega', phone: '555-0142', notes: '' },
    { id: 'RN-2838', assetId: 'EQ-1016', customer: 'Northline Contractors', site: 'I-84 East Widening', start: '2026-11-27', end: '2026-12-01', status: 'Scheduled', driver: 'Unassigned', phone: '555-0188', notes: '' },
    { id: 'RN-2834', assetId: 'EQ-1038', customer: 'Summit Siteworks', site: 'Willow Creek Phase 2', start: '2026-11-24', end: '2026-11-29', status: 'Delivered', driver: 'Maya Chen', phone: '555-0165', notes: '' },
    { id: 'RN-2827', assetId: 'EQ-1021', customer: 'Stonegate Builders', site: 'Westfield Logistics Park', start: '2026-11-22', end: '2026-11-30', status: 'Delivered', driver: 'Andre Lewis', phone: '555-0130', notes: '' }
  ],
  maintenance: [
    { id: 'WO-0912', assetId: 'EQ-1009', issue: 'Hydraulic hose inspection', due: '2026-11-29', priority: 'High', status: 'In progress', assignee: 'Marco Ruiz' },
    { id: 'WO-0910', assetId: 'EQ-1021', issue: '250-hour service', due: '2026-12-02', priority: 'Medium', status: 'Scheduled', assignee: 'Tanya Brooks' },
    { id: 'WO-0907', assetId: 'EQ-1042', issue: 'Track tension check', due: '2026-12-05', priority: 'Low', status: 'Scheduled', assignee: 'Marco Ruiz' }
  ],
  activity: [
    { title: 'Rental confirmed', details: 'RN-2841 · CAT 320 Excavator', time: '10 min ago', icon: 'check' },
    { title: 'Asset returned', details: 'EQ-1012 · Skyjack SJIII 3219', time: '1 hr ago', icon: 'check' },
    { title: 'Service scheduled', details: 'WO-0912 · JCB 525-60 Telehandler', time: '3 hrs ago', icon: 'clock' }
  ]
};

let state;
try {
  const saved = JSON.parse(localStorage.getItem('fieldwork-data'));
  state = saved && saved.assets && saved.rentals ? saved : structuredClone(seed);
} catch {
  state = structuredClone(seed);
}
let activePage = 'overview';
let equipmentFilter = 'All equipment';
let rentalFilter = 'All rentals';
let searchTerm = '';
let modalMode = '';

const pageContent = document.getElementById('page-content');
const modal = document.getElementById('modal-backdrop');
const modalFields = document.getElementById('modal-fields');

function save() {
  localStorage.setItem('fieldwork-data', JSON.stringify(state));
  updateCounts();
}

function updateCounts() {
  document.getElementById('equipment-count').textContent = state.assets.length;
  document.getElementById('dispatch-count').textContent = state.rentals.filter(r => ['Scheduled', 'Out for delivery'].includes(r.status)).length;
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function fmtDate(date) {
  if (!date) return '—';
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function statusClass(status) {
  return `status-${status.toLowerCase().replaceAll(' ', '-').replaceAll('_', '-')}`;
}

function statusPill(status) {
  return `<span class="status-pill ${statusClass(status)}">${esc(status)}</span>`;
}

function assetById(id) { return state.assets.find(asset => asset.id === id); }
function rentalById(id) { return state.rentals.find(rental => rental.id === id); }
function iconSvg(key) { return icons[key] || icons.excavator; }
function pageTitle(page) { return ({ overview: 'Overview', equipment: 'Equipment', rentals: 'Rentals', dispatch: 'Dispatch', maintenance: 'Maintenance' })[page]; }

function heading(kicker, title, description, button = '') {
  return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${description}</p></div>${button}</div>`;
}

function newRentalButton(label = 'New rental') {
  return `<button class="button button-primary" data-action="new-rental">${icons.plus}${label}</button>`;
}

function render() {
  document.getElementById('breadcrumb-current').textContent = pageTitle(activePage);
  document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.page === activePage));
  const pages = { overview: renderOverview, equipment: renderEquipment, rentals: renderRentals, dispatch: renderDispatch, maintenance: renderMaintenance };
  pageContent.innerHTML = pages[activePage]();
  if (activePage === 'dispatch') {
    pageContent.querySelectorAll('.dispatch-column[data-stage="Transit"] [data-action="return-rental"]').forEach(button => {
      button.dataset.action = 'mark-delivered';
      button.classList.replace('button-quiet', 'button-primary');
      button.innerHTML = `Mark delivered ${icons.check}`;
    });
  }
  updateCounts();
}

function renderOverview() {
  const activeRentals = state.rentals.filter(r => ['Scheduled', 'Out for delivery', 'Delivered'].includes(r.status)).length;
  const available = state.assets.filter(a => a.status === 'Available').length;
  const utilization = state.assets.length ? Math.round((state.assets.filter(a => ['Rented', 'Maintenance'].includes(a.status)).length / state.assets.length) * 100) : 0;
  const dispatchQueue = state.rentals.filter(r => ['Scheduled', 'Out for delivery'].includes(r.status));
  return `${heading('SATURDAY, NOVEMBER 28, 2026', 'Good morning, Jordan', 'Here’s what’s happening across your fleet today.', newRentalButton('Create rental'))}
    <section class="overview-hero"><div class="hero-copy"><span class="eyebrow">FLEET AT A GLANCE</span><h2>Every machine. Every move.<br />Right on schedule.</h2><p>Keep jobs moving with a clear view of your equipment operations.</p><button class="button" data-page="dispatch">Open dispatch board ${icons.arrow}</button></div><div class="hero-aside"><span>Fleet utilization</span><strong>${utilization}%<small>of total fleet</small></strong><div class="hero-progress"><span style="width:${utilization}%"></span></div><span class="micro-copy">${state.assets.length - available} of ${state.assets.length} assets in use</span></div></section>
    <section class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span>Available assets</span><span class="stat-icon green">${iconSvg('excavator')}</span></div><div class="stat-value">${available}<span class="stat-trend">ready to rent</span></div><div class="stat-sub">Across all yards</div></article>
      <article class="stat-card"><div class="stat-top"><span>Active rentals</span><span class="stat-icon amber">${iconSvg('calendar')}</span></div><div class="stat-value">${activeRentals}<span class="stat-trend">+2 this week</span></div><div class="stat-sub">Currently on customer sites</div></article>
      <article class="stat-card"><div class="stat-top"><span>Dispatches today</span><span class="stat-icon blue">${iconSvg('truck')}</span></div><div class="stat-value">${dispatchQueue.length}<span class="stat-trend">${dispatchQueue.filter(r => r.status === 'Scheduled').length} to send</span></div><div class="stat-sub">Scheduled deliveries & pickups</div></article>
      <article class="stat-card"><div class="stat-top"><span>Needs attention</span><span class="stat-icon red">${iconSvg('clock')}</span></div><div class="stat-value">${state.maintenance.filter(m => m.priority === 'High' && m.status !== 'Completed').length}<span class="stat-trend" style="color:#b85b42">service alert</span></div><div class="stat-sub">Open maintenance items</div></article>
    </section>
    <div class="dashboard-grid"><section class="panel"><div class="panel-header"><div><h2>Today’s dispatches</h2><p>Equipment moving through your operation</p></div><button class="text-button" data-page="dispatch">View dispatch board ${icons.arrow}</button></div>${dispatchQueue.length ? `<div class="data-table-wrap"><table class="data-table"><thead><tr><th>RENTAL / EQUIPMENT</th><th>JOB SITE</th><th>DELIVERY</th><th>STATUS</th></tr></thead><tbody>${dispatchQueue.slice(0, 4).map(r => { const asset = assetById(r.assetId); return `<tr><td><div class="asset-cell"><span class="asset-thumb">${iconSvg(asset?.icon)}</span><span class="asset-meta"><strong>${esc(asset?.name || 'Unknown asset')}</strong><span>${esc(r.id)} · ${esc(r.customer)}</span></span></div></td><td>${esc(r.site)}</td><td>${fmtDate(r.start)}</td><td>${statusPill(r.status)}</td></tr>`; }).join('')}</tbody></table></div>` : '<div class="empty-state"><strong>All caught up</strong>No dispatches waiting right now.</div>'}</section>
    <section class="panel utilization-panel"><div class="panel-header"><div><h2>Utilization</h2><p>Fleet activity this week</p></div><button class="icon-button soft" aria-label="Weekly utilization" data-toast="Showing this week"><svg viewBox="0 0 24 24"><path d="M4 19V5m0 14h17M8 15l4-5 3 3 6-7"/></svg></button></div><div class="utilization-summary"><strong>${utilization}%</strong><span>average utilization</span></div><div class="chart-area">${[['M',45],['T',65],['W',53],['T',79],['F',72],['S',47],['S',24]].map(([day, value]) => `<div class="chart-day"><div class="bar-track"><div class="bar-fill" style="height:${value}%"></div></div><span>${day}</span></div>`).join('')}</div><div class="chart-legend"><i></i> Assets in use</div></section></div>
    <section class="panel activity-panel"><div class="panel-header"><div><h2>Recent activity</h2><p>Latest updates from your operation</p></div><button class="text-button" data-toast="You’re viewing the latest updates">See all activity ${icons.arrow}</button></div><div class="activity-list">${state.activity.slice(0, 3).map(a => `<div class="activity-item"><span class="activity-icon">${iconSvg(a.icon)}</span><div class="activity-copy"><div class="activity-copy-row"><strong>${esc(a.title)}</strong><time>${esc(a.time)}</time></div><span>${esc(a.details)}</span></div></div>`).join('')}</div></section>`;
}

function renderEquipment() {
  const categories = ['All equipment', ...new Set(state.assets.map(a => a.category))];
  const visible = state.assets.filter(a => (equipmentFilter === 'All equipment' || a.category === equipmentFilter) && matchesSearch(`${a.name} ${a.id} ${a.category} ${a.location}`));
  return `${heading('FLEET INVENTORY', 'Equipment', `${state.assets.length} assets across your yards. Find the right machine for the next job.`, `<button class="button button-quiet" data-action="new-asset">${icons.plus}Add equipment</button>`)}
    <div class="toolbar" style="margin-bottom:14px"><div class="filter-tabs">${categories.map(category => `<button class="filter-tab ${equipmentFilter === category ? 'active' : ''}" data-equipment-filter="${esc(category)}">${esc(category)}</button>`).join('')}</div></div>
    ${visible.length ? `<div class="equipment-grid">${visible.map(asset => `<article class="equipment-card"><div class="equipment-photo"><span class="photo-icon">${iconSvg(asset.icon)}</span>${statusPill(asset.status)}</div><div class="equipment-info"><h3>${esc(asset.name)}</h3><div class="asset-subtitle">${esc(asset.id)} · ${esc(asset.type)}</div><div class="equipment-specs"><span>${icons.pin}${esc(asset.location)}</span><span>${icons.clock}${Number(asset.hours).toLocaleString()} hrs</span></div><div class="equipment-card-footer"><div class="rate">$${Number(asset.rate).toLocaleString()}<small> / day</small></div>${asset.status === 'Available' ? `<button class="button button-primary button-small" data-action="rent-asset" data-id="${esc(asset.id)}">Rent equipment ${icons.arrow}</button>` : `<button class="button button-quiet button-small" data-toast="${asset.status === 'Maintenance' ? 'Asset is unavailable while in maintenance' : 'Asset is currently on rent'}">${asset.status}</button>`}</div></div></article>`).join('')}</div>` : '<div class="panel empty-state"><strong>No equipment found</strong>Try a different search or category.</div>'}`;
}

function renderRentals() {
  const filters = ['All rentals', 'Scheduled', 'Out for delivery', 'Delivered', 'Returned'];
  const visible = state.rentals.filter(r => (rentalFilter === 'All rentals' || r.status === rentalFilter) && matchesSearch(`${r.id} ${r.customer} ${r.site} ${assetById(r.assetId)?.name || ''}`));
  return `${heading('CUSTOMER CONTRACTS', 'Rentals', 'Manage bookings, customer sites, and equipment return dates.', newRentalButton())}<div class="filter-tabs">${filters.map(filter => `<button class="filter-tab ${rentalFilter === filter ? 'active' : ''}" data-rental-filter="${esc(filter)}">${esc(filter)}</button>`).join('')}</div>
    <section class="panel table-panel"><div class="panel-header"><div><h2>Rental agreements</h2><p>${visible.length} rental${visible.length === 1 ? '' : 's'} shown</p></div><button class="button button-quiet button-small" data-action="export-rentals"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg>Export</button></div><div class="data-table-wrap"><table class="data-table"><thead><tr><th>RENTAL / CUSTOMER</th><th>EQUIPMENT</th><th>RENTAL PERIOD</th><th>DRIVER</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>${visible.map(r => { const asset = assetById(r.assetId); return `<tr><td><div class="asset-meta"><strong>${esc(r.id)} · ${esc(r.customer)}</strong><span>${esc(r.site)}</span></div></td><td>${esc(asset?.name || 'Unknown asset')}</td><td>${fmtDate(r.start)} – ${fmtDate(r.end)}</td><td>${esc(r.driver || 'Unassigned')}</td><td>${statusPill(r.status)}</td><td><div class="table-actions">${r.status === 'Delivered' ? `<button class="table-action" title="Mark returned" aria-label="Mark ${esc(r.id)} returned" data-action="return-rental" data-id="${esc(r.id)}">${iconSvg('check')}</button>` : ''}<button class="table-action" title="Edit rental" aria-label="Edit ${esc(r.id)}" data-action="edit-rental" data-id="${esc(r.id)}"><svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z"/></svg></button></div></td></tr>`; }).join('')}</tbody></table>${visible.length ? '' : '<div class="empty-state"><strong>No rentals match</strong>Try another status or search term.</div>'}</div></section>`;
}

function renderDispatch() {
  const stages = ['Scheduled', 'Out for delivery', 'Delivered'];
  return `${heading('FLEET MOVEMENT', 'Dispatch board', 'Coordinate delivery, pickup, and site handoffs in one place.', newRentalButton('Schedule delivery'))}<div class="dispatch-grid">${stages.map(stage => { const items = state.rentals.filter(r => r.status === stage && matchesSearch(`${r.id} ${r.customer} ${r.site} ${assetById(r.assetId)?.name || ''}`)); return `<section class="dispatch-column" data-stage="${stage === 'Scheduled' ? 'Scheduled' : stage === 'Out for delivery' ? 'Transit' : 'Delivered'}"><div class="dispatch-column-head"><strong><i></i>${stage}</strong><span class="column-number">${items.length}</span></div><div class="dispatch-cards">${items.length ? items.map(r => { const asset = assetById(r.assetId); return `<article class="dispatch-card"><div class="dispatch-card-top"><span>${esc(r.id)}</span><span>${fmtDate(r.start)}${r.status === 'Delivered' ? ` · Due ${fmtDate(r.end)}` : ''}</span></div><h3>${esc(asset?.name || 'Unknown asset')}</h3><div class="job-site">${icons.pin}${esc(r.site)} · ${esc(r.customer)}</div><div class="dispatch-divider"></div><div class="dispatch-meta"><span class="driver-chip"><span class="driver-avatar">${initials(r.driver)}</span>${esc(r.driver || 'Unassigned')}</span><span>${r.phone ? `☎ ${esc(r.phone)}` : 'No phone'}</span></div><div class="dispatch-footer">${stage === 'Scheduled' ? `<button class="button button-quiet" data-action="assign-driver" data-id="${esc(r.id)}">Assign driver</button><button class="button button-primary" data-action="dispatch-rental" data-id="${esc(r.id)}">Dispatch ${icons.arrow}</button>` : stage === 'Transit' ? `<button class="button button-primary" data-action="mark-delivered" data-id="${esc(r.id)}">Mark delivered ${icons.check}</button>` : `<button class="button button-quiet" data-action="return-rental" data-id="${esc(r.id)}">Complete return</button>`}</div></article>`; }).join('') : '<div class="empty-state"><strong>Nothing in this stage</strong>New activity will appear here.</div>'}</div></section>`; }).join('')}</div>`;
}

function renderMaintenance() {
  const open = state.maintenance.filter(m => m.status !== 'Completed');
  return `${heading('SERVICE & INSPECTIONS', 'Maintenance', 'Keep equipment reliable with scheduled service and repair tracking.', `<button class="button button-primary" data-action="new-maintenance">${icons.plus}New work order</button>`)}<div class="maintenance-summary"><div class="maintenance-tile"><span>Open work orders</span><strong>${open.length}</strong></div><div class="maintenance-tile warning"><span>Due this week</span><strong>${open.filter(m => m.due <= '2026-12-05').length}</strong></div><div class="maintenance-tile danger"><span>High priority</span><strong>${open.filter(m => m.priority === 'High').length}</strong></div></div>
    <section class="panel table-panel"><div class="panel-header"><div><h2>Work orders</h2><p>Service schedules and equipment issues</p></div><select class="select-control" id="maintenance-filter" aria-label="Filter work orders"><option value="Open">Open work orders</option><option value="All">All work orders</option><option value="Completed">Completed</option></select></div><div class="data-table-wrap"><table class="data-table"><thead><tr><th>WORK ORDER</th><th>EQUIPMENT</th><th>PRIORITY</th><th>DUE DATE</th><th>ASSIGNEE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody id="maintenance-rows">${maintenanceRows(open)}</tbody></table></div></section>`;
}

function maintenanceRows(items) {
  return items.map(m => { const asset = assetById(m.assetId); return `<tr><td><div class="maintenance-title-cell"><strong>${esc(m.id)} · ${esc(m.issue)}</strong><span>${esc(m.status === 'Completed' ? 'Service completed' : 'Preventive maintenance')}</span></div></td><td>${esc(asset?.name || m.assetId)}</td><td><span class="priority priority-${m.priority.toLowerCase()}">${esc(m.priority)}</span></td><td>${fmtDate(m.due)}</td><td>${esc(m.assignee)}</td><td>${statusPill(m.status === 'In progress' ? 'Out for delivery' : m.status === 'Completed' ? 'Completed' : 'Scheduled')}</td><td>${m.status !== 'Completed' ? `<button class="button button-quiet button-small" data-action="complete-maintenance" data-id="${esc(m.id)}">Complete</button>` : statusPill('Completed')}</td></tr>`; }).join('') || '<tr><td colspan="7"><div class="empty-state"><strong>No work orders here</strong>There are no items for this filter.</div></td></tr>';
}

function initials(name) {
  if (!name || name === 'Unassigned') return '—';
  return name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
}

function matchesSearch(text) { return !searchTerm || text.toLowerCase().includes(searchTerm.toLowerCase()); }

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `${icons.check}<span>${esc(message)}</span>`;
  document.getElementById('toast-region').append(toast);
  setTimeout(() => toast.remove(), 2800);
}

function openModal(mode, values = {}) {
  modalMode = mode;
  const title = document.getElementById('modal-title');
  const eyebrow = document.getElementById('modal-eyebrow');
  const submit = document.getElementById('modal-submit');
  const availableAssets = state.assets.filter(a => a.status === 'Available');
  const assetOptions = (assets, selected = '') => assets.map(a => `<option value="${esc(a.id)}" ${a.id === selected ? 'selected' : ''}>${esc(a.name)} · ${esc(a.id)}</option>`).join('');
  const field = (label, name, value = '', type = 'text', required = true, extra = '') => `<div class="form-field ${extra}"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" type="${type}" value="${esc(value)}" ${required ? 'required' : ''}></div>`;

  if (mode === 'rental' || mode === 'edit-rental') {
    const rental = values.rental || {};
    const assetSelect = mode === 'edit-rental' ? state.assets : availableAssets;
    title.textContent = mode === 'edit-rental' ? 'Edit rental details' : 'Create a rental';
    eyebrow.textContent = mode === 'edit-rental' ? 'UPDATE AGREEMENT' : 'NEW RENTAL REQUEST';
    submit.innerHTML = mode === 'edit-rental' ? 'Save changes' : `Create rental ${icons.arrow}`;
    modalFields.innerHTML = `<div class="form-grid"><div class="form-field full"><label for="field-assetId">Equipment</label><select id="field-assetId" name="assetId" required>${assetSelect.length ? assetOptions(assetSelect, rental.assetId || values.assetId) : '<option value="">No equipment available</option>'}</select>${!availableAssets.length && mode !== 'edit-rental' ? '<span class="form-hint">All assets are currently rented or in maintenance.</span>' : ''}</div>${field('Customer / company', 'customer', rental.customer || '')}${field('Job site', 'site', rental.site || '')}${field('Start date', 'start', rental.start || new Date().toISOString().slice(0, 10), 'date')}${field('Return date', 'end', rental.end || new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10), 'date')}${field('Contact phone', 'phone', rental.phone || '', 'tel')}${field('Assigned driver', 'driver', rental.driver === 'Unassigned' ? '' : rental.driver || '', 'text', false)}<div class="form-field full"><label for="field-notes">Delivery notes</label><textarea id="field-notes" name="notes" placeholder="Gate code, access notes, or special instructions">${esc(rental.notes || '')}</textarea></div></div>`;
    modal.dataset.editId = rental.id || '';
  } else if (mode === 'asset') {
    title.textContent = 'Add equipment'; eyebrow.textContent = 'FLEET INVENTORY'; submit.innerHTML = `Add asset ${icons.arrow}`;
    modalFields.innerHTML = `<div class="form-grid">${field('Equipment name', 'name')}${field('Asset ID', 'id')}${field('Category', 'category')}${field('Daily rate ($)', 'rate', '', 'number')}${field('Location', 'location')}${field('Operating hours', 'hours', '0', 'number')}<div class="form-field full"><label for="field-type">Equipment details</label><input id="field-type" name="type" required placeholder="e.g. 20-ton hydraulic excavator"></div></div>`;
    modal.dataset.editId = '';
  } else if (mode === 'maintenance') {
    title.textContent = 'New work order'; eyebrow.textContent = 'SERVICE & INSPECTIONS'; submit.innerHTML = `Create work order ${icons.arrow}`;
    modalFields.innerHTML = `<div class="form-grid"><div class="form-field full"><label for="field-assetId">Equipment</label><select id="field-assetId" name="assetId" required>${assetOptions(state.assets)}</select></div>${field('Service / issue', 'issue')}${field('Due date', 'due', new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10), 'date')}<div class="form-field"><label for="field-priority">Priority</label><select id="field-priority" name="priority"><option>Low</option><option selected>Medium</option><option>High</option></select></div>${field('Assignee', 'assignee', 'Unassigned')}</div>`;
    modal.dataset.editId = '';
  } else if (mode === 'assign') {
    const rental = values.rental;
    title.textContent = 'Assign a driver'; eyebrow.textContent = rental.id; submit.innerHTML = `Save assignment ${icons.check}`;
    modalFields.innerHTML = `<div class="form-grid"><div class="form-field full"><label for="field-driver">Driver</label><select id="field-driver" name="driver" required><option value="">Select a driver</option>${['Luis Ortega', 'Maya Chen', 'Andre Lewis', 'Tanya Brooks', 'Marco Ruiz'].map(name => `<option ${rental.driver === name ? 'selected' : ''}>${name}</option>`).join('')}</select></div><div class="form-field full"><label for="field-phone">Contact phone</label><input id="field-phone" name="phone" type="tel" value="${esc(rental.phone || '')}" placeholder="555-0100" required></div></div>`;
    modal.dataset.editId = rental.id;
  }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('input, select, textarea')?.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  document.getElementById('modal-form').reset();
  modalFields.innerHTML = '';
  modalMode = '';
}

function addActivity(title, details, icon = 'check') {
  state.activity.unshift({ title, details, time: 'Just now', icon });
  state.activity = state.activity.slice(0, 8);
}

function onPageClick(event) {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    activePage = pageButton.dataset.page;
    document.getElementById('sidebar').classList.remove('open');
    render();
    return;
  }
  const equipmentTab = event.target.closest('[data-equipment-filter]');
  if (equipmentTab) { equipmentFilter = equipmentTab.dataset.equipmentFilter; render(); return; }
  const rentalTab = event.target.closest('[data-rental-filter]');
  if (rentalTab) { rentalFilter = rentalTab.dataset.rentalFilter; render(); return; }
  const action = event.target.closest('[data-action]');
  if (!action) {
    const toastTarget = event.target.closest('[data-toast]');
    if (toastTarget) showToast(toastTarget.dataset.toast);
    return;
  }
  const id = action.dataset.id;
  if (action.dataset.action === 'new-rental') openModal('rental');
  if (action.dataset.action === 'rent-asset') openModal('rental', { assetId: id });
  if (action.dataset.action === 'new-asset') openModal('asset');
  if (action.dataset.action === 'new-maintenance') openModal('maintenance');
  if (action.dataset.action === 'edit-rental') openModal('edit-rental', { rental: rentalById(id) });
  if (action.dataset.action === 'assign-driver') openModal('assign', { rental: rentalById(id) });
  if (action.dataset.action === 'dispatch-rental') {
    const rental = rentalById(id);
    if (rental.driver === 'Unassigned' || !rental.driver) { openModal('assign', { rental }); return; }
    rental.status = 'Out for delivery';
    const asset = assetById(rental.assetId); if (asset) asset.status = 'Rented';
    addActivity('Equipment dispatched', `${rental.id} · ${asset?.name || rental.assetId}`, 'truck');
    save(); render(); showToast(`${rental.id} dispatched`);
  }
  if (action.dataset.action === 'mark-delivered') {
    const rental = rentalById(id); rental.status = 'Delivered';
    addActivity('Equipment delivered', `${rental.id} · ${rental.site}`, 'check');
    save(); render(); showToast('Delivery marked complete');
  }
  if (action.dataset.action === 'return-rental') {
    const rental = rentalById(id); rental.status = 'Returned'; rental.returnedAt = new Date().toISOString().slice(0, 10);
    const asset = assetById(rental.assetId); if (asset) asset.status = 'Available';
    addActivity('Asset returned', `${rental.id} · ${asset?.name || rental.assetId}`, 'check');
    save(); render(); showToast(`${rental.id} marked as returned`);
  }
  if (action.dataset.action === 'complete-maintenance') {
    const job = state.maintenance.find(item => item.id === id); job.status = 'Completed';
    const asset = assetById(job.assetId);
    if (asset?.status === 'Maintenance') asset.status = 'Available';
    addActivity('Work order completed', `${job.id} · ${job.issue}`, 'check');
    save(); render(); showToast('Work order completed');
  }
  if (action.dataset.action === 'export-rentals') exportRentals();
}

function exportRentals() {
  const rows = [['Rental ID', 'Customer', 'Job site', 'Equipment', 'Start date', 'Return date', 'Driver', 'Status'], ...state.rentals.map(r => [r.id, r.customer, r.site, assetById(r.assetId)?.name || '', r.start, r.end, r.driver, r.status])];
  const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  link.download = 'fieldwork-rentals.csv'; link.click(); URL.revokeObjectURL(link.href);
  showToast('Rental report exported');
}

document.querySelector('.primary-nav').addEventListener('click', onPageClick);
pageContent.addEventListener('click', onPageClick);
document.getElementById('sidebar').addEventListener('click', event => {
  const toastTarget = event.target.closest('[data-toast]');
  if (toastTarget) showToast(toastTarget.dataset.toast);
});
document.getElementById('global-search').addEventListener('input', event => {
  searchTerm = event.target.value.trim();
  if (searchTerm && activePage === 'overview') activePage = 'equipment';
  render();
});
document.getElementById('global-search').addEventListener('keydown', event => {
  if (event.key === 'Escape') { event.target.value = ''; searchTerm = ''; render(); }
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) { event.preventDefault(); document.getElementById('global-search').focus(); }
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});
document.getElementById('notifications').addEventListener('click', () => showToast('You’re all caught up on notifications'));
document.getElementById('mobile-menu').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.getElementById('modal-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  if (data.start && data.end && data.end < data.start) { showToast('Return date must be after the start date'); document.getElementById('field-end').focus(); return; }
  if (modalMode === 'rental') {
    const asset = assetById(data.assetId);
    if (!asset || asset.status !== 'Available') { showToast('That equipment is no longer available'); closeModal(); render(); return; }
    const number = Math.max(2841, ...state.rentals.map(r => Number(r.id.replace('RN-', '')) || 0)) + 1;
    const rental = { id: `RN-${number}`, ...data, driver: data.driver || 'Unassigned', status: 'Scheduled' };
    state.rentals.unshift(rental); asset.status = 'Rented';
    addActivity('Rental confirmed', `${rental.id} · ${asset.name}`, 'check');
    closeModal(); save(); render(); showToast(`${rental.id} created and added to dispatch`);
  } else if (modalMode === 'edit-rental') {
    const rental = rentalById(modal.dataset.editId);
    const previousAssetId = rental.assetId;
    Object.assign(rental, data, { driver: data.driver || 'Unassigned' });
    if (previousAssetId !== data.assetId) {
      const previousAsset = assetById(previousAssetId); if (previousAsset && rental.status !== 'Returned') previousAsset.status = 'Available';
      const nextAsset = assetById(data.assetId); if (nextAsset) nextAsset.status = 'Rented';
    }
    addActivity('Rental updated', `${rental.id} · ${rental.customer}`, 'check');
    closeModal(); save(); render(); showToast('Rental details saved');
  } else if (modalMode === 'asset') {
    if (state.assets.some(asset => asset.id.toLowerCase() === data.id.toLowerCase())) { showToast('That asset ID is already in use'); return; }
    const category = data.category.trim();
    const icon = /loader/i.test(category) ? 'loader' : /truck|haul/i.test(category) ? 'truck' : /roller|compact/i.test(category) ? 'roller' : /power|generator/i.test(category) ? 'generator' : /fork|material/i.test(category) ? 'forklift' : 'excavator';
    state.assets.unshift({ ...data, name: data.name.trim(), id: data.id.trim().toUpperCase(), category, rate: Number(data.rate), hours: Number(data.hours), status: 'Available', icon });
    addActivity('Asset added to fleet', `${data.id.toUpperCase()} · ${data.name}`, 'check');
    closeModal(); save(); render(); showToast('Equipment added to fleet');
  } else if (modalMode === 'maintenance') {
    const number = Math.max(912, ...state.maintenance.map(m => Number(m.id.replace('WO-', '')) || 0)) + 1;
    const job = { ...data, id: `WO-${number}`, status: 'Scheduled' };
    state.maintenance.unshift(job);
    const asset = assetById(data.assetId); if (data.priority === 'High' && asset?.status === 'Available') asset.status = 'Maintenance';
    addActivity('Service scheduled', `${job.id} · ${job.issue}`, 'clock');
    closeModal(); save(); render(); showToast(`${job.id} created`);
  } else if (modalMode === 'assign') {
    const rental = rentalById(modal.dataset.editId); Object.assign(rental, data);
    closeModal(); save(); render(); showToast(`${rental.driver} assigned to ${rental.id}`);
  }
});
pageContent.addEventListener('change', event => {
  if (event.target.id === 'maintenance-filter') {
    const filter = event.target.value;
    const items = filter === 'All' ? state.maintenance : state.maintenance.filter(m => filter === 'Completed' ? m.status === 'Completed' : m.status !== 'Completed');
    document.getElementById('maintenance-rows').innerHTML = maintenanceRows(items);
  }
});

document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
save();
render();