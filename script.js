/**
 * Comic Scrapbook Birthday Website — Interactive Script
 * Features:
 * 1. Top Scroll Progress Ribbon with Animated Bobi Mascot Runner
 * 2. Left & Right Flanking Photo Streams (Revealed on Scroll)
 * 3. Parallax Ambient Doodles & Side Polaroids on Scroll
 * 4. IntersectionObserver Scroll Reveal Animations (tactile paper & stamp physics)
 * 5. Zero-dependency Canvas Confetti Cannon (with celebratory bursts)
 * 6. Interactive Birthday Cake Candle (blow out / reignite with sounds & visual smoke)
 * 7. Photo Slot Upload / Drag-and-Drop Image Swapper (client-side preview for ALL frames)
 * 8. Quick Customization Drawer (live updates to name, date, message)
 * 9. Secret Envelope Toggle
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. SCROLL PROGRESS TRACKER & CAPYBARA RUNNER
  // =========================================================================
  const scrollProgressFill = document.getElementById('scrollProgressFill');
  const trackerSpeech = document.getElementById('trackerSpeech');
  const trackerMascotHead = document.getElementById('trackerMascotHead');

  function getMilestoneText(pct) {
    if (pct < 15) return 'Start ✨';
    if (pct < 32) return 'Letter 💌';
    if (pct < 50) return 'July 19 🗓️';
    if (pct < 75) return 'Top 10 ⭐';
    if (pct < 92) return 'Photos 📸';
    return 'Cake! 🎂';
  }

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgressFill) {
      scrollProgressFill.style.width = `${progress}%`;
    }
    if (trackerSpeech) {
      trackerSpeech.textContent = getMilestoneText(progress);
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();


  // =========================================================================
  // 2. PARALLAX AMBIENT DOODLES & SIDE POLAROIDS
  // =========================================================================
  const ambientDoodles = document.querySelectorAll('.ambient-doodle');
  const sidePolaroids = document.querySelectorAll('.side-polaroid');
  let ticking = false;

  function onScrollParallax() {
    const scrollY = window.scrollY;

    // Ambient floating background stickers
    ambientDoodles.forEach(doodle => {
      const speed = parseFloat(doodle.getAttribute('data-speed')) || 0.1;
      const yOffset = scrollY * speed;
      doodle.style.transform = `translate3d(0, ${yOffset}px, 0)`;
    });

    // Side polaroid gentle floating drift (on desktop screens)
    if (window.innerWidth > 1080) {
      sidePolaroids.forEach(polaroid => {
        if (polaroid.classList.contains('is-visible')) {
          const speed = parseFloat(polaroid.style.getPropertyValue('--parallax-speed')) || 0.05;
          const yOffset = (scrollY - polaroid.offsetTop) * speed;
          const tilt = polaroid.style.getPropertyValue('--side-tilt') || '0deg';
          polaroid.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) rotate(${tilt})`;
        }
      });
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(onScrollParallax);
      ticking = true;
    }
  }, { passive: true });


  // =========================================================================
  // 3. TACTILE SCROLL REVEAL (IntersectionObserver for Cards & Side Streams)
  // =========================================================================
  const revealItems = document.querySelectorAll('.reveal-item, .side-reveal-left, .side-reveal-right');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }


  // =========================================================================
  // 4. ZERO-DEPENDENCY CONFETTI ENGINE
  // =========================================================================
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let confettiParticles = [];
  let isConfettiRunning = false;
  let confettiAnimId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const confettiColors = ['#E05A47', '#FFF6D6', '#8FA8C8', '#FFA596', '#FFD166', '#06D6A0', '#118AB2'];

  class Particle {
    constructor(x, y) {
      this.x = x || Math.random() * canvas.width;
      this.y = y || Math.random() * (canvas.height * 0.2);
      this.size = Math.random() * 8 + 6;
      this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      this.speedX = (Math.random() - 0.5) * 8;
      this.speedY = Math.random() * 5 + 3;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 8;
      this.opacity = 1;
      this.decay = Math.random() * 0.008 + 0.005;
      this.shape = Math.random() > 0.3 ? 'rect' : 'circle';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.speedX *= 0.99;
      this.rotation += this.rotationSpeed;
      this.opacity -= this.decay;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.opacity);
      ctx.fillStyle = this.color;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);

      if (this.shape === 'rect') {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function triggerConfettiBurst(originX, originY, count = 75) {
    const x = originX !== undefined ? originX : canvas.width / 2;
    const y = originY !== undefined ? originY : canvas.height * 0.3;

    for (let i = 0; i < count; i++) {
      confettiParticles.push(new Particle(x, y));
    }

    if (!isConfettiRunning) {
      isConfettiRunning = true;
      runConfettiLoop();
    }
  }

  function runConfettiLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.update();
      p.draw();

      if (p.opacity <= 0 || p.y > canvas.height) {
        confettiParticles.splice(i, 1);
      }
    }

    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(runConfettiLoop);
    } else {
      isConfettiRunning = false;
      cancelAnimationFrame(confettiAnimId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  const confettiPopperBtn = document.getElementById('confettiPopperBtn');
  if (confettiPopperBtn) {
    confettiPopperBtn.addEventListener('click', (e) => {
      const rect = confettiPopperBtn.getBoundingClientRect();
      triggerConfettiBurst(rect.left + rect.width / 2, rect.bottom + 10, 80);
      playGentleChime(520, 0.15);
    });
  }

  setTimeout(() => {
    triggerConfettiBurst(canvas.width / 2, canvas.height * 0.25, 60);
  }, 600);


  // =========================================================================
  // 5. SYNTHETIC AUDIO CHIMES (Pure Web Audio API — No external MP3 needed!)
  // =========================================================================
  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playGentleChime(freq = 523.25, duration = 0.2) {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (err) {
      // Audio autoplay policy fallback
    }
  }


  // =========================================================================
  // 6. INTERACTIVE BIRTHDAY CAKE CANDLE
  // =========================================================================
  const interactiveCake = document.getElementById('interactiveCake');
  const candleFlame = document.getElementById('candleFlame');
  const candleSmoke = document.getElementById('candleSmoke');
  const flameInstruction = document.getElementById('flameInstruction');
  let isCandleLit = true;

  if (interactiveCake && candleFlame) {
    interactiveCake.addEventListener('click', (e) => {
      const rect = interactiveCake.getBoundingClientRect();

      if (isCandleLit) {
        candleFlame.style.display = 'none';
        candleSmoke.style.display = 'block';
        isCandleLit = false;
        flameInstruction.innerHTML = '🎉 Wish made! Click cake to re-light flame! ✨';
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + 20, 100);
        playGentleChime(659.25, 0.3);
      } else {
        candleFlame.style.display = 'block';
        candleSmoke.style.display = 'none';
        isCandleLit = true;
        flameInstruction.innerHTML = '✨ Make a wish & tap to blow candle! ✨';
        playGentleChime(440, 0.15);
      }
    });
  }


  // =========================================================================
  // 7. CLICK-TO-UPLOAD PHOTO SWAPPER (Works for Main & Side Stream Polaroids!)
  // =========================================================================
  const photoSlots = document.querySelectorAll('[data-photo-id]');

  photoSlots.forEach(slot => {
    const fileInput = slot.querySelector('.hidden-file-input');

    slot.addEventListener('click', (e) => {
      if (e.target !== fileInput && fileInput) {
        fileInput.click();
      }
    });

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (loadEvent) => {
            applyUploadedImage(slot, loadEvent.target.result);
          };
          reader.readAsDataURL(file);
        }
      });
    }

    slot.addEventListener('dragover', (e) => {
      e.preventDefault();
      slot.classList.add('drag-active');
    });

    slot.addEventListener('dragleave', () => {
      slot.classList.remove('drag-active');
    });

    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      slot.classList.remove('drag-active');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (loadEvent) => {
          applyUploadedImage(slot, loadEvent.target.result);
        };
        reader.readAsDataURL(file);
      }
    });
  });

  function applyUploadedImage(container, dataUrl) {
    let preview = container.querySelector('.photo-img-preview');
    if (!preview) {
      preview = document.createElement('img');
      preview.className = 'photo-img-preview';
      preview.alt = 'Uploaded Scrapbook Memory';
      container.appendChild(preview);
    }
    preview.src = dataUrl;

    const innerContent = container.querySelector('.photo-inner-content, .slot-placeholder');
    if (innerContent) {
      innerContent.style.opacity = '0';
      innerContent.style.pointerEvents = 'none';
    }

    playGentleChime(587.33, 0.15);
  }


  // =========================================================================
  // 8. SECRET ENVELOPE / NEXT MEMORY CARD TOGGLE
  // =========================================================================
  const toggleEnvelopeBtn = document.getElementById('toggleEnvelopeBtn');
  const secretEnvelopeCard = document.getElementById('secretEnvelopeCard');

  if (toggleEnvelopeBtn && secretEnvelopeCard) {
    toggleEnvelopeBtn.addEventListener('click', () => {
      const isExpanded = toggleEnvelopeBtn.getAttribute('aria-expanded') === 'true';
      toggleEnvelopeBtn.setAttribute('aria-expanded', !isExpanded);

      if (isExpanded) {
        secretEnvelopeCard.hidden = true;
        toggleEnvelopeBtn.querySelector('.envelope-text').textContent = 'Open Secret P.S. Note';
        toggleEnvelopeBtn.querySelector('.envelope-arrow').textContent = '▼';
      } else {
        secretEnvelopeCard.hidden = false;
        toggleEnvelopeBtn.querySelector('.envelope-text').textContent = 'Fold Secret P.S. Note';
        toggleEnvelopeBtn.querySelector('.envelope-arrow').textContent = '▲';
        playGentleChime(523.25, 0.2);
      }
    });
  }


  // =========================================================================
  // 9. QUICK CUSTOMIZER MODAL
  // =========================================================================
  const quickEditBtn = document.getElementById('quickEditBtn');
  const customizerModal = document.getElementById('customizerModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const quickCustomForm = document.getElementById('quickCustomForm');
  const resetCustomBtn = document.getElementById('resetCustomBtn');

  function openModal() {
    customizerModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    customizerModal.hidden = true;
    document.body.style.overflow = '';
  }

  if (quickEditBtn) quickEditBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !customizerModal.hidden) {
      closeModal();
    }
  });

  if (quickCustomForm) {
    quickCustomForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const newName = document.getElementById('inputName').value.trim() || 'Alex';
      const newMonth = document.getElementById('inputMonth').value.trim() || 'JULY';
      const newDay = document.getElementById('inputDay').value.trim() || '19';
      const newYear = document.getElementById('inputYear').value.trim() || '2026';
      const newSender = document.getElementById('inputSender').value.trim() || 'Always in your corner, Sam ♡';

      document.querySelectorAll('[data-custom="recipient-name"]').forEach(el => {
        el.textContent = newName;
      });

      const monthEl = document.querySelector('[data-custom="date-month"]');
      const dayEl = document.querySelector('[data-custom="date-day"]');
      const yearEl = document.querySelector('[data-custom="date-year"]');
      const dateTagEl = document.querySelector('[data-custom="recipient-date-tag"]');

      if (monthEl) monthEl.textContent = newMonth.toUpperCase();
      if (dayEl) dayEl.textContent = newDay;
      if (yearEl) yearEl.textContent = newYear;
      if (dateTagEl) dateTagEl.textContent = `${newMonth} ${newDay} edition`;

      const senderEl = document.querySelector('[data-custom="sender-name"]');
      if (senderEl) senderEl.textContent = newSender;

      closeModal();
      triggerConfettiBurst(canvas.width / 2, canvas.height * 0.4, 70);
      playGentleChime(659.25, 0.25);
    });
  }

  if (resetCustomBtn) {
    resetCustomBtn.addEventListener('click', () => {
      document.getElementById('inputName').value = 'Alex';
      document.getElementById('inputMonth').value = 'JULY';
      document.getElementById('inputDay').value = '19';
      document.getElementById('inputYear').value = '2026';
      document.getElementById('inputSender').value = 'Always in your corner, Sam ♡';
    });
  }

});
