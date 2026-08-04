(function () {
  "use strict";

  // Mobile nav toggle (button already present in every page's header)
  var toggle = document.querySelector(".nav-toggle");
  var navEl = document.querySelector("header nav");
  var navInner = document.querySelector(".nav-inner");

  if (toggle && navInner) {
    toggle.addEventListener("click", function () {
      var open = navInner.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // On mobile, tapping a top-level link that has a submenu should open the
  // submenu on first tap (since there's no hover) and only navigate on the
  // second tap / when the submenu is already open.
  document.querySelectorAll("nav > .nav-inner > ul > li").forEach(function (li) {
    var submenu = li.querySelector("ul");
    var link = li.querySelector(":scope > a");
    if (!submenu || !link) return;

    link.addEventListener("click", function (e) {
      var isMobile = window.matchMedia("(max-width: 900px)").matches;
      if (!isMobile) return;
      if (!li.classList.contains("is-expanded")) {
        e.preventDefault();
        document.querySelectorAll("nav > .nav-inner > ul > li.is-expanded").forEach(function (other) {
          if (other !== li) other.classList.remove("is-expanded");
        });
        li.classList.add("is-expanded");
      }
    });
  });

  // Close the mobile menu when a leaf link (no submenu) is activated
  document.querySelectorAll("nav ul ul a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (navInner) navInner.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });
})();
