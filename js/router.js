/* Hash Router & scroll-spy */
(function () {
  "use strict";
  window.DockerGuide = window.DockerGuide || {};

  var scrollObserver = null;

  function parseRoute() {
    var raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "home") return { name: "home" };
    if (raw === "arayis") return { name: "reference" };
    if (raw === "terminal") return { name: "terminal" };
    if (raw === "irelileyis") return { name: "progress" };
    if (raw === "komponentler") return { name: "components" };
    var m = raw.match(/^ders-(\d+)$/);
    if (m) return { name: "lesson", id: Number(m[1]) };
    return { name: "not-found", raw: raw };
  }

  function setupScrollSpy(tocLinks, sections) {
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }
    if (!("IntersectionObserver" in window) || !tocLinks.length || !sections.length) return;

    scrollObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        tocLinks.forEach(function (link) {
          var active = link.getAttribute("data-toc-target") === id;
          link.classList.toggle("is-active", active);
        });
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 });

    sections.forEach(function (sec) { scrollObserver.observe(sec); });
  }

  window.DockerGuide.router = {
    parseRoute: parseRoute,
    setupScrollSpy: setupScrollSpy
  };
})();
