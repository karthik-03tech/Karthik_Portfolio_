// year
document.getElementById('year').textContent = new Date().getFullYear();

// nav scroll state
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  toTop.classList.toggle('show', window.scrollY > 600);
});
toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const iconMenu = navToggle.querySelector('.icon-menu');
const iconClose = navToggle.querySelector('.icon-close');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  if (isOpen) {
    iconMenu.style.display = 'none';
    iconClose.style.display = 'inline-block';
    iconClose.style.transform = 'rotate(90deg)';
  } else {
    iconMenu.style.display = 'inline-block';
    iconClose.style.display = 'none';
    iconClose.style.transform = 'rotate(0deg)';
  }
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  iconMenu.style.display = 'inline-block';
  iconClose.style.display = 'none';
}));
iconClose.style.transition = 'transform 0.3s ease';

// typed role effect
const roles = ["Software Engineer", "AI Enthusiast", "IoT Developer", "Problem Solver"];
const typedEl = document.getElementById('typedRole');
let rIdx = 0, cIdx = 0, deleting = false;
function typeLoop(){
  const word = roles[rIdx];
  if(!deleting){
    cIdx++;
    typedEl.textContent = word.slice(0, cIdx);
    if(cIdx === word.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
  } else {
    cIdx--;
    typedEl.textContent = word.slice(0, cIdx);
    if(cIdx === 0){ deleting = false; rIdx = (rIdx+1) % roles.length; }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

// focus word rotation
const focusWords = ["Generative AI","AI Agents","RAG","System Design","DSA in Java"];
let fIdx = 0;
setInterval(() => {
  fIdx = (fIdx+1) % focusWords.length;
  const el = document.getElementById('focusWord');
  el.style.opacity = 0;
  setTimeout(() => { el.textContent = focusWords[fIdx]; el.style.opacity = 1; }, 250);
}, 2600);
document.getElementById('focusWord').style.transition = 'opacity .25s ease';

// tech marquee
const techs = [
  {n:"Java", i:"coffee"}, {n:"Python", i:"terminal"},
  {n:"React", i:"atom"}, {n:"JavaScript", i:"code-2"},
  {n:"Firebase", i:"flame"}, {n:"HTML5", i:"code"},
  {n:"CSS3", i:"brush"}, {n:"Git", i:"git-branch"},
  {n:"GitHub", i:"github"}, {n:"Generative AI", i:"brain"},
  {n:"AI Agents", i:"bot"}, {n:"RAG", i:"network"},
  {n:"IoT", i:"cpu"}, {n:"VS Code", i:"laptop"},
];
const marquee = document.getElementById('marquee');
const buildPills = () => techs.map(t => `<div class="tech-pill"><i data-lucide="${t.i}"></i>${t.n}</div>`).join('');
marquee.innerHTML = buildPills() + buildPills();
lucide.createIcons();

// scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:0.12});
revealEls.forEach(el => io.observe(el));

// contact form -> mailto
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const subject = document.getElementById('cfSubject').value.trim();
  const message = document.getElementById('cfMessage').value.trim();
  const body = `${message}\n\n—\nFrom: ${name} (${email})`;
  const mailto = `mailto:karthikv3443@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

// Form progress checklist (Goal-Gradient effect)
const cfName = document.getElementById('cfName');
const cfEmail = document.getElementById('cfEmail');
const cfSubject = document.getElementById('cfSubject');
const cfMessage = document.getElementById('cfMessage');

const chkName = document.getElementById('chkName');
const chkEmail = document.getElementById('chkEmail');
const chkSubject = document.getElementById('chkSubject');
const chkMessage = document.getElementById('chkMessage');
const formProgress = document.getElementById('formProgress');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function updateProgress() {
  let points = 0;
  const totalPoints = 4;
  
  const hasName = cfName.value.trim().length > 0;
  if (hasName) {
    points++;
    chkName.classList.add('done');
  } else {
    chkName.classList.remove('done');
  }
  
  const hasEmail = validateEmail(cfEmail.value.trim());
  if (hasEmail) {
    points++;
    chkEmail.classList.add('done');
  } else {
    chkEmail.classList.remove('done');
  }
  
  const hasSubject = cfSubject.value.trim().length > 0;
  if (hasSubject) {
    points++;
    chkSubject.classList.add('done');
  } else {
    chkSubject.classList.remove('done');
  }
  
  const hasMessage = cfMessage.value.trim().length > 9;
  if (hasMessage) {
    points++;
    chkMessage.classList.add('done');
  } else {
    chkMessage.classList.remove('done');
  }
  
  const percentage = (points / totalPoints) * 100;
  formProgress.style.width = percentage + '%';
  
  if (percentage === 100) {
    formProgress.style.background = 'linear-gradient(90deg, #10B981, #059669)';
  } else {
    formProgress.style.background = 'linear-gradient(90deg, var(--primary), var(--secondary))';
  }
}

if (cfName && cfEmail && cfSubject && cfMessage) {
  [cfName, cfEmail, cfSubject, cfMessage].forEach(el => {
    el.addEventListener('input', updateProgress);
    el.addEventListener('blur', updateProgress);
  });
  updateProgress(); // initialize
}

// ---- GitHub live stats ----
const GH_USER = "karthik-03tech";
async function loadGitHub(){
  const ghUserEl = document.getElementById('ghUser');
  const ghStatsEl = document.getElementById('ghStats');
  const ghReposEl = document.getElementById('ghRepos');
  try{
    const userRes = await fetch(`https://api.github.com/users/${GH_USER}`);
    if(!userRes.ok) throw new Error('user fetch failed');
    const user = await userRes.json();

    ghUserEl.innerHTML = `
      <img src="${user.avatar_url}" alt="${user.login}">
      <div><h4>${user.name || user.login}</h4><span>@${user.login}</span></div>
    `;

    const reposRes = await fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=updated`);
    const repos = reposRes.ok ? await reposRes.json() : [];
    const totalStars = Array.isArray(repos) ? repos.reduce((s,r)=>s+(r.stargazers_count||0),0) : 0;
    const langsSet = new Set((Array.isArray(repos)?repos:[]).map(r=>r.language).filter(Boolean));

    ghStatsEl.innerHTML = `
      <div class="gh-stat"><div class="num">${user.public_repos ?? '—'}</div><div class="lbl">Public Repos</div></div>
      <div class="gh-stat"><div class="num">${user.followers ?? '—'}</div><div class="lbl">Followers</div></div>
      <div class="gh-stat"><div class="num">${totalStars}</div><div class="lbl">Total Stars</div></div>
      <div class="gh-stat"><div class="num">${langsSet.size}</div><div class="lbl">Languages Used</div></div>
    `;

    if(Array.isArray(repos) && repos.length){
      const top = repos
        .sort((a,b) => (b.stargazers_count - a.stargazers_count) || (new Date(b.updated_at) - new Date(a.updated_at)))
        .slice(0,4);
      ghReposEl.innerHTML = top.map(r => `
        <a class="gh-repo" href="${r.html_url}" target="_blank" rel="noopener">
          <h5><i data-lucide="folder-git"></i> ${r.name}</h5>
          <p>${r.description ? r.description.replace(/</g,'&lt;') : 'No description provided.'}</p>
          <div class="meta">
            ${r.language ? `<span><span class="lang-dot"></span>${r.language}</span>` : ''}
            <span><i data-lucide="star"></i> ${r.stargazers_count}</span>
            <span><i data-lucide="git-fork"></i> ${r.forks_count}</span>
          </div>
        </a>
      `).join('');
    } else {
      ghReposEl.innerHTML = `<div class="gh-loading">No public repositories found yet.</div>`;
    }
    // Re-render lucide icons inside github container
    lucide.createIcons();
  } catch(err){
    ghUserEl.innerHTML = `<div class="gh-loading">Couldn't load live GitHub data right now — <a href="https://github.com/${GH_USER}" target="_blank" style="color:var(--secondary);">view profile directly →</a></div>`;
    ghStatsEl.innerHTML = '';
    ghReposEl.innerHTML = '';
  }
}
loadGitHub();
