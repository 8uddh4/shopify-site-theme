/* Theme.js - Global interactions */

// Cart drawer (basic)
class CartDrawer {
  constructor() {
    this.drawer = document.querySelector('.cart-drawer');
    this.overlay = document.querySelector('.cart-drawer__overlay');
    this.openBtns = document.querySelectorAll('[data-cart-open]');
    this.closeBtn = document.querySelector('[data-cart-close]');
    this.init();
  }
  init() {
    this.openBtns.forEach(btn => btn.addEventListener('click', () => this.open()));
    this.closeBtn?.addEventListener('click', () => this.close());
    this.overlay?.addEventListener('click', () => this.close());
    document.addEventListener('keydown', e => { if (e.key === 'Escape') this.close(); });
  }
  open() { this.drawer?.classList.add('is-open'); this.overlay?.classList.add('is-visible'); document.body.style.overflow = 'hidden'; }
  close() { this.drawer?.classList.remove('is-open'); this.overlay?.classList.remove('is-visible'); document.body.style.overflow = ''; }
}

// Mobile menu
class MobileMenu {
  constructor() {
    this.btn = document.querySelector('[data-mobile-menu-open]');
    this.panel = document.querySelector('[data-mobile-menu-panel]');
    this.closeBtn = document.querySelector('[data-mobile-menu-close]');
    this.init();
  }
  init() {
    this.btn?.addEventListener('click', () => this.open());
    this.closeBtn?.addEventListener('click', () => this.close());
    this.panel?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => this.close()));
  }
  open() { this.panel?.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  close() { this.panel?.classList.remove('is-open'); document.body.style.overflow = ''; }
}

// IntersectionObserver for scroll animations
function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}

// Smooth scroll for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    });
  });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  new CartDrawer();
  new MobileMenu();
  initScrollAnimations();
  initSmoothScroll();

  // Add loaded class for CSS transitions
  document.body.classList.add('theme-loaded');
});

// Cart AJAX helper
window.themeCart = {
  async add(formData) {
    const res = await fetch('/cart/add.js', { method: 'POST', body: formData });
    return res.json();
  },
  async update(line, quantity) {
    const res = await fetch('/cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ line, quantity })
    });
    return res.json();
  },
  async get() {
    const res = await fetch('/cart.js');
    return res.json();
  }
};