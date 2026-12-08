/**
 * Good Old 90s Restro Cafe — Pure Vanilla JS Logic Module
 * Works directly in the browser (window.CafeLogic) and in Node tests (module.exports).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CafeLogic = api;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  // Cafe hours in minutes from midnight (IST, Asia/Kolkata)
  // Mon-Thu: 11:00 AM - 10:00 PM; Fri: 11:00 AM - 11:30 PM (extended select day);
  // Sat-Sun: 9:00 AM - 11:30 PM
  var WEEKLY_HOURS = [
    { dayIndex: 0, day: 'Sunday', openMin: 9 * 60, closeMin: 23 * 60 + 30, label: '9:00 AM – 11:30 PM' },
    { dayIndex: 1, day: 'Monday', openMin: 11 * 60, closeMin: 22 * 60, label: '11:00 AM – 10:00 PM' },
    { dayIndex: 2, day: 'Tuesday', openMin: 11 * 60, closeMin: 22 * 60, label: '11:00 AM – 10:00 PM' },
    { dayIndex: 3, day: 'Wednesday', openMin: 11 * 60, closeMin: 22 * 60, label: '11:00 AM – 10:00 PM' },
    { dayIndex: 4, day: 'Thursday', openMin: 11 * 60, closeMin: 22 * 60, label: '11:00 AM – 10:00 PM' },
    { dayIndex: 5, day: 'Friday', openMin: 11 * 60, closeMin: 23 * 60 + 30, label: '11:00 AM – 11:30 PM' },
    { dayIndex: 6, day: 'Saturday', openMin: 9 * 60, closeMin: 23 * 60 + 30, label: '9:00 AM – 11:30 PM' }
  ];

  /**
   * Computes current Open/Closed status for Barasat (IST) from a given Date or day/minutes.
   */
  function getOpeningStatus(input) {
    var dayIndex;
    var currentMin;

    if (input && typeof input.dayIndex === 'number' && typeof input.minutes === 'number') {
      dayIndex = input.dayIndex;
      currentMin = input.minutes;
    } else {
      var now = input instanceof Date ? input : new Date();
      // Convert to IST (UTC+5:30)
      var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      var ist = new Date(utcMs + 5.5 * 3600000);
      dayIndex = ist.getDay();
      currentMin = ist.getHours() * 60 + ist.getMinutes();
    }

    var today = WEEKLY_HOURS[dayIndex] || WEEKLY_HOURS[1];
    var isOpen = currentMin >= today.openMin && currentMin < today.closeMin;

    return {
      isOpen: isOpen,
      dayIndex: dayIndex,
      dayName: today.day,
      todayHours: today.label,
      statusText: isOpen
        ? 'Open now · Today ' + today.label
        : 'Currently closed · Today ' + today.label
    };
  }

  /**
   * Computes next carousel offset index with safe wrapping.
   */
  function nextCarouselIndex(currentIndex, delta, totalItems, visibleCount) {
    var visible = Math.max(1, visibleCount || 1);
    var maxStart = Math.max(0, totalItems - visible);
    if (maxStart === 0) return 0;

    var next = currentIndex + delta;
    if (next < 0) return maxStart;
    if (next > maxStart) return 0;
    return next;
  }

  /**
   * Filters menu categories & items by dietary/signature tag or category slug.
   */
  function filterMenuCategories(categories, filterKey) {
    if (!Array.isArray(categories)) return [];
    if (!filterKey || filterKey === 'all') {
      return categories.map(function (cat) {
        return {
          id: cat.id,
          title: cat.title,
          items: cat.items.slice()
        };
      });
    }

    return categories
      .map(function (cat) {
        if (filterKey === cat.id) {
          return { id: cat.id, title: cat.title, items: cat.items.slice() };
        }
        var filteredItems = cat.items.filter(function (item) {
          if (filterKey === 'veg') return item.veg === true;
          if (filterKey === 'signature') return item.signature === true;
          return false;
        });
        return { id: cat.id, title: cat.title, items: filteredItems };
      })
      .filter(function (cat) {
        return cat.items.length > 0;
      });
  }

  /**
   * Filters gallery items by category key.
   */
  function filterGalleryItems(items, category) {
    if (!Array.isArray(items)) return [];
    if (!category || category === 'all') return items.slice();
    return items.filter(function (item) {
      return item.category === category;
    });
  }

  /**
   * Validates Contact Form fields cleanly.
   */
  function validateContactForm(fields) {
    var errors = {};
    var name = String((fields && fields.name) || '').trim();
    var email = String((fields && fields.email) || '').trim();
    var message = String((fields && fields.message) || '').trim();

    if (name.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (message.length < 8) {
      errors.message = 'Please share a short message (at least 8 characters).';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  /**
   * Validates Table Booking Modal fields cleanly.
   */
  function validateBookingForm(fields) {
    var errors = {};
    var name = String((fields && fields.name) || '').trim();
    var phone = String((fields && fields.phone) || '').replace(/[\s\-()]/g, '');
    var date = String((fields && fields.date) || '').trim();
    var time = String((fields && fields.time) || '').trim();
    var guests = Number(fields && fields.guests);

    if (name.length < 2) {
      errors.name = 'Please enter the guest name.';
    }
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!date) {
      errors.date = 'Please select a date.';
    }
    if (!time) {
      errors.time = 'Please choose a preferred time slot.';
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      errors.guests = 'Party size must be between 1 and 20 guests.';
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors: errors
    };
  }

  return {
    WEEKLY_HOURS: WEEKLY_HOURS,
    getOpeningStatus: getOpeningStatus,
    nextCarouselIndex: nextCarouselIndex,
    filterMenuCategories: filterMenuCategories,
    filterGalleryItems: filterGalleryItems,
    validateContactForm: validateContactForm,
    validateBookingForm: validateBookingForm
  };
});
