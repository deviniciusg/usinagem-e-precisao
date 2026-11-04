/**
 * USINAGEM E PRECISÃO - SINOP / MT
 * Lógica Interativa e Simulador de Cotações (Indusmart Reference)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCapabilityTabs();
  initFaqAccordion();
  initModal();
  initFileUpload();
});

// Número oficial de WhatsApp para atendimento em Sinop/MT
const WHATSAPP_PHONE = '5566996455493'; 

/* ==========================================================================
   1. NAVBAR & SCROLL
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');

  // Adiciona sombra e blur ao rolar a página
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle do menu mobile
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const isExpanded = navLinks.classList.contains('mobile-open');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Fecha o menu mobile ao clicar em um link
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }
}

/* ==========================================================================
   2. TABS DE CAPACIDADES & SERVIÇOS
   ========================================================================== */
function initCapabilityTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      // Atualiza botões
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Atualiza conteúdos
      tabContents.forEach(content => {
        if (content.id === targetId) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });
}

/* ==========================================================================
   3. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Fecha outros abertos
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
   5. MODAL DE ORÇAMENTO RÁPIDO
   ========================================================================== */
function initModal() {
  const modal = document.getElementById('quote-modal');
  const openButtons = document.querySelectorAll('.open-quote-modal');
  const closeButton = document.querySelector('.modal-close');
  const modalForm = document.getElementById('modal-quote-form');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('active');
    });
  });

  if (closeButton && modal) {
    closeButton.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  // Fecha clicando no backdrop
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Envio do formulário do Modal
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-name')?.value || 'Cliente';
      const phone = document.getElementById('modal-phone')?.value || '';
      const service = document.getElementById('modal-service')?.value || 'Usinagem em Geral';
      const description = document.getElementById('modal-desc')?.value || '';

      let text = `*NOVA COTAÇÃO RÁPIDA - USINAGEM E PRECISÃO*\n\n`;
      text += `👤 *Nome / Empresa:* ${name}\n`;
      text += `📞 *Telefone:* ${phone}\n`;
      text += `⚙️ *Serviço de Interesse:* ${service}\n`;
      if (description) {
        text += `📄 *Observações:* ${description}\n`;
      }
      text += `\n📍 Atendimento Sinop e Norte de Mato Grosso.`;

      const encodedUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
      window.open(encodedUrl, '_blank');

      if (modal) modal.classList.remove('active');
      showToast('Obrigado! Redirecionando para o WhatsApp comercial.');
    });
  }
}

/* ==========================================================================
   6. SIMULAÇÃO DE UPLOAD DE ARQUIVOS (DESENHO / FOTO)
   ========================================================================== */
function initFileUpload() {
  const uploadZones = document.querySelectorAll('.upload-zone');

  uploadZones.forEach(zone => {
    const fileInput = zone.querySelector('input[type="file"]');
    const label = zone.querySelector('p');

    if (!fileInput) return;

    zone.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const sizeKb = Math.round(file.size / 1024);
        if (label) {
          label.innerHTML = `<strong>Arquivo selecionado:</strong> ${file.name} (${sizeKb} KB)`;
        }
        zone.style.borderColor = 'var(--primary)';
        zone.style.backgroundColor = 'var(--primary-subtle)';
        showToast(`Arquivo ${file.name} anexado com sucesso!`);
      }
    });

    // Drag and Drop
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.style.borderColor = 'var(--primary)';
    });

    zone.addEventListener('dragleave', () => {
      zone.style.borderColor = '#CBD5E1';
    });

    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      if (e.dataTransfer.files.length > 0) {
        fileInput.files = e.dataTransfer.files;
        const file = e.dataTransfer.files[0];
        const sizeKb = Math.round(file.size / 1024);
        if (label) {
          label.innerHTML = `<strong>Arquivo selecionado:</strong> ${file.name} (${sizeKb} KB)`;
        }
        zone.style.borderColor = 'var(--primary)';
        zone.style.backgroundColor = 'var(--primary-subtle)';
        showToast(`Arquivo ${file.name} anexado!`);
      }
    });
  });
}

/* ==========================================================================
   7. TOAST NOTIFICATIONS
   ========================================================================== */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

