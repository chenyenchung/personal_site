(function () {
  document.documentElement.classList.add("has-js");

  const button = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-site-menu]");

  if (!button || !menu) {
    return;
  }

  let wasCollapsed = null;

  function isCollapsed() {
    return window.getComputedStyle(button).display !== "none";
  }

  function setExpanded(expanded) {
    button.setAttribute("aria-expanded", String(expanded));
    if (isCollapsed()) {
      menu.hidden = !expanded;
    } else {
      menu.hidden = false;
    }
  }

  function syncForViewport() {
    const collapsed = isCollapsed();
    if (collapsed !== wasCollapsed) {
      wasCollapsed = collapsed;
      setExpanded(!collapsed);
    }
  }

  button.addEventListener("click", function () {
    const expanded = button.getAttribute("aria-expanded") === "true";
    setExpanded(!expanded);
  });

  menu.addEventListener("click", function (event) {
    if (isCollapsed() && event.target.closest(".site-nav a")) {
      setExpanded(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    const expanded = button.getAttribute("aria-expanded") === "true";
    if (event.key === "Escape" && isCollapsed() && expanded) {
      setExpanded(false);
      button.focus();
    }
  });

  window.addEventListener("resize", syncForViewport);
  syncForViewport();
})();
