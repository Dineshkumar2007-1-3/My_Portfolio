/* =============================================
   PORTFOLIO SCRIPT — Alex Rivera
   ============================================= */

// ─── LOADER ───────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    // Trigger hero reveal animations
    document.querySelectorAll('#hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 120);
    });
  }, 2200);
});

// ─── CUSTOM CURSOR ────────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ─── NAVBAR ───────────────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// ─── THEME TOGGLE ─────────────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');

let currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon();

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeIcon();
});

function updateThemeIcon() {
  themeIcon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ─── TYPING EFFECT ────────────────────────────────────────
const phrases = ['Java Developer', 'Problem Solver', 'AI Enthusiast', 'Full-Stack Engineer', 'Open Source Contributor'];
let pIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  const current = phrases[pIdx];
  if (deleting) {
    typedEl.textContent = current.substring(0, cIdx--);
    if (cIdx < 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; setTimeout(type, 400); return; }
  } else {
    typedEl.textContent = current.substring(0, cIdx++);
    if (cIdx > current.length) { deleting = true; setTimeout(type, 2000); return; }
  }
  setTimeout(type, deleting ? 60 : 100);
}
setTimeout(type, 2800);

// ─── PARTICLE CANVAS ──────────────────────────────────────
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');
let particles = [], W, H;

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initParticles(); });

function initParticles() {
  particles = [];
  const count = Math.floor((W * H) / 12000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1
    });
  }
}
initParticles();

let mouseParticleX = W/2, mouseParticleY = H/2;
canvas.addEventListener('mousemove', e => { mouseParticleX = e.clientX; mouseParticleY = e.clientY; });

