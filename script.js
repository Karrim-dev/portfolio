(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;

  /* ---------------- reveal on scroll ---------------- */

  var items = document.querySelectorAll(".reveal");

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });

    items.forEach(function (el) { revealer.observe(el); });
  }

  /* ---------------- scroll progress + active nav ---------------- */

  var bar = document.getElementById("progress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-header nav a"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  /* ---------------- scroll-linked motion ---------------- */

  var drift = Array.prototype.slice.call(document.querySelectorAll("[data-drift]"));
  var heroTitle = document.querySelector(".hero h1");
  var parallaxOn = !reduce && window.innerWidth >= 900;
  var ticking = false;

  function frame() {
    ticking = false;
    var y = window.pageYOffset;
    var vh = window.innerHeight;

    if (bar) {
      var max = document.documentElement.scrollHeight - vh;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0) + ")";
    }

    var current = null;
    var probe = y + vh * 0.35;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= probe) current = sections[i];
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("is-active", !!current && a.getAttribute("href") === "#" + current.id);
    });

    if (parallaxOn) {
      if (heroTitle) {
        heroTitle.style.transform = "translate3d(0," + Math.max(-46, y * -0.06).toFixed(2) + "px,0)";
      }
      drift.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        var centre = r.top + r.height / 2 - vh / 2;
        var shift = Math.max(-16, Math.min(16, centre * -0.03));
        el.style.transform = "translate3d(" + shift.toFixed(2) + "px,0,0)";
      });
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(frame);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    parallaxOn = !reduce && window.innerWidth >= 900;
    onScroll();
  });
  frame();

  /* ---------------- cursor ---------------- */

  if (fine && !reduce) {
    var ring = document.querySelector(".cursor-ring");
    var dot = document.querySelector(".cursor-dot");

    if (ring && dot) {
      root.classList.add("has-cursor");

      var mx = window.innerWidth / 2, my = window.innerHeight / 2;
      var rx = mx, ry = my, visible = false, raf = null;

      function loop() {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
        dot.style.transform = "translate3d(" + mx + "px," + my + "px,0)";
        if (Math.abs(mx - rx) > 0.4 || Math.abs(my - ry) > 0.4) {
          raf = requestAnimationFrame(loop);
        } else {
          raf = null;
        }
      }

      function kick() {
        if (!raf) raf = requestAnimationFrame(loop);
      }

      document.addEventListener("mousemove", function (e) {
        mx = e.clientX;
        my = e.clientY;
        if (!visible) {
          visible = true;
          ring.style.opacity = "1";
          dot.style.opacity = "1";
          rx = mx; ry = my;
        }
        kick();
      }, { passive: true });

      document.addEventListener("mouseover", function (e) {
        var hot = e.target.closest("a, button, .project, .skill-col, .build-list li");
        ring.parentElement.classList.toggle("is-hover", !!hot);
      });

      document.addEventListener("mousedown", function () {
        ring.parentElement.classList.add("is-down");
      });
      document.addEventListener("mouseup", function () {
        ring.parentElement.classList.remove("is-down");
      });
      document.addEventListener("mouseleave", function () {
        ring.style.opacity = "0";
        dot.style.opacity = "0";
        visible = false;
      });
    }
  }

  /* ---------------- magnetic buttons ---------------- */

  if (fine && !reduce) {
    Array.prototype.forEach.call(document.querySelectorAll(".btn"), function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = "translate3d(" +
          Math.max(-5, Math.min(5, dx)).toFixed(2) + "px," +
          Math.max(-4, Math.min(4, dy)).toFixed(2) + "px,0)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }
})();
