// =========================================================
// Shaik Nazeer Portfolio — Interactive Motion & Effects
// =========================================================

// 1. Exclusive Running Hero Name Animation ("SHAIK NAZEER")
const nameTarget = document.getElementById('running-name-text');
const fullName = 'SHAIK NAZEER';
let charIdx = fullName.length;
let isDeleting = false;

function runNameLoop() {
  if (!isDeleting) {
    charIdx++;
    nameTarget.textContent = fullName.slice(0, charIdx);
    if (charIdx === fullName.length) {
      isDeleting = true;
      setTimeout(runNameLoop, 2600);
      return;
    }
    setTimeout(runNameLoop, 110);
  } else {
    charIdx--;
    nameTarget.textContent = fullName.slice(0, Math.max(1, charIdx));
    if (charIdx <= 1) {
      isDeleting = false;
      setTimeout(runNameLoop, 350);
      return;
    }
    setTimeout(runNameLoop, 65);
  }
}
setTimeout(() => {
  isDeleting = true;
  runNameLoop();
}, 2400);

// 2. Profile Photo Fallback & Upload Handler
const fallbackPhotos = [
  '1000472692_5.png',
  '1000472692_5_2.png',
  '1000472692_4.png',
  '1000472692_3.png',
  '1000472692_2.png',
  '1000472692.png'
];
let fallbackStep = 0;

