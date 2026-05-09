/* ============================================================
   NAV — Hamburger toggle & mobile overlay logic
   ============================================================ */
(() => {
  const toggle  = document.getElementById('nav-toggle');
  const overlay = document.getElementById('mobile-overlay');
  const links   = overlay.querySelectorAll('.mobile-link');

  function openMenu() {
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Toggle on hamburger click
  toggle.addEventListener('click', () => {
    const isOpen = overlay.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close when a mobile link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => closeMenu());
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeMenu();
    }
  });

  // Observe skill bars for scroll animation
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetPercent = fill.getAttribute('data-percent');
        fill.style.width = targetPercent + '%';
        observer.unobserve(fill);
      }
    });
  }, observerOptions);
  
  skillFills.forEach(fill => {
    skillObserver.observe(fill);
  });

  // Observe timeline items for fade-left animation
  const fadeLeftItems = document.querySelectorAll('.fade-left');
  const fadeLeftObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeLeftItems.forEach(item => {
    fadeLeftObserver.observe(item);
  });

  // Observe items for scroll-fade-up animation
  const fadeUpItems = document.querySelectorAll('.scroll-fade-up');
  const fadeUpObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeUpItems.forEach(item => {
    fadeUpObserver.observe(item);
  });

  // --- CUSTOM CURSOR ---
  const cursor = document.getElementById('cursor');
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  const interactables = document.querySelectorAll('a, button, .term-input, .contact-card, .edu-card, .ai-card, .skill-card');
  interactables.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });

  // --- ACTIVE NAV HIGHLIGHTING ---
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) {
        a.classList.add('active');
      }
    });
  });

  // --- LOADER SEQUENCE ---
  const loader = document.getElementById('loader');
  const line1 = document.getElementById('loader-line-1');
  const line2 = document.getElementById('loader-line-2');
  const line3 = document.getElementById('loader-line-3');
  const progressContainer = document.querySelector('.loader-progress');
  const progressBar = document.getElementById('loader-bar');

  function typeText(element, text, speed, callback) {
    let i = 0;
    element.innerHTML = '';
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else if (callback) {
        callback();
      }
    }
    type();
  }

  // Loader animation sequence
  setTimeout(() => {
    typeText(line1, 'INITIALIZING AI ENGINE...', 30, () => {
      setTimeout(() => {
        typeText(line2, 'LOADING KETAN.EXE...', 30, () => {
          progressContainer.classList.add('visible');
          let progress = 0;
          const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
              progress = 100;
              clearInterval(interval);
              progressBar.style.width = progress + '%';
              
              setTimeout(() => {
                typeText(line3, 'PORTFOLIO READY ✓', 20, () => {
                  setTimeout(() => {
                    loader.classList.add('hidden');
                    document.body.classList.add('loaded'); // Triggers hero animations
                  }, 400);
                });
              }, 200);
            } else {
              progressBar.style.width = progress + '%';
            }
          }, 50);
        });
      }, 200);
    });
  }, 300);
})();
