/**
 * Good Old 90s Restro Cafe — Vanilla JS Interactions Controller
 * Handles sticky header transition, mobile drawer, scroll reveals, parallax,
 * cooking hotspots, menu carousels, gallery filter & lightbox, booking modal,
 * opening hours live status, and form validation.
 */
(function () {
  'use strict';

  var assetBase = document.documentElement.getAttribute('data-asset-base') || './';
  var Logic = window.CafeLogic;
  var Data = window.CafeData;

  function assetPath(rel) {
    return assetBase + rel;
  }

  /* ------------------------------------------------------------------------
     1. Transparent-to-Solid Header & Floating Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initHeaderAndScroll() {
    var header = document.querySelector('[data-site-header]');
    var backToTop = document.querySelector('[data-back-to-top]');
    var heroBg = document.querySelector('[data-parallax-hero]');
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateOnScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) {
        header.classList.toggle('is-scrolled', y > 60);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', y > 360);
      }
      if (heroBg && !reducedMotion && y < 900) {
        heroBg.style.transform = 'translate3d(0, ' + (y * 0.16).toFixed(1) + 'px, 0)';
      }
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    }

    toggle.addEventListener('click', function () {
      var currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!currentlyOpen);
    });

    drawer.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveals (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    var targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     4. Live Opening Hours Status & Today Highlight (Barasat IST)
     ------------------------------------------------------------------------ */
  function initOpeningHours() {
    if (!Logic) return;
    var status = Logic.getOpeningStatus(new Date());

    document.querySelectorAll('[data-hours-status]').forEach(function (el) {
      el.textContent = status.statusText;
      el.setAttribute('data-open', String(status.isOpen));
    });

    document.querySelectorAll('[data-day-row]').forEach(function (row) {
      var rowIdx = Number(row.getAttribute('data-day-row'));
      row.classList.toggle('is-today', rowIdx === status.dayIndex);
    });
  }

  /* ------------------------------------------------------------------------
     5. Homepage Interactive "See what's cooking!" Dish Hotspots
     ------------------------------------------------------------------------ */
  function initCookingHotspots() {
    var callouts = document.querySelectorAll('[data-dish-id]');
    var plates = document.querySelectorAll('[data-plate-id]');
    var noteTitle = document.querySelector('[data-tasting-title]');
    var noteBody = document.querySelector('[data-tasting-body]');
    if (!callouts.length || !Data) return;

    function selectSpot(id) {
      var spot = Data.COOKING_SPOTS.find(function (s) {
        return s.id === id;
      });
      if (!spot) return;

      callouts.forEach(function (btn) {
        var active = btn.getAttribute('data-dish-id') === id;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      plates.forEach(function (plate) {
        var ids = (plate.getAttribute('data-plate-id') || '').split(',');
        plate.classList.toggle('is-active', ids.indexOf(id) !== -1);
      });

      if (noteTitle) noteTitle.textContent = spot.title + ' — ' + spot.price;
      if (noteBody) noteBody.textContent = spot.note;
    }

    callouts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectSpot(btn.getAttribute('data-dish-id'));
      });
    });

    plates.forEach(function (plate) {
      plate.addEventListener('click', function () {
        var primaryId = (plate.getAttribute('data-plate-id') || '').split(',')[0];
        if (primaryId) selectSpot(primaryId);
      });
    });

    selectSpot(Data.COOKING_SPOTS[0].id);
  }

  /* ------------------------------------------------------------------------
     6. Table Booking Modal (triggered by any [data-open-booking] control)
     ------------------------------------------------------------------------ */
  function initBookingModal() {
    var backdrop = document.querySelector('[data-booking-modal]');
    if (!backdrop) return;

    var closeBtn = backdrop.querySelector('[data-modal-close]');
    var form = backdrop.querySelector('[data-booking-form]');
    var feedback = backdrop.querySelector('[data-booking-feedback]');
    var dateInput = backdrop.querySelector('#booking-date');
    var lastTrigger = null;

    if (dateInput && !dateInput.value) {
      var today = new Date();
      var yyyy = today.getFullYear();
      var mm = String(today.getMonth() + 1).padStart(2, '0');
      var dd = String(today.getDate()).padStart(2, '0');
      dateInput.min = yyyy + '-' + mm + '-' + dd;
      dateInput.value = yyyy + '-' + mm + '-' + dd;
    }

    function openModal(trigger) {
      lastTrigger = trigger || null;
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var firstInput = backdrop.querySelector('input');
      if (firstInput) firstInput.focus();
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll('[data-open-booking]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeModal();
      }
    });

    if (form && Logic) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var payload = {
          name: form.elements.name.value,
          phone: form.elements.phone.value,
          date: form.elements.date.value,
          time: form.elements.time.value,
          guests: form.elements.guests.value
        };

        var result = Logic.validateBookingForm(payload);
        ['name', 'phone', 'date', 'time', 'guests'].forEach(function (field) {
          var errEl = form.querySelector('[data-error-for="' + field + '"]');
          var inputEl = form.elements[field];
          if (errEl) errEl.textContent = result.errors[field] || '';
          if (inputEl) inputEl.setAttribute('aria-invalid', result.errors[field] ? 'true' : 'false');
        });

        if (!result.valid) {
          if (feedback) {
            feedback.className = 'form-feedback is-error';
            feedback.textContent = 'Please check the highlighted reservation details above.';
          }
          return;
        }

        var refCode = '90S-' + String(Math.floor(1000 + Math.random() * 9000));
        if (feedback) {
          feedback.className = 'form-feedback is-success';
          feedback.textContent =
            'Table request ' +
            refCode +
            ' received for ' +
            payload.guests +
            ' guest(s) on ' +
            payload.date +
            ' at ' +
            payload.time +
            '. Need immediate seating? Call +91 90384 74339.';
        }
        form.reset();
        if (dateInput) dateInput.value = dateInput.min;
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Contact Inquiry Form Validation (Home & Contact Page)
     ------------------------------------------------------------------------ */
  function initContactForms() {
    if (!Logic) return;
    document.querySelectorAll('[data-contact-form]').forEach(function (form) {
      var feedback = form.querySelector('[data-contact-feedback]');

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var payload = {
          name: form.elements.name.value,
          email: form.elements.email.value,
          message: form.elements.message.value
        };

        var result = Logic.validateContactForm(payload);
        ['name', 'email', 'message'].forEach(function (field) {
          var errEl = form.querySelector('[data-error-for="' + field + '"]');
          var inputEl = form.elements[field];
          if (errEl) errEl.textContent = result.errors[field] || '';
          if (inputEl) inputEl.setAttribute('aria-invalid', result.errors[field] ? 'true' : 'false');
        });

        if (!result.valid) {
          if (feedback) {
            feedback.className = 'form-feedback is-error';
            feedback.textContent = 'Please fix the highlighted fields before sending your note.';
          }
          return;
        }

        if (feedback) {
          feedback.className = 'form-feedback is-success';
          feedback.textContent =
            'Thank you, ' +
            payload.name.trim() +
            '! Your note for Good Old 90s Restro Cafe has been received. Our Barasat team will get back to you soon.';
        }
        form.reset();
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Gallery Lightbox & Filterable Gallery Page
     ------------------------------------------------------------------------ */
  function initLightboxAndGallery() {
    var backdrop = document.querySelector('[data-lightbox-modal]');
    var galleryGrid = document.querySelector('[data-gallery-grid]');
    var filterButtons = document.querySelectorAll('[data-gallery-filter]');
    var galleryCount = document.querySelector('[data-gallery-count]');

    var activeItems = Data ? Data.GALLERY_ITEMS.slice() : [];
    var currentIdx = 0;

    function renderGalleryGrid(filterKey) {
      if (!galleryGrid || !Data || !Logic) return;
      activeItems = Logic.filterGalleryItems(Data.GALLERY_ITEMS, filterKey);
      galleryGrid.innerHTML = '';

      activeItems.forEach(function (item, index) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-card';
        btn.setAttribute('data-lightbox-trigger', String(index));
        btn.setAttribute('aria-label', 'View photo: ' + item.title);
        btn.innerHTML =
          '<img src="' +
          assetPath(item.image) +
          '" alt="' +
          item.title +
          '" loading="lazy" />' +
          '<div class="gallery-card-caption">' +
          '<strong>' +
          item.title +
          '</strong>' +
          '<span>' +
          item.categoryLabel +
          '</span>' +
          '</div>';
        btn.addEventListener('click', function () {
          openLightbox(index);
        });
        galleryGrid.appendChild(btn);
      });

      if (galleryCount) {
        galleryCount.textContent = 'Showing ' + activeItems.length + ' moments from our Barasat cafe';
      }
    }

    if (filterButtons.length) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-gallery-filter');
          filterButtons.forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
            b.setAttribute('aria-pressed', String(b === btn));
          });
          renderGalleryGrid(key);
        });
      });
      renderGalleryGrid('all');
    }

    if (!backdrop) return;

    var imgEl = backdrop.querySelector('[data-lightbox-img]');
    var titleEl = backdrop.querySelector('[data-lightbox-title]');
    var subEl = backdrop.querySelector('[data-lightbox-sub]');
    var prevBtn = backdrop.querySelector('[data-lightbox-prev]');
    var nextBtn = backdrop.querySelector('[data-lightbox-next]');
    var closeBtn = backdrop.querySelector('[data-lightbox-close]');

    function showSlide(idx) {
      if (!activeItems.length) return;
      currentIdx = (idx + activeItems.length) % activeItems.length;
      var item = activeItems[currentIdx];
      if (imgEl) {
        imgEl.src = assetPath(item.image);
        imgEl.alt = item.title;
      }
      if (titleEl) titleEl.textContent = item.title;
      if (subEl) subEl.textContent = item.subtitle;
    }

    function openLightbox(idx) {
      showSlide(idx);
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // Bind static homepage gallery tiles if present
    document.querySelectorAll('[data-home-gallery-index]').forEach(function (tile) {
      tile.addEventListener('click', function () {
        var idx = Number(tile.getAttribute('data-home-gallery-index')) || 0;
        openLightbox(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showSlide(currentIdx - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showSlide(currentIdx + 1);
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!backdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showSlide(currentIdx - 1);
      if (e.key === 'ArrowRight') showSlide(currentIdx + 1);
    });
  }

  /* ------------------------------------------------------------------------
     9. Menu Page: Filterable 3-Up Carousels (matching mrspringmrsfresh.com/menu)
     ------------------------------------------------------------------------ */
  function initMenuCarousels() {
    var container = document.querySelector('[data-menu-catalog]');
    var filterBtns = document.querySelectorAll('[data-menu-filter]');
    var statusNote = document.querySelector('[data-menu-count]');
    if (!container || !Data || !Logic) return;

    function getVisibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 960) return 2;
      return 3;
    }

    var carouselStates = [];

    function renderMenu(filterKey) {
      var categories = Logic.filterMenuCategories(Data.MENU_CATEGORIES, filterKey);
      container.innerHTML = '';
      carouselStates = [];

      var totalDishes = 0;

      categories.forEach(function (cat) {
        totalDishes += cat.items.length;

        var section = document.createElement('section');
        section.className = 'menu-category-block';
        section.id = 'cat-' + cat.id;

        var divider = document.createElement('div');
        divider.className = 'category-divider';
        divider.innerHTML = '<h2>' + cat.title + '</h2>';
        section.appendChild(divider);

        var shell = document.createElement('div');
        shell.className = 'carousel-shell';

        var prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'carousel-arrow';
        prevBtn.setAttribute('aria-label', 'Previous ' + cat.title + ' dish');
        prevBtn.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';

        var viewport = document.createElement('div');
        viewport.className = 'carousel-viewport';

        var track = document.createElement('div');
        track.className = 'carousel-track';

        cat.items.forEach(function (dish) {
          var card = document.createElement('article');
          card.className = 'menu-card';
          var pos = dish.imagePos || '50% 50%';
          var scale = dish.imageScale || 1;
          card.innerHTML =
            '<div class="menu-card-photo img-wrap">' +
            '<img src="' +
            assetPath(dish.image) +
            '" alt="' +
            dish.name +
            '" loading="lazy" style="object-position:' +
            pos +
            ';transform:scale(' +
            scale +
            ');transform-origin:' +
            pos +
            ';" />' +
            '</div>' +
            '<h3 class="menu-card-title">' +
            dish.name +
            '</h3>' +
            '<div class="menu-card-meta">' +
            dish.meta +
            '</div>' +
            '<p class="menu-card-desc">' +
            dish.desc +
            '</p>' +
            '<div class="menu-card-price">' +
            dish.price +
            '</div>';
          track.appendChild(card);
        });

        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'carousel-arrow';
        nextBtn.setAttribute('aria-label', 'Next ' + cat.title + ' dish');
        nextBtn.innerHTML =
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

        viewport.appendChild(track);
        shell.appendChild(prevBtn);
        shell.appendChild(viewport);
        shell.appendChild(nextBtn);
        section.appendChild(shell);
        container.appendChild(section);

        var state = { index: 0, total: cat.items.length, track: track };
        carouselStates.push(state);

        function applyOffset() {
          var visible = getVisibleCount();
          var maxStart = Math.max(0, state.total - visible);
          if (state.index > maxStart) state.index = maxStart;
          var stepPercent = 100 / visible;
          state.track.style.transform = 'translateX(-' + state.index * stepPercent + '%)';
          var needsArrows = state.total > visible;
          prevBtn.style.visibility = needsArrows ? 'visible' : 'hidden';
          nextBtn.style.visibility = needsArrows ? 'visible' : 'hidden';
        }

        prevBtn.addEventListener('click', function () {
          state.index = Logic.nextCarouselIndex(state.index, -1, state.total, getVisibleCount());
          applyOffset();
        });

        nextBtn.addEventListener('click', function () {
          state.index = Logic.nextCarouselIndex(state.index, 1, state.total, getVisibleCount());
          applyOffset();
        });

        state.applyOffset = applyOffset;
        applyOffset();
      });

      if (statusNote) {
        statusNote.textContent =
          'Showing ' + totalDishes + ' dishes across ' + categories.length + ' categories';
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-menu-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderMenu(key);
      });
    });

    window.addEventListener('resize', function () {
      carouselStates.forEach(function (s) {
        if (s.applyOffset) s.applyOffset();
      });
    });

    renderMenu('all');
  }

  /* ------------------------------------------------------------------------
     Boot Everything on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndScroll();
    initMobileDrawer();
    initScrollReveals();
    initOpeningHours();
    initCookingHotspots();
    initBookingModal();
    initContactForms();
    initLightboxAndGallery();
    initMenuCarousels();
  });
})();
