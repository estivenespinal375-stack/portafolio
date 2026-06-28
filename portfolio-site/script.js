// ==================== 3D CARD ROTATION ==================== 
const visual = document.querySelector('.hero-visual');
const card = document.querySelector('.glass-card');

if (visual && card) {
  window.addEventListener('pointermove', (event) => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = x * 10;
    const rotateX = -y * 10;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  window.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(8deg) rotateY(-10deg)';
  });
}

// ==================== CURSOR GLOW EFFECT ====================
const cursorGlow = document.querySelector('.cursor-glow');

if (cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = (e.clientX - 200) + 'px';
    cursorGlow.style.top = (e.clientY - 200) + 'px';
  });
}

// ==================== THEME TOGGLE ====================
const themeToggle = document.querySelector('.theme-toggle');
const htmlElement = document.documentElement;

if (themeToggle) {
  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon();

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
  });
}

function updateThemeIcon() {
  if (themeToggle) {
    const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
    themeToggle.innerHTML = currentTheme === 'dark' 
      ? '<i class="fas fa-sun"></i>' 
      : '<i class="fas fa-moon"></i>';
  }
}

// ==================== SMOOTH SCROLL BEHAVIOR ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#home') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.info-card, .project-card, .testimonial-card, .skill-category').forEach((el, index) => {
  el.style.opacity = '0';
  el.style.setProperty('--delay', `${index * 0.1}s`);
  observer.observe(el);
});

// ==================== HIGHLIGHT ANIMATION ====================
const highlights = document.querySelectorAll('.highlights li');
highlights.forEach((li, index) => {
  li.style.animationDelay = `${index * 0.1}s`;
  li.style.animation = 'slideInUp 0.6s ease-out backwards';
});

// ==================== BUTTON RIPPLE EFFECT ====================
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// ==================== ACTIVE NAV LINK ====================
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
  const counters = document.querySelectorAll('.stat-item h4, .stats strong');
  
  const observerCounter = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        
        const target = parseInt(entry.target.textContent) || 0;
        const duration = 1000;
        const increment = target / (duration / 50);
        let current = 0;

        const updateCounter = setInterval(() => {
          current += increment;
          if (current >= target) {
            entry.target.textContent = target + (entry.target.textContent.includes('+') ? '+' : (entry.target.textContent.includes('★') ? '★' : ''));
            clearInterval(updateCounter);
          } else {
            entry.target.textContent = Math.floor(current) + (entry.target.textContent.includes('+') ? '+' : (entry.target.textContent.includes('%') ? '%' : (entry.target.textContent.includes('★') ? '★' : '')));
          }
        }, 50);
      }
    });
  }, observerOptions);

  counters.forEach(counter => observerCounter.observe(counter));
}

animateCounters();

// ==================== PARALLAX EFFECT ====================
const parallaxElements = document.querySelectorAll('[data-depth]');

window.addEventListener('scroll', () => {
  parallaxElements.forEach(element => {
    const depth = parseFloat(element.getAttribute('data-depth'));
    const yPos = window.pageYOffset * depth;
    element.style.transform = `translateY(${yPos}px)`;
  });
});

// ==================== PROJECT CARDS STAGGER ====================
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
  card.style.setProperty('--i', index);
});

// ==================== FORM SUBMISSION (for future use) ====================
const contactForm = document.querySelector('form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Handle form submission
    const formData = new FormData(this);
    console.log('Form submitted:', Object.fromEntries(formData));
    // You can add actual submission logic here
    alert('¡Gracias por tu mensaje! Te contactaré pronto.');
    this.reset();
  });
}

// ==================== KEYBOARD NAVIGATION ====================
document.addEventListener('keydown', (e) => {
  // Add keyboard shortcuts
  if (e.key === 'Escape') {
    // Close any open modals/menus if implemented
  }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
// Lazy load images if any
document.querySelectorAll('img[data-src]').forEach(img => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });
  observer.observe(img);
});

// ==================== SCROLL TO TOP BUTTON ====================
const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopButton.classList.add('scroll-top-btn');
scrollTopButton.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  z-index: 99;
  box-shadow: 0 10px 25px rgba(124, 157, 255, 0.3);
  transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollTopButton.style.display = 'flex';
  } else {
    scrollTopButton.style.display = 'none';
  }
});

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollTopButton.addEventListener('mouseover', () => {
  scrollTopButton.style.transform = 'scale(1.1) translateY(-5px)';
});

scrollTopButton.addEventListener('mouseout', () => {
  scrollTopButton.style.transform = 'scale(1) translateY(0)';
});

// ==================== NOTIFICATION FOR COPY TO CLIPBOARD ====================
document.querySelectorAll('[data-copy]').forEach(element => {
  element.style.cursor = 'pointer';
  element.addEventListener('click', function() {
    const text = this.getAttribute('data-copy');
    navigator.clipboard.writeText(text).then(() => {
      const originalText = this.textContent;
      this.textContent = '¡Copiado!';
      setTimeout(() => {
        this.textContent = originalText;
      }, 2000);
    });
  });
});

// ==================== ACCESSIBILITY: FOCUS VISIBLE ====================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c✨ ¡Bienvenido a mi portafolio! ', 'color: #2dd4bf; font-size: 20px; font-weight: bold;');
console.log('%cDesarrollado con HTML, CSS y JavaScript puro 🚀', 'color: #7c9dff; font-size: 14px;');
console.log('%c© 2024 Estiven Espinal', 'color: #a9b0cb; font-size: 12px;');
