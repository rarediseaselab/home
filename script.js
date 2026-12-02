(function () {
  "use strict";

  // Mobile drawer toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuIcon = document.getElementById("menu-icon");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
      if (menuIcon) menuIcon.innerHTML = isOpen ? "&#10005;" : "&#9776;";
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
        if (menuIcon) menuIcon.innerHTML = "&#9776;";
        document.body.style.overflow = "";
      });
    });
  }

  // Publication category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const pubEntries = document.querySelectorAll(".pub-entry");

  if (filterButtons.length && pubEntries.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        pubEntries.forEach(function (entry) {
          const cat = entry.getAttribute("data-category");
          if (selected === "all" || cat === selected) {
            entry.classList.remove("hidden");
          } else {
            entry.classList.add("hidden");
          }
        });
      });
    });
  }
})();