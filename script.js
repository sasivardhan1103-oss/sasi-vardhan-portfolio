/* ============================================================================
   SASI VARDHAN — FUTURISTIC AI DEVELOPER PORTFOLIO
   Clean, modular Vanilla JavaScript with Three.js 3D Neural Sphere + 2D Fallback
   ============================================================================ */

'use strict';

/**
 * ----------------------------------------------------------------------------
 * 1. CENTRALIZED CONFIGURATION (Edit here to update links & contact backend)
 * ----------------------------------------------------------------------------
 */
const CONTACT_CONFIG = {
  email: 'sasivardhan1103@gmail.com',
  // Leave empty until you connect a real form backend (e.g., Formspree or Web3Forms).
  // Example Formspree endpoint: 'https://formspree.io/f/yourFormId'
  formEndpoint: '',
};

const PROJECTS_DATA = {
  research: {
    tag: '01 // AI APPLICATION',
    title: 'AI Research Assistant',
    image: 'assets/images/project-research.jpg',
    description:
      'Python-based AI research application designed to assist with research documents and streamline information retrieval for faster comprehension and synthesis.',
    highlights: [
      'Built in Python to assist with working through research documents.',
      'Designed around structured information retrieval workflows.',
      'Focuses on making dense technical documents easier to explore and query.',
      '[Editable Placeholder] Add your specific libraries, architecture details, and metrics here.',
    ],
    tags: ['Python', 'Generative AI', 'Document Retrieval', 'AI Models'],
    // Replace empty strings with your real published repository / live demo URLs:
    githubUrl: '',
    demoUrl: '',
  },
  financial: {
    tag: '02 // INSIGHT ENGINE',
    title: 'AI Financial Report Analyzer & Insight Generator',
    image: 'assets/images/project-financial.jpg',
    description:
      'Financial PDF upload and report analysis application that extracts relevant information from documents and generates structured, readable insights.',
    highlights: [
      'Supports uploading financial PDF reports for structured processing.',
      'Extracts relevant information and organizes findings into clear insights.',
      'Designed to help users interpret lengthy reports more efficiently.',
      '[Editable Placeholder] Add your specific parsing tools, AI models, and screenshots here.',
    ],
    tags: ['Python', 'PDF Analysis', 'AI Tools', 'Data Extraction'],
    githubUrl: '',
    demoUrl: '',
  },
  portfolio: {
    tag: '03 // WEB EXPERIENCE',
    title: 'Personal Developer Portfolio',
    image: 'assets/images/project-portfolio.jpg',
    description:
      'Responsive futuristic developer portfolio crafted with glassmorphic UI, animated particle fields, interactive Three.js 3D graphics, orbital skill visualizations, and accessible motion controls.',
    highlights: [
      'Built with semantic HTML5, modern CSS3 custom properties, and clean Vanilla JavaScript.',
      'Interactive Three.js neural sphere with automatic Canvas 2D fallback on mobile/low-power devices.',
      'Scroll-triggered reveals, magnetic buttons, 3D card tilt, and full reduced-motion support.',
      'Modular data configuration in script.js for effortless future updates.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Three.js'],
    githubUrl: '',
    demoUrl: '',
  },
};

