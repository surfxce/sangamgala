import { starterRounds, redistribute, resizeRounds, calculatePlan, setMemberShare, roundPeople, roundRevenue } from './pricing-model.mjs';

const $ = selector => document.querySelector(selector);
const money = (cents, decimals = 0) => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(cents / 100);
const number = value => new Intl.NumberFormat('en-AU').format(value);
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
let rounds = starterRounds();
let cost = 6500000;
let attendanceBasis = rounds.map(round => ({ members: round.members, nonMembers: round.nonMembers }));
function rememberAttendanceMix() {
  attendanceBasis = rounds.map(round => ({ members: round.members, nonMembers: round.nonMembers }));
}

function drawRounds() {
  const field = (index, name, label, value, moneyField) => `<div><label for="round-${name}-${index}">${label}</label><div class="pricing-field">${moneyField ? '<span>$</span>' : ''}<input id="round-${name}-${index}" data-round="${index}" data-field="${name}" type="number" min="0" max="${moneyField ? '100000' : '10000'}" step="${moneyField ? '0.01' : '1'}" value="${moneyField ? value / 100 : value}" required inputmode="${moneyField ? 'decimal' : 'numeric'}" aria-label="Round ${index + 1} ${label.toLowerCase()}"><span>${moneyField ? 'AUD' : 'seats'}</span></div></div>`;
  $('#pricing-round-rows').innerHTML = rounds.map((round, index) => `<div class="pricing-round"><div class="round-name"><span>${String(index + 1).padStart(2, '0')}</span><strong>${escape(round.name)}</strong><output id="round-blended-${index}"></output></div><div class="round-ticket-fields">${field(index, 'memberPrice', 'Member price', round.memberPrice, true)}${field(index, 'nonMemberPrice', 'Non-member price', round.nonMemberPrice, true)}${field(index, 'members', 'Member allocation', round.members, false)}${field(index, 'nonMembers', 'Non-member allocation', round.nonMembers, false)}</div><div class="round-revenue"><span>Round revenue</span><output id="round-revenue-${index}"></output><small id="round-people-${index}"></small></div></div>`).join('');
}

function drawChart(plan) {
  const width = 760, height = 330, left = 72, right = 22, top = 25, bottom = 55;
  const maxPeople = Math.max(plan.people, 1);
  const maxRevenue = Math.max(plan.revenue, plan.cost, 100) * 1.16;
  const x = people => left + people / maxPeople * (width - left - right);
  const y = cents => top + (1 - cents / maxRevenue) * (height - top - bottom);
  const path = plan.points.map((point, index) => `${index ? 'L' : 'M'}${x(point.people).toFixed(2)},${y(point.revenue).toFixed(2)}`).join(' ');
  const compactMoney = cents => new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', notation: 'compact', maximumFractionDigits: 1 }).format(cents / 100);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="pricing-chart-svg-title pricing-chart-svg-description"><title id="pricing-chart-svg-title">Ticket revenue against event cost</title><desc id="pricing-chart-svg-description">At ${plan.people} people, revenue is ${money(plan.revenue, 2)} against ${money(plan.cost, 2)} in costs. ${plan.minimum === null ? 'This ticket allocation cannot break even.' : `Break-even is reached at ${plan.minimum} people, selling tickets in round order.`}</desc>`;
  for (let i = 0; i <= 4; i++) {
    const amount = maxRevenue * i / 4;
    svg += `<path class="pricing-grid-line" d="M${left} ${y(amount)}H${width - right}"/><text class="pricing-axis" x="${left - 12}" y="${y(amount) + 4}" text-anchor="end">${escape(compactMoney(amount))}</text>`;
    const guests = Math.round(maxPeople * i / 4);
    svg += `<text class="pricing-axis" x="${x(maxPeople * i / 4)}" y="${height - bottom + 22}" text-anchor="middle">${plan.people ? number(guests) : i === 0 ? '0' : ''}</text>`;
  }
  svg += `<path class="pricing-cost-line" d="M${left} ${y(plan.cost)}H${width - right}"/><path class="pricing-area" d="${path} L${x(plan.people)},${y(0)} L${left},${y(0)} Z"/><path class="pricing-revenue-line" d="${path}"/>`;
  for (const point of plan.points.slice(1)) svg += `<circle class="pricing-round-point" cx="${x(point.people)}" cy="${y(point.revenue)}" r="3"><title>${number(point.people)} people · ${money(point.revenue, 2)}</title></circle>`;
  if (plan.minimum !== null && plan.people) svg += `<path class="pricing-break-line" d="M${x(plan.minimum)} ${y(0)}V${y(plan.minimumRevenue)}"/><circle class="pricing-break-point" cx="${x(plan.minimum)}" cy="${y(plan.minimumRevenue)}" r="5"><title>${number(plan.minimum)} people to cover the budget</title></circle>`;
  svg += `<text class="pricing-axis-label" x="${(left + width - right) / 2}" y="${height - 8}" text-anchor="middle">PEOPLE / TICKETS SOLD</text></svg>`;
  $('#pricing-chart').innerHTML = svg;
}

