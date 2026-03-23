// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Mark active link by URL (basic fallback)
(function markActive() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// Resume preview
const form = document.getElementById('resume-form');
const preview = document.getElementById('preview');
if (form && preview) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const skills = (data.skills || '')
      .split(',').map(s => s.trim()).filter(Boolean)
      .map(s => `<span class="chip">${escapeHtml(s)}</span>`).join(' ');

    preview.innerHTML = `
      <div class="resume">
        <h2 style="margin:0 0 .3rem">${escapeHtml(data.name || '')}</h2>
        <p class="muted" style="margin:.1rem 0 .8rem">
          ${escapeHtml(data.email || '')}${data.phone ? ' • ' + escapeHtml(data.phone) : ''}<br>
          ${escapeHtml(data.links || '')}
        </p>
        ${wrap('Summary', data.summary)}
        ${skills ? `<h3>Skills</h3><div class="chips">${skills}</div>` : ''}
        ${wrap('Experience', data.experience)}
        ${wrap('Education', data.education)}
      </div>
    `;
  });

  const dl = document.getElementById('downloadPdf');
  if (dl) dl.addEventListener('click', () => window.print());
}

function wrap(title, content){
  if(!content) return '';
  return `<h3>${title}</h3><p>${nl2br(escapeHtml(content))}</p>`;
}
function nl2br(s){ return s.replace(/\n/g,'<br>'); }
function escapeHtml(s){
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Simple recommender
const matchForm = document.getElementById('match-form');
const matchesEl = document.getElementById('matches');
const ROLES = [
  { title: 'Java Backend Engineer', skills: ['Java','Spring','Spring Boot','REST','SQL','Docker'] },
  { title: 'Full Stack Developer', skills: ['JavaScript','React','Node','HTML','CSS','REST'] },
  { title: 'Data Analyst', skills: ['Excel','SQL','Python','Pandas','Visualization','Statistics'] },
  { title: 'QA Automation Engineer', skills: ['Java','Selenium','JUnit','CI/CD','Git'] },
  { title: 'Cloud/DevOps Engineer', skills: ['Linux','Docker','Kubernetes','AWS','Terraform','Git'] },
];
if (matchForm && matchesEl) {
  matchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = document.getElementById('userSkills').value || '';
    const user = raw.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    const scored = ROLES.map(r => {
      const hit = r.skills.filter(s => user.includes(s.toLowerCase()));
      const score = Math.round((hit.length / r.skills.length) * 100);
      return { ...r, hit, score };
    }).sort((a,b) => b.score - a.score);

    matchesEl.innerHTML = scored.map(r => `
      <article class="card">
        <h3>${r.title}</h3>
        <p><strong>${r.score}% match</strong></p>
        <p class="muted small">Matched: ${r.hit.join(', ') || '—'}</p>
      </article>
    `).join('');
  });
}

// Contact demo
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const status = document.getElementById('contact-status');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Thanks! Your message has been recorded (demo).';
  });
}
