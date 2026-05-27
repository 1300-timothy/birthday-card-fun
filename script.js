(function () {
  const isMobile = window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window;
  const message = `Happy Birthday! 🎉
Wishing you endless happiness, success, laughter, and beautiful memories today and always. Thank you for being such an amazing person. May all your dreams come true and may this year be your best one yet! ❤️`;

  const rand = (min, max) => Math.random() * (max - min) + min;

  // Reduce effects on mobile for performance
  const sparkleCount = isMobile ? 30 : 70;
  const particleCount = isMobile ? 16 : 35;
  const heartCount = isMobile ? 10 : 18;
  const balloonCount = isMobile ? 14 : 24;
  const confettiCount = isMobile ? 60 : 140;

  // Sparkles
  const sparkleLayer = document.getElementById('sparkles');
  for (let i = 0; i < sparkleCount; i++) {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.style.left = rand(0, 100) + '%';
    s.style.top = rand(0, 100) + '%';
    s.style.animationDuration = rand(1.8, 4.5) + 's';
    s.style.animationDelay = rand(0, 4) + 's';
    s.style.transform = `scale(${rand(0.5, 1.4)})`;
    sparkleLayer.appendChild(s);
  }

  // Floating particles
  const particleLayer = document.getElementById('particles');
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = rand(0, 100) + '%';
    p.style.animationDuration = rand(9, 18) + 's';
    p.style.animationDelay = rand(0, 12) + 's';
    p.style.setProperty('--drift', rand(-80, 80) + 'px');
    p.style.width = p.style.height = rand(4, 9) + 'px';
    particleLayer.appendChild(p);
  }

  // Background hearts
  const heartLayer = document.getElementById('hearts');
  for (let i = 0; i < heartCount; i++) {
    const h = document.createElement('div');
    h.className = 'bg-heart';
    h.textContent = '❤';
    h.style.left = rand(0, 100) + '%';
    h.style.fontSize = rand(14, 28) + 'px';
    h.style.animationDuration = rand(10, 20) + 's';
    h.style.animationDelay = rand(0, 15) + 's';
    heartLayer.appendChild(h);
  }

  // Envelope opening
  const envelope = document.getElementById('envelope');
  const openBtn = document.getElementById('open-btn');
  const card = document.getElementById('message-card');
  const closeBtn = document.getElementById('close-btn');
  const typed = document.getElementById('typed');
  const music = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-btn');

  let opened = false;
  let musicOn = false;

  function tryPlayMusic() {
    if (!musicOn) {
      music.volume = 0.5;
      music.play().then(() => { musicOn = true; musicBtn.textContent = '♫'; }).catch(() => {});
    }
  }

  musicBtn.addEventListener('click', () => {
    if (musicOn) {
      music.pause(); musicOn = false; musicBtn.textContent = '♪';
    } else {
      tryPlayMusic();
    }
  });

  function typeMessage() {
    let i = 0;
    typed.textContent = '';
    const tick = () => {
      if (i <= message.length) {
        typed.textContent = message.slice(0, i);
        i++;
        setTimeout(tick, message[i - 1] === '\n' ? 250 : rand(22, 55));
      }
    };
    tick();
  }

  function spawnBalloons() {
    const layer = document.getElementById('balloons');
    const colors = ['#ff5e9b', '#ffb84d', '#7b4dff', '#4dd2ff', '#ff4d4d', '#ffd84d', '#a4ff4d'];
    for (let i = 0; i < balloonCount; i++) {
      const b = document.createElement('div');
      b.className = 'balloon';
      const c = colors[Math.floor(Math.random() * colors.length)];
      b.style.background = `radial-gradient(circle at 30% 30%, #fff8, ${c} 55%, ${c})`;
      b.style.color = c;
      b.style.left = rand(2, 96) + '%';
      b.style.width = rand(36, 56) + 'px';
      b.style.height = (parseFloat(b.style.width) * 1.25) + 'px';
      b.style.animationDuration = rand(7, 12) + 's';
      b.style.animationDelay = rand(0, 2.5) + 's';
      b.style.setProperty('--sway', rand(-90, 90) + 'px');
      b.style.setProperty('--rot', rand(-15, 15) + 'deg');
      layer.appendChild(b);
      setTimeout(() => b.remove(), 14000);
    }
  }

  function spawnConfetti() {
    const layer = document.getElementById('confetti');
    const colors = ['#ff5e9b', '#ffd84d', '#7b4dff', '#4dd2ff', '#ff8ab8', '#a4ff4d', '#fff'];
    for (let i = 0; i < confettiCount; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = rand(0, 100) + '%';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.width = rand(6, 12) + 'px';
      c.style.height = rand(8, 16) + 'px';
      c.style.animationDuration = rand(3.5, 6.5) + 's';
      c.style.animationDelay = rand(0, 1.5) + 's';
      c.style.setProperty('--spin', rand(360, 1440) + 'deg');
      c.style.transform = `rotate(${rand(0, 360)}deg)`;
      c.style.borderRadius = Math.random() > 0.6 ? '50%' : '2px';
      layer.appendChild(c);
      setTimeout(() => c.remove(), 8000);
    }
  }

  function open() {
    if (opened) return;
    opened = true;
    envelope.classList.add('open');
    openBtn.classList.add('hidden');
    tryPlayMusic();
    spawnConfetti();
    spawnBalloons();
    setTimeout(() => {
      card.classList.add('show');
      typeMessage();
    }, 1100);
  }

  envelope.addEventListener('click', open);
  openBtn.addEventListener('click', open);

  closeBtn.addEventListener('click', () => {
    card.classList.remove('show');
  });
})();