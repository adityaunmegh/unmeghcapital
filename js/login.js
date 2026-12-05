const form = document.getElementById('login-form');
const message = document.getElementById('login-message');
const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const mobile = document.getElementById('l-mobile');
const password = document.getElementById('l-password');
const code = document.getElementById('l-code');
const toggle = document.querySelector('.pw-toggle');

toggle?.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  toggle.textContent = show ? 'Hide' : 'Show';
  toggle.setAttribute('aria-pressed', String(show));
});

const digitsOnly = (input, max) => input?.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, max); });
mobile?.addEventListener('input', () => {
  let digits = mobile.value.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length > 10 && digits.startsWith('0')) digits = digits.slice(1);
  mobile.value = digits.slice(0, 10);
});
digitsOnly(code, 6);

function setError(id, text) {
  const input = document.getElementById(id);
  const error = document.getElementById(`e-${id}`);
  if (error) error.textContent = text;
  if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
  return !text;
}

function showStep(two) {
  step1.hidden = two;
  step2.hidden = !two;
  message.textContent = '';
  (two ? code : mobile).focus();
}

document.getElementById('login-back')?.addEventListener('click', () => {
  code.value = '';
  setError('l-code', '');
  showStep(false);
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!step1.hidden) {
    const ok = [
      setError('l-mobile', /^[6-9]\d{9}$/.test(mobile.value) ? '' : 'Please enter a valid 10-digit mobile number.'),
      setError('l-password', password.value ? '' : 'Please enter your password.'),
    ];
    if (ok.some((v) => !v)) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    showStep(true);
    return;
  }
  if (!setError('l-code', /^\d{6}$/.test(code.value) ? '' : 'Please enter the 6-digit code from Microsoft Authenticator.')) {
    code.focus();
    return;
  }
  message.textContent = 'Staff sign-in is not connected yet, so no details have been checked or sent. Please contact the site administrator.';
});
