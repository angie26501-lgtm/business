// 過期課程自動關閉報名：報名連結的課程代碼結尾是 -YYYYMMDD，活動日過後按鈕改成「報名結束」
(function () {
  function ended(id) {
    var m = /-(\d{4})(\d{2})(\d{2})$/.exec(id || '');
    return !!m && new Date() > new Date(m[1] + '-' + m[2] + '-' + m[3] + 'T23:59:59+08:00');
  }
  window.courseEnded = ended;
  function run() {
    document.querySelectorAll('a[href*="academy-registration.html?course="]').forEach(function (link) {
      var id = (link.getAttribute('href').split('course=')[1] || '').split(/[&#]/)[0];
      if (!ended(id)) return;
      var tag = document.createElement('span');
      tag.className = link.className;
      tag.textContent = '報名結束';
      tag.setAttribute('aria-disabled', 'true');
      tag.style.cssText = 'background:#ece8de;color:#5f5a4e;border-color:#d8d1c0;box-shadow:none;cursor:default;pointer-events:none';
      var card = link.closest('article');
      link.replaceWith(tag);
      if (card) card.querySelectorAll('.share-menu').forEach(function (menu) { menu.hidden = true; menu.style.display = 'none'; if (menu.nextElementSibling && /候補資料/.test(menu.nextElementSibling.textContent)) menu.nextElementSibling.hidden = true; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
