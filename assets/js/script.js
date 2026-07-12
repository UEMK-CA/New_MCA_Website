// ==============================
// Department of Computer Applications — shared behaviour
// ==============================

document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  /* Highlight current page in nav */
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === here || (here === '' && href === 'index.html')) a.classList.add('active');
  });

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* Back to top button */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 480);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* Homepage terminal type-in effect */
  const termOut = document.querySelector('[data-terminal-output]');
  if (termOut) {
    const lines = [
      { p: 'guest@dca:~$ ', t: 'whoami', out: 'A student, researcher, or visitor exploring the department.' },
      { p: 'guest@dca:~$ ', t: 'cat mission.txt', out: 'Producing industry-ready, ethical computing professionals.' },
      { p: 'guest@dca:~$ ', t: './explore --section=programs', out: 'Loading MCA · BCA curriculum, faculty, and research tracks…' }
    ];
    let li = 0;
    function typeLine() {
      if (li >= lines.length) return;
      const { p, t, out } = lines[li];
      const row = document.createElement('div');
      const promptSpan = document.createElement('span');
      promptSpan.className = 'muted';
      promptSpan.textContent = p;
      const typed = document.createElement('span');
      row.appendChild(promptSpan);
      row.appendChild(typed);
      termOut.appendChild(row);
      let ci = 0;
      const typer = setInterval(() => {
        typed.textContent += t[ci];
        ci++;
        if (ci >= t.length) {
          clearInterval(typer);
          const outRow = document.createElement('div');
          outRow.className = 'out';
          outRow.style.margin = '4px 0 14px';
          outRow.textContent = out;
          termOut.appendChild(outRow);
          li++;
          setTimeout(typeLine, 450);
        }
      }, 32);
    }
    typeLine();
  }

  /* Simple gallery lightbox (uses placeholder tiles) */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      item.style.transform = item.style.transform ? '' : 'scale(0.97)';
    });
  });

  /* Contact form (demo only — no backend wired up) */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.querySelector('#form-note');
      if (note) {
        note.textContent = 'Thanks — this is a demo form, so nothing was actually sent. Wire it up to Formspree, EmailJS, or a backend to go live.';
        note.style.display = 'block';
      }
      form.reset();
    });
  }
});
