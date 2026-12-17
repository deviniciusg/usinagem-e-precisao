/**
 * USINAGEM E PRECISÃO - SINOP / MT
 * Interatividade: Navegação, Abas de Serviços, Lightbox, FAQ e Solicitação de Orçamento
 */

const CONTACT_WHATSAPP = '5566996455493';
const CONTACT_EMAIL = 'gerenciavgfmoura@gmail.com';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initServiceTabs();
  initCapabilityThumbs();
  initServicePreselect();
  initRfqForm();
  initQuoteModal();
  initGalleryFilters();
  initLightbox();
  initFaqAccordion();
  initScrollReveal();
});

/* ==========================================================================
   1. NAVBAR, SCROLL SPY & MENU MOBILE
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 30);
    }

    let currentId = 'inicio';
    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    links.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ==========================================================================
   2. ABAS INTERATIVAS DE SERVIÇOS
   ========================================================================== */
function activateServiceTab(targetId) {
  const cards = document.querySelectorAll('.service-quick-card');
  const panels = document.querySelectorAll('.tab-content');

  cards.forEach(card => {
    const isTarget = card.getAttribute('data-target') === targetId;
    card.classList.toggle('active', isTarget);
    card.setAttribute('aria-selected', String(isTarget));
  });

  panels.forEach(panel => {
    panel.classList.toggle('active', panel.id === targetId);
  });
}

function initServiceTabs() {
  const cards = document.querySelectorAll('.service-quick-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const targetId = card.getAttribute('data-target');
      if (targetId) activateServiceTab(targetId);
    });
  });

  // Links no Hero e Footer que ativam uma aba específica
  const externalTabTriggers = document.querySelectorAll('[data-select-tab]');
  externalTabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-select-tab');
      if (targetId) activateServiceTab(targetId);
    });
  });
}

/* ==========================================================================
   2B. MINIATURAS DE FOTOS DENTRO DE CADA ABA DE SERVIÇO
   ========================================================================== */
function initCapabilityThumbs() {
  const thumbGroups = document.querySelectorAll('.capability-thumbs');
  thumbGroups.forEach(group => {
    const visualPanel = group.closest('.capability-visual');
    const mainImg = visualPanel?.querySelector('.capability-visual-img');
    const thumbs = group.querySelectorAll('.capability-thumb');

    if (!mainImg) return;

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        const nextSrc = thumb.getAttribute('data-src');
        if (!nextSrc) return;
        mainImg.src = nextSrc;
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  });
}

/* ==========================================================================
   3. PRÉ-SELEÇÃO DE SERVIÇO NO FORMULÁRIO DE ORÇAMENTO
   ========================================================================== */
function initServicePreselect() {
  const rfqService = document.getElementById('rfq-service');

  document.querySelectorAll('[data-fill-service]').forEach(el => {
    el.addEventListener('click', () => {
      const val = el.getAttribute('data-fill-service');
      if (rfqService && val) {
        selectMatchingOption(rfqService, val);
      }
    });
  });
}

function selectMatchingOption(selectEl, value) {
  for (let i = 0; i < selectEl.options.length; i++) {
    if (selectEl.options[i].value === value) {
      selectEl.selectedIndex = i;
      break;
    }
  }
}

/* ==========================================================================
   4. FORMULÁRIO PRINCIPAL DE SOLICITAÇÃO DE ORÇAMENTO (WHATSAPP & E-MAIL)
   ========================================================================== */
function initRfqForm() {
  const form = document.getElementById('rfq-form');
  const emailBtn = document.getElementById('btn-rfq-email');
  if (!form) return;

  const getFormData = () => ({
    name: document.getElementById('rfq-name')?.value.trim() || '',
    phone: document.getElementById('rfq-phone')?.value.trim() || '',
    service: document.getElementById('rfq-service')?.value || 'Usinagem',
    details: document.getElementById('rfq-details')?.value.trim() || ''
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getFormData();

    let message = `*SOLICITAÇÃO DE ORÇAMENTO — USINAGEM E PRECISÃO*\n\n`;
    message += `*Nome / Empresa:* ${data.name}\n`;
    message += `*Telefone:* ${data.phone}\n`;
    message += `*Serviço:* ${data.service}\n`;
    message += `*Detalhes:* ${data.details}`;

    const url = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Abrindo WhatsApp com sua solicitação de orçamento.');
  });

  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const data = getFormData();
      const subject = `Solicitação de Orçamento - ${data.service} (${data.name})`;
      const body =
        `Olá, equipe Usinagem e Precisão,\n\n` +
        `Gostaria de solicitar um orçamento com os seguintes dados:\n\n` +
        `Nome / Empresa: ${data.name}\n` +
        `Telefone / WhatsApp: ${data.phone}\n` +
        `Serviço: ${data.service}\n` +
        `Detalhes do Serviço:\n${data.details}\n\n` +
        `Aguardo retorno.`;

      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast('Abrindo seu aplicativo de e-mail para envio.');
    });
  }
}

