/* Interactive animation players with IntersectionObserver & tab visibility pause */
(function () {
  "use strict";
  window.DockerGuide = window.DockerGuide || {};

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var activePlayers = [];

  function createStepPlayer(container, steps, opts) {
    if (!container || !steps || !steps.length) return null;
    var index = 0;
    var timer = null;
    var speedMs = (opts && opts.speedMs) || 1400;
    var offscreen = false;

    var items = Array.prototype.slice.call(container.querySelectorAll("[data-anim-step]"));
    var label = container.querySelector("[data-anim-label]");
    var playBtn = container.querySelector("[data-anim-play]");
    var stepBtn = container.querySelector("[data-anim-next]");
    var resetBtn = container.querySelector("[data-anim-reset]");
    var speedSel = container.querySelector("[data-anim-speed]");

    function render() {
      items.forEach(function (el, i) {
        el.classList.toggle("is-active", i <= index);
        el.classList.toggle("is-current", i === index);
      });
      if (label) {
        label.textContent = "Addım " + (index + 1) + " / " + steps.length + " — " + steps[index].label;
      }
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (playBtn) playBtn.textContent = "Başlat";
    }

    function start() {
      if (timer || prefersReduced || offscreen || document.hidden) return;
      if (playBtn) playBtn.textContent = "Fasilə";
      timer = window.setInterval(function () {
        index = (index + 1) % steps.length;
        render();
      }, speedMs);
    }

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (timer) stop();
        else {
          if (prefersReduced) {
            index = (index + 1) % steps.length;
            render();
            return;
          }
          start();
        }
      });
    }
    if (stepBtn) {
      stepBtn.addEventListener("click", function () {
        stop();
        index = (index + 1) % steps.length;
        render();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        stop();
        index = 0;
        render();
      });
    }
    if (speedSel) {
      speedSel.addEventListener("change", function () {
        speedMs = Number(speedSel.value) || 1400;
        if (timer) {
          stop();
          start();
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          offscreen = !entry.isIntersecting;
          if (offscreen && timer) stop();
        });
      }, { threshold: 0.1 });
      obs.observe(container);
    }

    var controller = { stop: stop, render: render };
    activePlayers.push(controller);
    render();
    return controller;
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      activePlayers.forEach(function (p) { p.stop(); });
    }
  });

  window.DockerGuide.animations = {
    createStepPlayer: createStepPlayer
  };
})();
