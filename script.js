document.addEventListener('DOMContentLoaded', () => {
  // 1. Single-Page Tab Switching (Shows ONLY Home, About, or Contact)
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();

      // Remove active from all nav links
      navItems.forEach(link => link.classList.remove('active'));
      item.classList.add('active');

      // Hide all sections, show only target section
      const targetId = item.getAttribute('data-target');
      sections.forEach(sec => {
        if (sec.id === targetId) {
          sec.classList.add('active');
        } else {
          sec.classList.remove('active');
        }
      });

      // Close mobile dropdown if open
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Mobile Menu Toggle
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // 2. Word-Aware Floating Character Animation
  const fullName = "Oyebimpe Michael";
  const nameContainer = document.getElementById('animated-name');
  const words = fullName.split(' ');

  let charDelayIndex = 0;

  words.forEach(word => {
    const wordSpan = document.createElement('span');
    wordSpan.classList.add('word-block');

    word.split('').forEach(char => {
      const charSpan = document.createElement('span');
      charSpan.classList.add('char-float');
      charSpan.textContent = char;
      charSpan.style.animationDelay = `${charDelayIndex * 0.08}s`;
      wordSpan.appendChild(charSpan);
      charDelayIndex++;
    });

    nameContainer.appendChild(wordSpan);
  });

  // 3. 3D Particle Canvas Background
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 70;

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.z = Math.random() * width;
      this.radius = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.color = Math.random() > 0.5 ? '#00e5ff' : '#ff0055';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
        this.reset();
      }
    }

    draw() {
      const scale = 300 / (300 + this.z);
      const alpha = Math.min(scale, 0.85);

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * scale, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = 12;
      ctx.shadowColor = this.color;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
});
