// Kynflare homepage interactions: mobile menu, dropdowns, hero slide dots.
document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js');
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // Dropdowns (Products, Support)
  var menus = document.querySelectorAll('.has-menu');
  menus.forEach(function (item) {
    var btn = item.querySelector('.menu-btn');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = !item.classList.contains('open');
      menus.forEach(function (m) { m.classList.remove('open'); m.querySelector('.menu-btn').setAttribute('aria-expanded', 'false'); });
      if (willOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function () {
    menus.forEach(function (m) { m.classList.remove('open'); m.querySelector('.menu-btn').setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menus.forEach(function (m) { m.classList.remove('open'); m.querySelector('.menu-btn').setAttribute('aria-expanded', 'false'); });
  });

  // Hero slide dots (add more hero images to the slides list to rotate them)
  var slides = ['assets/images/hero/hero-touchscreen-mixer-3840.jpg'];
  var heroImg = document.querySelector('.hero-img');
  var dots = document.querySelectorAll('.slider-dots button');
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      dots.forEach(function (d) { d.setAttribute('aria-pressed', 'false'); });
      dot.setAttribute('aria-pressed', 'true');
      if (heroImg && slides[i] && i > 0) { heroImg.removeAttribute('srcset'); heroImg.src = slides[i]; }
    });
  });

  // Film: load the right size, play only while on screen, sound toggle
  var video = document.querySelector('.film-video');
  if (video) {
    var playBtn = document.querySelector('.film-play');
    var soundBtn = document.querySelector('.film-sound');
    var bar = document.querySelector('.film-progress span');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var userPaused = reduceMotion;
    video.src = window.innerWidth < 900 ? video.dataset.srcSmall : video.dataset.srcLarge;

    function setPaused(p) {
      playBtn.classList.toggle('paused', p);
      playBtn.setAttribute('aria-label', p ? 'Play video' : 'Pause video');
    }
    setPaused(true);
    video.addEventListener('play', function () { setPaused(false); });
    video.addEventListener('pause', function () { setPaused(true); });
    video.addEventListener('timeupdate', function () {
      if (bar && video.duration) bar.style.width = (video.currentTime / video.duration * 100) + '%';
    });

    playBtn.addEventListener('click', function () {
      if (video.paused) { userPaused = false; video.play(); } else { userPaused = true; video.pause(); }
    });
    soundBtn.addEventListener('click', function () {
      video.muted = !video.muted;
      soundBtn.setAttribute('aria-pressed', String(!video.muted));
      soundBtn.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
      if (!video.muted && video.paused) { userPaused = false; video.play(); }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !userPaused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
          else if (!en.isIntersecting && !video.paused) { video.pause(); }
        });
      }, { threshold: 0.35 }).observe(video);
    } else if (!userPaused) { video.play(); }
  }

  // Reveal sections as they scroll into view
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  // Forms: open the visitor's email app with the details filled in (no server needed)
  document.querySelectorAll('form[data-mailto]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      var firstBad = null;
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        var wrap = el.closest('.field');
        var bad = !el.checkValidity();
        if (wrap) wrap.classList.toggle('invalid', bad);
        if (bad && !firstBad) firstBad = el;
      });
      if (firstBad) {
        if (note) note.textContent = 'Please fill in the highlighted fields.';
        firstBad.focus();
        return;
      }
      var lines = [];
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (!el.value) return;
        var label = form.querySelector('label[for="' + el.id + '"]');
        var name = label ? label.firstChild.textContent.trim() : (el.name || 'Email');
        lines.push(name + ': ' + el.value);
      });
      var subject = form.dataset.subject || 'Website enquiry';
      var url = 'mailto:' + form.dataset.mailto + '?subject=' + encodeURIComponent('Kynflare: ' + subject) +
        '&body=' + encodeURIComponent(lines.join('\n') + '\n');
      (window.kfOpenMail || function (u) { window.location.href = u; })(url);
      if (note) note.textContent = 'Your email app should now be open with your details. Press Send to finish.';
    });
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.addEventListener('input', function () {
        var wrap = el.closest('.field');
        if (wrap && el.checkValidity()) wrap.classList.remove('invalid');
      });
    });
  });

  // Contact page: pre-fill topic and product from links such as contact.html?topic=launch&product=Blender
  var contactForm = document.getElementById('contact-form');
  if (contactForm && window.URLSearchParams) {
    var params = new URLSearchParams(window.location.search);
    var topics = { launch: 'Product launch updates', accessories: 'Accessories and spare parts', manual: 'User manual', service: 'Warranty or service' };
    var topicSel = document.getElementById('ct-topic');
    if (topicSel && topics[params.get('topic')]) topicSel.value = topics[params.get('topic')];
    var prod = document.getElementById('ct-product');
    if (prod && params.get('product')) prod.value = params.get('product');
    var msg = document.getElementById('ct-message');
    if (msg && params.get('topic') === 'launch' && !msg.value) msg.value = 'Please let me know when this product launches.';
  }

  var yr = document.querySelector('.year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
