document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', isOpen);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
// Profile links set to the user's actual profiles.
const links = { linkedin: 'https://linkedin.com/in/rithikamurugan2005', github: 'https://github.com/Rithika-1008' };
document.querySelectorAll('[data-link]').forEach(a => {
  const key = a.dataset.link;
  a.href = links[key];
  if (links[key].startsWith('YOUR_')) {
    a.addEventListener('click', e => { e.preventDefault(); alert('Edit script.js and add your ' + key + ' profile URL first.'); });
  } else {
    a.target = '_blank'; a.rel = 'noopener noreferrer';
  }
});
