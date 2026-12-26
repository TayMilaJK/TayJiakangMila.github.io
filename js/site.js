/* Page-to-page motion. Loaded in <head> because `pagereveal` fires before the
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
