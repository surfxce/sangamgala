import { VENUE_OPTIONS, evaluateVenue } from './venue-data.mjs';

const $ = selector => document.querySelector(selector);
const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const fmt = n => (n === null || n === undefined || Number.isNaN(n) ? 'TBC' : `$${Math.round(n).toLocaleString('en-AU')}`);

const state = {
  activeVenueId: VENUE_OPTIONS[0].id,
  guests: 500,
  bevMode: 'none',
  bevDuration: 4,
  day: 'frisat',
  dancefloor: true,
  applyCpi: false,
  bcecMandatory: true
};

function renderControls() {
  $('#venue-guest-output').textContent = `${state.guests} guests`;
  document.querySelectorAll('[data-v-preset]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.vPreset) === state.guests));
  });
  document.querySelectorAll('[data-v-bev]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.vBev === state.bevMode));
  });
  document.querySelectorAll('[data-v-dur]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.vDur) === state.bevDuration));
  });
  document.querySelectorAll('[data-v-day]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.vDay === state.day));
  });
}

function renderSummary(evals) {
  const fitting = evals.filter(e => e.capStatus === 'good' || e.capStatus === 'tight');
  const cheapestFood = [...evals].sort((a, b) => a.foodPP - b.foodPP)[0];
  const barFlexCount = VENUE_OPTIONS.filter(v => v.bevPolicy === 'flexible').length;

  $('#venue-kpis').innerHTML = `
    <article>
      <p>Fit ${state.guests} guests ${state.dancefloor ? 'w/ dancefloor' : 'tables-only'}</p>
      <output>${fitting.length} / ${VENUE_OPTIONS.length}</output>
      <span>${escape(fitting.map(e => e.v.shortName).join(' · ') || 'None confirmed at this count')}</span>
    </article>
    <article>
      <p>Lowest 2-course food rate</p>
      <output>$${cheapestFood.foodPP.toFixed(2)} pp</output>
      <span>${escape(cheapestFood.v.name)} (${escape(cheapestFood.v.foodSummary)})</span>
    </article>
    <article>
      <p>Confirmed cash / tab flexibility</p>
      <output>${barFlexCount} venues</output>
      <span>voco, Royal ICC, HSW, Cloudland (Greek Club unconfirmed; BCEC forbids)</span>
    </article>
  `;
}

function renderSelectorPills(evals) {
  $('#venue-pills').innerHTML = evals.map((e, i) => `
    <button type="button" class="venue-pill" data-venue-select="${e.v.id}" aria-pressed="${e.v.id === state.activeVenueId}">
      <span>0${i + 1}</span>
      <strong>${escape(e.v.shortName)}</strong>
    </button>
  `).join('');

  $('#venue-pills').querySelectorAll('[data-venue-select]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeVenueId = btn.dataset.venueSelect;
      renderDeck();
    });
  });
}

