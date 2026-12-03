/**
* Template Name: Squadfree
* Template URL: https://bootstrapmade.com/squadfree-free-bootstrap-template-creative/
* Updated: Mar 17 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy passive scroll helper (rAF-throttled)
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener, { passive: true })
  }

  /**
   * Cached scroll-driven UI state (navbar active link, header, back-to-top)
   * Batched into a single requestAnimationFrame tick to avoid layout thrashing.
   */
  const selectHeader = select('#header')
  const backtotop = select('.back-to-top')
  const navbarlinks = select('#navbar .scrollto', true)
  const navEntries = navbarlinks
    .map((link) => ({ link, section: link.hash ? select(link.hash) : null }))
    .filter((entry) => entry.section)

  let clickedNavbarlink = null
  let activeNavbarlink = navbarlinks.find((l) => l.classList.contains('active')) || null
  let isHeaderScrolled = null
  let isBackToTopActive = null

  const setActiveNavbarlink = (navbarlink) => {
    if (navbarlink === activeNavbarlink) return
    if (activeNavbarlink) activeNavbarlink.classList.remove('active')
    if (navbarlink) navbarlink.classList.add('active')
    activeNavbarlink = navbarlink
  }

  const updateScrollUI = () => {
    const scrollY = window.scrollY

    if (selectHeader) {
      const scrolled = scrollY > 100
      if (scrolled !== isHeaderScrolled) {
        selectHeader.classList.toggle('header-scrolled', scrolled)
        isHeaderScrolled = scrolled
      }
    }

    if (backtotop) {
      const show = scrollY > 100
      if (show !== isBackToTopActive) {
        backtotop.classList.toggle('active', show)
        isBackToTopActive = show
      }
    }

    if (clickedNavbarlink) {
      setActiveNavbarlink(clickedNavbarlink)
      return
    }

    const headerHeight = selectHeader ? selectHeader.offsetHeight : 0
    const position = scrollY + headerHeight + 20
    const docHeight = document.documentElement.scrollHeight
    const atBottom = window.innerHeight + scrollY >= docHeight - 2
    let currentNavbarlink = null

    for (let i = 0; i < navEntries.length; i++) {
      const { link, section } = navEntries[i]
      const sectionTop = section.offsetTop
      const sectionBottom = i + 1 < navEntries.length ? navEntries[i + 1].section.offsetTop : docHeight

      if (atBottom || (position >= sectionTop && position < sectionBottom)) {
        currentNavbarlink = link
      }
    }

    setActiveNavbarlink(currentNavbarlink)
  }

  let scrollTicking = false
  const scheduleScrollUpdate = () => {
    if (scrollTicking) return
    scrollTicking = true
    window.requestAnimationFrame(() => {
      updateScrollUI()
      scrollTicking = false
    })
  }

  window.addEventListener('load', updateScrollUI)
  onscroll(window, scheduleScrollUpdate)

  const clearClickedNavbarlink = () => {
    if (!clickedNavbarlink) return
    clickedNavbarlink = null
    scheduleScrollUpdate()
  }

  window.addEventListener('wheel', clearClickedNavbarlink, { passive: true })
  window.addEventListener('touchstart', clearClickedNavbarlink, { passive: true })
  window.addEventListener('keydown', (event) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) {
      clearClickedNavbarlink()
    }
  })

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    const target = select(el)
    if (!target) return
    let offset = selectHeader ? selectHeader.offsetHeight : 0

    if (selectHeader && !selectHeader.classList.contains('header-scrolled')) {
      offset -= 24
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    })
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()
      const matchingNavLink = navbarlinks.find((link) => link.hash === this.hash) || null
      clickedNavbarlink = matchingNavLink
      setActiveNavbarlink(matchingNavLink)

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  on('click', '.back-to-top', clearClickedNavbarlink)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Portfolio isotope and filter (guarded for pages that load Isotope)
   */
  if (typeof Isotope !== 'undefined') {
    window.addEventListener('load', () => {
      let portfolioContainer = select('.portfolio-container');
      if (portfolioContainer) {
        let portfolioIsotope = new Isotope(portfolioContainer, {
          itemSelector: '.portfolio-item',
          layoutMode: 'fitRows'
        });

        let portfolioFilters = select('#portfolio-flters li', true);

        on('click', '#portfolio-flters li', function(e) {
          e.preventDefault();
          portfolioFilters.forEach(function(el) {
            el.classList.remove('filter-active');
          });
          this.classList.add('filter-active');

          portfolioIsotope.arrange({
            filter: this.getAttribute('data-filter')
          });
          portfolioIsotope.on('arrangeComplete', function() {
            if (typeof AOS !== 'undefined') AOS.refresh()
          });
        }, true);
      }
    });
  }

  /**
   * Initiate portfolio lightbox (guarded)
   */
  if (typeof GLightbox !== 'undefined' && select('.portfolio-lightbox')) {
    GLightbox({
      selector: '.portfolio-lightbox'
    });
  }

  /**
   * Portfolio details slider (guarded)
   */
  if (typeof Swiper !== 'undefined' && select('.portfolio-details-slider')) {
    new Swiper('.portfolio-details-slider', {
      speed: 400,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      pagination: {
        el: '.swiper-pagination',
        type: 'bullets',
        clickable: true
      }
    });
  }

  /**
   * Testimonials slider (guarded)
   */
  if (typeof Swiper !== 'undefined' && select('.testimonials-slider')) {
    new Swiper('.testimonials-slider', {
      speed: 600,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      slidesPerView: 'auto',
      pagination: {
        el: '.swiper-pagination',
        type: 'bullets',
        clickable: true
      },
      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 40
        },

        1200: {
          slidesPerView: 3,
        }
      }
    });
  }

  /**
   * Animation on scroll (crisp, responsive timing; respects Reduce Motion)
   */
  const initAOS = () => {
    if (typeof AOS === 'undefined') return;
    AOS.init({
      duration: 550,
      easing: "ease-out-cubic",
      offset: 60,
      once: true,
      mirror: false,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAOS)
  } else {
    initAOS()
  }

  window.addEventListener('load', () => {
    if (typeof AOS !== 'undefined') AOS.refresh()
  });

  /**
   * Auto-updating Submission Timeline
   */
  const updateSubmissionTimelines = () => {
    const timelines = select('[data-submission-timeline]', true);
    if (!timelines.length) return;

    const parseLocalDate = (str, endOfDay = false) => {
      const [y, m, d] = str.split('-').map(Number);
      return endOfDay
        ? new Date(y, m - 1, d, 23, 59, 59, 999)
        : new Date(y, m - 1, d, 0, 0, 0, 0);
    };

    const now = new Date();

    timelines.forEach((timeline) => {
      const steps = Array.from(timeline.querySelectorAll('.submission-timeline-step'));
      const count = steps.length;
      if (!count) return;

      const milestones = steps.map((step) => {
        const startStr = step.getAttribute('data-date');
        const endStr = step.getAttribute('data-end-date') || startStr;
        return {
          el: step,
          badge: step.querySelector('.submission-timeline-badge'),
          start: parseLocalDate(startStr, false),
          end: parseLocalDate(endStr, true),
        };
      });

      let upcomingIndex = -1;
      let isTodayMatch = false;

      milestones.forEach((m, idx) => {
        m.el.classList.remove('is-completed', 'is-upcoming', 'is-today', 'is-future');
        if (m.badge) m.badge.textContent = '';

        if (now > m.end) {
          m.el.classList.add('is-completed');
        } else if (now >= m.start && now <= m.end) {
          if (upcomingIndex === -1) {
            upcomingIndex = idx;
            isTodayMatch = true;
          }
          m.el.classList.add('is-today');
          if (m.badge) m.badge.textContent = 'Today';
        } else {
          if (upcomingIndex === -1) {
            upcomingIndex = idx;
            m.el.classList.add('is-upcoming');
            if (m.badge) m.badge.textContent = 'Upcoming';
          } else {
            m.el.classList.add('is-future');
          }
        }
      });

      const stepCenter = (i) => ((i + 0.5) / count) * 100;
      let progressPct = 0;

      if (upcomingIndex === -1) {
        // All milestones have passed
        progressPct = 100;
      } else if (isTodayMatch) {
        progressPct = stepCenter(upcomingIndex);
      } else if (upcomingIndex === 0) {
        // Before the first milestone: subtle lead-in up to right before dot 0
        const leadDays = 30;
        const msUntilFirst = milestones[0].start - now;
        const frac = Math.max(0, Math.min(1, 1 - msUntilFirst / (leadDays * 86400000)));
        progressPct = frac * Math.max(0, stepCenter(0) - 3);
      } else {
        const prev = milestones[upcomingIndex - 1];
        const next = milestones[upcomingIndex];
        const span = Math.max(1, next.start - prev.end);
        const elapsed = Math.max(0, now - prev.end);
        const frac = Math.min(0.84, elapsed / span);
        progressPct = stepCenter(upcomingIndex - 1) + frac * (stepCenter(upcomingIndex) - stepCenter(upcomingIndex - 1));
      }

      timeline.style.setProperty('--timeline-progress', `${progressPct.toFixed(2)}%`);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateSubmissionTimelines);
  } else {
    updateSubmissionTimelines();
  }
  window.setInterval(updateSubmissionTimelines, 3600000);

  /**
   * Initiate Pure Counter (guarded)
   */
  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

})()
