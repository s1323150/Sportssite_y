document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation: support common button and menu naming conventions.
  const menu = document.querySelector(
    "[data-menu], .nav-menu, .navigation-menu, .main-nav, nav ul"
  );
  const menuButton = document.querySelector(
    "[data-menu-toggle], .menu-toggle, .hamburger, .nav-toggle, button[aria-controls]"
  );
  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const opened = menu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.classList.toggle("is-active", opened);
    });
  }

  // Accessible accordions.
  document.querySelectorAll("[data-accordion], .accordion button, .accordion-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.nextElementSibling || document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;
      const opened = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(opened));
      panel.hidden = !opened;
    });
  });

  // Tabs.
  document.querySelectorAll("[role=tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const container = tab.closest("[role=tablist]")?.parentElement || document;
      const targetId = tab.getAttribute("aria-controls");
      container.querySelectorAll("[role=tab]").forEach((item) => {
        item.setAttribute("aria-selected", String(item === tab));
      });
      container.querySelectorAll("[role=tabpanel]").forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  // Search forms show an honest local demonstration result.
  document.querySelectorAll("form[role=search], form[data-local-search]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector("input[type=search], input[name=q], input[name=search]");
      const query = input?.value.trim();
      let message = form.querySelector("[data-search-message]");
      if (!message) { message = document.createElement("p"); message.dataset.searchMessage = ""; form.appendChild(message); }
      message.textContent = query ? `「${query}」の検索デモです。実際の検索機能にはサーバー接続が必要です。` : "検索語を入力してください。";
    });
  });

  // Prevent forms without a configured backend from pretending to submit.
  document.querySelectorAll("form:not([action]):not([data-real-submit])").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let message = form.querySelector("[data-demo-message]");
      if (!message) { message = document.createElement("p"); message.dataset.demoMessage = ""; form.appendChild(message); }
      message.textContent = "この画面はデモのため、入力内容は送信されません。";
    });
  });
});
