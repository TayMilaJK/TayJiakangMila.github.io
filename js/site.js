/* Mila Tay — interface behaviour.
   Two jobs: a scroll edge effect on the translucent header,
   and a gentle reveal as sections come into view.

   Safety rule: content must never depend on this file to be
   readable. Elements are only hidden after JS has taken
   responsibility for showing them again, and several
   independent failsafes guarantee they come back. */
(function () {
  "use strict";

  /* ---- Scroll edge effect --------------------------------
     The header only grows a divider once content actually
     slides underneath it, rather than carrying a permanent
     1px border. rAF-throttled so scrolling stays smooth. */
  var header = document.querySelector(".site-header");

  if (header) {
    var ticking = false;

    var syncEdge = function () {
      ticking = false;
      header.classList.toggle("is-scrolled", window.scrollY > 4);
    };

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(syncEdge);
      },
      { passive: true }
    );

    syncEdge();
  }

  /* ---- Reveal on scroll ---------------------------------- */
  var targets = document.querySelectorAll(
    ".hero-grid > *, .hero > .wrap > *, .section .wrap > *, .timeline > li, .card"
  );

  if (!targets.length) return;

  var pending = [];

  var show = function (el) {
    el.classList.add("is-visible");
  };

  var showAll = function () {
    pending.forEach(show);
    pending = [];
  };

  // No observer support, or motion is unwelcome: show everything
  // immediately and skip the animation entirely.
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        show(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );

  Array.prototype.forEach.call(targets, function (el) {
    // Anything already on screen is shown as-is — no fade-in on
    // the content the visitor arrived to read.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      el.setAttribute("data-reveal", "");
      show(el);
      return;
    }

    el.setAttribute("data-reveal", "");
    pending.push(el);
    observer.observe(el);
  });

  /* Failsafes. The observer only delivers while the page is
     being rendered, so a backgrounded tab can leave items
     hidden. Reveal them when the page becomes visible, and
     unconditionally after a short grace period. */
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      window.requestAnimationFrame(function () {
        window.setTimeout(showAll, 400);
      });
    }
  });

  window.setTimeout(showAll, 2500);
  window.addEventListener("load", function () {
    window.setTimeout(showAll, 1200);
  });
})();