function render({ allocationsChanged = false } = {}) {
  const plan = calculatePlan(rounds, cost);
  $('#pricing-revenue').textContent = money(plan.revenue, 2);
  $('#pricing-cost').textContent = money(plan.cost, 2);
  const outcome = plan.profit > 0 ? 'profit' : plan.profit < 0 ? 'loss' : 'even';
  $('#pricing-outcome-card').dataset.outcome = outcome;
  $('#pricing-outcome-label').textContent = plan.profit > 0 ? 'Projected profit' : plan.profit < 0 ? 'Projected loss' : 'Break even';
  $('#pricing-outcome').textContent = `${plan.profit < 0 ? '−' : ''}${money(Math.abs(plan.profit), 2)}`;
  $('#pricing-margin').textContent = plan.margin === null ? 'No ticket revenue in this scenario' : `${new Intl.NumberFormat('en-AU', { maximumFractionDigits: 1 }).format(plan.margin * 100)}% margin on ticket revenue`;
  $('#pricing-revenue-note').textContent = `${number(plan.people)} people across ${rounds.length} ${rounds.length === 1 ? 'round' : 'rounds'}`;
  $('#pricing-seat-total').textContent = `${number(plan.people)} people allocated`;
  $('#pricing-average').textContent = plan.blendedPrice === null ? '—' : money(plan.blendedPrice, 2);
  $('#pricing-blended').textContent = plan.blendedPrice === null ? '—' : money(plan.blendedPrice, 2);
  $('#pricing-blended-note').textContent = `Weighted across ${number(plan.members)} members and ${number(plan.nonMembers)} non-members at your round prices.`;
  if (plan.people) $('#pricing-member-share').value = Math.round(plan.members / plan.people * 10000) / 100;
  $('#pricing-member-share-range').value = $('#pricing-member-share').value;
  $('#pricing-break-price').textContent = plan.breakPrice === null ? '—' : money(plan.breakPrice, 2);
  $('#pricing-break-price-note').textContent = plan.people ? `Required average per ticket at ${number(plan.people)} people` : 'Add people to calculate an average ticket price';
  $('#pricing-break-guests').textContent = plan.minimum === null ? 'Not within this plan' : `${number(plan.minimum)} ${plan.minimum === 1 ? 'person' : 'people'}`;
  $('#pricing-break-guests-note').textContent = plan.minimum === null ? `Your ticket allocation falls ${money(plan.cost - plan.revenue, 2)} short. Increase prices, add seats or lower costs.` : `First whole-ticket count to cover costs · ${number(plan.people)} seats in the plan`;
  $('#pricing-guests').value = plan.people;
  $('#pricing-guests-range').max = Math.max(1000, Math.ceil(plan.people / 500) * 500);
  $('#pricing-guests-range').value = plan.people;
  rounds.forEach((round, index) => {
    $(`#round-revenue-${index}`).textContent = money(roundRevenue(round), 2);
    $(`#round-blended-${index}`).textContent = roundPeople(round) ? `${money(roundRevenue(round) / roundPeople(round), 2)} blended` : 'No seats allocated';
    $(`#round-people-${index}`).textContent = `${number(roundPeople(round))} people`;
    if (allocationsChanged) {
      for (const field of ['members', 'nonMembers']) {
        const input = $(`#round-${field}-${index}`);
        input.value = round[field]; input.setCustomValidity('');
      }
    }
  });
  drawChart(plan);
  const invalid = [...document.querySelectorAll('#pricing-simulator input[type="number"]')].some(input => input.value === '' || !input.validity.valid);
  showValidation(invalid ? 'Correct the incomplete or invalid fields. Results use the last valid values until those fields are corrected.' : '');
}

