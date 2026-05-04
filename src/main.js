/* ── Year stamp ──────────────────────────────────────── */
(function () {
  var el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}());

/* ── Mobile nav ──────────────────────────────────────── */
(function () {
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* Nav scroll shadow */
  var nav = document.getElementById('navbar');
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* Active nav link */
  var sections   = document.querySelectorAll('section[id]');
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  if ('IntersectionObserver' in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* Scroll-reveal */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }
}());

/* ── Contact form (Formspree AJAX) ───────────────────── */
(function () {
  var form      = document.getElementById('contactForm');
  var submitBtn = document.getElementById('submitBtn');
  var success   = document.getElementById('formSuccess');
  var error     = document.getElementById('formError');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Basic client-side validation */
    var name    = form.querySelector('#name').value.trim();
    var email   = form.querySelector('#email').value.trim();
    var message = form.querySelector('#message').value.trim();
    if (!name || !email || !message) {
      error.textContent = 'Please fill in all required fields.';
      error.hidden = false;
      success.hidden = true;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    error.hidden = true;
    success.hidden = true;

    var data = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
    .then(function (res) {
      if (res.ok) {
        success.hidden = false;
        form.reset();
      } else {
        return res.json().then(function (json) {
          throw new Error(json.error || 'Server error');
        });
      }
    })
    .catch(function () {
      error.textContent = 'Something went wrong. Please try again or call us directly.';
      error.hidden = false;
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
    });
  });
}());
