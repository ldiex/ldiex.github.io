const NAV_SECTION_IDS = Object.keys(SECTION_ICONS);

/* ============================================
 * Data Rendering
 * ============================================ */

function renderSocialLinks() {
  const container = document.getElementById('social-links-container');
  if (!container) return;

  container.innerHTML = socialLinks.map(link => `
    <a href="${link.url}" class="link-btn">
      <svg class="social-icon" viewBox="${link.viewBox}" aria-hidden="true">
        <path d="${link.path}"/>
      </svg>
      ${link.label}
    </a>
  `).join('');
}

function createIconEl(iconClass, extraClass) {
  const icon = document.createElement('i');
  icon.className = `${iconClass} ${extraClass}`;
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function renderSectionIcons() {
  document.querySelectorAll('.nav-link[data-target]').forEach(link => {
    const iconClass = SECTION_ICONS[link.dataset.target];
    if (iconClass) {
      link.prepend(createIconEl(iconClass, 'nav-link-icon'));
    }
  });

  NAV_SECTION_IDS.forEach(id => {
    const iconClass = SECTION_ICONS[id];
    const heading = document.querySelector(`#${id} h2`);
    if (iconClass && heading) {
      heading.prepend(createIconEl(iconClass, 'section-icon'));
    }
  });
}

function renderPublications() {
  const container = document.getElementById('publications-container');

  publications.forEach(pub => {
    const article = document.createElement('article');
    article.className = 'card';
    article.dataset.highlighted = String(pub.highlighted);
    article.hidden = !pub.highlighted;

    const authorsHTML = pub.authors.map(author => {
      const nameHTML = author.isSelf
        ? `<strong>${author.name}</strong>`
        : author.url
          ? `<a href="${author.url}">${author.name}</a>`
          : author.name;
      const equalMark = author.equal ? '<sup>*</sup>' : '';
      return `<span class="author-name">${nameHTML}${equalMark}</span>`;
    }).join(', ');

    const linksHTML = pub.links.map(link =>
      `<a href="${link.url}" class="pub-link">${link.text}</a>`
    ).join(' / ');

    const titleHTML = pub.links.length > 0
      ? `<a href="${pub.links[0].url}">${pub.title}</a>`
      : pub.title;
    const venueHTML = linksHTML ? `${pub.venue} / ${linksHTML}` : pub.venue;

    article.innerHTML = `
      <div class="card-content">
        <h3 class="card-title">
          ${titleHTML}
        </h3>
        <div class="card-authors">
          ${authorsHTML}
        </div>
        <div class="card-venue">
          ${venueHTML}
        </div>
      </div>
    `;

    container.appendChild(article);
  });

  const filtersGroup = document.querySelector('.publication-filters');
  const filterButtons = document.querySelectorAll('.publication-filter');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (filtersGroup) {
        filtersGroup.dataset.active = button.dataset.filter;
      }
      filterButtons.forEach(filter => {
        filter.setAttribute('aria-pressed', String(filter === button));
      });
      container.querySelectorAll('.card').forEach(article => {
        article.hidden = button.dataset.filter === 'selected' && article.dataset.highlighted !== 'true';
      });
    });
  });
}

function renderLogoHTML(item) {
  if (!item.logo) return '';
  const classes = ['bio-logo', 'card-logo', item.logoClass].filter(Boolean).join(' ');
  return `<img src="${item.logo}" alt="" class="${classes}" aria-hidden="true">`;
}