function handlePhotoFallback(img) {
  fallbackStep++;
  if (fallbackStep < fallbackPhotos.length) {
    img.src = fallbackPhotos[fallbackStep];
  } else {
    img.onerror = null;
    img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#180B0E"/>
        <circle cx="150" cy="115" r="52" fill="#EA281B"/>
        <path d="M60 270 C60 205, 240 205, 240 270" fill="#EA281B"/>
        <text x="150" y="290" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">SHAIK NAZEER</text>
      </svg>`
    );
  }
}

// Load previously uploaded photo from localStorage if present
window.addEventListener('DOMContentLoaded', () => {
  const savedPhoto = localStorage.getItem('shaik_nazeer_portrait');
  if (savedPhoto) {
    document.getElementById('profile-photo').src = savedPhoto;
  }
});

function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const imgEl = document.getElementById('profile-photo');
    imgEl.src = e.target.result;
    try {
      localStorage.setItem('shaik_nazeer_portrait', e.target.result);
    } catch (err) {
      // Ignore storage quota warnings for large images
    }
    triggerPortraitSpin();
    showToast('Profile picture updated!');
  };
  reader.readAsDataURL(file);
}

function triggerPortraitSpin() {
  const card = document.getElementById('portrait-card');
  card.classList.remove('spin-boost');
  void card.offsetWidth;
  card.classList.add('spin-boost');
  setTimeout(() => card.classList.remove('spin-boost'), 650);
}

// 3. Global Tap / Click Shockwaves, Sparks & Button Ripples
document.addEventListener('pointerdown', (e) => {
  const x = e.clientX;
  const y = e.clientY;

  // Outer crimson shockwave
  const wave = document.createElement('div');
  wave.className = 'tap-shockwave';
  wave.style.left = x + 'px';
  wave.style.top = y + 'px';
  document.body.appendChild(wave);
  setTimeout(() => wave.remove(), 700);

  // Inner white shockwave
  const waveInner = document.createElement('div');
  waveInner.className = 'tap-shockwave-inner';
  waveInner.style.left = x + 'px';
  waveInner.style.top = y + 'px';
  document.body.appendChild(waveInner);
  setTimeout(() => waveInner.remove(), 600);

  // Particle sparks
  const colors = ['#EA281B', '#FFFFFF', '#FF6B5B'];
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('div');
    spark.className = 'tap-spark';
    const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.4);
    const dist = 35 + Math.random() * 45;
    spark.style.left = x + 'px';
    spark.style.top = y + 'px';
    spark.style.backgroundColor = colors[i % colors.length];
    spark.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    spark.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 650);
  }

  // Button internal liquid ripple
  const btn = e.target.closest('.ripple-btn');
  if (btn) {
    const rect = btn.getBoundingClientRect();
    const circle = document.createElement('span');
    const diameter = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = (e.clientX - rect.left - diameter / 2) + 'px';
    circle.style.top = (e.clientY - rect.top - diameter / 2) + 'px';
    circle.className = 'btn-ripple-circle';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  }
});

// 4. Project-Specific Interactive Animations
// Project 1: Traffic Signal Cycler
const signals = [
  { active: 'red', label: 'CLASS: RED_STOP [99.4%]' },
  { active: 'yellow', label: 'CLASS: YELLOW_CAUTION [98.7%]' },
  { active: 'green', label: 'CLASS: GREEN_GO [99.6%]' }
];
let sigIndex = 0;
function cycleTrafficSignal() {
  sigIndex = (sigIndex + 1) % signals.length;
  const current = signals[sigIndex];
  document.getElementById('sig-red').className = current.active === 'red'
    ? 'h-6 w-6 rounded-full bg-red-500 shadow-[0_0_16px_#ef4444] transition-all'
    : 'h-6 w-6 rounded-full bg-red-500/25 transition-all';
  document.getElementById('sig-yellow').className = current.active === 'yellow'
    ? 'h-6 w-6 rounded-full bg-yellow-400 shadow-[0_0_16px_#facc15] transition-all'
    : 'h-6 w-6 rounded-full bg-yellow-500/25 transition-all';
  document.getElementById('sig-green').className = current.active === 'green'
    ? 'h-6 w-6 rounded-full bg-emerald-400 shadow-[0_0_16px_#34d399] transition-all'
    : 'h-6 w-6 rounded-full bg-emerald-500/25 transition-all';
  document.getElementById('sig-label').textContent = current.label;
}
setInterval(cycleTrafficSignal, 3200);

// Project 2: Recipe Recommendation Switcher
const recipes = [
  'Matched: Spicy Paneer Bowl (15 mins)',
  'Matched: Hyderabadi Veg Biryani (30 mins)',
  'Matched: High-Protein Egg Masala (12 mins)',
  'Matched: Avocado & Chickpea Salad (10 mins)'
];
let recipeIndex = 0;
function triggerRecipeMatch() {
  recipeIndex = (recipeIndex + 1) % recipes.length;
  document.getElementById('recipe-dish').textContent = recipes[recipeIndex];
}

// Project 3: BeatBox Track Switcher
const tracks = [
  'Now Playing: Midnight Synthwave',
  'Now Playing: Crimson Bassline 2.0',
  'Now Playing: Lo-Fi Coding Beats',
  'Now Playing: Neon Pulse Audio'
];
let trackIndex = 0;
function toggleBeatboxTrack() {
  trackIndex = (trackIndex + 1) % tracks.length;
  document.getElementById('beatbox-track').textContent = tracks[trackIndex];
}

// Project 4: Hangman Python Terminal Stepper
const hangmanStages = [
  'P Y T _ O N',
  'P Y T H O N',
  'F L U _ T E R',
  'F L U T T E R',
  'O P E N _ V',
  'O P E N C V'
];
let hangIndex = 0;
function stepHangmanWord() {
  hangIndex = (hangIndex + 1) % hangmanStages.length;
  document.getElementById('hangman-slots').textContent = hangmanStages[hangIndex];
}
setInterval(stepHangmanWord, 2800);

// 5. Project Category Filter
function filterProjects(category, btnEl) {
  document.querySelectorAll('.project-filter-btn').forEach(btn => {
    btn.className = 'project-filter-btn rounded-full border border-white/15 bg-burgundy px-4 py-2 text-xs font-bold uppercase tracking-wider text-warmGray hover:text-white';
  });
  btnEl.className = 'project-filter-btn rounded-full bg-crimson px-4 py-2 text-xs font-bold uppercase tracking-wider text-white';

  document.querySelectorAll('.project-card').forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// 6. Modals (Project Architecture, Certificate Verification & Full Resume Preview)
const modal = document.getElementById('info-modal');
function openProjectModal(title, stack, desc, repoUrl) {
  document.getElementById('modal-badge').textContent = 'Project Architecture';
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-subtitle').textContent = 'Tech Stack: ' + stack;
  document.getElementById('modal-body').innerHTML = `<p>${desc}</p>`;
  document.getElementById('modal-actions').innerHTML = `
    <a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="ripple-btn inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white">
      <i class="fa-brands fa-github"></i> Open GitHub Repository
    </a>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function openCertModal(title, issuer, details) {
  document.getElementById('modal-badge').textContent = 'Verified Credential';
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-subtitle').textContent = 'Issued by ' + issuer + ' • Status: Active';
  document.getElementById('modal-body').innerHTML = `<p>${details}</p>`;
  document.getElementById('modal-actions').innerHTML = `
    <button onclick="closeModal()" class="rounded-full bg-crimson px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white">Done</button>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function openResumePreviewModal() {
  document.getElementById('modal-badge').textContent = 'ATS 1-Page Resume Preview';
  document.getElementById('modal-title').textContent = 'SHAIK NAZEER';
  document.getElementById('modal-subtitle').textContent = 'Software Associate | Python & AI/ML Developer • Ponnur, AP';
  document.getElementById('modal-body').innerHTML = `
    <div class="space-y-3 rounded-2xl border border-white/10 bg-obsidian p-4 text-xs sm:text-sm">
      <p><strong class="text-white">Contact:</strong> +91 7780363569 | nazeershaik1510@gmail.com | github.com/shaik77803</p>
      <p><strong class="text-white">Education:</strong> B.Tech CSE (AI & ML), RV Institute of Technology (77%) • Intermediate M.P.C (60%) • SSC 10th (100%)</p>
      <p><strong class="text-white">Internships:</strong> Python Intern at CodeAlpha (Certified + LOR) • Web Technology Intern at APSCHE</p>
      <p><strong class="text-white">Projects:</strong> Traffic Signal Recognition System • Recipe Recommendation App (Flutter) • BeatBox Music Web Platform • Hangman Python Game</p>
      <p><strong class="text-white">Certifications:</strong> Google Cloud Vertex AI Skill Badge • Wadhwani Ignite India (42h) • APSSDC Python • Infosys Springboard HTML5 & CSS3</p>
    </div>
  `;
  document.getElementById('modal-actions').innerHTML = `
    <a href="Shaik_Nazeer_Resume.pdf" download="Shaik_Nazeer_Resume.pdf" onclick="handleResumeDownload(event)" class="ripple-btn inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white">
      <i class="fa-solid fa-file-arrow-down"></i> Download PDF File
    </a>
  `;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// 7. Resume Download Helper & Clipboard / Form Actions
function handleResumeDownload(e) {
  showToast('Downloading Shaik_Nazeer_Resume.pdf...');
}

function copyText(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(message);
  }).catch(() => {
    showToast(text);
  });
}

function sendRecruiterMessage(e) {
  e.preventDefault();
  const name = document.getElementById('msg-name').value.trim();
  const email = document.getElementById('msg-email').value.trim();
  const body = document.getElementById('msg-body').value.trim();
  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${body}`);
  window.location.href = `mailto:nazeershaik1510@gmail.com?subject=${subject}&body=${mailBody}`;
  showToast('Opening your email client to send message!');
  e.target.reset();
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3200);
}