/* ==========================================================================
   5. MODAL DE SOLICITAÇÃO RÁPIDA DE ORÇAMENTO
   ========================================================================== */
function initQuoteModal() {
  const modal = document.getElementById('quote-modal');
  const openButtons = document.querySelectorAll('.open-quote-modal');
  const closeButton = modal?.querySelector('.modal-close');
  const form = document.getElementById('modal-quote-form');
  const emailBtn = document.getElementById('btn-modal-email');
  const serviceSelect = document.getElementById('modal-service');

  if (!modal) return;

  const openModal = (serviceName) => {
    if (serviceName && serviceSelect) {
      selectMatchingOption(serviceSelect, serviceName);
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-service'));
    });
  });

  if (closeButton) closeButton.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  if (form) {
    const getModalData = () => ({
      name: document.getElementById('modal-name')?.value.trim() || '',
      phone: document.getElementById('modal-phone')?.value.trim() || '',
      service: serviceSelect?.value || 'Usinagem',
      desc: document.getElementById('modal-desc')?.value.trim() || ''
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getModalData();

      let message = `*SOLICITAÇÃO DE ORÇAMENTO — USINAGEM E PRECISÃO*\n\n`;
      message += `*Nome / Empresa:* ${data.name}\n`;
      message += `*Telefone:* ${data.phone}\n`;
      message += `*Serviço:* ${data.service}\n`;
      message += `*Detalhes:* ${data.desc}`;

      const url = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      closeModal();
      showToast('Abrindo WhatsApp com sua solicitação de orçamento.');
    });

    if (emailBtn) {
      emailBtn.addEventListener('click', () => {
        if (!form.reportValidity()) return;
        const data = getModalData();
        const subject = `Solicitação de Orçamento - ${data.service} (${data.name})`;
        const body =
          `Olá, equipe Usinagem e Precisão,\n\n` +
          `Nome / Empresa: ${data.name}\n` +
          `Telefone / WhatsApp: ${data.phone}\n` +
          `Serviço: ${data.service}\n` +
          `Detalhes:\n${data.desc}\n\n` +
          `Aguardo retorno.`;

        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        closeModal();
        showToast('Abrindo seu aplicativo de e-mail.');
      });
    }
  }
}

/* ==========================================================================
   6. FILTROS & LIGHTBOX DA GALERIA POR CATEGORIA
   ========================================================================== */
function initGalleryFilters() {
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const cards = document.querySelectorAll('.gallery-card[data-category]');

  if (filterButtons.length === 0) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const descEl = document.getElementById('lightbox-desc');
  const closeBtn = document.getElementById('lightbox-close');
  const ctaBtn = document.getElementById('lightbox-cta');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const allCards = Array.from(document.querySelectorAll('.gallery-card[data-lightbox-src]'));

  if (!lightbox || !imgEl) return;

  let visibleCards = [];
  let currentIndex = 0;

  const renderSlide = (index) => {
    if (visibleCards.length === 0) return;
    currentIndex = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[currentIndex];
    imgEl.src = card.getAttribute('data-lightbox-src') || '';
    imgEl.alt = card.getAttribute('data-lightbox-title') || '';
    if (titleEl) titleEl.textContent = card.getAttribute('data-lightbox-title') || '';
    if (descEl) descEl.textContent = card.getAttribute('data-lightbox-desc') || '';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  allCards.forEach(card => {
    card.addEventListener('click', () => {
      visibleCards = allCards.filter(c => !c.classList.contains('is-hidden'));
      const idx = visibleCards.indexOf(card);
      renderSlide(idx >= 0 ? idx : 0);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (ctaBtn) ctaBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
}

/* ==========================================================================
   7. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherAns = other.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   8. ANIMAÇÃO SUAVE AO ROLAR (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) return;

  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const toObserve = [];

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    // Anima apenas elementos que iniciam abaixo da área visível atual
    if (rect.top > viewportHeight * 0.95) {
      el.classList.add('reveal-pending');
      toObserve.push(el);
    }
  });

  if (toObserve.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: '0px 0px 40px 0px' });

  toObserve.forEach(el => observer.observe(el));
}

/* ==========================================================================
   9. TOAST NOTIFICATION
   ========================================================================== */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
