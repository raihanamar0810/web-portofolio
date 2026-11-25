// ================================
// DARK / LIGHT MODE TOGGLE
// ================================

const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('.theme-icon');
const body = document.body;

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  body.classList.add('light-mode');
  themeIcon.textContent = '☀️';
}

themeToggleBtn.addEventListener('click', () => {
  body.classList.toggle('light-mode');

  const isLightMode = body.classList.contains('light-mode');

  themeIcon.textContent = isLightMode ? '☀️' : '🌙';

  localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});


// ================================
// TYPING EFFECT DI HERO SECTION
// ================================

const typingTextEl = document.getElementById('typing-text');


const phrases = [
  'Front-End Developer',
  'Web Developer in Progress',
  'Laravel & Front-End Developer',
  'Building Responsive Websites'
];

let phraseIndex = 0;   
let charIndex = 0;     
let isDeleting = false; 

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingTextEl.textContent = currentPhrase.substring(0, charIndex);

  let typingSpeed = isDeleting ? 40 : 80; 

  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 400;
  }

  setTimeout(typeEffect, typingSpeed);
}

typeEffect(); // jalankan pertama kali


// ================================
// NAVBAR: BACKGROUND SAAT SCROLL
// ================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ================================
// ACTIVE LINK HIGHLIGHT (Intersection Observer)
// ================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('[data-nav-link]');

const observerOptions = {
  rootMargin: '-40% 0px -50% 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const activeId = entry.target.getAttribute('id');
    const matchingLink = document.querySelector(`[data-nav-link][href="#${activeId}"]`);
    if (!matchingLink) return;

    if (entry.isIntersecting) {
      
      navLinks.forEach((link) => link.classList.remove('active-link'));
      matchingLink.classList.add('active-link');
    } else {
      matchingLink.classList.remove('active-link');
    }
  });
}, observerOptions);

sections.forEach((section) => sectionObserver.observe(section));


// ================================
// SCROLL REVEAL ANIMATION
// ================================

const revealTargets = document.querySelectorAll(
  '.about-grid > *, .section-eyebrow, .section-title, .contact-intro, .skill-card, .project-card, .contact-card'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach((el) => revealObserver.observe(el));


// ================================
// FORMULIR KONTAK (via Formspree)
// ================================

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mnpaovaw';

const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('form-submit-btn');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = 'Mengirim...';
  formStatus.textContent = '';
  formStatus.className = 'form-status';

  const formData = new FormData(contactForm);

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formStatus.textContent = 'Pesan berhasil dikirim! Terima kasih sudah menghubungi saya.';
      formStatus.classList.add('success');
      contactForm.reset();
    } else {
      throw new Error('Gagal mengirim pesan');
    }
  } catch (error) {
    formStatus.textContent = 'Maaf, terjadi kesalahan. Coba lagi atau hubungi lewat WhatsApp/email.';
    formStatus.classList.add('error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Kirim Pesan';
  }
});


// ================================
// TILT EFFECT + GLOW CURSOR (Skill & Project Card)
// ================================

// Cek preferensi user: kalau mereka minta animasi diminimalkan di
// pengaturan browser/OS, kita skip efek ini sepenuhnya
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const tiltCards = document.querySelectorAll('.skill-card, .project-card');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();

      // Posisi kursor RELATIF terhadap card (0,0 = pojok kiri atas card)
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Ubah posisi kursor jadi persentase (0% - 100%) -> dipakai buat
      // posisi titik pusat glow radial-gradient di CSS
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      card.style.setProperty('--mx', `${percentX}%`);
      card.style.setProperty('--my', `${percentY}%`);

      // Hitung sudut kemiringan: makin jauh kursor dari titik tengah card,
      // makin miring. Dibatasi maksimal 6 derajat biar tidak berlebihan.
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 6;
      const rotateX = -((y - centerY) / centerY) * 6;

      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      // Reset transform saat kursor keluar dari card, biar balik lagi
      // ke posisi normal dengan transisi halus (dari CSS transition)
      card.style.transform = '';
    });
  });
}