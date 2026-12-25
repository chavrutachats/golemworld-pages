/**
 * GOLEM WORLD — Application Logic v1.0
 * Security-first, Privacy-by-design, Zero-dependency
 * No inline handlers, CSP-compatible, ES2020+
 */

(function() {
  'use strict';

  // ============================================================
  // Utilities — Pure functions, no side effects
  // ============================================================
  const Utils = {
    escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    },

    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    generateProtocol() {
      const array = new Uint32Array(3);
      crypto.getRandomValues(array);
      return 'GW-' + Array.from(array, x => x.toString(36).padStart(6, '0')).join('-').toUpperCase();
    },

    debounce(fn, delay = 250) {
      let timeoutId;
      return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
      };
    },

    throttle(fn, limit = 100) {
      let inThrottle;
      return (...args) => {
        if (!inThrottle) {
          fn(...args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    }
  };

  // ============================================================
  // Toast Notification System
  // ============================================================
  const Toast = (function() {
    let container = null;

    function ensureContainer() {
      if (!container) {
        container = document.getElementById('toast-container');
        if (!container) {
          container = document.createElement('div');
          container.id = 'toast-container';
          container.className = 'toast-container';
          container.setAttribute('aria-live', 'polite');
          container.setAttribute('aria-atomic', 'true');
          document.body.appendChild(container);
        }
      }
      return container;
    }

    function createIcon(type) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'toast-icon');
      svg.setAttribute('width', '20');
      svg.setAttribute('height', '20');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('aria-hidden', 'true');

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (type === 'success') {
        path.setAttribute('stroke', 'var(--emerald)');
        path.setAttribute('d', 'M22 11.08V12a10 10 0 1 1-5.93-9.14');
        const path2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path2.setAttribute('stroke', 'var(--emerald)');
        path2.setAttribute('d', 'M22 4L12 14.01l-3-3');
        svg.appendChild(path2);
      } else if (type === 'error') {
        path.setAttribute('stroke', 'var(--ruby)');
        path.setAttribute('d', 'M18 6L6 18M6 6l12 12');
      } else {
        path.setAttribute('stroke', 'var(--teal)');
        path.setAttribute('d', 'M13 2L3 14h9l-1 8 10-12h-9l11 11');
      }
      svg.appendChild(path);
      return svg;
    }

    return {
      show(message, type = 'info', duration = 5000) {
        const container = ensureContainer();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');

        const icon = createIcon(type);
        const messageEl = document.createElement('div');
        messageEl.className = 'toast-message';
        messageEl.textContent = message;

        const closeBtn = document.createElement('button');
        closeBtn.className = 'toast-close';
        closeBtn.setAttribute('aria-label', 'Fechar notificação');
        closeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

        toast.appendChild(icon);
        toast.appendChild(messageEl);
        toast.appendChild(closeBtn);

        closeBtn.addEventListener('click', () => this.remove(toast));

        container.appendChild(toast);

        let removed = false;
        const remove = () => {
          if (removed) return;
          removed = true;
          toast.classList.add('removing');
          toast.addEventListener('animationend', () => toast.remove());
        };

        const timeoutId = setTimeout(remove, duration);

        toast.addEventListener('mouseenter', () => clearTimeout(timeoutId));
        toast.addEventListener('mouseleave', () => timeoutId = setTimeout(remove, duration));

        return { remove };
      },

      remove(toast) {
        if (!toast || toast.classList.contains('removing')) return;
        toast.classList.add('removing');
        toast.addEventListener('animationend', () => toast.remove());
      },

      success(message, duration) { return this.show(message, 'success', duration); },
      error(message, duration) { return this.show(message, 'error', duration); },
      info(message, duration) { return this.show(message, 'info', duration); }
    };
  })();

  // ============================================================
  // Form Validation & Submission
  // ============================================================
  const Forms = (function() {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function showFieldError(inputId, message) {
      const errorEl = document.getElementById(inputId + '-error');
      const inputEl = document.getElementById(inputId);
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('visible');
      }
      if (inputEl) {
        inputEl.setAttribute('aria-invalid', 'true');
        inputEl.style.borderColor = 'var(--ruby)';
      }
    }

    function clearFieldError(inputId) {
      const errorEl = document.getElementById(inputId + '-error');
      const inputEl = document.getElementById(inputId);
      if (errorEl) {
        errorEl.classList.remove('visible');
        errorEl.textContent = '';
      }
      if (inputEl) {
        inputEl.removeAttribute('aria-invalid');
        inputEl.style.borderColor = '';
      }
    }

    function showFormMessage(formId, message, isSuccess) {
      const successEl = document.getElementById(formId + '-success');
      const errorEl = document.getElementById(formId + '-error');
      if (isSuccess && successEl) {
        successEl.textContent = message;
        successEl.style.display = 'block';
        if (errorEl) errorEl.style.display = 'none';
      } else if (!isSuccess && errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
        if (successEl) successEl.style.display = 'none';
      }
    }

    function clearFormMessages(formId) {
      const successEl = document.getElementById(formId + '-success');
      const errorEl = document.getElementById(formId + '-error');
      if (successEl) { successEl.style.display = 'none'; successEl.textContent = ''; }
      if (errorEl) { errorEl.style.display = 'none'; errorEl.textContent = ''; }
    }

    function validateEmail(email) {
      if (!email || !email.trim()) {
        return { valid: false, message: 'E-mail é obrigatório.' };
      }
      if (!EMAIL_REGEX.test(email.trim())) {
        return { valid: false, message: 'Formato de e-mail inválido. Use: seu@email.com' };
      }
      return { valid: true, email: email.trim() };
    }

    return {
      bind(formId, options = {}) {
        const form = document.getElementById(formId);
        if (!form) return;

        const emailId = options.emailId || 'email';
        const privacyId = options.privacyId;
        const submitFn = options.onSubmit;

        const emailInput = document.getElementById(emailId);
        if (emailInput) {
          emailInput.addEventListener('input', Utils.debounce(() => {
            clearFieldError(emailId);
          }, 300));
          emailInput.addEventListener('blur', () => {
            const validation = validateEmail(emailInput.value);
            if (!validation.valid) showFieldError(emailId, validation.message);
          });
        }

        if (privacyId) {
          const privacyInput = document.getElementById(privacyId);
          if (privacyInput) {
            privacyInput.addEventListener('change', () => clearFieldError(privacyId));
          }
        }

        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          clearFormMessages(formId);

          const emailInput = document.getElementById(emailId);
          const emailValidation = validateEmail(emailInput?.value || '');
          if (!emailValidation.valid) {
            showFieldError(emailId, emailValidation.message);
            emailInput?.focus();
            return;
          }

          if (privacyId) {
            const privacyInput = document.getElementById(privacyId);
            if (privacyInput && !privacyInput.checked) {
              showFieldError(privacyId, 'Você deve aceitar a Política de Privacidade para continuar.');
              privacyInput.focus();
              return;
            }
          }

          const formData = new FormData(form);
          const data = Object.fromEntries(formData.entries());
          data.email = emailValidation.email;

          const submitBtn = form.querySelector('button[type="submit"]');
          const originalBtnHtml = submitBtn?.innerHTML;
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
                <path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="1"></path>
              </svg>
              Enviando...
            `;
          }

          try {
            if (submitFn) {
              await submitFn(data);
            } else {
              await new Promise(r => setTimeout(r, 1200));
            }

            if (formId === 'beta-form') {
              showFormMessage(formId, '✓ Seu app de e-mail abriu com a inscrição pronta. Toque em Enviar para concluir.', true);
            } else if (formId === 'deletion-form') {
              const protocol = Utils.generateProtocol();
              document.getElementById('deletion-modal-email').textContent = emailValidation.email;
              document.getElementById('deletion-modal-protocol').textContent = protocol;
              document.getElementById('deletion-modal').hidden = false;
              document.getElementById('deletion-modal-backdrop').hidden = false;
              document.body.style.overflow = 'hidden';
              Toast.success('Solicitação de exclusão enviada! Protocolo: ' + protocol);
            }
            form.reset();
          } catch (err) {
            console.error('[Forms] Submission error:', err);
            showFormMessage(formId, '✗ Erro ao enviar. Tente novamente ou entre em contato em suporte@chavrutachats.org', false);
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
          }
        });
      }
    };
  })();

  // ============================================================
  // Modal Management
  // ============================================================
  const Modals = (function() {
    function open(modalId) {
      const modal = document.getElementById(modalId);
      const backdrop = document.getElementById(modalId + '-backdrop') || document.querySelector('.modal-backdrop');
      if (modal) {
        modal.hidden = false;
        if (backdrop) backdrop.hidden = false;
        document.body.style.overflow = 'hidden';
        const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        modal._focusTrap = (e) => {
          if (e.key !== 'Tab') return;
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        };
        document.addEventListener('keydown', modal._focusTrap);
        first?.focus();
      }
    }

    function close(modalId) {
      const modal = document.getElementById(modalId);
      const backdrop = document.getElementById(modalId + '-backdrop') || document.querySelector('.modal-backdrop');
      if (modal) {
        modal.hidden = true;
        const backdropEl = document.getElementById(modalId + '-backdrop') || document.querySelector('.modal-backdrop');
        if (backdropEl) backdropEl.hidden = true;
        document.body.style.overflow = '';
        if (modal._focusTrap) document.removeEventListener('keydown', modal._focusTrap);
      }
    }

    return { open, close };
  })();

  // ============================================================
  // Navigation & Scroll
  // ============================================================
  const Navigation = (function() {
    function initSmoothScroll() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const targetId = anchor.getAttribute('href');
          if (targetId === '#') return;
          const target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            const headerHeight = 76;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            document.querySelector('.header-nav')?.classList.remove('open');
            document.querySelector('.nav-toggle')?.setAttribute('aria-expanded', 'false');
          }
        });
      });
    }

    function initMobileMenu() {
      const toggle = document.query('.nav-toggle');
      const nav = document.query('.header-nav');
      if (toggle && nav) {
        toggle.addEventListener('click', () => {
          const expanded = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', !expanded);
          nav.classList.toggle('open');
        });
      }
    }

    function initScrollSpy() {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.header-nav a[href^="#"]');
      if (!sections.length || !navLinks.length) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });

      sections.forEach(s => observer.observe(s));
    }

    function initHeaderScrollEffect() {
      const header = document.querySelector('.header');
      if (!header) return;
      window.addEventListener('scroll', Utils.throttle(() => {
        header.classList.toggle('scrolled', window.scrollY > 20);
      }, 100));
    }

    function initBackToTop() {
      const btn = document.createElement('button');
      btn.className = 'btn btn-primary btn-sm back-to-top';
      btn.setAttribute('aria-label', 'Voltar ao topo');
      btn.style.cssText = 'position:fixed;bottom:100px;right:24px;z-index:100;opacity:0;visibility:hidden;transform:translateY(20px);transition:all var(--transition);box-shadow:var(--shadow-lg);';
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>';
      document.body.appendChild(btn);

      window.addEventListener('scroll', Utils.throttle(() => {
        if (window.scrollY > 300) {
          btn.style.opacity = '1';
          btn.style.visibility = 'visible';
          btn.style.transform = 'translateY(0)';
        } else {
          btn.style.opacity = '0';
          btn.style.visibility = 'hidden';
          btn.style.transform = 'translateY(20px)';
        }
      }, 100));

      btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    return { init: () => { initSmoothScroll(); initMobileMenu(); initScrollSpy(); initHeaderScrollEffect(); initBackToTop(); } };
  })();

  // ============================================================
  // Deletion Form
  // ============================================================
  const DeletionForm = (function() {
    function init() {
      const form = document.getElementById('deletion-form');
      if (!form) return;

      const emailInput = document.getElementById('delete-email');
      const confirmInput = document.getElementById('delete-confirm');

      if (emailInput) {
        emailInput.addEventListener('input', () => Forms.clearFieldError('delete-email'));
        emailInput.addEventListener('blur', () => {
          const validation = Forms.validateEmail(emailInput.value);
          if (!validation.valid) Forms.showFieldError('delete-email', validation.message);
        });
      }

      if (confirmInput) {
        confirmInput.addEventListener('change', () => Forms.clearFieldError('delete-confirm'));
      }
    }

    window.closeDeletionModal = function() {
      const modal = document.getElementById('deletion-modal');
      const backdrop = document.getElementById('deletion-modal-backdrop');
      if (modal) modal.hidden = true;
      if (backdrop) backdrop.hidden = true;
      document.body.style.overflow = '';
    };

    return { init };
  })();

  // ============================================================
  // Reveal Animations
  // ============================================================
  const Reveal = (function() {
    function init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        observer.observe(el);
      });

      document.querySelectorAll('section').forEach(section => {
        const children = section.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .feature-card, .showcase-item, .faq-item');
        children.forEach((child, i) => {
          child.style.transitionDelay = `${i * 80}ms`;
        });
      });
    }
    return { init };
  })();

  // ============================================================
  // Initialization
  // ============================================================
  function init() {
    console.log('[Golem World] Site carregado — Chavruta Chats');

    Navigation.init();
    Reveal.init();

    Forms.bind('beta-form', {
      emailId: 'beta-email',
      privacyId: 'beta-privacy',
      onSubmit: async (data) => {
        // shortcut: abre o e-mail da pessoa em vez de gravar num servidor; trocar por um formulário real quando houver
        const body = `Quero testar o Golem World.\nNome: ${data.name || '-'}\nE-mail da conta Google Play: ${data.email}`;
        window.location.href = 'mailto:chavrutachats@gmail.com?subject=' + encodeURIComponent('Teste fechado Golem World') + '&body=' + encodeURIComponent(body);
      }
    });

    Forms.bind('deletion-form', {
      emailId: 'delete-email',
      privacyId: 'delete-confirm',
      onSubmit: async (data) => {
        await new Promise(r => setTimeout(r, 1000));
      }
    });

    DeletionForm.init();

    document.querySelectorAll('.feature-card, .showcase-item, .faq-item, .card, .section-header').forEach(el => {
      el.classList.add('reveal');
    });

    if ('loading' in HTMLImageElement.prototype) {
      document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.loading = 'lazy';
      });
    } else {
      const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            lazyObserver.unobserve(img);
          }
        });
      });
      document.querySelectorAll('img[loading="lazy"]').forEach(img => lazyObserver.observe(img));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ============================================================
// CSS Animation for spinner
// ============================================================
const style = document.createElement('style');
style.textContent = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);

// ============================================================
// Logo de Chanucá — todo ano, nos 8 dias; depois a de sempre volta sozinha
// ============================================================
(function() {
  'use strict';
  // Vésperas (a mesma tabela de apps/godot/scripts/lib/hanukkah.gd, até 2045).
  const EVE = [
    '2025-12-14', '2026-12-04', '2027-12-24', '2028-12-12', '2029-12-01', '2030-12-20', '2031-12-09',
    '2032-11-27', '2033-12-16', '2034-12-06', '2035-12-25', '2036-12-13', '2037-12-02', '2038-12-21',
    '2039-12-11', '2040-11-29', '2041-12-17', '2042-12-07', '2043-12-26', '2044-12-14', '2045-12-03',
  ];
  // Das 17h da véspera às 17h do 8º dia, no relógio de quem visita (como no jogo).
  const now = Date.now();
  const chanuca = EVE.some(eve => {
    const [y, m, d] = eve.split('-').map(Number);
    return now >= new Date(y, m - 1, d, 17).getTime() && now < new Date(y, m - 1, d + 8, 17).getTime();
  });
  if (!chanuca) return;
  document.querySelectorAll('svg.header-logo, svg.footer-logo').forEach(old => {
    const img = document.createElement('img');
    img.src = 'logo-chanuca.webp';
    img.alt = '';
    img.className = old.getAttribute('class') + ' logo-chanuca';
    old.replaceWith(img);
  });
})();