function drawParticles() {
  ctx.clearRect(0, 0, W, H);
  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const particleColor = isDark ? '0,255,178' : '0,150,100';
  const lineColor     = isDark ? '0,255,178' : '0,150,100';

  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

    // Mouse attract
    const dx = mouseParticleX - p.x, dy = mouseParticleY - p.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 120) { p.vx += dx * 0.00008; p.vy += dy * 0.00008; }
    p.vx *= 0.99; p.vy *= 0.99;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${particleColor},${p.alpha})`;
    ctx.fill();
  });

  // Lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i+1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx*dx + dy*dy);
      if (d < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(${lineColor},${0.08 * (1 - d/100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ─── SCROLL REVEAL ────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ─── COUNTER ANIMATION ────────────────────────────────────
const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = +el.dataset.count;
    let current  = 0;
    const step   = target / 40;
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) { el.textContent = target; clearInterval(timer); return; }
      el.textContent = Math.floor(current);
    }, 35);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
statNums.forEach(el => counterObserver.observe(el));

// ─── SKILL BARS ───────────────────────────────────────────
const skillBars = document.querySelectorAll('.skill-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.width = entry.target.dataset.width + '%';
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });
skillBars.forEach(b => barObserver.observe(b));

// ─── CIRCLE PROGRESS ──────────────────────────────────────
const circleProgs = document.querySelectorAll('.circle-prog');
const circleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el  = entry.target;
    const pct = +el.dataset.pct;
    const r   = 40, circumference = 2 * Math.PI * r;
    el.style.strokeDashoffset = circumference - (pct / 100) * circumference;
    circleObserver.unobserve(el);
  });
}, { threshold: 0.5 });
circleProgs.forEach(c => circleObserver.observe(c));

// ─── PROJECT FILTER ───────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const cats = card.dataset.category || '';
      const show = filter === 'all' || cats.includes(filter);
      card.style.transition = 'opacity 0.3s, transform 0.3s';
      if (show) {
        card.classList.remove('hidden');
        card.style.opacity = '1'; card.style.transform = '';
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.classList.add('hidden'), 300);
      }
    });
  });
});

// ─── PROJECT MODALS ───────────────────────────────────────
const modalData = {
  ecommerce: {
    title: 'E-Commerce Platform',
    icon: '🛒',
    iconBg: 'rgba(0,255,178,0.1)',
    desc: 'A comprehensive full-stack e-commerce platform designed for scalability and performance. Built with a microservices-inspired backend using Spring Boot and a dynamic React frontend.',
    features: [
      'Real-time inventory management with low-stock alerts',
      'Stripe payment gateway integration with 3D Secure',
      'Admin dashboard with analytics and reporting',
      'Product recommendation engine using collaborative filtering',
      'Redis-based caching reducing DB load by 70%'
    ],
    tech: ['Java', 'Spring Boot', 'React', 'MySQL', 'Redis', 'AWS S3', 'Stripe API'],
    demo: '#', github: '#'
  },
  sentiment: {
    title: 'Sentiment Analyzer',
    icon: '🧠',
    iconBg: 'rgba(123,97,255,0.1)',
    desc: 'An NLP-powered real-time sentiment analysis tool that processes social media streams using transformer models. Achieves 94% accuracy with custom BERT fine-tuning on domain-specific datasets.',
    features: [
      'Real-time Twitter/Reddit stream processing',
      'Fine-tuned BERT model with 94% accuracy',
      'Multi-language support for 8 languages',
      'Interactive visualization dashboard',
      'REST API with rate limiting and auth'
    ],
    tech: ['Python', 'TensorFlow', 'HuggingFace', 'FastAPI', 'React', 'D3.js', 'PostgreSQL'],
    demo: '#', github: '#'
  },
  taskflow: {
    title: 'TaskFlow Pro',
    icon: '📋',
    iconBg: 'rgba(255,165,0,0.1)',
    desc: 'A real-time collaborative project management application with Kanban boards, sprint planning, and team productivity analytics. Built for remote teams that need seamless coordination.',
    features: [
      'Drag-and-drop Kanban boards with sub-tasks',
      'Real-time collaboration via WebSocket',
      'Sprint planning with burndown charts',
      'Team productivity and velocity analytics',
      'Slack & GitHub webhook integrations'
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'MongoDB', 'Redis', 'Chart.js'],
    demo: '#', github: '#'
  },
  gateway: {
    title: 'Microservices Gateway',
    icon: '⚡',
    iconBg: 'rgba(240,80,80,0.1)',
    desc: 'A production-grade API gateway handling authentication, routing, rate limiting, and distributed tracing for a microservices ecosystem. Handles 10K+ requests/second with sub-10ms overhead.',
    features: [
      'JWT-based authentication and RBAC authorization',
      'Intelligent load balancing with health checks',
      'Rate limiting per user/IP with Redis',
      'Distributed tracing with Jaeger integration',
      'Circuit breaker pattern with Resilience4j'
    ],
    tech: ['Java', 'Spring Cloud Gateway', 'Docker', 'Kubernetes', 'Redis', 'Jaeger', 'Prometheus'],
    demo: '#', github: '#'
  },
  codereview: {
    title: 'AI Code Reviewer',
    icon: '🤖',
    iconBg: 'rgba(0,255,178,0.1)',
    desc: 'An AI-powered code review tool that integrates with GitHub PRs to provide contextual feedback, detect potential bugs, security vulnerabilities, and suggest performance improvements.',
    features: [
      'GitHub PR integration with bot comments',
      'Bug detection and security vulnerability scanning',
      'Performance improvement suggestions',
      'Code style enforcement with custom rules',
      'Multi-language support (Java, Python, JS, Go)'
    ],
    tech: ['Python', 'LangChain', 'OpenAI API', 'FastAPI', 'React', 'PostgreSQL', 'GitHub API'],
    demo: '#', github: '#'
  },
  analytics: {
    title: 'Analytics Dashboard',
    icon: '📊',
    iconBg: 'rgba(240,168,48,0.1)',
    desc: 'A high-throughput real-time analytics platform capable of processing 1M+ events per day. Features interactive visualizations, custom report builder, and intelligent alerting.',
    features: [
      'Kafka-based event streaming (1M+ events/day)',
      'Interactive charts with drill-down capability',
      'Custom report builder with export to PDF/Excel',
      'Anomaly detection with ML-based alerting',
      'Multi-tenant with role-based access control'
    ],
    tech: ['Java', 'Apache Kafka', 'React', 'InfluxDB', 'Grafana', 'TensorFlow', 'Docker'],
    demo: '#', github: '#'
  }
};

const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const modalClose   = document.getElementById('modal-close');

document.querySelectorAll('.card-modal-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key  = btn.dataset.project;
    const data = modalData[key];
    if (!data) return;

    modalContent.innerHTML = `
      <div class="modal-icon" style="background:${data.iconBg}; font-size:1.6rem">${data.icon}</div>
      <h2>${data.title}</h2>
      <p>${data.desc}</p>
      <div class="modal-features">
        <h4>Key Features</h4>
        <ul>${data.features.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
      <div class="modal-tech">${data.tech.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="modal-links">
        <a href="${data.demo}" class="btn-primary" style="font-size:0.85rem; padding:0.6rem 1.4rem">
          <i class="fas fa-arrow-up-right-from-square"></i> Live Demo
        </a>
        <a href="${data.github}" class="btn-ghost" style="font-size:0.85rem; padding:0.6rem 1.4rem">
          <i class="fab fa-github"></i> GitHub
        </a>
      </div>
    `;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── CONTACT FORM ─────────────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const statusEl = document.getElementById('form-status');
  const btn = this.querySelector('.form-submit');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  setTimeout(() => {
    statusEl.textContent = '✓ Message sent! I\'ll get back to you within 24h.';
    btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
    this.reset();
    setTimeout(() => statusEl.textContent = '', 5000);
  }, 1800);
});

// ─── RESUME DOWNLOAD ──────────────────────────────────────
document.getElementById('resume-btn').addEventListener('click', (e) => {
  e.preventDefault();
  // Create a fake download to demonstrate
  const a = document.createElement('a');
  a.href = '#';
  a.download = 'Alex_Rivera_Resume.pdf';
  // In production: a.href = '/assets/resume.pdf';
  const btn = document.getElementById('resume-btn');
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
  setTimeout(() => btn.innerHTML = original, 2500);
});

// ─── CHATBOT ──────────────────────────────────────────────
const chatToggle   = document.getElementById('chat-toggle');
const chatBox      = document.getElementById('chat-box');
const chatMessages = document.getElementById('chat-messages');
const chatInput    = document.getElementById('chat-input');
const chatSend     = document.getElementById('chat-send');
const chatIcon     = document.getElementById('chat-icon');
const chatCloseIcon = document.getElementById('chat-close-icon');
const chatBadge    = document.querySelector('.chat-badge');
const chatSuggestions = document.getElementById('chat-suggestions');

let chatOpen = false;

chatToggle.addEventListener('click', () => {
  chatOpen = !chatOpen;
  chatBox.classList.toggle('open', chatOpen);
  chatIcon.style.display     = chatOpen ? 'none'  : 'block';
  chatCloseIcon.style.display = chatOpen ? 'block' : 'none';
  if (chatOpen) { chatBadge.style.display = 'none'; chatInput.focus(); }
});

// Chatbot knowledge base
const chatResponses = {
  skills: "Alex is proficient in **Java** (92%), **Spring Boot** (88%), **Python** (85%), **JavaScript/TypeScript** (80%), and **React** (78%). He also works with Docker, Kubernetes, AWS, and machine learning frameworks like TensorFlow.",
  projects: "Alex has built 15+ projects! Highlights include an **E-Commerce Platform** with Spring Boot & React, a **Sentiment Analyzer** using BERT (94% accuracy), a **Microservices API Gateway**, and an AI-powered **Code Reviewer**. Check the Projects section for details!",
  experience: "Alex has interned at **TechCorp Inc.** as a Software Engineering Intern (2024–Present) and at **StartupXYZ** as a Full Stack Developer (Jan–May 2024). He built microservices, CI/CD pipelines, and served 10K+ daily users.",
  education: "Alex is pursuing a **B.Tech in Computer Science** at State University of Technology (2021–2025) with a GPA of 8.9/10. He's certified by **Oracle** (Java SE 11), **AWS** (Cloud Practitioner), and **Google** (ML Engineer).",
  contact: "You can reach Alex at **alex@example.com**, connect on **LinkedIn** (linkedin.com/in/alexrivera), or check his code on **GitHub** (github.com/alexrivera). He typically replies within 24 hours!",
  available: "Alex is currently **open to opportunities**! He's looking for full-time roles in software engineering, particularly in Java backend, full-stack development, or AI/ML-adjacent positions. Use the contact form to get in touch!",
  hello: "Hello! 👋 I'm Alex's portfolio assistant. I can tell you about his skills, projects, experience, education, or how to get in touch. What would you like to know?",
  java: "Java is Alex's primary language with **92% proficiency**! He specializes in Spring Boot microservices, RESTful APIs, and high-performance backends. His Microservices Gateway project handles 10K+ requests/second.",
  ai: "Alex is passionate about AI/ML! He built a **Sentiment Analyzer** with 94% accuracy using fine-tuned BERT models, an **AI Code Reviewer** using LangChain and OpenAI, and is exploring RAG architectures and LLM applications.",
  default: "That's a great question! For more details, feel free to explore the portfolio sections above, or reach out directly via the **Contact** section. I'm happy to help with questions about Alex's skills, projects, experience, or availability!"
};

function getResponse(input) {
  const q = input.toLowerCase();
  if (q.match(/\b(hi|hello|hey|howdy|sup)\b/))   return chatResponses.hello;
  if (q.match(/skill|tech|language|know|proficient|stack/)) return chatResponses.skills;
  if (q.match(/project|build|made|work|portfolio/)) return chatResponses.projects;
  if (q.match(/intern|work|experience|job|career/))  return chatResponses.experience;
  if (q.match(/educat|study|degree|college|university|certif/)) return chatResponses.education;
  if (q.match(/contact|email|reach|linkedin|github|social/)) return chatResponses.contact;
  if (q.match(/available|hire|open|looking|freelance/)) return chatResponses.available;
  if (q.match(/\bjava\b/))  return chatResponses.java;
  if (q.match(/\b(ai|ml|machine learn|nlp|tensor|neural)\b/)) return chatResponses.ai;
  return chatResponses.default;
}

function appendMessage(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  // Bold markdown support
  bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  div.appendChild(bubble);
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'chat-msg bot typing-indicator';
  div.innerHTML = `<div class="msg-bubble typing-dots"><span></span><span></span><span></span></div>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

function sendMessage(text) {
  if (!text.trim()) return;
  appendMessage(text, 'user');
  chatInput.value = '';
  chatSuggestions.style.display = 'none';

  const typing = showTyping();
  setTimeout(() => {
    typing.remove();
    const response = getResponse(text);
    appendMessage(response, 'bot');
  }, 900 + Math.random() * 600);
}

chatSend.addEventListener('click', () => sendMessage(chatInput.value));
chatInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(chatInput.value); });

document.querySelectorAll('.suggestion').forEach(btn => {
  btn.addEventListener('click', () => sendMessage(btn.dataset.q));
});

// ─── SMOOTH SCROLL ────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// ─── ACTIVE NAV HIGHLIGHT ─────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active-nav', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

// ─── TILT EFFECT ON CARDS ─────────────────────────────────
document.querySelectorAll('.project-card, .timeline-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width - 0.5;
    const y    = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

console.log('%c🚀 Portfolio loaded!', 'color: #00FFB2; font-size: 1.5rem; font-weight: bold; font-family: monospace;');
console.log('%c Built by Alex Rivera — alexrivera.dev', 'color: #7B61FF; font-size: 0.9rem; font-family: monospace;');