function renderEducation() {
  const container = document.getElementById('education-container');

  education.forEach(edu => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <div class="card-content">
        <div class="exp-header">
          <h3>${renderLogoHTML(edu)}${edu.school}</h3>
          <span class="exp-date">${edu.date}</span>
        </div>
        <div class="exp-role">${edu.degree}</div>
        <div class="text-secondary-sm">
          ${edu.location} | ${edu.detail}
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderExperience() {
  experiences.forEach(exp => {
    const container = document.getElementById(`${exp.category}-experience-container`);
    const card = document.createElement('div');
    card.className = 'card experience-card';

    card.innerHTML = `
      <div class="card-content">
        <div class="exp-header">
          <h3>${renderLogoHTML(exp)}${exp.organization}</h3>
          <span class="exp-date">${exp.date}</span>
        </div>
        <div class="text-secondary-sm">
          ${[exp.direction, exp.description].filter(Boolean).join(' | ')}
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderAwards() {
  const container = document.getElementById('awards-container');

  awards.forEach(award => {
    const li = document.createElement('li');
    li.className = 'news-item';
    const nameHTML = award.isStrong
      ? `<em><strong>${award.text}</strong></em>`
      : `<em>${award.text}</em>`;
    li.innerHTML = `
      <span class="news-date">${award.year}</span>
      <span>${nameHTML}${award.detail ? ', ' + award.detail : ''}</span>
    `;
    container.appendChild(li);
  });
}

function renderServices() {
  const container = document.getElementById('services-container');

  services.forEach(service => {
    const li = document.createElement('li');
    li.className = 'news-item';
    li.innerHTML = `
      <span class="news-date services-date">${service.role}</span>
      <span>${service.detail}</span>
    `;
    container.appendChild(li);
  });
}

/* ============================================
 * UI Initialization
 * ============================================ */

function initTheme() {
  const themeButtons = document.querySelectorAll('.theme-btn');
  const html = document.documentElement;

  function getEffectiveTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return 'light';
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
  }

  function updateActiveButton() {
    const effectiveTheme = getEffectiveTheme();
    themeButtons.forEach(btn => {
      const isActive = btn.dataset.theme === effectiveTheme;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  applyTheme(getEffectiveTheme());
  updateActiveButton();

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      localStorage.setItem('theme', theme);
      applyTheme(theme);
      updateActiveButton();
    });
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const savedTheme = localStorage.getItem('theme');
    if (!savedTheme || (savedTheme !== 'light' && savedTheme !== 'dark')) {
      applyTheme(getEffectiveTheme());
      updateActiveButton();
    }
  });
}

function initNavigation() {
  const topNav = document.getElementById('top-nav');
  const navInner = topNav?.querySelector('.nav-inner');
  const navLinks = document.querySelector('.nav-links');
  const themeSwitcher = topNav?.querySelector('.theme-switcher');
  const indicator = navLinks?.querySelector('.nav-indicator');
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const linkById = new Map(links.map(link => [link.dataset.target, link]));
  const sections = NAV_SECTION_IDS
    .map(id => document.getElementById(id))
    .filter(section => section && linkById.has(section.id));

  if (!navLinks || !indicator || sections.length === 0) return;

  let currentActiveId = null;
  let isProgrammaticScroll = false;
  let scrollUnlockTimer = 0;
  let scrollRaf = 0;

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function positionIndicator(link, animate = true) {
    const left = link.offsetLeft;
    const top = link.offsetTop;
    const width = link.offsetWidth;
    const height = link.offsetHeight;

    if (!animate) {
      indicator.style.transition = 'none';
    }

    indicator.style.width = `${width}px`;
    indicator.style.height = `${height}px`;
    indicator.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    indicator.style.opacity = '1';

    if (!animate) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  }

  function keepLinkInView(link, animate = true) {
    if (navLinks.scrollWidth <= navLinks.clientWidth) return;
    const margin = 12;
    const linkLeft = link.offsetLeft;
    const linkRight = linkLeft + link.offsetWidth;
    const viewLeft = navLinks.scrollLeft;
    const viewRight = viewLeft + navLinks.clientWidth;
    let nextScrollLeft = null;

    if (linkLeft - margin < viewLeft) {
      nextScrollLeft = Math.max(0, linkLeft - margin);
    } else if (linkRight + margin > viewRight) {
      nextScrollLeft = linkRight + margin - navLinks.clientWidth;
    }

    if (nextScrollLeft !== null) {
      navLinks.scrollTo({
        left: nextScrollLeft,
        behavior: animate && !prefersReducedMotion() ? 'smooth' : 'auto'
      });
    }
  }

  function setActiveSection(id, animate = true) {
    const activeLink = linkById.get(id);
    if (!activeLink) return;
    currentActiveId = id;

    links.forEach(link => {
      const isActive = link === activeLink;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    positionIndicator(activeLink, animate);
    keepLinkInView(activeLink, animate);
  }

  function getCurrentSectionId() {
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
      return sections[sections.length - 1].id;
    }

    const triggerLine = (topNav ? topNav.offsetHeight : 52) + 36;
    let activeId = sections[0].id;

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= triggerLine) {
        activeId = section.id;
      }
    });

    return activeId;
  }

  function unlockProgrammaticScroll() {
    if (!isProgrammaticScroll) return;
    isProgrammaticScroll = false;
    window.clearTimeout(scrollUnlockTimer);
    window.removeEventListener('scrollend', unlockProgrammaticScroll);
    window.removeEventListener('wheel', unlockProgrammaticScroll);
    window.removeEventListener('touchstart', unlockProgrammaticScroll);
  }

  function beginProgrammaticScroll() {
    unlockProgrammaticScroll();
    isProgrammaticScroll = true;
    if ('onscrollend' in window) {
      window.addEventListener('scrollend', unlockProgrammaticScroll, { once: true });
    }
    window.addEventListener('wheel', unlockProgrammaticScroll, { once: true, passive: true });
    window.addEventListener('touchstart', unlockProgrammaticScroll, { once: true, passive: true });
    scrollUnlockTimer = window.setTimeout(unlockProgrammaticScroll, 750);
  }

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.dataset.target;
      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      setActiveSection(targetId, true);
      beginProgrammaticScroll();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
      history.replaceState(null, '', '#' + targetId);
    });
  });

  function syncScrolledState() {
    if (topNav) {
      topNav.classList.toggle('is-scrolled', window.scrollY > 12);
    }
  }

  window.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      syncScrolledState();
      if (isProgrammaticScroll) return;
      const nextId = getCurrentSectionId();
      if (nextId && nextId !== currentActiveId) {
        setActiveSection(nextId, true);
      }
    });
  }, { passive: true });

  function syncIndicatorLayout() {
    const activeLink = linkById.get(currentActiveId);
    if (activeLink) {
      positionIndicator(activeLink, false);
    }
  }

  function measureExpandedNavWidth() {
    const wasCompact = topNav.classList.contains('is-compact');
    if (wasCompact) {
      topNav.classList.remove('is-compact');
    }
    const borderX = navLinks.offsetWidth - navLinks.clientWidth;
    const width = navLinks.scrollWidth + borderX;
    if (wasCompact) {
      topNav.classList.add('is-compact');
    }
    return width;
  }

  function syncResponsiveNav() {
    if (topNav && navInner && themeSwitcher) {
      const innerStyle = getComputedStyle(navInner);
      const paddingX = parseFloat(innerStyle.paddingLeft) + parseFloat(innerStyle.paddingRight);
      const gap = parseFloat(innerStyle.columnGap || innerStyle.gap) || 16;
      const availableWidth = navInner.clientWidth - paddingX - themeSwitcher.offsetWidth - gap;
      const expandedWidth = measureExpandedNavWidth();
      topNav.classList.toggle('is-compact', expandedWidth > availableWidth);
    }
    syncIndicatorLayout();
  }

  if ('ResizeObserver' in window && navInner) {
    new ResizeObserver(syncResponsiveNav).observe(navInner);
  } else {
    window.addEventListener('resize', syncResponsiveNav, { passive: true });
  }

  document.fonts?.ready.then(syncResponsiveNav);

  const hashId = window.location.hash.slice(1);
  const initialId = linkById.has(hashId) ? hashId : getCurrentSectionId();
  syncScrolledState();
  syncResponsiveNav();
  setActiveSection(initialId, false);
}

/* ============================================
 * App Entry Point
 * ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderSocialLinks();
  renderSectionIcons();
  renderPublications();
  renderEducation();
  renderExperience();
  renderAwards();
  renderServices();
  initTheme();
  initNavigation();

  const topNav = document.getElementById('top-nav');
  if (topNav) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        topNav.classList.add('is-ready');
      });
    });
  }
});
