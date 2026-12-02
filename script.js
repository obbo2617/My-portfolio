// Navigation Tab Switching
const navButtons = document.querySelectorAll('.nav-btn');
const viewSections = document.querySelectorAll('.view-section');

function switchTab(tabName) {
  navButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  viewSections.forEach((sec) => {
    sec.classList.toggle('active', sec.id === `view-${tabName}`);
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// Profile Photo Live Uploader
const photoUpload = document.getElementById('photo-upload');
const avatarPreview = document.getElementById('avatar-preview');
const avatarFallback = document.getElementById('avatar-fallback');
const miniAvatarPreview = document.getElementById('mini-avatar-preview');

photoUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const imgUrl = event.target.result;
    avatarPreview.src = imgUrl;
    avatarPreview.style.display = 'block';
    avatarFallback.style.display = 'none';

    miniAvatarPreview.src = imgUrl;
    miniAvatarPreview.style.display = 'block';
  };
  reader.readAsDataURL(file);
});

// Sidebar Category Filter
const categorySelect = document.getElementById('category-select');
const dashboardCards = document.querySelectorAll('#dashboard-docs-grid .doc-card');

categorySelect.addEventListener('change', (e) => {
  const selected = e.target.value;
  dashboardCards.forEach((card) => {
    if (selected === 'all' || card.dataset.category === selected) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
});

// Map Pins Hover & Click Interaction
const mapPins = document.querySelectorAll('.map-pin');
const pinTooltip = document.getElementById('pin-tooltip');

mapPins.forEach((pin) => {
  pin.addEventListener('mouseenter', () => {
    pinTooltip.innerHTML = `<strong>${pin.dataset.city}</strong>${pin.dataset.note}`;
    pinTooltip.style.display = 'block';
  });

  pin.addEventListener('mouseleave', () => {
    pinTooltip.style.display = 'none';
  });

  pin.addEventListener('click', () => {
    pinTooltip.innerHTML = `<strong>${pin.dataset.city}</strong>${pin.dataset.note}`;
    pinTooltip.style.display = 'block';
  });
});

// Documentation & Contact Modals
const docDetails = {
  'ai-chat': {
    title: 'Minimal AI Chat — Technical Documentation',
    body: `
      <p><strong>Role:</strong> Solo Full-Stack Developer (Capstone Project)</p>
      <p><strong>Overview:</strong> Designed and deployed a minimal, distraction-free AI conversational web application focused on speed, clean typography, and accessible user interaction.</p>
      <p><strong>Key Features:</strong> Responsive chat interface, structured prompt handling, and continuous deployment via Netlify.</p>
    `,
    url: 'https://splendorous-cannoli-1277c7.netlify.app',
  },
  'eduafrik': {
    title: 'EduAfrik Hub — Technical Documentation',
    body: `
      <p><strong>Role:</strong> Co-Developer & UI Architect (DUNIS AFRICA Team Project)</p>
      <p><strong>Overview:</strong> Built collaboratively with Computer Science classmates to modernize academic administration, student tracking, and course organization.</p>
      <p><strong>Key Features:</strong> Role-based views for students and faculty, clean modular navigation, and collaborative Git version control.</p>
    `,
    url: 'https://eduafrik-hub.lovable.app',
  },
  'glowbook': {
    title: 'GlowBook — Technical Documentation',
    body: `
      <p><strong>Role:</strong> Solo Developer (AI Class Demonstration at DUNIS AFRICA)</p>
      <p><strong>Overview:</strong> A modern appointment booking and client management platform built for beauty salons.</p>
      <p><strong>Key Features:</strong> Service catalog browsing, streamlined appointment scheduling, and responsive deployment on Vercel.</p>
    `,
    url: 'https://glow-book-4xlqzbk0x-obbomohamedhamed-8642s-projects.vercel.app',
  },
  'sen-pro': {
    title: 'Sen-Pro Connect — Technical Documentation',
    body: `
      <p><strong>Role:</strong> Solo Founder & Developer</p>
      <p><strong>Overview:</strong> A peer-to-peer local service marketplace connecting households in Senegal with reliable independent professionals (babysitters, home support, and specialists).</p>
      <p><strong>Key Features:</strong> Clear service discovery, trust-focused provider profiles, and mobile-first user experience.</p>
    `,
    url: 'https://sen-pro-connect.lovable.app',
  },
};

function openDocModal(key) {
  const item = docDetails[key];
  if (!item) return;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-body').innerHTML = item.body;
  document.getElementById('modal-foot').innerHTML = `
    <a class="btn-primary" href="${item.url}" target="_blank" rel="noopener">Open Live Project ↗</a>
  `;
  document.getElementById('info-modal').classList.add('open');
}

function openContactModal() {
  document.getElementById('modal-title').textContent = 'Mohamed Hamed MOHAMED — Contact & Profiles';
  document.getElementById('modal-body').innerHTML = `
    <p><strong>Status:</strong> 2nd-Year Computer Science Student at DUNIS AFRICA (Dakar, Senegal)</p>
    <p><strong>Languages:</strong> French, Arabic, English</p>
    <p><strong>GitHub:</strong> <a href="https://github.com/obbo2617" target="_blank" rel="noopener" style="color:#38e8ff;">github.com/obbo2617</a></p>
    <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/mohamed-hamed-obbo-95849b396" target="_blank" rel="noopener" style="color:#38e8ff;">Mohamed hamed Obbo</a></p>
    <p><strong>Instagram:</strong> <a href="https://www.instagram.com/mohamed_hamed78/" target="_blank" rel="noopener" style="color:#38e8ff;">@mohamed_hamed78</a></p>
    <p><strong>Certification:</strong> Git Certified by GitKraken (ID: <code>Itwrocswxd</code>)</p>
  `;
  document.getElementById('modal-foot').innerHTML = `
    <a class="btn-primary" href="https://github.com/obbo2617" target="_blank" rel="noopener">Visit GitHub ↗</a>
  `;
  document.getElementById('info-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('info-modal').classList.remove('open');
}

function closeModalOnBackdrop(event) {
  if (event.target.id === 'info-modal') closeModal();
}
