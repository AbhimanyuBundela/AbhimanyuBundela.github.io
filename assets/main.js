(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const filterButtons = [...document.querySelectorAll('.filter-chip')];
  const projects = [...document.querySelectorAll('.project-card')];
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projects.forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
    });
  }));

  const email = (config.email || '').trim().replace(/^mailto:/i, '');
  const contactButton = document.getElementById('contact-button');
  const subject = 'Game development collaboration';
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (contactButton && isValidEmail) {
    if (email.toLowerCase().endsWith('@gmail.com')) {
      // Open Gmail's compose screen in a browser tab. This works even when
      // Windows has no default desktop mail application configured.
      const gmailCompose = new URL('https://mail.google.com/mail/');
      gmailCompose.searchParams.set('view', 'cm');
      gmailCompose.searchParams.set('fs', '1');
      gmailCompose.searchParams.set('to', email);
      gmailCompose.searchParams.set('su', subject);
      contactButton.href = gmailCompose.toString();
      contactButton.target = '_blank';
      contactButton.rel = 'noopener noreferrer';
    } else {
      // Keep the @ sign intact in the mailto recipient. Only encode the subject.
      contactButton.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
      contactButton.removeAttribute('target');
      contactButton.removeAttribute('rel');
    }
    contactButton.removeAttribute('aria-disabled');
  } else if (contactButton) {
    contactButton.href = '#contact';
    contactButton.addEventListener('click', event => {
      event.preventDefault();
      alert('Add a valid contact email in assets/config.js, then refresh the page.');
    });
  }

  // Reveal sections as they enter the viewport. Content remains visible without JS.
  const revealTargets = document.querySelectorAll('.section-kicker, .project-card, .plugin-item, .expertise-card, .process-step');
  if ('IntersectionObserver' in window) {
    revealTargets.forEach(item => item.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(item => observer.observe(item));
  }

  // Project cards open an accessible detail panel when activated.
  const dialog = document.getElementById('project-dialog');
  if (dialog) {
    const title = document.getElementById('dialog-title');
    const description = document.getElementById('dialog-description');
    const tags = document.getElementById('dialog-tags');
    const close = dialog.querySelector('.dialog-close');
    projects.forEach(card => {
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open ${card.querySelector('h3').textContent} details`);
      const open = () => {
        title.textContent = card.querySelector('h3').textContent;
        description.textContent = card.querySelector('.project-info p').textContent;
        tags.innerHTML = '';
        card.querySelectorAll('.project-meta span').forEach(tag => {
          const span = document.createElement('span');
          span.textContent = tag.textContent;
          tags.appendChild(span);
        });
        dialog.showModal();
      };
      card.addEventListener('click', event => {
        if (event.target.closest('a')) return;
        open();
      });
      card.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }
})();
