/* ============================================
   NAVBAR — scroll effect & mobile menu
   ============================================ */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ============================================
   PRICING TOGGLE — monthly / annual
   ============================================ */
const billingToggle = document.getElementById('billingToggle');
const toggleThumb   = document.getElementById('toggleThumb');
const monthlyLabel  = document.getElementById('monthlyLabel');
const annualLabel   = document.getElementById('annualLabel');
const priceAmounts  = document.querySelectorAll('.pc-amount');

let isAnnual = false;

billingToggle.addEventListener('click', () => {
  isAnnual = !isAnnual;
  billingToggle.classList.toggle('on', isAnnual);
  monthlyLabel.classList.toggle('active', !isAnnual);
  annualLabel.classList.toggle('active', isAnnual);

  priceAmounts.forEach(el => {
    el.textContent = isAnnual
      ? el.dataset.annual
      : el.dataset.monthly;
  });
});

/* ============================================
   SCROLL REVEAL — fade in sections on scroll
   ============================================ */
const revealEls = document.querySelectorAll(
  '.section, .feature-card, .testi-card, .price-card, .int-card, .flow-card, .analytics-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = `opacity 0.55s ${i * 0.04}s ease, transform 0.55s ${i * 0.04}s ease`;
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.visible').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
});

// add .visible class handler
const style = document.createElement('style');
style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);

/* ============================================
   SMOOTH SCROLL — nav links
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});

/* ============================================
   CHART BARS — animate on scroll
   ============================================ */
const chartBars = document.querySelectorAll('.chart-bar');
const chartObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      chartBars.forEach((bar, i) => {
        const target = bar.style.height;
        bar.style.height = '0%';
        bar.style.transition = `height 0.6s ${i * 0.08}s ease`;
        setTimeout(() => { bar.style.height = target; }, 50);
      });
      chartObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const chartEl = document.querySelector('.mini-chart');
if (chartEl) chartObserver.observe(chartEl);

/* ============================================
   CHAT INPUT — typing effect in hero mockup
   ============================================ */
const chatInput = document.querySelector('.chat-input-row input');
if (chatInput) {
  const phrases = [
    'Ask your AI agent anything…',
    'Summarize this week\'s leads…',
    'Schedule a follow-up for tomorrow…',
    'Draft a proposal email…',
  ];
  let pi = 0, ci = 0, deleting = false;

  function typeChat() {
    const phrase = phrases[pi];
    if (!deleting) {
      ci++;
      chatInput.placeholder = phrase.slice(0, ci);
      if (ci === phrase.length) {
        deleting = true;
        setTimeout(typeChat, 1800);
        return;
      }
    } else {
      ci--;
      chatInput.placeholder = phrase.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(typeChat, deleting ? 40 : 70);
  }
  setTimeout(typeChat, 2000);
}

/* ============================================
   FLOW STEP — pulse active step
   ============================================ */
const activeStep = document.querySelector('.flow-step.active');
if (activeStep) {
  const loader = activeStep.querySelector('.fs-loader');
  if (loader) {
    setTimeout(() => {
      activeStep.classList.remove('active');
      activeStep.classList.add('done');
      loader.replaceWith(Object.assign(document.createElement('span'), {
        className: 'fs-check', textContent: '✓'
      }));
      const numEl = activeStep.querySelector('.fs-num');
      if (numEl) {
        numEl.style.borderColor = '#28c840';
        numEl.style.color = '#28c840';
      }

      const pendingSteps = document.querySelectorAll('.flow-step.pending');
      const dimLines     = document.querySelectorAll('.flow-line.dim');
      if (pendingSteps[0]) {
        pendingSteps[0].classList.replace('pending', 'active');
        const pNum = pendingSteps[0].querySelector('.fs-num');
        if (pNum) { pNum.style.borderColor = 'var(--purple-light)'; pNum.style.color = 'var(--purple-light)'; }
        const newLoader = document.createElement('span');
        newLoader.className = 'fs-loader';
        pendingSteps[0].appendChild(newLoader);
      }
      if (dimLines[0]) dimLines[0].classList.remove('dim');
    }, 3000);
  }
}
