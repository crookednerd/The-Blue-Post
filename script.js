/* ============================================================
   The Blue Post — Calgary Events Hub
   Main Application Script
   ============================================================ */

const EVENTS_CSV = `Event_Name,Date,Start_Time,Category,Month,Description,Location,Address,Website_URL,Featured (Yes/No),Wheelchair_Accessible (Yes/No),Stroller_Accessible (Yes/No),Parking_Info,Sensory_Friendly (1-5),Transit_Rating (1-5)
Temple Game Night,2026-03-27,6:30 PM,Family,March,"Board games and community connection for all ages.",Temple Community Hall,"167 Templegreen Rd NE, Calgary, AB T1Y 4P1",https://www.templecalgary.ca,No,Yes,Yes,Free lot,3,3
Ethnik Festival,2026-03-27,12:00 PM,Free,March,"Celebration of Afro-Canadian heritage through music and art.",Telus Convention Centre,"136 8 Ave SE, Calgary, AB T2G 0K6",https://ethnikfestivals.com,No,Yes,Yes,Paid parkades,2,5
Bowness Spring Craft Fair,2026-03-28,10:00 AM,Free,March,"60+ local makers showcasing handmade spring goods.",Bowness Community Association,"7904 43 Ave NW, Calgary, AB T3B 1B2",https://mybowness.com,No,Yes,Yes,Free lot,3,3
Earth Hour at the Library,2026-03-28,6:00 PM,Free,March,"Candlelit storytelling and activities for Earth Hour.",Central Library,"800 3 St SE, Calgary, AB T2G 2E7",https://calgarylibrary.ca,No,Yes,Yes,Paid street,3,5
SCA YYC Trees Session,2026-03-31,6:30 PM,Free,March,"Learn about the best trees for Calgary's unique climate.",Signal Hill Library,"5994 Signal Hill Centre SW, Calgary, AB T3H 3P8",https://scacalgary.ca,No,Yes,No,Free lot,5,4
Easter Eggstravaganza,2026-04-03,09:00 AM,Family,April,"Themed hunt, treat stations, and animal enrichment.",Calgary Zoo,"210 St. George's Drive NE, Calgary, AB T2E 7V6",https://www.calgaryzoo.com,No,Yes,Yes,Paid Lot,2,5
Gala de l'Excellence Noire,2026-04-04,4:00 PM,Couple,April,"Elegant evening celebrating Black excellence in Calgary.",Ghanaian Canadian Association,"3120 16 St SW, Calgary, AB T2T 4G7",https://gcacalgary.com,No,Yes,No,Street parking,4,3
Capitol Hill Easter Fest,2026-04-04,2:00 PM,Family,April,"Neighborhood egg hunt and face painting for the kids.",Capitol Hill Hall,"1531 21 Ave NW, Calgary, AB T2N 2M4",https://www.capitolhillcommunity.ca,No,Yes,Yes,Street parking,2,4
SCA Money Questions,2026-04-08,6:30 PM,Free,April,"Financial workshop focused on money management for women.",SCA Community Association,"277 Strathcona Dr SW, Calgary, AB T3H 2A4",https://scacalgary.ca,No,Yes,No,Free lot,5,3
Crescent Heights Art Show,2026-04-10,05:00 PM,Free,April,"Gallery show featuring works from local emerging artists.",Crescent Heights Hall,"1101 2nd St NW, Calgary, AB T2M 2V7",https://crescentheightsyyc.ca,No,Yes,No,Street parking,4,3
Scenic Acres Spring Market,2026-04-11,10:00 AM,Free,April,"Local artisans showcasing handmade spring decor.",Scenic Acres Association,"8825 Scurfield Dr NW, Calgary, AB T3L 1V9",https://scenicacresca.ca,No,Yes,Yes,Free street,4,2
Edgemont Toy Show,2026-04-11,10:00 AM,Family,April,"Vintage and modern collectible toys for all ages.",Edgemont Community Centre,"33 Edgevalley Circle NW, Calgary, AB T3A 4X1",https://edgemont.ab.ca,No,Yes,Yes,Free lot,2,2
Spring Fest: Holi,2026-04-12,11:00 AM,Free,April,"Vibrant celebration of spring with color, music, and food.",Bowness Park,"8900 48 Ave NW, Calgary, AB T3B 5B4",https://visitcalgary.com,No,Yes,Yes,Free lot,1,3
LEGO Building Contest,2026-04-18,12:00 PM,Family,April,"20th annual building competition and public viewing.",Silver Springs Community Hall,"5720 Silver Ridge Dr NW, Calgary, AB T3B 5E5",https://silverspringscommunity.ca,No,Yes,Yes,Free lot,2,3
Fearless Women's Summit,2026-04-18,10:00 AM,Family,April,"Empowerment summit and local makers marketplace.",Thorncliffe Greenview Hall,"5600 Centre St N, Calgary, AB T2K 0T3",https://tgcacalgary.com,No,Yes,Yes,Free lot,2,4
Aggie Days,2026-04-18,10:00 AM,Free,April,"Interactive farm education and stock dog trials.",Nutrien Western Centre,"1800 Stampede Trail SE, Calgary, AB T2G 2W1",https://www.calgarystampede.com,No,Yes,Yes,Paid,2,5
Calgary Expo 2026,2026-04-23,10:00 AM,Family,April,"Massive pop culture convention at Stampede Park.",Stampede Park,"20 Roundup Way SE, Calgary, AB T2G 2W1",https://fanexpohq.com/calgaryexpo/,Yes,Yes,Yes,Paid onsite,1,5
Seniors Spring Dance,2026-04-24,7:00 PM,Family,April,"Gentle dance fit and social for community seniors.",Silver Springs Community Hall,"5720 Silver Ridge Dr NW, Calgary, AB T3B 5E5",https://silverspringscommunity.ca,No,Yes,No,Free lot,4,3
Beacon Original Art Show,2026-04-25,10:00 AM,Free,April,"45+ artists showcasing paintings, jewelry, and glass.",Bridgeland Riverside Hall,"917 Centre Ave NE, Calgary, AB T2E 0C6",https://brca.ca,No,Yes,No,Street parking,4,4
Gardeners' Market 2026,2026-04-25,9:00 AM,Outdoor,April,"The major kickoff to the Calgary gardening season.",Red Deer Lake Hall,"178 Ave W, Calgary, AB T1S 4N4",https://www.calhort.org,No,Yes,Yes,Free lot,3,1
Calgary Book Sale,2026-04-30,10:00 AM,Free,April,"Massive used book sale supporting local charities.",Crossroads Market,"1235 26 Ave SE, Calgary, AB T2G 1R7",https://crossroadsmarket.ca,No,Yes,Yes,Free lot,3,3
Himalayan Bazaar,2026-05-02,10:00 AM,Free,May,"Unique handmade textiles and singing bowls.",Glamorgan Community Hall,"4207 41 Ave SW, Calgary, AB T3E 1G2",https://myglamorgan.ca,No,Yes,Yes,Free lot,3,3
Calgary Bike Swap,2026-05-02,10:00 AM,Outdoor,May,"Buy, sell, or donate at this massive annual bike event.",Vivo for Healthier Generations,"11950 Country Village Link, Calgary, AB T3K 6E3",https://albertabikeswap.ca,No,Yes,No,Free lot,1,3
Temple Jelly Bean Dance,2026-05-08,6:30 PM,Family,May,"High-energy community dance for kids ages 5–12.",Temple Community Hall,"167 Templegreen Rd NE, Calgary, AB T1Y 4P1",https://www.templecalgary.ca,No,Yes,Yes,Free lot,1,3
Inglewood Night Market,2026-05-08,5:00 PM,Couple,May,"Late-night street market with live music and food.",Inglewood,"10th Ave & 10th St SE, Calgary, AB T2G 0W1",https://vibrantcity.ca,No,Yes,No,Street parking,2,4
Marda Loop Night Market,2026-05-09,5:00 PM,Couple,May,"Vibrant evening market in the heart of Marda Loop.",Marda Loop,"34th Ave SW, Calgary, AB T2T 2A1",https://vibrantcity.ca,No,Yes,No,Street parking,2,4
SCA Parade of Garage Sales,2026-05-09,8:00 AM,Free,May,"City-wide garage sale event through Strathcona.",SCA Community Association,"277 Strathcona Dr SW, Calgary, AB T3H 2A4",https://scacalgary.ca,No,Yes,Yes,Free lot,3,3
African Violet Show,2026-05-09,10:00 AM,Free,May,"Dazzling display of rare violets and plant sale.",greengate Garden Centre,"14111 Macleod Trail S, Calgary, AB T2J 7A8",https://greengate.ca,No,Yes,Yes,Free lot,4,4
4th Street Night Market,2026-05-16,4:00 PM,Family,May,"Curated vendors and entertainment in a park setting.",Central Memorial Park,"1221 2 St SW, Calgary, AB T2R 0W5",https://vibrantcity.ca,No,Yes,Yes,Street parking,2,5
Marda Loop Farmers Market,2026-05-23,10:00 AM,Outdoor,May,"Official opening day of the outdoor summer market.",cSpace Marda Loop,"1721 29 Ave SW, Calgary, AB T2T 1M6",https://www.farmersmakersmarket.ca,No,Yes,Yes,Street parking,3,4
Currie Night Market,2026-05-29,4:00 PM,Couple,May,"Cozy evening market in historic Alexandria Park.","Alexandria Park, Currie","2101 Currie Way SW, Calgary, AB T2T 6L9",https://vibrantcity.ca,No,Yes,Yes,Street parking,3,3
The Orchid Show,2026-05-30,10:00 AM,Free,May,"Stunning orchid displays and rare plant vendors.",Genesis Centre,"7555 Falconridge Blvd NE, Calgary, AB T3J 0C9",https://genesis-centre.ca,No,Yes,Yes,Free lot,4,4
Lilac Festival,2026-06-07,10:00 AM,Free,June,"Calgary's massive street festival kickoff to summer.",4th Street SW,"4 St SW & 12 Ave, Calgary, AB T2R 0K8",https://lilacfestival.net,Yes,Yes,Yes,Street parking difficulty,1,5
Neighbour Day,2026-06-20,11:00 AM,Free,June,"City-wide celebration of community and block parties.",Various Neighborhoods,"Calgary, AB",https://www.calgary.ca/neighbour-day,Yes,Yes,Yes,Varies,3,4
Solstice Fest,2026-06-21,10:00 AM,Outdoor,June,"Three-day community market celebrating midsummer.",Scenic Acres Association,"8825 Scurfield Dr NW, Calgary, AB T3L 1V9",https://eventbrite.com,No,Yes,Yes,Free street,3,2`;

