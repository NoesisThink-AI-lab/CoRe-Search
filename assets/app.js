// Independent Tab Groups (Results Tabs + Case Study Tabs)
document.querySelectorAll('.tabs').forEach((tabGroup) => {
  const buttons = tabGroup.querySelectorAll('.tab-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      const container = tabGroup.parentElement;
      buttons.forEach((b) => b.classList.remove('active'));
      container.querySelectorAll(':scope > .tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });
});

// One-click BibTeX Copy
const copyBtn = document.getElementById('copy-bib');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const bib = document.getElementById('bibtex-code').innerText;
    try {
      await navigator.clipboard.writeText(bib);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = bib;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    copyBtn.textContent = 'Copied!';
    setTimeout(() => (copyBtn.textContent = 'Copy BibTeX'), 1800);
  });
}

// Click-to-Zoom Lightbox for All Figures
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
if (lightbox && lightboxImg) {
  document.querySelectorAll('.figure-card img, .case-panel-card img').forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
}

// Highlight active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-32% 0px -58% 0px' }
);
sections.forEach((sec) => observer.observe(sec));
