(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.textContent = open ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    if (menu) { menu.textContent = '☰'; menu.setAttribute('aria-label', 'Open navigation'); }
  }));
  const toggle = document.querySelector('.lang-toggle');
  let hindi = false;
  toggle?.addEventListener('click', () => {
    hindi = !hindi;
    document.body.classList.toggle('hindi', hindi);
    document.documentElement.lang = hindi ? 'hi' : 'en';
    document.querySelectorAll('[data-en][data-hi]').forEach(el => {
      el.innerHTML = hindi ? el.dataset.hi : el.dataset.en;
    });
    toggle.textContent = hindi ? 'English' : 'हिन्दी';
  });
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.querySelector('#volunteer-form');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent('Volunteer interest - Prathmik Shiksha Abhiyan');
    const body = encodeURIComponent(
      'Hello Prathmik Shiksha Abhiyan,\n\nI would like to volunteer.\nName: ' + data.get('name') +
      '\nContact: ' + data.get('contact') + '\nArea of interest: ' + data.get('interest') +
      '\n\nPlease contact me with the next steps.\n'
    );
    window.location.href = 'mailto:hello@prathmikshikshaabhiyan.org?subject=' + subject + '&body=' + body;
  });
})();