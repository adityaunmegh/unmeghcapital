const form = document.getElementById('login-form');
const message = document.getElementById('login-message');
const password = document.getElementById('l-password');
const toggle = document.querySelector('.pw-toggle');

toggle?.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  toggle.textContent = show ? 'Hide' : 'Show';
  toggle.setAttribute('aria-pressed', String(show));
});

function setError(id, text) {
  const input = document.getElementById(id);
  const error = document.getElementById(`e-${id}`);
  if (error) error.textContent = text;
  if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
  return !text;
}

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('l-email').value.trim();
  const ok = [
    setError('l-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email.'),
    setError('l-password', password.value ? '' : 'Please enter your password.'),
  ];
  if (ok.some((v) => !v)) {
    message.textContent = '';
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  message.textContent = 'Online client login is not available yet. Please email connect@unmeghcapital.com or call +91 84110 27000 and our team will help you.';
});