const CERTIFICATES_DATA = {
  'nptel-genai': {
    tag: 'CERTIFICATE // NPTEL ELITE',
    title: 'Fundamentals of Generative AI and Large Language Models: Theory and Practice',
    meta: 'Issuer: NPTEL / IISc Bangalore (SWAYAM, MoE Govt. of India) • Jul–Oct 2026 (12 weeks, 4 Credits) • Score: 63% (Assignments: 25/25, Exam: 37.5/75) • Roll No: NPTEL26CS95S580708021',
    filePath: 'assets/certificates/nptel-genai-llms.pdf',
    suggestedFilename: 'assets/certificates/nptel-genai-llms.pdf',
  },
  'nptel-iot': {
    tag: 'CERTIFICATE // NPTEL ELITE',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    meta: 'Issuer: NPTEL / IIT Kharagpur (SWAYAM, MoE Govt. of India) • Jan–Apr 2026 (12 weeks, 4 Credits) • Score: 75% (Assignments: 23.69/25, Exam: 51/75) • Roll No: NPTEL26CS38S1150900491',
    filePath: 'assets/certificates/nptel-iot-4.pdf',
    suggestedFilename: 'assets/certificates/nptel-iot-4.pdf',
  },
  'web-cloud': {
    tag: 'INTERNSHIP // SKILLDZIRE & APSCHE',
    title: 'Web Development & Cloud Integration (Short-Term Internship)',
    meta: 'Issuer: SkillDzire in collaboration with APSCHE • Period: 22-04-2026 to 22-06-2026 • Issued On: 22-06-2026 • Certificate ID: 1ldr7mhiv1',
    filePath: 'assets/certificates/web-dev-cloud-skilldzire.jpg',
    suggestedFilename: 'assets/certificates/web-dev-cloud-skilldzire.jpg',
  },
  'advanced-ai-prompting': {
    tag: 'COURSE // ORION GRID & SIET',
    title: 'Three-Day Skill Advanced Course on "Advanced AI Prompting"',
    meta: 'Conducted by Orion Grid, Bengaluru in association with Siddharth Institute of Engineering & Technology (Dept. of CSE - AI) & AIC-PECF • July 15–17, 2026 • Roll No: 23F61A3136',
    filePath: 'assets/certificates/advanced-ai-prompting.jpg',
    suggestedFilename: 'assets/certificates/advanced-ai-prompting.jpg',
  },
  'python-cert': {
    tag: 'CERTIFICATE // PROGRAMMING',
    title: 'Python Certification',
    meta: 'Issuer: [Editable Placeholder — Add Issuer] • Date: [Add Date]',
    filePath: '',
    suggestedFilename: 'assets/certificates/python-certificate.pdf (or .jpg / .png)',
  },
  internship: {
    tag: 'INTERNSHIP // EXPERIENCE',
    title: 'Lnlighnx Global Pvt. Ltd. — Internship Certificate',
    meta: 'Role & Dates: [Editable Placeholder — Add Role & Dates]',
    filePath: '',
    suggestedFilename: 'assets/certificates/lnlighnx-internship.pdf (or .jpg / .png)',
  },
};

/**
 * ----------------------------------------------------------------------------
 * 2. ENVIRONMENT PREFERENCES & UTILITIES
 * ----------------------------------------------------------------------------
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

let toastTimer = null;
function showToast(message, duration = 3600) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, duration);
}

/**
 * ----------------------------------------------------------------------------
 * 3. NAVIGATION, SCROLL PROGRESS & MOBILE DRAWER
 * ----------------------------------------------------------------------------
 */
function initNavigation() {
  const navbar = $('#navbar');
  const progressBar = $('#scrollProgressBar');
  const navLinks = $$('.nav__link, .mobile-drawer__link');
  const sections = $$('main section[id]');
  const menuToggle = $('#menuToggle');
  const drawer = $('#mobileDrawer');
  const drawerClose = $('#drawerClose');
  const backdrop = $('#mobileBackdrop');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (navbar) navbar.classList.toggle('is-scrolled', scrollTop > 24);
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // Scroll-spy active section highlight
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-section') === id);
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Mobile Drawer Controls
  const openDrawer = () => {
    if (!drawer || !menuToggle) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  };

  const closeDrawer = () => {
    if (!drawer || !menuToggle) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  };

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    expanded ? closeDrawer() : openDrawer();
  });

  drawerClose?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  $$('.mobile-drawer__link').forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

/**
 * ----------------------------------------------------------------------------
 * 4. SCROLL REVEAL ANIMATIONS
 * ----------------------------------------------------------------------------
 */
function initScrollReveals() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * ----------------------------------------------------------------------------
 * 5. CUSTOM GLOWING CURSOR, MOUSE GLOW, MAGNETIC BUTTONS & 3D TILT
 * ----------------------------------------------------------------------------
 */
