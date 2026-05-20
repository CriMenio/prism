// ── Hero background video ──
  (function() {
    var section = document.querySelector('.hero-video-section');
    var video = document.getElementById('heroVideo');
    var muteBtn = document.getElementById('hvMuteBtn');
    var pauseBtn = document.getElementById('hvPauseBtn');
    if (!section || !video) return;

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function markPlaying() {
      section.classList.add('is-playing');
    }

    function tryPlay() {
      if (reducedMotion) return;
      var p = video.play();
      if (p && p.then) {
        p.then(markPlaying).catch(function() { /* autoplay blocked or missing file */ });
      }
    }

    video.addEventListener('playing', markPlaying);
    video.addEventListener('loadeddata', tryPlay);
    window.addEventListener('load', tryPlay);

    if (muteBtn) {
      muteBtn.addEventListener('click', function() {
        video.muted = !video.muted;
        muteBtn.textContent = video.muted ? '\u{1F507}' : '\u{1F50A}';
        muteBtn.setAttribute('aria-label', video.muted ? 'Unmute background video' : 'Mute background video');
        muteBtn.title = video.muted ? 'Unmute' : 'Mute';
        if (video.paused) tryPlay();
      });
    }

    if (pauseBtn) {
      pauseBtn.addEventListener('click', function() {
        if (video.paused) {
          tryPlay();
          pauseBtn.innerHTML = '&#10074;&#10074;';
          pauseBtn.setAttribute('aria-label', 'Pause background video');
          pauseBtn.title = 'Pause';
        } else {
          video.pause();
          pauseBtn.innerHTML = '&#9654;';
          pauseBtn.setAttribute('aria-label', 'Play background video');
          pauseBtn.title = 'Play';
        }
      });
    }

    document.addEventListener('visibilitychange', function() {
      if (document.hidden) video.pause();
      else if (!reducedMotion && pauseBtn && pauseBtn.title === 'Pause') tryPlay();
    });
  })();


  // Map pin interactions
  const pins = document.querySelectorAll('.map-pin');
  const tooltip = document.getElementById('mapTooltip');
  const tooltipFlag = document.getElementById('tooltipFlag');
  const tooltipCity = document.getElementById('tooltipCity');
  const tooltipRole = document.getElementById('tooltipRole');
  const mapContainer = document.querySelector('.global-map-container');

  pins.forEach(pin => {
    pin.addEventListener('mouseenter', (e) => {
      tooltipFlag.textContent = pin.dataset.flag;
      tooltipCity.textContent = pin.dataset.city;
      tooltipRole.textContent = pin.dataset.role;
      tooltip.classList.add('visible');
    });
    pin.addEventListener('mousemove', (e) => {
      const rect = mapContainer.getBoundingClientRect();
      let x = e.clientX - rect.left + 12;
      let y = e.clientY - rect.top - 60;
      if (x + 180 > rect.width) x = e.clientX - rect.left - 180;
      tooltip.style.left = x + 'px';
      tooltip.style.top = y + 'px';
    });
    pin.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });
  });


  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.08 });
  reveals.forEach(r => obs.observe(r));

  // Filter tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  filterTabs.forEach(t => {
    t.addEventListener('click', () => {
      filterTabs.forEach(x => x.classList.remove('active'));
      t.classList.add('active');
    });
  });