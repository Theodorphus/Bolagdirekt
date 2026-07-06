/* Bolagdirekt.se — interaktivitet */
(function () {
  "use strict";

  /* Header: solid bakgrund vid scroll */
  var header = document.querySelector(".site-header");
  var heroOnPage = document.querySelector(".hero");

  function updateHeader() {
    if (!header) return;
    // Undersidor har alltid klassen "scrolled"; på startsidan togglas den.
    if (heroOnPage) {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobilmeny */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Scroll-reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* Räkna upp siffror i statistikraden */
  var counters = document.querySelectorAll(".stat .num[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var formatter = new Intl.NumberFormat("sv-SE");

    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          countObserver.unobserve(el);

          var target = parseInt(el.getAttribute("data-count"), 10);
          var suffix = el.getAttribute("data-suffix") || "";
          var duration = 1200;
          var start = null;

          function tick(ts) {
            if (start === null) start = ts;
            var progress = Math.min((ts - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = formatter.format(Math.round(target * eased)) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* Kontaktformulär: visa bekräftelse (backend kopplas in senare) */
  var form = document.getElementById("contact-form");
  var success = document.getElementById("form-success");

  if (form && success) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      success.classList.add("visible");
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
})();
