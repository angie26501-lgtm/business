(function () {
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  if (currentPage === "login.html") return;

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = "shen-assistant.html";
  }

  function addBackButton() {
    if (document.querySelector(".shen-back-button")) return;

    var style = document.createElement("style");
    style.textContent =
      ".shen-back-button{position:fixed;right:18px;bottom:18px;z-index:9999;border:1px solid rgba(204,215,229,.9);border-radius:999px;background:#fff;color:#172033;box-shadow:0 12px 30px rgba(23,32,51,.16);padding:10px 14px;font:700 14px 'Microsoft JhengHei','Noto Sans TC',Arial,sans-serif;cursor:pointer}" +
      ".shen-back-button:hover{background:#eaf1ff;color:#2563eb}" +
      "@media(max-width:720px){.shen-back-button{right:12px;bottom:12px;padding:9px 12px;font-size:13px}}";
    document.head.appendChild(style);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "shen-back-button";
    button.textContent = "返回";
    button.addEventListener("click", goBack);
    document.body.appendChild(button);
  }

  function ensureV2Navigation() {
    var nav = document.querySelector(".nav");
    if (!nav) return;

    if (!nav.querySelector('a[href="customer-database.html"]')) {
      var customerLink = document.createElement("a");
      customerLink.href = "customer-database.html";
      customerLink.textContent = "客戶系統資料庫";
      if (currentPage === "customer-database.html") customerLink.className = "active";

      var customerBefore = nav.querySelector('a[href="members.html"], a[href="academy.html"], a[href="voice.html"]');
      if (customerBefore) {
        nav.insertBefore(customerLink, customerBefore);
      } else {
        nav.appendChild(customerLink);
      }
    }

    if (nav.querySelector('a[href="intelligence.html"]')) return;

    var link = document.createElement("a");
    link.href = "intelligence.html";
    link.textContent = "情報中心";
    if (currentPage === "intelligence.html") link.className = "active";

    var before = nav.querySelector('a[href="members.html"], a[href="academy.html"], a[href="voice.html"]');
    if (before) {
      nav.insertBefore(link, before);
      return;
    }
    nav.appendChild(link);
  }

  function initSharedUi() {
    ensureV2Navigation();
    addBackButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSharedUi);
    return;
  }

  initSharedUi();
})();