function initPointerEffects() {
  if (!isFinePointer || prefersReducedMotion) return;

  const dot = $('#cursorDot');
  const ring = $('#cursorRing');
  const glow = $('#mouseGlow');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let moved = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!moved) {
      moved = true;
      if (dot) dot.style.opacity = '1';
      if (ring) ring.style.opacity = '1';
      if (glow) glow.style.opacity = '1';
    }
    if (dot) {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }
    if (glow) {
      glow.style.left = `${mouseX}px`;
      glow.style.top = `${mouseY}px`;
    }
  });

  document.addEventListener('mouseleave', () => {
    if (dot) dot.style.opacity = '0';
    if (ring) ring.style.opacity = '0';
    if (glow) glow.style.opacity = '0';
  });

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    if (ring) {
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
    }
    requestAnimationFrame(animateRing);
  };
  requestAnimationFrame(animateRing);

  // Interactive hover state for cursor ring
  const hoverTargets = 'a, button, [role="button"], input, textarea';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) ring?.classList.add('is-hovering');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) ring?.classList.remove('is-hovering');
  });

  // Magnetic button effect
  $$('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = e.clientX - (rect.left + rect.width / 2);
      const offsetY = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate(${offsetX * 0.16}px, ${offsetY * 0.22}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // Interactive 3D tilt cards
  $$('[data-tilt]').forEach((card) => {
    const maxTilt = Number(card.getAttribute('data-tilt-max')) || 6;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/**
 * ----------------------------------------------------------------------------
 * 6. AMBIENT PARTICLE STARFIELD BACKGROUND (Canvas 2D)
 * ----------------------------------------------------------------------------
 */
function initBackgroundParticles() {
  const canvas = $('#bgParticlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  const isSmall = () => window.innerWidth < 768;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = isSmall() ? 28 : 56;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.55 + 0.2,
      hue: Math.random() > 0.45 ? '6, 247, 226' : Math.random() > 0.5 ? '56, 189, 248' : '168, 85, 247',
    }));
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      ctx.fill();

      // Subtle constellation lines
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < (isSmall() ? 95 : 135)) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 135) * 0.1})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(drawFrame);
    }
  };

  resize();
  drawFrame();

  window.addEventListener('resize', () => {
    resize();
    if (prefersReducedMotion) drawFrame();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !prefersReducedMotion && !rafId) {
      drawFrame();
    }
  });
}

/**
 * ----------------------------------------------------------------------------
 * 7. HERO INTERACTIVE 3D NEURAL SPHERE (Three.js + Graceful Canvas 2D Fallback)
 * ----------------------------------------------------------------------------
 */
function initHero3DOrb() {
  const canvas = $('#heroCanvas');
  const stage = $('#orbStage');
  if (!canvas || !stage) return;

  const isMobile = window.innerWidth < 768;

  // Use lightweight 2D orb on mobile, reduced motion, or if Three.js didn't load
  if (isMobile || typeof window.THREE === 'undefined') {
    initHeroOrb2DFallback(canvas, stage);
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    initHeroOrb2DFallback(canvas, stage);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.z = 5.4;

  const setSize = () => {
    const rect = stage.getBoundingClientRect();
    const size = Math.max(220, Math.min(rect.width, 520));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size, false);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
  };
  setSize();

  const group = new THREE.Group();
  scene.add(group);

  // Outer geodesic wireframe shell
  const outerGeo = new THREE.IcosahedronGeometry(1.55, 2);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  group.add(outerMesh);

  // Inner glowing core
  const innerGeo = new THREE.IcosahedronGeometry(0.88, 1);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x06f7e2,
    wireframe: true,
    transparent: true,
    opacity: 0.6,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerMesh);

  // Translucent solid core orb
  const coreGeo = new THREE.SphereGeometry(0.55, 28, 28);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.24,
  });
  group.add(new THREE.Mesh(coreGeo, coreMat));

  // Orbital energy rings
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.015, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0x06f7e2, transparent: true, opacity: 0.65 })
  );
  ring1.rotation.x = Math.PI / 2.6;
  ring1.rotation.y = 0.35;
  group.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.012, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.55 })
  );
  ring2.rotation.x = -Math.PI / 3.2;
  ring2.rotation.y = -0.5;
  group.add(ring2);

  // Floating neural vertex particles
  const particleCount = 180;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = [
    new THREE.Color(0x06f7e2),
    new THREE.Color(0x38bdf8),
    new THREE.Color(0xa855f7),
  ];

  for (let i = 0; i < particleCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 1.65 + Math.random() * 0.95;
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.048,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
  });
  const points = new THREE.Points(pGeo, pMat);
  group.add(points);

  let targetX = 0;
  let targetY = 0;
  if (isFinePointer && !prefersReducedMotion) {
    window.addEventListener('mousemove', (e) => {
      targetX = ((e.clientX / window.innerWidth) - 0.5) * 0.7;
      targetY = ((e.clientY / window.innerHeight) - 0.5) * 0.55;
    });
  }

  window.addEventListener('resize', setSize);

  const render = (time = 0) => {
    const t = time * 0.0006;
    if (!prefersReducedMotion) {
      outerMesh.rotation.y = t * 0.55;
      outerMesh.rotation.x = t * 0.28;
      innerMesh.rotation.y = -t * 0.9;
      innerMesh.rotation.z = t * 0.45;
      ring1.rotation.z = t * 0.6;
      ring2.rotation.z = -t * 0.42;
      points.rotation.y = -t * 0.25;
      group.rotation.y += (targetX - group.rotation.y) * 0.05;
      group.rotation.x += (targetY - group.rotation.x) * 0.05;
    }
    renderer.render(scene, camera);
    if (!prefersReducedMotion) requestAnimationFrame(render);
  };

  render(0);
}

