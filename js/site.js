/* Motion between pages and while scrolling. Loaded in <head> because `pagereveal` fires before the
   first paint. Without this file, or in browsers that lack these features,
   the pages work the same and simply do not animate. */
(function () {
  "use strict";

  var ORDER = ["index", "about", "contact"]; // left to right in the menu

  function place(url) {
    var path = new URL(url).pathname;
    var name = (path.split("/").pop() || "index").replace(".html", "");
    return { zh: path.indexOf("/zh/") === 0, index: ORDER.indexOf(name) };
  }

  window.addEventListener("pagereveal", function (event) {
    var transition = event.viewTransition;

    // Arriving from outside the site: the opening of the page plays instead.
    if (!transition) {
      document.documentElement.classList.add("arriving");
      return;
    }

    // Moving along the menu: slide the way the menu goes. Changing language
    // stays on the same page, so that is only a cross-fade.
    var activation = window.navigation && window.navigation.activation;
    if (!activation || !activation.from || !activation.from.url || !transition.types) return;
    var from = place(activation.from.url);
    var to = place(location.href);
    if (from.zh !== to.zh || from.index < 0 || to.index < 0 || from.index === to.index) return;
    transition.types.add(to.index > from.index ? "forward" : "back");
  });
})();

/* Experience entries and the home page logos fade in the first time they are
   scrolled to. Only what is still below the screen is hidden, and only once
   everything needed to show it again is in place. */
(function () {
  "use strict";

  var STAGGER = 80; // ms between one logo and the next

  document.addEventListener("DOMContentLoaded", function () {
    if (!("IntersectionObserver" in window)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // The entry a link points to, such as about.html#amazon
    function linked() {
      return document.getElementById(location.hash.slice(1));
    }

    var observer = new IntersectionObserver(function (changes) {
      changes.forEach(function (change) {
        if (!change.isIntersecting) return;
        observer.unobserve(change.target);
        if (change.target.classList.contains("waiting")) {
          change.target.classList.replace("waiting", "arrived");
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });

    window.addEventListener("hashchange", function () {
      var entry = linked();
      if (!entry || !entry.classList.contains("waiting")) return;
      entry.classList.remove("waiting");
      entry.scrollIntoView(); // it was a little lower while it waited
    });

    document.querySelectorAll(".logos > li").forEach(function (logo, i) {
      logo.style.setProperty("--delay", i * STAGGER + "ms");
    });

    document.querySelectorAll(".roles > li, .logos").forEach(function (item) {
      if (item === linked() || item.getBoundingClientRect().top < innerHeight) return;
      observer.observe(item);
      item.classList.add("waiting");
    });
  });
})();
