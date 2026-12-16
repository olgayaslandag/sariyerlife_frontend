function initUI() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-navigation');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    document.querySelectorAll('#main-navigation a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }
  document.querySelectorAll('.bookmark').forEach(button => button.addEventListener('click', () => {
    const icon = button.querySelector('i');
    if (!icon) return;
    const saved = button.classList.toggle('saved');
    icon.classList.toggle('fa-regular', !saved);
    icon.classList.toggle('fa-solid', saved);
  }));
  document.querySelectorAll('.slide-arrow').forEach(button => button.addEventListener('click', () => {
    const active = document.querySelector('.slides b');
    const next = button.classList.contains('right') ? active.nextElementSibling || document.querySelector('.slides span') : active.previousElementSibling || document.querySelector('.slides span:last-child');
    active.replaceWith(Object.assign(document.createElement('span'), {textContent: active.textContent}));
    next.replaceWith(Object.assign(document.createElement('b'), {textContent: next.textContent}));
  }));
  document.querySelectorAll('.filters button').forEach(button => button.addEventListener('click', () => {
    const selected = document.querySelector('.filters .selected');
    if (selected) selected.classList.remove('selected');
    button.classList.add('selected');
  }));
  document.querySelectorAll('.video button').forEach(button => button.addEventListener('click', () => {
    const icon = button.querySelector('i');
    if (!icon) return;
    const isPlaying = icon.classList.contains('fa-pause');
    icon.classList.toggle('fa-play', isPlaying);
    icon.classList.toggle('fa-pause', !isPlaying);
  }));
  const newsletter = document.querySelector('#newsletter');
  if (newsletter) {
    newsletter.addEventListener('submit', event => {
      event.preventDefault();
      const icon = event.target.querySelector('button i');
      if (icon) {
        icon.className = 'fa-solid fa-check';
      }
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initUI);
} else {
  initUI();
}
