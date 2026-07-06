/* ===================================================
   Müller-Brockmann Grid Systems — Shared JS
   With Interface Details (11 categories)
   =================================================== */

(function () {
  'use strict';

  /* ===================================================
     1. ACCESSIBILITY — Keyboard, focus, screen readers
     =================================================== */

  /* Skip link (already in HTML) */

  /* Trap focus in modals */
  function trapFocus(element) {
    var focusableElements = element.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    var firstElement = focusableElements[0];
    var lastElement = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    });
  }

  /* ===================================================
     2. TYPOGRAPHY — Auto-convert, pluralize, brand names
     =================================================== */

  /* Auto-convert character sequences */
  function autoConvert(input) {
    var conversions = [
      [/->/g, '\u2192'],
      [/--/g, '\u2014'],
      [/\.\.\./g, '\u2026'],
      [/\(c\)/gi, '\u00A9'],
      [/\(r\)/gi, '\u00AE'],
      [/\(tm\)/gi, '\u2122']
    ];
    conversions.forEach(function (c) {
      input.value = input.value.replace(c[0], c[1]);
    });
  }

  /* Pluralize helper */
  function pluralize(count, singular, plural) {
    return count === 1 ? singular : (plural || singular + 's');
  }

  /* ===================================================
     3. SCROLL — Scroll top button, edge fades, anchoring
     =================================================== */

  var scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Smooth scroll for anchor links */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===================================================
     4. MOTION — Reveal on scroll, stagger, animations
     =================================================== */

  /* Intersection Observer for reveal animations */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.band, .feature-card, .detail-rule').forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      revealObserver.observe(el);
    });
  }

  /* ===================================================
     5. BUTTON & CONTROL — Click guards, loading states
     =================================================== */

  /* Guard against duplicate clicks */
  document.querySelectorAll('.btn[data-action]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (btn.classList.contains('btn-loading')) {
        e.preventDefault();
        return;
      }
      btn.classList.add('btn-loading');
      btn.setAttribute('aria-busy', 'true');

      /* Simulate action completion */
      setTimeout(function () {
        btn.classList.remove('btn-loading');
        btn.removeAttribute('aria-busy');
      }, 2000);
    });
  });

  /* Shake disabled buttons on click */
  document.querySelectorAll('.btn[disabled]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.add('clicked');
      setTimeout(function () {
        btn.classList.remove('clicked');
      }, 400);
    });
  });

  /* ===================================================
     6. FORM — Labels, paste, counters, IME, auto-convert
     =================================================== */

  /* Paste from clipboard */
  document.querySelectorAll('.form-paste-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = btn.parentElement.querySelector('.form-input');
      if (navigator.clipboard && input) {
        navigator.clipboard.readText().then(function (text) {
          input.value = text;
          input.dispatchEvent(new Event('input'));
        });
      }
    });
  });

  /* Live character counter */
  document.querySelectorAll('[data-maxlength]').forEach(function (input) {
    var max = parseInt(input.getAttribute('data-maxlength'), 10);
    var counter = input.parentElement.querySelector('.form-counter');
    if (!counter) {
      counter = document.createElement('div');
      counter.className = 'form-counter';
      input.parentElement.appendChild(counter);
    }

    function updateCounter() {
      var len = input.value.length;
      counter.textContent = len + ' / ' + max;
      counter.classList.remove('near-limit', 'at-limit');
      if (len >= max) counter.classList.add('at-limit');
      else if (len >= max * 0.9) counter.classList.add('near-limit');
    }

    input.addEventListener('input', function () {
      updateCounter();
      if (input.dataset.autoConvert !== 'false') {
        autoConvert(input);
      }
    });
    updateCounter();
  });

  /* Respect CJK composition */
  document.querySelectorAll('input, textarea').forEach(function (input) {
    var composing = false;
    input.addEventListener('compositionstart', function () { composing = true; });
    input.addEventListener('compositionend', function () { composing = false; });
    input._isComposing = function () { return composing; };
  });

  /* ===================================================
     7. LAYOUT — Optical alignment test
     =================================================== */

  /* Blur-test optical alignment */
  document.querySelectorAll('.optical-test').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      el.style.filter = 'blur(2px)';
      setTimeout(function () {
        el.style.filter = '';
      }, 500);
    });
  });

  /* ===================================================
     8. BROWSER & PLATFORM — Theme color, URL state
     =================================================== */

  /* Sync theme-color with page background */
  var metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', getComputedStyle(document.body).backgroundColor);
  }

  /* Serialize UI state into URL */
  function updateURL(key, value) {
    var params = new URLSearchParams(window.location.search);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    history.replaceState(null, '', '?' + params.toString());
  }

  /* ===================================================
     9. CONTENT INTELLIGENCE — Auto-detect, smart defaults
     =================================================== */

  /* Make detected data actionable */
  document.querySelectorAll('[data-phone]').forEach(function (el) {
    el.addEventListener('click', function () {
      var phone = el.getAttribute('data-phone');
      window.location.href = 'tel:' + phone;
    });
  });

  document.querySelectorAll('[data-email]').forEach(function (el) {
    el.addEventListener('click', function () {
      var email = el.getAttribute('data-email');
      window.location.href = 'mailto:' + email;
    });
  });

  /* Inline unit conversion */
  document.querySelectorAll('[data-celsius]').forEach(function (el) {
    var celsius = parseFloat(el.getAttribute('data-celsius'));
    var fahrenheit = Math.round(celsius * 9 / 5 + 32);
    var conversion = document.createElement('span');
    conversion.className = 'unit-conversion';
    conversion.textContent = '(' + fahrenheit + '\u00B0F)';
    el.appendChild(conversion);
  });

  /* Human-readable IDs */
  function generateReadableID(prefix) {
    return prefix + '-' + Math.floor(Math.random() * 900 + 100);
  }

  /* Title sync on edit */
  document.querySelectorAll('[data-sync-title]').forEach(function (input) {
    input.addEventListener('input', function () {
      document.title = input.value || 'Müller-Brockmann Grid Systems';
    });
  });

  /* Tab reset on re-tap */
  var activeTab = null;
  document.querySelectorAll('[data-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      if (tab === activeTab) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        activeTab = tab;
      }
    });
  });

  /* ===================================================
     10. FEEDBACK & STATUS — Toasts, loading, collapse
     =================================================== */

  /* Toast notification system */
  var toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  window.showToast = function (message, type) {
    type = type || 'success';
    var toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3000);
  };

  /* Collapse panels */
  document.querySelectorAll('.collapse-panel__header').forEach(function (header) {
    header.addEventListener('click', function () {
      var panel = header.parentElement;
      panel.classList.toggle('open');
      var isOpen = panel.classList.contains('open');
      header.setAttribute('aria-expanded', isOpen);
    });
  });

  /* ===================================================
     11. EASTER EGG & DELIGHT — Konami, surprises
     =================================================== */

  /* Konami code */
  var konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
  var konamiIndex = 0;

  document.addEventListener('keydown', function (e) {
    if (e.keyCode === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        document.body.classList.add('konami-active');
        showToast('Konami code activated!', 'success');
        konamiIndex = 0;
        setTimeout(function () {
          document.body.classList.remove('konami-active');
        }, 5000);
      }
    } else {
      konamiIndex = 0;
    }
  });

  /* ===================================================
     GRID OVERLAY TOGGLE
     =================================================== */

  var btn = document.getElementById('gridToggle');
  var hamburger = document.querySelector('.nav__hamburger');
  var mobileMenu = document.querySelector('.nav__mobile');

  function setGrid(on) {
    document.body.classList.toggle('grid-on', on);
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var l = btn.querySelector('.lbl');
      if (l) l.textContent = on ? 'Hide grid' : 'Show grid';
    }
  }

  if (btn) {
    btn.addEventListener('click', function () {
      setGrid(!document.body.classList.contains('grid-on'));
    });
  }

  /* Grid toggle for mobile */
  var gridToggleMobile = document.getElementById('gridToggleMobile');
  if (gridToggleMobile) {
    gridToggleMobile.addEventListener('click', function () {
      setGrid(!document.body.classList.contains('grid-on'));
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches('input, textarea')) {
      setGrid(!document.body.classList.contains('grid-on'));
    }
  });

  /* ===================================================
     MOBILE MENU
     =================================================== */

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ===================================================
     OVERLAY COLUMN GUIDES
     =================================================== */

  document.querySelectorAll('.guides .cols').forEach(function (h) {
    var n = getComputedStyle(document.documentElement).getPropertyValue('--cols').trim() || '12';
    for (var i = 1; i <= parseInt(n, 10); i++) {
      var c = document.createElement('div');
      c.className = 'col';
      var s = document.createElement('span');
      s.textContent = i;
      c.appendChild(s);
      h.appendChild(c);
    }
  });

  /* ===================================================
     OPTICAL ALIGNMENT
     =================================================== */

  var cvs = document.createElement('canvas');
  var ctx = cvs.getContext('2d');
  var sel = '.masthead, .numeral, .shead h2, .h2b';

  function align() {
    document.querySelectorAll(sel).forEach(function (el) {
      el.style.marginLeft = '0px';
      var cs = getComputedStyle(el);
      var ch = (el.textContent || '').trim().charAt(0);
      if (!ch) return;
      if (cs.textTransform === 'uppercase') ch = ch.toUpperCase();
      ctx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      ctx.textAlign = 'left';
      var abl = ctx.measureText(ch).actualBoundingBoxLeft;
      if (isFinite(abl)) el.style.marginLeft = abl.toFixed(2) + 'px';
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(align);
  }
  align();

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(align, 120);
  });

  /* ===================================================
     ACTIVE NAV LINK
     =================================================== */

  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });

  /* ===================================================
     KEYBOARD SHORTCUTS
     =================================================== */

  document.addEventListener('keydown', function (e) {
    if (e.target.matches('input, textarea, [contenteditable]')) return;

    /* / to open search */
    if (e.key === '/') {
      e.preventDefault();
      var searchInput = document.querySelector('[type="search"], .search-input');
      if (searchInput) searchInput.focus();
    }

    /* Esc to close modals */
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach(function (modal) {
        modal.classList.remove('open');
      });
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    }
  });

  /* ===================================================
     COPY EMAIL ON CLICK
     =================================================== */

  document.querySelectorAll('.email-link').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var email = this.getAttribute('href').replace('mailto:', '');
      navigator.clipboard.writeText(email).then(function () {
        var original = el.textContent;
        el.textContent = 'Copied!';
        setTimeout(function () { el.textContent = original; }, 1500);
      });
    });
  });

})();
