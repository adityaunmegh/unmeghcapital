const tabs = [...document.querySelectorAll('.deal-tabs [role="tab"]')];
const panels = [...document.querySelectorAll('.deal-form [data-panel]')];
const form = document.getElementById('deal-form');
const message = document.getElementById('deal-message');
let mandate = 'seller';

function selectMandate(next, focus = false) {
  mandate = next;
  tabs.forEach((tab) => {
    const on = tab.dataset.mandate === next;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    if (on && focus) tab.focus();
  });
  panels.forEach((panel) => {
    const on = panel.dataset.panel === next;
    panel.hidden = !on;
    panel.disabled = !on;
  });
  message.textContent = '';
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectMandate(tab.dataset.mandate));
  tab.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    selectMandate(next.dataset.mandate, true);
  });
});

const cinInput = document.getElementById('s-cin');
cinInput?.addEventListener('input', () => { cinInput.value = cinInput.value.toUpperCase().replace(/\s/g, ''); });

const val = (id) => document.getElementById(id).value.trim();
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const phoneOk = (v) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')) || /^\+?\d{8,15}$/.test(v.replace(/[\s-]/g, ''));
const cinOk = (v) => /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(v);

function setError(id, text) {
  const input = document.getElementById(id);
  const error = document.getElementById(`e-${id}`);
  if (error) error.textContent = text;
  if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
  return !text;
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const p = mandate === 'seller' ? 's' : 'b';
  const checks = [
    setError(`${p}-name`, val(`${p}-name`) ? '' : 'Please enter your name.'),
    setError(`${p}-phone`, phoneOk(val(`${p}-phone`)) ? '' : 'Please enter a valid contact number.'),
    setError(`${p}-email`, emailOk(val(`${p}-email`)) ? '' : 'Please enter a valid email.'),
  ];
  if (mandate === 'seller') {
    checks.push(setError('s-company', val('s-company') ? '' : 'Please enter the company name.'));
    checks.push(setError('s-cin', cinOk(val('s-cin')) ? '' : 'Please enter a valid 21-character CIN, e.g. U12345MH2020PTC123456.'));
  } else {
    checks.push(setError('b-sector', val('b-sector') ? '' : 'Please enter the activity sector.'));
    checks.push(setError('b-capital', val('b-capital') ? '' : 'Please enter the share capital.'));
    const age = val('b-age');
    checks.push(setError('b-age', age !== '' && Number(age) >= 0 ? '' : 'Please enter the age of the company.'));
  }
  const consent = document.getElementById('d-consent').checked;
  document.getElementById('e-d-consent').textContent = consent ? '' : 'Please tick the box to agree before submitting.';
  checks.push(consent);

  if (checks.some((ok) => !ok)) {
    message.textContent = '';
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  const role = mandate === 'seller' ? 'sell-side' : 'buy-side';
  message.textContent = `Thank you, ${val(`${p}-name`)}. Your ${role} enquiry is ready. This page does not send messages yet. Please email connect@unmeghcapital.com or call +91 84110 27000 and our team will respond.`;
});