/**
 * Lightweight Canvas 2D Neural Orb fallback (mobile / no WebGL / offline)
 */
function initHeroOrb2DFallback(canvas, stage) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let size = 320;
  const nodes = Array.from({ length: 42 }, (_, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 42);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    return {
      x: Math.sin(phi) * Math.cos(theta),
      y: Math.sin(phi) * Math.sin(theta),
      z: Math.cos(phi),
    };
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stage.getBoundingClientRect();
    size = Math.max(220, Math.min(rect.width, 460));
    canvas.width = Math.floor(size * dpr);
    canvas.height = Math.floor(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const draw = (time = 0) => {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.34;
    const angle = prefersReducedMotion ? 0.5 : time * 0.0005;

    // Ambient core glow
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.15);
    grad.addColorStop(0, 'rgba(6, 247, 226, 0.36)');
    grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.16)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Tilted ring
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.32);
    ctx.strokeStyle = 'rgba(6, 247, 226, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.24, radius * 0.36, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const projected = nodes.map((n) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const rx = n.x * cos - n.z * sin;
      const rz = n.x * sin + n.z * cos;
      const scale = 2.4 / (2.4 - rz);
      return {
        x: cx + rx * radius * scale,
        y: cy + n.y * radius * scale,
        z: rz,
      };
    });

    // Connecting filaments
    ctx.lineWidth = 0.7;
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const d = Math.hypot(projected[i].x - projected[j].x, projected[i].y - projected[j].y);
        if (d < size * 0.22) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / (size * 0.22)) * 0.28})`;
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[j].x, projected[j].y);
          ctx.stroke();
        }
      }
    }

    projected.forEach((p) => {
      const alpha = (p.z + 1.2) / 2.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.2 + p.z * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = p.z > 0 ? `rgba(6, 247, 226, ${alpha})` : `rgba(168, 85, 247, ${alpha * 0.75})`;
      ctx.fill();
    });

    if (!prefersReducedMotion) requestAnimationFrame(draw);
  };

  draw(0);
}

/**
 * ----------------------------------------------------------------------------
 * 8. ABOUT TABS & SKILLS FILTER / ORBIT INTERACTION
 * ----------------------------------------------------------------------------
 */
function initAboutTabs() {
  const tabs = $$('.about-tab');
  const panels = $$('.about-panel');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
    });
  });
}

function initSkillsDashboard() {
  const filterBtns = $$('[data-skill-filter]');
  const groups = $$('.skill-group');
  const orbitLabel = $('#orbitActiveLabel');
  const orbitNodes = $$('.orbit-node');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      groups.forEach((group) => {
        const show = filter === 'all' || group.getAttribute('data-category') === filter;
        group.classList.toggle('is-hidden', !show);
      });
    });
  });

  if (orbitLabel) {
    orbitNodes.forEach((node) => {
      const showInfo = () => {
        orbitLabel.textContent = node.getAttribute('data-node') || 'Technology';
      };
      node.addEventListener('mouseenter', showInfo);
      node.addEventListener('focus', showInfo);
      node.addEventListener('click', showInfo);
    });
  }
}

/**
 * ----------------------------------------------------------------------------
 * 9. MODALS: PROJECTS, CERTIFICATES & RESUME
 * ----------------------------------------------------------------------------
 */
function openModal(modal) {
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  const focusable = modal.querySelector('button, a[href]');
  focusable?.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  if ($$('.modal:not([hidden])').length === 0) {
    document.body.classList.remove('modal-open');
  }
}

function handleProjectLink(projectId, linkType) {
  const project = PROJECTS_DATA[projectId];
  if (!project) return;
  const url = linkType === 'github' ? project.githubUrl : project.demoUrl;
  if (url && /^https?:\/\//i.test(url)) {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    const label = linkType === 'github' ? 'GitHub repository' : 'Live Demo';
    showToast(
      `Placeholder link: Add your ${label} URL for "${project.title}" in PROJECTS_DATA inside script.js.`
    );
  }
}

function initModals() {
  const projectModal = $('#projectModal');
  const certModal = $('#certModal');
  const resumeModal = $('#resumeModal');

  // Close buttons & backdrops
  $$('.modal').forEach((modal) => {
    $$('[data-modal-close]', modal).forEach((el) => {
      el.addEventListener('click', () => closeModal(modal));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.modal:not([hidden])').forEach(closeModal);
  });

  // Project card link placeholders
  $$('[data-project-link]').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleProjectLink(btn.getAttribute('data-project-link'), btn.getAttribute('data-link-type'));
    });
  });

  // Project details modal
  $$('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project-open');
      const project = PROJECTS_DATA[id];
      if (!project || !projectModal) return;

      $('#projectModalTag').textContent = project.tag;
      $('#projectModalTitle').textContent = project.title;
      $('#projectModalDesc').textContent = project.description;
      const img = $('#projectModalImg');
      img.src = project.image;
      img.alt = `${project.title} preview graphic`;

      const list = $('#projectModalHighlights');
      list.innerHTML = '';
      project.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      });

      const tagsWrap = $('#projectModalTags');
      tagsWrap.innerHTML = '';
      project.tags.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        tagsWrap.appendChild(span);
      });

      const ghBtn = $('#projectModalGithub');
      const demoBtn = $('#projectModalDemo');
      ghBtn.onclick = () => handleProjectLink(id, 'github');
      demoBtn.onclick = () => handleProjectLink(id, 'demo');

      openModal(projectModal);
    });
  });

  // Certificate preview modal
  const openCertificate = (id) => {
    const cert = CERTIFICATES_DATA[id];
    if (!cert || !certModal) return;
    $('#certModalTag').textContent = cert.tag;
    $('#certModalTitle').textContent = cert.title;
    $('#certModalMeta').textContent = cert.meta;

    const viewer = $('#certViewerContainer');
    viewer.innerHTML = '';

    if (cert.filePath) {
      viewer.classList.add('cert-viewer--filled');
      if (/\.pdf$/i.test(cert.filePath)) {
        const iframe = document.createElement('iframe');
        iframe.src = cert.filePath;
        iframe.title = `${cert.title} PDF preview`;
        viewer.appendChild(iframe);
      } else {
        const img = document.createElement('img');
        img.src = cert.filePath;
        img.alt = `${cert.title} certificate image`;
        viewer.appendChild(img);
      }

      const actions = document.createElement('div');
      actions.className = 'cert-viewer__actions';

      const openLink = document.createElement('a');
      openLink.href = cert.filePath;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.className = 'btn btn--sm btn--glass';
      openLink.textContent = 'Open in New Tab';

      const dlLink = document.createElement('a');
      dlLink.href = cert.filePath;
      dlLink.download = cert.filePath.split('/').pop() || 'certificate';
      dlLink.className = 'btn btn--sm btn--primary';
      dlLink.textContent = 'Download Certificate';

      actions.append(openLink, dlLink);
      viewer.appendChild(actions);
    } else {
      viewer.classList.remove('cert-viewer--filled');
      const badge = document.createElement('span');
      badge.className = 'cert-viewer__badge';
      badge.textContent = 'Editable Certificate Placeholder';

      const heading = document.createElement('h4');
      heading.style.color = '#f8fafc';
      heading.style.fontFamily = 'var(--font-display)';
      heading.textContent = cert.title;

      const text = document.createElement('p');
      text.style.color = '#94a3b8';
      text.style.maxWidth = '46ch';
      text.style.fontSize = '0.92rem';
      text.innerHTML = `No certificate file is attached yet. Place your real file at <code>${cert.suggestedFilename}</code> and update <code>CERTIFICATES_DATA['${id}'].filePath</code> in <code>script.js</code>.`;

      viewer.append(badge, heading, text);
    }

    openModal(certModal);
  };

  $$('[data-cert-open]').forEach((card) => {
    card.addEventListener('click', () => openCertificate(card.getAttribute('data-cert-open')));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCertificate(card.getAttribute('data-cert-open'));
      }
    });
  });

  // Resume modal
  $('#openResumeModalBtn')?.addEventListener('click', () => openModal(resumeModal));
}

/**
 * ----------------------------------------------------------------------------
 * 10. COPY EMAIL & VALIDATED CONTACT FORM (NO FAKE SUBMISSIONS)
 * ----------------------------------------------------------------------------
 */
function initContactSection() {
  const copyBtn = $('#copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email') || CONTACT_CONFIG.email;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied!';
      showToast(`Email copied to clipboard: ${email}`);
      setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2200);
    } catch {
      showToast(`Copy manually: ${email}`);
    }
  });

  const form = $('#contactForm');
  const statusBox = $('#formStatus');
  const modeBadge = $('#formModeBadge');
  if (!form || !statusBox) return;

  if (CONTACT_CONFIG.formEndpoint) {
    modeBadge.textContent = 'Live Endpoint Configured';
    modeBadge.className = 'badge badge--cyan';
  }

  const fields = {
    name: { input: $('#contactName'), error: $('#errorName'), label: 'name' },
    email: { input: $('#contactEmail'), error: $('#errorEmail'), label: 'email address' },
    subject: { input: $('#contactSubject'), error: $('#errorSubject'), label: 'subject' },
    message: { input: $('#contactMessage'), error: $('#errorMessage'), label: 'message' },
  };

  const setFieldError = (field, message) => {
    field.error.textContent = message;
    field.input.classList.toggle('is-invalid', Boolean(message));
  };

  const validate = () => {
    let valid = true;
    Object.values(fields).forEach((f) => setFieldError(f, ''));

    const nameVal = fields.name.input.value.trim();
    const emailVal = fields.email.input.value.trim();
    const subjectVal = fields.subject.input.value.trim();
    const msgVal = fields.message.input.value.trim();

    if (nameVal.length < 2) {
      setFieldError(fields.name, 'Please enter your name (at least 2 characters).');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(fields.email, 'Please enter a valid email address.');
      valid = false;
    }
    if (subjectVal.length < 3) {
      setFieldError(fields.subject, 'Please add a brief subject line.');
      valid = false;
    }
    if (msgVal.length < 10) {
      setFieldError(fields.message, 'Please write a message of at least 10 characters.');
      valid = false;
    }
    return { valid, data: { name: nameVal, email: emailVal, subject: subjectVal, message: msgVal } };
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { valid, data } = validate();
    if (!valid) {
      statusBox.hidden = false;
      statusBox.className = 'form-status form-status--error';
      statusBox.textContent = 'Please fix the highlighted fields before continuing.';
      return;
    }

    // Case 1: Real backend endpoint is configured
    if (CONTACT_CONFIG.formEndpoint) {
      const submitBtn = $('#contactSubmitBtn');
      submitBtn.disabled = true;
      try {
        const res = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        statusBox.hidden = false;
        statusBox.className = 'form-status form-status--success';
        statusBox.textContent = 'Message sent successfully via the configured form endpoint.';
        form.reset();
      } catch {
        statusBox.hidden = false;
        statusBox.className = 'form-status form-status--error';
        statusBox.textContent =
          'Could not deliver the message through the configured endpoint. Please try emailing directly instead.';
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    // Case 2: No backend configured — honest notice + pre-filled mailto launcher
    const mailtoSubject = encodeURIComponent(data.subject);
    const mailtoBody = encodeURIComponent(
      `Hi Sasi Vardhan,\n\n${data.message}\n\n— ${data.name}\n${data.email}`
    );
    const mailtoUrl = `mailto:${CONTACT_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    statusBox.hidden = false;
    statusBox.className = 'form-status form-status--warning';
    statusBox.innerHTML = '';

    const msg = document.createElement('p');
    msg.innerHTML =
      '<strong>Form validated — not yet sent.</strong> No backend form service is connected in this static build yet. Connect Formspree or Web3Forms in <code>script.js</code>, or launch your email client with this message pre-filled:';

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.className = 'btn btn--sm btn--primary mailto-launch';
    link.textContent = 'Open Pre-Filled Email App';

    statusBox.append(msg, link);
  });
}

/**
 * ----------------------------------------------------------------------------
 * 11. BOOTSTRAP
 * ----------------------------------------------------------------------------
 */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = $('#currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initNavigation();
  initScrollReveals();
  initPointerEffects();
  initBackgroundParticles();
  initHero3DOrb();
  initAboutTabs();
  initSkillsDashboard();
  initModals();
  initContactSection();
});
