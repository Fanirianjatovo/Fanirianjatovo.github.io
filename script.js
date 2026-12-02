const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');

function setTheme(theme) {
  const isDark = theme === 'dark';
  body.dataset.theme = isDark ? 'dark' : 'light';
  themeToggle.textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Activer le thème clair' : 'Activer le thème sombre'
  );
}

setTheme(savedTheme === 'dark' ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const nextTheme = body.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

const currentYear = document.getElementById('current-year');
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = `Prise de contact - ${formData.get('name')}`;
    const message = [
      `Nom : ${formData.get('name')}`,
      `E-mail : ${formData.get('email')}`,
      '',
      formData.get('message')
    ].join('\n');
    const mailto = new URLSearchParams({ subject, body: message });

    window.location.href =
      `mailto:fanirianjatovorandrianekena@gmail.com?${mailto.toString()}`;
  });
}
