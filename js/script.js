(function () {
  'use strict';

  const SKILL_DETAILS = {
    speaking: {
      title: 'Speaking Program',
      summary:
        'Build fluent everyday and business conversation skills through live guided practice with native-level mentors.',
      highlights: [
        'Small-group speaking clubs and 1-on-1 pronunciation coaching',
        'Real-life dialogue scenarios tailored to your personal goals',
        'Weekly confidence benchmarks and recorded voice feedback'
      ]
    },
    writing: {
      title: 'Writing Program',
      summary:
        'Master clear structure, tone, and academic or professional writing with line-by-line tutor review.',
      highlights: [
        'Structured essays, emails, and concise storytelling exercises',
        'Detailed grammar and vocabulary refinement on every submission',
        'Practical templates for IELTS, Cambridge, and workplace writing'
      ]
    },
    reading: {
      title: 'Reading Program',
      summary:
        'Expand comprehension speed and active vocabulary with graded editorial texts and interactive checkpoints.',
      highlights: [
        'Curated articles, short stories, and industry publications',
        'Contextual vocabulary cards without rote memorization',
        'Guided critical-reading strategies for exams and daily fluency'
      ]
    },
    listening: {
      title: 'Listening Program',
      summary:
        'Train your ear to understand natural speech speed, regional accents, and podcasts without subtitles.',
      highlights: [
        'Audio briefings recorded by speakers from 6 countries',
        'Interactive dictation and comprehension drills',
        'Progressive tempo control from beginner to native speed'
      ]
    }
  };

  const LEGAL_DOCS = {
    terms: {
      title: 'Terms and Conditions',
      paragraphs: [
        'Enrollment in Britlex self-study modules, live group sessions, and personal tuition is billed monthly and can be paused or cancelled anytime before the next billing cycle.',
        'All study materials, audio exercises, and recorded lessons are provided for individual learning use.'
      ]
    },
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'Britlex collects only the contact details you submit when requesting a placement consultation or subscribing to study resources.',
        'We never sell or share learner email addresses with third-party advertisers, and you can unsubscribe with a single click.'
      ]
    },
    cookies: {
      title: 'Cookie Policy',
      paragraphs: [
        'We use strictly necessary functional storage to remember your lesson preferences and keep your session smooth.',
        'No invasive cross-site tracking cookies are enabled on this website.'
      ]
    }
  };

  // ---------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerCloseTriggers = document.querySelectorAll('[data-close-drawer]');

  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const closeBtn = mobileDrawer.querySelector('.drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || !menuToggle || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuToggle.focus();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  drawerCloseTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', closeDrawer);
  });

  // ---------------------------------------------------------------------------
  // Accessible Shared Modal
  // ---------------------------------------------------------------------------
  const modal = document.getElementById('info-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseTriggers = document.querySelectorAll('[data-close-modal]');
  let lastFocusedElement = null;

  function openModal(title, renderBodyFn) {
    if (!modal || !modalTitle || !modalBody) return;
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = '';
    renderBodyFn(modalBody);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  modalCloseTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeModal();
      } else if (mobileDrawer && !mobileDrawer.hidden) {
        closeDrawer();
      }
    }
  });

  // Skill "Learn more" buttons
  document.querySelectorAll('[data-skill]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-skill');
      const detail = SKILL_DETAILS[key];
      if (!detail) return;

      openModal(detail.title, function (container) {
        const intro = document.createElement('p');
        intro.textContent = detail.summary;

        const list = document.createElement('ul');
        list.className = 'modal__list';
        detail.highlights.forEach(function (item) {
          const li = document.createElement('li');
          li.textContent = item;
          list.appendChild(li);
        });

        const actions = document.createElement('div');
        actions.className = 'modal__actions';

        const pricingLink = document.createElement('a');
        pricingLink.href = '#pricing';
        pricingLink.className = 'btn btn--primary btn--modal';
        pricingLink.textContent = 'View Pricing Plans';
        pricingLink.addEventListener('click', closeModal);

        actions.appendChild(pricingLink);
        container.appendChild(intro);
        container.appendChild(list);
        container.appendChild(actions);
      });
    });
  });

  // "Let's Talk" buttons
  document.querySelectorAll('[data-open-talk]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeDrawer();
      openModal('Book a Free Consultation', function (container) {
        const intro = document.createElement('p');
        intro.textContent =
          'Leave your name and email to schedule a 15-minute level assessment with a Britlex teacher.';

        const form = document.createElement('form');
        form.className = 'modal__form';
        form.noValidate = true;

        const nameField = document.createElement('div');
        nameField.className = 'modal__field';
        const nameLabel = document.createElement('label');
        nameLabel.className = 'modal__label';
        nameLabel.setAttribute('for', 'talk-name');
        nameLabel.textContent = 'Your name';
        const nameInput = document.createElement('input');
        nameInput.id = 'talk-name';
        nameInput.className = 'modal__input';
        nameInput.type = 'text';
        nameInput.placeholder = 'Alex Morgan';
        nameInput.required = true;
        nameField.appendChild(nameLabel);
        nameField.appendChild(nameInput);

        const emailField = document.createElement('div');
        emailField.className = 'modal__field';
        const emailLabel = document.createElement('label');
        emailLabel.className = 'modal__label';
        emailLabel.setAttribute('for', 'talk-email');
        emailLabel.textContent = 'E-mail address';
        const emailInput = document.createElement('input');
        emailInput.id = 'talk-email';
        emailInput.className = 'modal__input';
        emailInput.type = 'email';
        emailInput.placeholder = 'alex@example.com';
        emailInput.required = true;
        emailField.appendChild(emailLabel);
        emailField.appendChild(emailInput);

        const feedback = document.createElement('p');
        feedback.className = 'form-feedback';
        feedback.setAttribute('role', 'status');

        const submitBtn = document.createElement('button');
        submitBtn.type = 'submit';
        submitBtn.className = 'btn btn--primary btn--modal';
        submitBtn.textContent = 'Request Callback';

        form.addEventListener('submit', function (event) {
          event.preventDefault();
          const nameVal = nameInput.value.trim();
          const emailVal = emailInput.value.trim();
          if (!nameVal) {
            feedback.className = 'form-feedback form-feedback--error';
            feedback.textContent = 'Please enter your name.';
            nameInput.focus();
            return;
          }
          if (!isValidEmail(emailVal)) {
            feedback.className = 'form-feedback form-feedback--error';
            feedback.textContent = 'Please enter a valid e-mail address.';
            emailInput.focus();
            return;
          }
          feedback.className = 'form-feedback form-feedback--success';
          feedback.textContent =
            'Thank you, ' + nameVal + '. Our academic coordinator will contact you shortly.';
          form.reset();
        });

        form.appendChild(nameField);
        form.appendChild(emailField);
        form.appendChild(submitBtn);
        form.appendChild(feedback);
        container.appendChild(intro);
        container.appendChild(form);
      });
    });
  });

  // Footer legal links
  document.querySelectorAll('[data-legal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-legal');
      const doc = LEGAL_DOCS[key];
      if (!doc) return;

      openModal(doc.title, function (container) {
        doc.paragraphs.forEach(function (text) {
          const p = document.createElement('p');
          p.textContent = text;
          container.appendChild(p);
        });
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Newsletter Form Validation & Feedback
  // ---------------------------------------------------------------------------
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterFeedback = document.getElementById('newsletter-feedback');

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterEmail.addEventListener('input', function () {
      if (newsletterEmail.getAttribute('aria-invalid') === 'true') {
        newsletterEmail.removeAttribute('aria-invalid');
        newsletterFeedback.textContent = '';
        newsletterFeedback.className = 'form-feedback';
      }
    });

    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const value = newsletterEmail.value.trim();

      if (!value) {
        newsletterEmail.setAttribute('aria-invalid', 'true');
        newsletterFeedback.className = 'form-feedback form-feedback--error';
        newsletterFeedback.textContent = 'Please enter your e-mail address before subscribing.';
        newsletterEmail.focus();
        return;
      }

      if (!isValidEmail(value)) {
        newsletterEmail.setAttribute('aria-invalid', 'true');
        newsletterFeedback.className = 'form-feedback form-feedback--error';
        newsletterFeedback.textContent = 'Please enter a valid e-mail address (for example, name@domain.com).';
        newsletterEmail.focus();
        return;
      }

      newsletterEmail.removeAttribute('aria-invalid');
      newsletterFeedback.className = 'form-feedback form-feedback--success';
      newsletterFeedback.textContent =
        'Subscribed! Check ' + value + ' for your free English level test and study tips.';
      newsletterForm.reset();
    });
  }
})();
