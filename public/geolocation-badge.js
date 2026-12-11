/**
 * Coverage Badge Script
 * Updates static badge copy without network geolocation.
 */
(function() {
  'use strict';

  const defaultBadge = 'Tempe • Phoenix • Chandler • Mesa • Gilbert • Scottsdale';

  function updateBadge(textValue) {
    const badgeSelectors = [
      'span.inline-block.py-1.px-3.rounded-full',
      '[class*="badge"]',
      'span'
    ];

    badgeSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        const text = element.textContent.trim();
        if (
          text.includes('Coverage') ||
          text.includes('Trusted') ||
          text.includes('Tempe') ||
          text.includes('Arizona')
        ) {
          element.textContent = textValue;
        }
      });
    });
  }

  function applyDefaultBadge() {
    updateBadge(defaultBadge);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyDefaultBadge);
  } else {
    applyDefaultBadge();
  }

  window.updateStateBadge = function(textValue) {
    updateBadge(textValue || defaultBadge);
  };
})();
