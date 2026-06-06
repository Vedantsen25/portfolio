// ===============================
//  VEDANT SEN PORTFOLIO - JS
//  "it works on my machine 🤷"
// ===============================

// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when link clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ---- SCROLL REVEAL ----
// Add reveal class to sections
document.querySelectorAll('.section').forEach(section => {
  section.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ---- SKILL BARS ANIMATION ----
const skillBarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.skill-bar');
      bars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        // Small delay so it looks intentional (it wasn't)
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
      });
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
  skillBarObserver.observe(skillsSection);
}

// ---- PROJECT CARDS STAGGER ----
const projectCards = document.querySelectorAll('.project-card');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 100);
    }
  });
}, { threshold: 0.1 });

projectCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  cardObserver.observe(card);
});

// ---- CONTACT FORM ----
function sendMessage() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const response = document.getElementById('form-response');
  const btn = document.getElementById('send-btn');

  // Validate (basic, like my skills)
  if (!name || !email || !message) {
    response.style.color = '#ff6b6b';
    response.textContent = '⚠️ Please fill in all fields. I need to know who you are!';
    return;
  }

  if (!email.includes('@')) {
    response.style.color = '#ff6b6b';
    response.textContent = '📧 That doesn\'t look like an email... are you ok?';
    return;
  }

  // Fake sending (this doesn't actually send, shhh)
  btn.textContent = 'Sending... 🚀';
  btn.disabled = true;

  setTimeout(() => {
    response.style.color = '#4ade80';
    response.textContent = `✅ Thanks ${name}! I'll get back to you... eventually. (I'm a busy student, okay?!)`;
    btn.textContent = 'Message Sent! 🎉';

    // Reset after 3 seconds
    setTimeout(() => {
      btn.textContent = 'Send Message 🚀';
      btn.disabled = false;
      document.getElementById('name').value = '';
      document.getElementById('email').value = '';
      document.getElementById('message').value = '';
    }, 4000);
  }, 1500);
}

// ---- SECRET PROJECT CLICK ----
function nope(event) {
  event.preventDefault();
  const jokes = [
    "🔒 Nice try. This project is classified.",
    "🙅 Access denied. Please try again never.",
    "😂 This button is decorative. Like my social life.",
    "🤫 It's a secret! That means no.",
    "🚫 ERROR 403: You are not Vedant.",
  ];
  const joke = jokes[Math.floor(Math.random() * jokes.length)];
  alert(joke);
  return false;
}

// ---- EASTER EGG (Konami Code) ----
let konamiProgress = 0;
const konamiCode = [
  'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
  'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
  'b','a'
];

document.addEventListener('keydown', (e) => {
  if (e.key === konamiCode[konamiProgress]) {
    konamiProgress++;
    if (konamiProgress === konamiCode.length) {
      konamiProgress = 0;
      alert('🎮 Konami Code Activated!\n\nYou found the easter egg!\nAs a reward, here\'s a fun fact:\nVedant spent 3 hours debugging this feature.\nIt was a missing semicolon.\n\n💛');
    }
  } else {
    konamiProgress = 0;
  }
});

// ---- CONSOLE MESSAGE (for nosy devs like us) ----
console.log('%c👋 Hey there, fellow dev!', 'font-size: 20px; color: #f7c948; font-weight: bold;');
console.log('%cSnooping around the console? I respect that.', 'font-size: 14px; color: #4ade80;');
console.log('%cThis portfolio was hand-crafted with love, chai ☕, and way too many Stack Overflow tabs.', 'font-size: 12px; color: #888;');
console.log('%cIf you find any bugs... they are features. Good day.', 'font-size: 12px; color: #ff6b6b;');

// ---- ACTIVE NAV HIGHLIGHT ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#f7c948';
    }
  });
});

// ---- TITLE EASTER EGG (Tab Switch) ----
const originalTitle = document.title;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.title = '👀 Come back! Don\'t leave me...';
  } else {
    document.title = originalTitle;
  }
});