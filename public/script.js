(function () {
  "use strict";

  var STORAGE_KEY = "theme";
  var root = document.documentElement;

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* storage unavailable — ignore */
    }
  }

  function preferredTheme() {
    var stored = getStoredTheme();
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    /* ----- Theme toggle ----- */
    applyTheme(preferredTheme());

    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        storeTheme(next);
      });
    }

    /* ----- Follow OS changes when the user hasn't chosen ----- */
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (e) {
        if (!getStoredTheme()) applyTheme(e.matches ? "dark" : "light");
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
    }

    /* ----- Mobile nav ----- */
    var navToggle = document.getElementById("navToggle");
    var navMenu = document.getElementById("navMenu");
    if (navToggle && navMenu) {
      navToggle.addEventListener("click", function () {
        var open = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    /* ----- Dropdowns ----- */
    var dropdowns = document.querySelectorAll(".dropdown");

    function closeAll(except) {
      dropdowns.forEach(function (d) {
        if (d !== except) {
          d.classList.remove("is-open");
          var t = d.querySelector(".dropdown__toggle");
          if (t) t.setAttribute("aria-expanded", "false");
        }
      });
    }

    dropdowns.forEach(function (dd) {
      var toggle = dd.querySelector(".dropdown__toggle");
      if (!toggle) return;
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeAll(dd);
        var open = dd.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".dropdown")) closeAll();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAll();
        if (navMenu && navMenu.classList.contains("is-open")) {
          navMenu.classList.remove("is-open");
          if (navToggle) navToggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });
})();
