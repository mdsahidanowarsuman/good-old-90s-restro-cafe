import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const CafeLogic = require('../js/logic.js');

test('getOpeningStatus detects open and closed times accurately for weekday and weekend hours', () => {
  // Tuesday 12:30 PM -> Open (Mon-Thu 11:00 AM - 10:00 PM)
  const tueMidday = CafeLogic.getOpeningStatus({ dayIndex: 2, minutes: 12 * 60 + 30 });
  assert.equal(tueMidday.isOpen, true);
  assert.equal(tueMidday.dayName, 'Tuesday');

  // Tuesday 10:15 PM -> Closed
  const tueLate = CafeLogic.getOpeningStatus({ dayIndex: 2, minutes: 22 * 60 + 15 });
  assert.equal(tueLate.isOpen, false);

  // Saturday 9:30 AM -> Open (Sat-Sun 9:00 AM - 11:30 PM)
  const satMorning = CafeLogic.getOpeningStatus({ dayIndex: 6, minutes: 9 * 60 + 30 });
  assert.equal(satMorning.isOpen, true);
  assert.equal(satMorning.dayName, 'Saturday');

  // Friday 11:00 PM -> Open (extended select day up to 11:30 PM)
  const friLate = CafeLogic.getOpeningStatus({ dayIndex: 5, minutes: 23 * 60 });
  assert.equal(friLate.isOpen, true);
});

test('nextCarouselIndex wraps cleanly at boundaries', () => {
  assert.equal(CafeLogic.nextCarouselIndex(0, 1, 4, 3), 1);
  assert.equal(CafeLogic.nextCarouselIndex(1, 1, 4, 3), 0);
  assert.equal(CafeLogic.nextCarouselIndex(0, -1, 4, 3), 1);
  assert.equal(CafeLogic.nextCarouselIndex(0, 1, 2, 3), 0);
});

test('filterMenuCategories filters by veg, signature, and category id', () => {
  const sample = [
    {
      id: 'continental',
      title: 'Continental',
      items: [
        { name: 'Fish & Chips', veg: false, signature: true },
        { name: 'Peri-Peri Fries', veg: true, signature: false }
      ]
    },
    {
      id: 'drinks',
      title: 'Drinks',
      items: [{ name: 'Cold Coffee', veg: true, signature: true }]
    }
  ];

  const vegOnly = CafeLogic.filterMenuCategories(sample, 'veg');
  assert.equal(vegOnly.length, 2);
  assert.equal(vegOnly[0].items.length, 1);
  assert.equal(vegOnly[0].items[0].name, 'Peri-Peri Fries');

  const sigOnly = CafeLogic.filterMenuCategories(sample, 'signature');
  assert.equal(sigOnly[0].items.length, 1);
  assert.equal(sigOnly[0].items[0].name, 'Fish & Chips');

  const catOnly = CafeLogic.filterMenuCategories(sample, 'drinks');
  assert.equal(catOnly.length, 1);
  assert.equal(catOnly[0].id, 'drinks');
});

test('validateContactForm rejects empty/invalid inputs and accepts valid submissions', () => {
  const empty = CafeLogic.validateContactForm({ name: '', email: 'bad', message: 'hi' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const good = CafeLogic.validateContactForm({
    name: 'Riya Sen',
    email: 'riya@example.com',
    message: 'Would love to book a birthday table for 8 friends this Saturday!'
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('validateBookingForm enforces Indian mobile format and guest bounds', () => {
  const invalid = CafeLogic.validateBookingForm({
    name: 'A',
    phone: '12345',
    date: '',
    time: '',
    guests: 30
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.date);
  assert.ok(invalid.errors.time);
  assert.ok(invalid.errors.guests);

  const valid = CafeLogic.validateBookingForm({
    name: 'Arjun Das',
    phone: '+91 90384 74339',
    date: '2026-12-12',
    time: '7:30 PM',
    guests: 4
  });
  assert.equal(valid.valid, true);
});
