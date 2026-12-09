/**
 * South Beach Skin Lab — Collagen Filler Serum Review
 * Lightweight vanilla JavaScript for UI polish & accessibility
 */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var timelineTabs = document.querySelectorAll('.timeline-tab');
  var timelineSteps = document.querySelectorAll('.timeline-step');
  var yearEl = document.getElementById('current-year');

  // Keep copyright year current if opened in future years
  if (yearEl) {
    var currentYear = new Date().getFullYear();
    if (currentYear > 2026) {
      yearEl.textContent = String(currentYear);
    }
  }

  // Add subtle shadow to sticky header on scroll
  if (header) {
    var updateHeaderState = function () {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', updateHeaderState, { passive: true });
    updateHeaderState();
  }

  // Interactive Day 1 / Day 15 / Day 30 timeline selector
  if (timelineTabs.length && timelineSteps.length) {
    var activateTimelineDay = function (dayValue) {
      timelineTabs.forEach(function (tab) {
        var isMatch = tab.getAttribute('data-day') === dayValue;
        tab.classList.toggle('is-active', isMatch);
        tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      timelineSteps.forEach(function (step) {
        var isMatch = step.getAttribute('data-step') === dayValue;
        step.classList.toggle('is-active', isMatch);
      });
    };

    timelineTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var dayValue = tab.getAttribute('data-day');
        if (dayValue) {
          activateTimelineDay(dayValue);
        }
      });
    });

    timelineSteps.forEach(function (step) {
      step.addEventListener('click', function () {
        var dayValue = step.getAttribute('data-step');
        if (dayValue) {
          activateTimelineDay(dayValue);
        }
      });
    });
  }

  // Lightweight static contact form feedback (used on contact.html)
  var contactForm = document.getElementById('contact-form');
  var contactStatus = document.getElementById('contact-status');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameInput = document.getElementById('contact-name');
      var emailInput = document.getElementById('contact-email');
      var messageInput = document.getElementById('contact-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        contactStatus.textContent = 'Please complete all fields before submitting.';
        contactStatus.style.color = '#b91c1c';
        return;
      }

      contactStatus.textContent = 'Thank you for reaching out. Your inquiry has been noted by our editorial team.';
      contactStatus.style.color = '#095e59';
      contactForm.reset();
    });
  }
})();