// ── CSV Parser ──
function parseCSV(csv) {
  const lines = csv.trim().split('\n');
  const headers = parseCSVLine(lines[0]);
  return lines.slice(1).map(line => {
    const values = parseCSVLine(line);
    const obj = {};
    headers.forEach((h, i) => obj[h.trim()] = (values[i] || '').trim());
    return obj;
  });
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

// ── SVG Icons ──
const ICONS = {
  calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  wheelchair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="4" r="1.5"/><path d="M12 7v5h4l2 5"/><path d="M8 17a4 4 0 1 0 4-4H8"/></svg>',
  stroller: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="20" r="2"/><circle cx="17" cy="20" r="2"/><path d="M5 2h2l3 12h9"/><path d="M10 6h8a2 2 0 0 1 2 2v4H10z"/></svg>',
  transit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/><path d="M8 19l-2 3M16 19l2 3"/></svg>',
  car: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 17h14v-5l-2-6H7L5 12z"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/></svg>',
  bus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/><path d="M8 19l-2 3M16 19l2 3"/></svg>',
  link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  parking: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',
  sensory: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>'
};

// ── App State ──
let allEvents = [];
const monthFilter = document.getElementById('month-filter');
const categoryFilter = document.getElementById('category-filter');
const searchInput = document.getElementById('search-input');
const eventsGrid = document.getElementById('events-grid');
const eventCount = document.getElementById('event-count');
const noResults = document.getElementById('no-results');
const modal = document.getElementById('event-modal');
const modalBody = document.getElementById('modal-body');
const backToTop = document.getElementById('back-to-top');

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => {
  allEvents = parseCSV(EVENTS_CSV);

  // Default to current month (March 2026)
  const currentMonth = 'March';
  monthFilter.value = currentMonth;

  renderEvents();
  setupFilters();
  setupModal();
  setupBackToTop();
  setupA11yToggles();
});