// 8. Mobile Nav Toggle & Scroll Reveal
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal-section').forEach(sec => observer.observe(sec));

// 9. Automatic 60fps Crimson & White Neural Network + Rotating Polyhedron Canvas
const canvas = document.getElementById('ambient-canvas');
const ctx = canvas.getContext('2d');
let width, height, particles = [];
let angle3D = 0;
let flashAlpha = 0;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.min(55, Math.floor((width * height) / 22000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.65,
    vy: (Math.random() - 0.5) * 0.65,
    r: Math.random() * 2 + 1,
    crimson: Math.random() > 0.35
  }));
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawAmbientFrame() {
  ctx.clearRect(0, 0, width, height);

  // Subtle periodic sky flash
  if (Math.random() < 0.0025 && flashAlpha <= 0.01) {
    flashAlpha = 0.09;
  }
  if (flashAlpha > 0) {
    ctx.fillStyle = `rgba(234, 40, 27, ${flashAlpha})`;
    ctx.fillRect(0, 0, width, height);
    flashAlpha *= 0.9;
  }

  // Rotating geometric wireframe accent in top-right background
  angle3D += 0.006;
  const cx = width * 0.82;
  const cy = height * 0.28;
  const rad = Math.min(width, height) * 0.18;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle3D);
  ctx.strokeStyle = 'rgba(234, 40, 27, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-rad / 2, -rad / 2, rad, rad);
  ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.strokeRect(-rad / 2, -rad / 2, rad, rad);
  ctx.restore();

  // Update & connect neural particles
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.crimson ? 'rgba(234, 40, 27, 0.65)' : 'rgba(255, 255, 255, 0.35)';
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 135) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(234, 40, 27, ${0.18 * (1 - dist / 135)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawAmbientFrame);
}
drawAmbientFrame();
