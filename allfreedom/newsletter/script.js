(function () {
  var config = typeof CONFIG !== "undefined" ? CONFIG : {};
  var submitting = false;

  document.addEventListener("DOMContentLoaded", function () {
    setupBrand();
    setupFontControls();
    setupLinks();
    setupForm();
  });

  function setupBrand() {
    var brandItems = document.querySelectorAll("[data-brand-name]");
    for (var i = 0; i < brandItems.length; i++) {
      brandItems[i].textContent = config.BRAND_NAME || "財顧芸｜AI財務建築師";
    }
  }

  function setupFontControls() {
    var saved = parseInt(localStorage.getItem("newsletterFontSizePx") || "18", 10);
    setFontSizePx(saved);

    var buttons = document.querySelectorAll("[data-font-size]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        adjustFontSize(this.getAttribute("data-font-size"));
      });
    }
  }

  function adjustFontSize(action) {
    var current = parseInt(localStorage.getItem("newsletterFontSizePx") || "18", 10);
    var next = current;

    if (action === "smaller") {
      next = current - 1;
    } else if (action === "larger") {
      next = current + 1;
    } else {
      next = 18;
    }

    setFontSizePx(next);
  }

  function setFontSizePx(size) {
    var nextSize = Math.max(16, Math.min(24, Number(size) || 18));
    document.documentElement.style.fontSize = nextSize + "px";
    localStorage.setItem("newsletterFontSizePx", String(nextSize));

    var buttons = document.querySelectorAll("[data-font-size]");
    for (var i = 0; i < buttons.length; i++) {
      var action = buttons[i].getAttribute("data-font-size");
      buttons[i].classList.toggle(
        "is-active",
        (action === "normal" && nextSize === 18) ||
          (action === "smaller" && nextSize < 18) ||
          (action === "larger" && nextSize > 18)
      );
      buttons[i].disabled = (action === "smaller" && nextSize <= 16) || (action === "larger" && nextSize >= 24);
    }
  }

  function setupLinks() {
    setOptionalLink("[data-card-download]", config.CARD_DOWNLOAD_URL, "請先在 config.js 設定圖卡下載連結");
    setOptionalLink("[data-line-oa]", config.LINE_OA_URL, "請先在 config.js 設定馥芸 LINE@ 連結");
  }

  function setOptionalLink(selector, url, message) {
    var link = document.querySelector(selector);
    if (!link) return;

    if (url && url.indexOf("請貼上") === -1) {
      link.href = url;
      return;
    }

    link.href = "#";
    link.addEventListener("click", function (event) {
      event.preventDefault();
      alert(message);
    });
  }

  function setupForm() {
    var form = document.getElementById("subscribeForm");
    if (!form) return;

    var sourceInput = document.getElementById("source");
    if (sourceInput) {
      sourceInput.value = config.SOURCE_DEFAULT || "facebook_dm";
    }

    form.addEventListener("submit", submitForm);
  }

  async function submitForm(event) {
    event.preventDefault();
    if (submitting) return;

    var form = event.currentTarget;
    var button = document.getElementById("submitButton");
    var message = document.getElementById("formMessage");
    var error = validate(form);

    setMessage(message, error, false);
    if (error) return;

    if (!config.APPS_SCRIPT_URL || config.APPS_SCRIPT_URL.indexOf("請貼上") !== -1) {
      setMessage(message, "請先設定 Google Apps Script 網址。", false);
      return;
    }

    submitting = true;
    setLoading(button, true);

    try {
      var payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim().toLowerCase(),
        phone: form.phone.value.trim(),
        source: form.source.value || config.SOURCE_DEFAULT || "facebook_dm"
      };

      var response = await fetch(config.APPS_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });

      var result = await response.json();

      if (result && result.success) {
        setMessage(message, "訂閱成功，正在前往下載頁。", true);
        window.location.href = "success/";
        return;
      }

      setMessage(message, "送出失敗，請稍後再試。", false);
    } catch (error) {
      console.error(error);
      setMessage(message, "送出失敗，請確認網路或 Apps Script 設定。", false);
    } finally {
      submitting = false;
      setLoading(button, false);
    }
  }

  function validate(form) {
    var name = form.name.value.trim();
    var email = form.email.value.trim();

    if (!name) return "請填寫你的名字。";
    if (!email) return "請填寫 Email 信箱。";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "請填寫正確的 Email 格式。";
    return "";
  }

  function setMessage(element, text, success) {
    if (!element) return;
    element.textContent = text || "";
    element.classList.toggle("success", Boolean(success));
  }

  function setLoading(button, loading) {
    if (!button) return;
    button.disabled = loading;
    button.textContent = loading ? "送出中..." : "我要訂閱";
  }
})();