// ── Filtering ──
function setupFilters() {
  monthFilter.addEventListener('change', renderEvents);
  categoryFilter.addEventListener('change', renderEvents);
  searchInput.addEventListener('input', debounce(renderEvents, 200));
}

function getFilteredEvents() {
  const month = monthFilter.value;
  const category = categoryFilter.value;
  const search = searchInput.value.toLowerCase().trim();

  return allEvents.filter(ev => {
    if (month !== 'all' && ev.Month !== month) return false;
    if (category !== 'all' && ev.Category !== category) return false;
    if (search) {
      const haystack = `${ev.Event_Name} ${ev.Description} ${ev.Location} ${ev.Category}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
}

function renderEvents() {
  const filtered = getFilteredEvents();

  // Sort: featured first, then by date
  filtered.sort((a, b) => {
    const aFeat = a['Featured (Yes/No)'] === 'Yes' ? 0 : 1;
    const bFeat = b['Featured (Yes/No)'] === 'Yes' ? 0 : 1;
    if (aFeat !== bFeat) return aFeat - bFeat;
    return new Date(a.Date) - new Date(b.Date);
  });

  eventCount.textContent = filtered.length;
  noResults.hidden = filtered.length > 0;

  eventsGrid.innerHTML = filtered.map((ev, idx) => buildCard(ev, idx)).join('');

  // Attach click handlers
  eventsGrid.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', () => openModal(parseInt(card.dataset.index)));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(parseInt(card.dataset.index));
      }
    });
  });
}

function buildCard(ev, index) {
  const catClass = `cat-${ev.Category.toLowerCase()}`;
  const sensory = parseInt(ev['Sensory_Friendly (1-5)']) || 0;
  const transit = parseInt(ev['Transit_Rating (1-5)']) || 0;
  const wheelchair = ev['Wheelchair_Accessible (Yes/No)'] === 'Yes';
  const stroller = ev['Stroller_Accessible (Yes/No)'] === 'Yes';
  const featured = ev['Featured (Yes/No)'] === 'Yes';
  const dateObj = new Date(ev.Date + 'T00:00:00');
  const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return `
    <article class="event-card" role="listitem" tabindex="0" data-index="${index}" aria-label="${ev.Event_Name} on ${dateStr}">
      ${featured ? '<span class="featured-badge">Featured</span>' : ''}
      <div class="card-header">
        <h2 class="card-title">${escapeHTML(ev.Event_Name)}</h2>
        <span class="card-category ${catClass}">${escapeHTML(ev.Category)}</span>
      </div>
      <div class="card-meta">
        <span class="card-date">${ICONS.calendar} ${dateStr}</span>
        <span class="card-time">${ICONS.clock} ${escapeHTML(ev.Start_Time)}</span>
      </div>
      <div class="card-location">
        ${ICONS.pin}
        <span>${escapeHTML(ev.Location)}</span>
      </div>
      <div class="card-bottom">
        <div class="sensory-badge" title="Sensory Friendly Rating: ${sensory}/5">
          ${ICONS.sensory}
          <span class="sensory-dots">
            ${Array.from({length: 5}, (_, i) => `<span class="sensory-dot${i < sensory ? ' filled' : ''}"></span>`).join('')}
          </span>
        </div>
        <div class="access-icons">
          <span class="access-icon ${wheelchair ? '' : 'inactive'}" title="Wheelchair Accessible: ${wheelchair ? 'Yes' : 'No'}">
            ${ICONS.wheelchair}
          </span>
          <span class="access-icon ${stroller ? '' : 'inactive'}" title="Stroller Accessible: ${stroller ? 'Yes' : 'No'}">
            ${ICONS.stroller}
          </span>
          <span class="transit-score" title="Transit Access: ${transit}/5">${transit}</span>
        </div>
      </div>
    </article>
  `;
}

// ── Modal ──
function setupModal() {
  document.querySelector('.modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function openModal(index) {
  const filtered = getFilteredEvents();
  filtered.sort((a, b) => {
    const aFeat = a['Featured (Yes/No)'] === 'Yes' ? 0 : 1;
    const bFeat = b['Featured (Yes/No)'] === 'Yes' ? 0 : 1;
    if (aFeat !== bFeat) return aFeat - bFeat;
    return new Date(a.Date) - new Date(b.Date);
  });
  const ev = filtered[index];
  if (!ev) return;

  const sensory = parseInt(ev['Sensory_Friendly (1-5)']) || 0;
  const transit = parseInt(ev['Transit_Rating (1-5)']) || 0;
  const wheelchair = ev['Wheelchair_Accessible (Yes/No)'] === 'Yes';
  const stroller = ev['Stroller_Accessible (Yes/No)'] === 'Yes';
  const catClass = `cat-${ev.Category.toLowerCase()}`;
  const dateObj = new Date(ev.Date + 'T00:00:00');
  const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const encodedAddr = encodeURIComponent(ev.Address);

  const sensoryLabel = ['', 'Very Low', 'Low', 'Moderate', 'High', 'Excellent'][sensory] || '';
  const transitLabel = ['', 'Very Low', 'Low', 'Moderate', 'Good', 'Excellent'][transit] || '';

  modalBody.innerHTML = `
    <span class="card-category modal-category ${catClass}">${escapeHTML(ev.Category)}</span>
    <h2 class="modal-title">${escapeHTML(ev.Event_Name)}</h2>
    <div class="modal-meta">
      <span class="modal-meta-item">${ICONS.calendar} ${dateStr}</span>
      <span class="modal-meta-item">${ICONS.clock} ${escapeHTML(ev.Start_Time)}</span>
      <span class="modal-meta-item">${ICONS.pin} ${escapeHTML(ev.Location)}</span>
    </div>
    <p class="modal-description">${escapeHTML(ev.Description)}</p>

    <div class="modal-section">
      <h3 class="modal-section-title">Sensory Friendly Rating</h3>
      <div class="modal-sensory">
        <div class="modal-sensory-rating">
          ${Array.from({length: 5}, (_, i) => `<span class="modal-sensory-dot${i < sensory ? ' filled' : ''}"></span>`).join('')}
        </div>
        <span class="modal-sensory-label">${sensory}/5 — ${sensoryLabel}</span>
      </div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">Accessibility</h3>
      <div class="modal-access-row">
        <div class="modal-access-item">
          <span class="modal-access-icon ${wheelchair ? 'yes' : 'no'}">${ICONS.wheelchair}</span>
          <span>Wheelchair: ${wheelchair ? 'Yes' : 'No'}</span>
        </div>
        <div class="modal-access-item">
          <span class="modal-access-icon ${stroller ? 'yes' : 'no'}">${ICONS.stroller}</span>
          <span>Stroller: ${stroller ? 'Yes' : 'No'}</span>
        </div>
        <div class="modal-access-item">
          <span class="modal-access-icon yes">${ICONS.transit}</span>
          <span>Transit Access: ${transit}/5 — ${transitLabel}</span>
        </div>
      </div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">Parking</h3>
      <div class="modal-access-item">
        ${ICONS.parking}
        <span>${escapeHTML(ev.Parking_Info)}</span>
      </div>
    </div>

    <div class="modal-section">
      <h3 class="modal-section-title">Get Directions</h3>
      <div class="modal-directions">
        <a href="https://www.google.com/maps/dir/?api=1&destination=${encodedAddr}&travelmode=driving" target="_blank" rel="noopener noreferrer" class="dir-btn dir-btn-drive">
          ${ICONS.car} Drive
        </a>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${encodedAddr}&travelmode=transit" target="_blank" rel="noopener noreferrer" class="dir-btn dir-btn-bus">
          ${ICONS.bus} Bus / Transit
        </a>
      </div>
    </div>

    <div class="modal-section">
      <a href="${escapeHTML(ev.Website_URL)}" target="_blank" rel="noopener noreferrer" class="modal-website">
        ${ICONS.link} Visit Event Website
      </a>
    </div>
  `;

  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add('active'));
  document.body.style.overflow = 'hidden';
  document.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.classList.remove('active');
  setTimeout(() => {
    modal.hidden = true;
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
  }, 250);
}

// ── Back to Top ──
function setupBackToTop() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ── Accessibility Toggles ──
function setupA11yToggles() {
  const dyslexiaBtn = document.getElementById('dyslexia-toggle');
  const contrastBtn = document.getElementById('contrast-toggle');

  // Restore saved prefs
  if (localStorage.getItem('bp-dyslexia') === 'true') {
    document.documentElement.classList.add('dyslexia-font');
    dyslexiaBtn.setAttribute('aria-pressed', 'true');
  }
  if (localStorage.getItem('bp-contrast') === 'true') {
    document.documentElement.classList.add('high-contrast');
    contrastBtn.setAttribute('aria-pressed', 'true');
  }

  dyslexiaBtn.addEventListener('click', () => {
    const active = document.documentElement.classList.toggle('dyslexia-font');
    dyslexiaBtn.setAttribute('aria-pressed', String(active));
    localStorage.setItem('bp-dyslexia', String(active));
  });

  contrastBtn.addEventListener('click', () => {
    const active = document.documentElement.classList.toggle('high-contrast');
    contrastBtn.setAttribute('aria-pressed', String(active));
    localStorage.setItem('bp-contrast', String(active));
  });
}

// ── Utilities ──
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