function showValidation(message = '') {
  $('#pricing-validation').hidden = !message;
  $('#pricing-validation').textContent = message;
}
function validNumber(input) {
  input.setCustomValidity('');
  if (input.value === '' || !input.validity.valid) {
    showValidation(`Enter a valid ${input.step === '1' ? 'whole number' : 'amount'} between ${number(Number(input.min))} and ${number(Number(input.max))} to update the results.`);
    return null;
  }
  showValidation();
  return Number(input.value);
}
function changeAttendance(total) {
  // Keep a stable allocation basis while typing or dragging. Re-apportioning
  // each intermediate whole-ticket result would gradually distort the mix.
  const basis = rounds.map((round, index) => ({ ...round, ...attendanceBasis[index] }));
  const wasEmpty = basis.every(round => !roundPeople(round));
  rounds = redistribute(basis, total);
  if (wasEmpty) rounds = setMemberShare(rounds, Number($('#pricing-member-share').value));
}
function changeMemberShare(percent) {
  rounds = setMemberShare(rounds, percent);
  rememberAttendanceMix();
  $('#pricing-member-share').value = percent;
  $('#pricing-member-share-range').value = percent;
  render({ allocationsChanged: true });
}
$('#pricing-member-share').addEventListener('input', event => {
  const percent = validNumber(event.target);
  if (percent !== null) changeMemberShare(percent);
});
$('#pricing-member-share-range').addEventListener('input', event => { showValidation(); changeMemberShare(Number(event.target.value)); });
$('#pricing-guests').addEventListener('input', event => {
  const people = validNumber(event.target);
  if (people === null) return;
  changeAttendance(people);
  render({ allocationsChanged: true });
});
$('#pricing-guests-range').addEventListener('input', event => {
  changeAttendance(Number(event.target.value));
  showValidation(); render({ allocationsChanged: true });
});
$('#pricing-budget').addEventListener('input', event => {
  const amount = validNumber(event.target);
  if (amount === null) return;
  cost = Math.round(amount * 100); render();
});
$('#pricing-round-count').addEventListener('change', event => {
  rounds = resizeRounds(rounds, Number(event.target.value));
  rememberAttendanceMix();
  showValidation(); drawRounds(); render();
});
$('#pricing-round-rows').addEventListener('input', event => {
  const input = event.target.closest('input[data-round]');
  if (!input) return;
  const value = validNumber(input);
  if (value === null) return;
  const index = Number(input.dataset.round);
  const field = input.dataset.field;
  const priceField = field.endsWith('Price');
  const total = rounds.reduce((sum, round) => sum + roundPeople(round), 0);
  if (!priceField && total - rounds[index][field] + value > 10000) {
    input.setCustomValidity('Keep the total attendance at 10,000 people or fewer.');
    showValidation('Keep the total attendance at 10,000 people or fewer.'); return;
  }
  rounds[index][field] = priceField ? Math.round(value * 100) : value;
  if (!priceField) rememberAttendanceMix();
  render();
});
$('#pricing-reset').addEventListener('click', () => {
  rounds = starterRounds(); cost = 6500000;
  rememberAttendanceMix();
  $('#pricing-budget').value = 65000;
  $('#pricing-round-count').value = 4;
  $('#pricing-member-share').value = 70;
  showValidation(); drawRounds(); render();
});
drawRounds(); render();
