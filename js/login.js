const form = document.getElementById('login-form');
const message = document.getElementById('login-message');
const steps = ['step-1', 'step-2', 'fp-1', 'fp-2', 'fp-3'].map((id) => document.getElementById(id));
const $ = (id) => document.getElementById(id);
const mobile = $('l-mobile');
const password = $('l-password');
const code = $('l-code');
const fpMobile = $('fp-mobile');
const fpOtp = $('fp-otp');
const fpNew = $('fp-new');
const fpConfirm = $('fp-confirm');
let current = 'step-1';

const firstField = { 'step-1': mobile, 'step-2': code, 'fp-1': fpMobile, 'fp-2': fpOtp, 'fp-3': fpNew };

function show(id, note = '') {
  current = id;
  steps.forEach((step) => { step.hidden = step.id !== id; });
  message.textContent = note;
  firstField[id]?.focus();
}

document.querySelectorAll('.pw-toggle').forEach((toggle) => toggle.addEventListener('click', () => {
  const input = $(toggle.getAttribute('aria-controls'));
  const reveal = input.type === 'password';
  input.type = reveal ? 'text' : 'password';
  toggle.textContent = reveal ? 'Hide' : 'Show';
  toggle.setAttribute('aria-pressed', String(reveal));
}));

const cleanMobile = (input) => input?.addEventListener('input', () => {
  let digits = input.value.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith('0')) digits = digits.slice(1);
  input.value = digits.slice(0, 10);
});
const digitsOnly = (input, max) => input?.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, max); });
cleanMobile(mobile);
cleanMobile(fpMobile);
digitsOnly(code, 6);
digitsOnly(fpOtp, 6);

const mobileOk = (v) => /^[6-9]\d{9}$/.test(v);
function setError(id, text) {
  const input = $(id);
  const error = $(`e-${id}`);
  if (error) error.textContent = text;
  if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
  return !text;
}
function failed(results) {
  if (results.every(Boolean)) return false;
  form.querySelector(`#${current} [aria-invalid="true"]`)?.focus();
  return true;
}

$('forgot-link')?.addEventListener('click', () => {
  fpMobile.value = mobile.value;
  show('fp-1');
});
document.querySelectorAll('[data-back]').forEach((button) => button.addEventListener('click', () => {
  show(button.dataset.back);
}));
$('login-back')?.addEventListener('click', () => {
  code.value = '';
  setError('l-code', '');
  show('step-1');
});
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (current === 'step-1') {
    if (failed([
      setError('l-mobile', mobileOk(mobile.value) ? '' : 'Please enter a valid 10-digit mobile number.'),
      setError('l-password', password.value ? '' : 'Please enter your password.'),
    ])) return;
    show('step-2');
  } else if (current === 'step-2') {
    if (failed([setError('l-code', /^\d{6}$/.test(code.value) ? '' : 'Please enter the 6-digit code from Microsoft Authenticator.')])) return;
    message.textContent = 'Staff sign-in is not connected yet, so no details have been checked or sent. Please contact the site administrator.';
  } else if (current === 'fp-1') {
    if (failed([setError('fp-mobile', mobileOk(fpMobile.value) ? '' : 'Please enter your registered 10-digit mobile number.')])) return;
    $('fp-sent-to').textContent = `+91 ${fpMobile.value.slice(0, 5)} ${fpMobile.value.slice(5)}`;
    fpOtp.value = '';
    setError('fp-otp', '');
    show('fp-2');
  } else if (current === 'fp-2') {
    if (failed([setError('fp-otp', /^\d{6}$/.test(fpOtp.value) ? '' : 'Please enter the 6-digit code from Microsoft Authenticator.')])) return;
    fpNew.value = '';
    fpConfirm.value = '';
    show('fp-3');
  } else if (current === 'fp-3') {
    const strong = fpNew.value.length >= 8 && /[A-Za-z]/.test(fpNew.value) && /\d/.test(fpNew.value);
    if (failed([
      setError('fp-new', strong ? '' : 'Use at least 8 characters, including a letter and a number.'),
      setError('fp-confirm', fpConfirm.value && fpConfirm.value === fpNew.value ? '' : 'Passwords do not match.'),
    ])) return;
    message.textContent = 'Password reset is not connected yet, so your password has not been changed. Please contact the site administrator.';
  }
});