function renderDeck(evalsCache) {
  const evals = evalsCache || VENUE_OPTIONS.map(v => evaluateVenue(v, state));
  const idx = Math.max(0, evals.findIndex(e => e.v.id === state.activeVenueId));
  const e = evals[idx];
  const v = e.v;

  renderSelectorPills(evals);
  $('#venue-deck-count').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(evals.length).padStart(2, '0')}`;

  $('#venue-spotlight').innerHTML = `
    <div class="venue-spot-head">
      <div>
        <p class="eyebrow">OPTION 0${idx + 1} · ${escape(v.suburb.toUpperCase())} · ${escape(v.space.toUpperCase())}</p>
        <h3>${escape(v.name)}</h3>
        <p class="venue-dates">${escape(v.dates)}</p>
      </div>
      <div class="venue-badges">
        <span class="v-badge v-tone-${e.capStatus}">${escape(e.capLabel)}</span>
        <span class="v-badge v-tone-${v.verdictTone}">${escape(v.verdictTag)}</span>
      </div>
    </div>

    <div class="venue-spot-grid">
      <div class="venue-spot-media">
        <figure class="venue-photo-frame">
          <img src="${escape(v.photo)}" alt="${escape(v.photoAlt)}" loading="lazy" />
        </figure>
        <div class="venue-metrics-mini">
          <div><span>Capacity</span><strong>${v.capWithDF ?? 'TBC'} w/ DF · ${v.capNoDF ?? 'TBC'} w/o</strong><small>${escape(v.capWithDFNote)}</small></div>
          <div><span>2-Course Food</span><strong>$${e.foodPP.toFixed(2)} pp</strong><small>${escape(v.foodDetail)}</small></div>
          <div><span>Min Spend / Hire</span><strong>${escape(v.minSpendText)}</strong><small>Est. net hire: ${e.hireTbc ? 'TBC' : fmt(e.netHire)}</small></div>
          <div><span>AV &amp; Security</span><strong>${e.avTotal > 0 ? (v.avTbc ? `~${fmt(e.avTotal)} est.` : fmt(e.avTotal)) : 'AV TBC'} · ${e.sec.tbc ? 'Sec TBC' : fmt(e.sec.total)}</strong><small>${escape(v.avSummary)} · ${escape(e.sec.label)}</small></div>
        </div>
      </div>

      <div class="venue-spot-body">
        <div class="venue-estimate-box">
          <div>
            <span>Est. known cost at ${state.guests} guests</span>
            <output>${fmt(e.knownTotal)} ${e.hasTbc ? '<small>+ TBC items</small>' : ''}</output>
          </div>
          <div class="venue-estimate-pp">
            <strong>${fmt(e.perGuestKnown)} pp</strong>
            <small>${escape(e.bevNote)}</small>
          </div>
        </div>

        <div class="venue-pros-cons">
          <section class="venue-pros">
            <h4>Pros &amp; strengths</h4>
            <ul>${v.pros.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
          </section>
          <section class="venue-cons">
            <h4>Cons &amp; watch-outs</h4>
            <ul>${v.cons.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
          </section>
        </div>

        <p class="venue-next-action"><strong>Next action:</strong> ${escape(v.nextAction)}</p>
      </div>
    </div>
  `;
}

function renderMatrix(evals) {
  $('#venue-matrix-note').textContent = `Showing ${state.guests} guests · ${state.dancefloor ? 'With dancefloor' : 'Tables-only'} · ${state.bevMode === 'none' ? 'No beverage package (BCEC mandatory kept if checked)' : state.bevMode === 'soft' ? `${state.bevDuration}h soft-drink package` : `${state.bevDuration}h cheapest alcohol`} · ${state.day === 'sun' ? 'Sunday rates' : 'Fri/Sat rates'}${state.applyCpi ? ' + 2027 CPI' : ''}.`;

  $('#venue-matrix-body').innerHTML = evals.map((e, i) => {
    const v = e.v;
    return `
      <tr data-jump-venue="${v.id}">
        <td>
          <strong>0${i + 1}. ${escape(v.name)}</strong>
          <small>${escape(v.space)}</small>
          <span class="v-badge v-tone-${e.capStatus}">${escape(e.capLabel)}</span>
        </td>
        <td>
          <div><strong>w/ DF:</strong> ${v.capWithDF ?? 'TBC'}</div>
          <div><small>w/o: ${v.capNoDF ?? 'TBC'}</small></div>
        </td>
        <td>
          <strong>$${e.foodPP.toFixed(2)} pp</strong>
          <small>${fmt(e.foodTotal)} (${e.billedPax} pax)</small>
        </td>
        <td>
          <strong>${e.bevTbc ? 'TBC' : fmt(e.bevTotal)}</strong>
          <small>${escape(v.bevBadge)} · ${escape(e.bevNote)}</small>
        </td>
        <td>
          <strong>${e.hireTbc ? 'TBC' : fmt(e.netHire)}</strong>
          <small>${escape(v.minSpendText)}</small>
        </td>
        <td>
          <div><strong>AV:</strong> ${e.avTotal > 0 ? (v.avTbc ? `~${fmt(e.avTotal)} est.` : fmt(e.avTotal)) : 'TBC'}</div>
          <div><small>Sec: ${e.sec.tbc ? 'TBC' : fmt(e.sec.total)}</small></div>
        </td>
        <td class="v-col-right">
          <strong>${fmt(e.knownTotal)}</strong>
          <small>${fmt(e.perGuestKnown)} pp${e.hasTbc ? ' (+TBC)' : ''}</small>
        </td>
      </tr>
    `;
  }).join('');

  $('#venue-matrix-body').querySelectorAll('[data-jump-venue]').forEach(row => {
    row.addEventListener('click', () => {
      state.activeVenueId = row.dataset.jumpVenue;
      render();
      $('#venue-shortlist').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function render() {
  const evals = VENUE_OPTIONS.map(v => evaluateVenue(v, state));
  renderControls();
  renderSummary(evals);
  renderDeck(evals);
  renderMatrix(evals);
}

function initVenues() {
  const root = $('#venue-shortlist');
  if (!root) return;

  $('#venue-guest-range').addEventListener('input', e => {
    state.guests = Number(e.target.value);
    render();
  });

  document.querySelectorAll('[data-v-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.guests = Number(btn.dataset.vPreset);
      $('#venue-guest-range').value = String(state.guests);
      render();
    });
  });

  document.querySelectorAll('[data-v-bev]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.bevMode = btn.dataset.vBev;
      render();
    });
  });

  document.querySelectorAll('[data-v-dur]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.bevDuration = Number(btn.dataset.vDur);
      render();
    });
  });

  document.querySelectorAll('[data-v-day]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.day = btn.dataset.vDay;
      render();
    });
  });

  $('#venue-df-toggle').addEventListener('change', e => {
    state.dancefloor = e.target.checked;
    render();
  });

  $('#venue-cpi-toggle').addEventListener('change', e => {
    state.applyCpi = e.target.checked;
    render();
  });

  $('#venue-bcec-toggle').addEventListener('change', e => {
    state.bcecMandatory = e.target.checked;
    render();
  });

  $('#venue-prev').addEventListener('click', () => {
    const idx = VENUE_OPTIONS.findIndex(v => v.id === state.activeVenueId);
    const next = (idx - 1 + VENUE_OPTIONS.length) % VENUE_OPTIONS.length;
    state.activeVenueId = VENUE_OPTIONS[next].id;
    renderDeck();
  });

  $('#venue-next').addEventListener('click', () => {
    const idx = VENUE_OPTIONS.findIndex(v => v.id === state.activeVenueId);
    const next = (idx + 1) % VENUE_OPTIONS.length;
    state.activeVenueId = VENUE_OPTIONS[next].id;
    renderDeck();
  });

  render();
}

initVenues();
