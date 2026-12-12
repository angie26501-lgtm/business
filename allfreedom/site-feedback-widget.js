(function(){
  if (window.__fuyunFeedbackWidget) return;
  window.__fuyunFeedbackWidget = true;
  if (!document.body) return;

  var pagePath = location.pathname || '/';

  var style = document.createElement('style');
  style.textContent = 'html{-webkit-text-size-adjust:100%;text-size-adjust:100%}img,video,iframe{max-width:100%}:where(a,button,input,select,textarea,summary):focus-visible{outline:3px solid #D8AD42;outline-offset:3px}.fy-feedback-fab{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:9998;min-width:108px;min-height:48px;border:1px solid rgba(185,154,91,.44);border-radius:999px;background:#2E5E3A;color:#F7EFDB;box-shadow:0 16px 36px rgba(21,48,38,.22);font:900 16px/1.2 "Microsoft JhengHei","Noto Sans TC",sans-serif;padding:12px 18px;cursor:pointer;letter-spacing:.02em;touch-action:manipulation}.fy-feedback-fab:hover{transform:translateY(-1px);box-shadow:0 20px 42px rgba(21,48,38,.28)}.fy-feedback-panel{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:82px;z-index:9999;width:min(440px,calc(100vw - 28px));max-height:min(720px,calc(100dvh - 104px));overflow:auto;overscroll-behavior:contain;background:#fffdf7;border:1px solid rgba(185,154,91,.32);border-radius:16px;box-shadow:0 24px 70px rgba(23,50,59,.22);padding:20px;color:#17333b;font-family:"Microsoft JhengHei","Noto Sans TC",sans-serif;display:none;scrollbar-gutter:stable}.fy-feedback-panel.open{display:block}.fy-feedback-panel h2{margin:0 52px 6px 0;font-size:22px;line-height:1.35;color:#174c3a}.fy-feedback-panel p{margin:0 0 12px;color:#526864;line-height:1.7;font-size:15px}.fy-feedback-close{position:absolute;right:8px;top:8px;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:999px;background:transparent;color:#526864;font-size:28px;line-height:1;cursor:pointer}.fy-feedback-panel label{display:grid;gap:7px;margin:14px 0;font-weight:900;font-size:15px;line-height:1.5;color:#174c3a}.fy-feedback-panel input,.fy-feedback-panel select,.fy-feedback-panel textarea{width:100%;min-height:48px;border:1px solid #c8d4cc;border-radius:10px;background:#fff;padding:11px 12px;font:inherit;font-size:16px;line-height:1.5;color:#17333b}.fy-feedback-panel textarea{min-height:132px;resize:vertical}.fy-feedback-tip{border:1px solid rgba(185,154,91,.34);background:#fff7e4;border-radius:11px;padding:11px 13px;margin:12px 0;color:#654c18;font-size:14px;line-height:1.65}.fy-feedback-device{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}.fy-feedback-device span{border:1px solid #e0d7c5;background:#f8f4ea;border-radius:9px;padding:8px 10px;color:#526864;font-size:13px;line-height:1.45;overflow-wrap:anywhere}.fy-feedback-actions{position:sticky;bottom:-20px;display:flex;gap:10px;flex-wrap:wrap;margin:16px -20px -20px;padding:12px 20px calc(12px + env(safe-area-inset-bottom));background:#fffdf7;border-top:1px solid #eee5d3}.fy-feedback-actions button{min-height:48px;border:1px solid #b99a5b;border-radius:999px;background:#fff;color:#735622;font:900 16px/1.2 "Microsoft JhengHei","Noto Sans TC",sans-serif;padding:11px 18px;cursor:pointer}.fy-feedback-actions .primary{flex:1 1 180px;background:#2E5E3A;border-color:#2E5E3A;color:#F7EFDB}.fy-feedback-actions button:disabled{cursor:wait;opacity:.64}.fy-feedback-status{margin-top:12px;color:#2E5E3A;font-weight:900;font-size:15px;line-height:1.5;min-height:1.5em}.fy-feedback-status.is-error{color:#9b2c2c}.fy-feedback-page{font-size:13px;line-height:1.55;color:#526864;overflow-wrap:anywhere;background:#f7f3e8;border-radius:9px;padding:9px 11px}body.fy-feedback-lock{overflow:hidden}@media(max-width:600px){.fy-feedback-fab{right:12px;bottom:max(12px,env(safe-area-inset-bottom));min-height:50px}.fy-feedback-panel{inset:auto 0 0 0;width:100%;max-height:min(88dvh,760px);border-radius:18px 18px 0 0;border-bottom:0;padding:18px 18px 0}.fy-feedback-panel h2{font-size:21px}.fy-feedback-device{grid-template-columns:1fr}.fy-feedback-actions{bottom:0;margin:16px -18px 0;padding:12px 18px calc(12px + env(safe-area-inset-bottom))}.fy-feedback-actions button{flex:1 1 120px}}@media(max-width:360px){.fy-feedback-panel{padding-left:14px;padding-right:14px}.fy-feedback-actions{margin-left:-14px;margin-right:-14px;padding-left:14px;padding-right:14px}}@media(prefers-reduced-motion:reduce){.fy-feedback-fab{transition:none}.fy-feedback-fab:hover{transform:none}}@media(prefers-contrast:more){.fy-feedback-panel,.fy-feedback-panel input,.fy-feedback-panel select,.fy-feedback-panel textarea{border-width:2px}.fy-feedback-fab{border:2px solid currentColor}}';
  document.head.appendChild(style);

  var fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'fy-feedback-fab';
  fab.textContent = '回報問題';
  fab.setAttribute('aria-label', '回報網站問題或操作建議');
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-expanded', 'false');

  var panel = document.createElement('section');
  panel.className = 'fy-feedback-panel';
  panel.id = 'fyFeedbackPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', '網站問題回報');
  fab.setAttribute('aria-controls', panel.id);
  panel.innerHTML = '<button class="fy-feedback-close" type="button" aria-label="關閉">×</button>'+
    '<h2>網站小提醒 / 問題回報</h2>'+
    '<p>如果頁面有 BUG、連結不能點、圖片跑掉、文字看不清楚，或操作卡住，可以直接留言給管理者。</p>'+
    '<div class="fy-feedback-tip">送出時會自動附上目前頁面、裝置類型、畫面尺寸與瀏覽器資訊；不會讀取相片、密碼或其他私人資料。</div>'+
    '<div class="fy-feedback-device"><span id="fyFeedbackDevice"></span><span id="fyFeedbackViewport"></span></div>'+
    '<label>問題類型<select id="fyFeedbackType"><option value="網站BUG回報">網站 BUG 回報</option><option value="手機或平板顯示問題">手機或平板顯示問題</option><option value="文字或按鈕看不清楚">文字或按鈕看不清楚</option><option value="操作問題">操作問題</option><option value="連結失效">連結失效</option><option value="圖片或版面問題">圖片或版面問題</option><option value="文字看不清楚">文字看不清楚</option><option value="使用建議">使用建議</option></select></label>'+
    '<label>問題描述（必填）<textarea id="fyFeedbackMessage" maxlength="1200" required placeholder="請寫下發生在哪裡、做了什麼，以及看到的結果。例如：按下『下一步』沒有反應。"></textarea></label>'+
    '<label>姓名或稱呼（可不填）<input id="fyFeedbackName" autocomplete="name" placeholder="例如：王小姐"></label>'+
    '<label>電話 / LINE / Email（方便回覆，可不填）<input id="fyFeedbackContact" autocomplete="off" placeholder="留下可聯絡方式"></label>'+
    '<div class="fy-feedback-page" id="fyFeedbackPage"></div>'+
    '<div class="fy-feedback-actions"><button class="primary" type="button" id="fyFeedbackSubmit">送出問題</button><button type="button" id="fyFeedbackClear">清空</button></div>'+
    '<div class="fy-feedback-status" id="fyFeedbackStatus" aria-live="polite"></div>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var pageBox = panel.querySelector('#fyFeedbackPage');
  var messageEl = panel.querySelector('#fyFeedbackMessage');
  var statusEl = panel.querySelector('#fyFeedbackStatus');
  var submitBtn = panel.querySelector('#fyFeedbackSubmit');
  pageBox.textContent = '目前頁面：' + location.href;

  function openPanel(){ updateDeviceInfo(); panel.classList.add('open'); document.body.classList.add('fy-feedback-lock'); fab.setAttribute('aria-expanded','true'); setTimeout(function(){ messageEl.focus(); },60); }
  function closePanel(){ panel.classList.remove('open'); document.body.classList.remove('fy-feedback-lock'); fab.setAttribute('aria-expanded','false'); fab.focus(); }
  function escText(value){ return String(value == null ? '' : value).trim(); }
  function viewportText(){ return String(window.innerWidth || '') + ' × ' + String(window.innerHeight || ''); }
  function deviceType(){ var width=Math.min(window.innerWidth||9999,(window.screen&&window.screen.width)||9999); return width<=600?'手機':width<=1024?'平板':'桌上型／筆記型電腦'; }
  function updateDeviceInfo(){ panel.querySelector('#fyFeedbackDevice').textContent='裝置：'+deviceType(); panel.querySelector('#fyFeedbackViewport').textContent='畫面：'+viewportText(); pageBox.textContent='目前頁面：'+location.href; }
  updateDeviceInfo();
  window.addEventListener('resize', updateDeviceInfo, { passive:true });

  fab.addEventListener('click', function(){ panel.classList.contains('open') ? closePanel() : openPanel(); });
  document.querySelectorAll('[data-feedback-open]').forEach(function(trigger){
    trigger.addEventListener('click', function(event){
      event.preventDefault();
      openPanel();
    });
  });
  panel.querySelector('.fy-feedback-close').addEventListener('click', closePanel);
  document.addEventListener('keydown', function(event){ if(event.key==='Escape' && panel.classList.contains('open')) closePanel(); });
  panel.querySelector('#fyFeedbackClear').addEventListener('click', function(){ messageEl.value=''; statusEl.textContent=''; });

  submitBtn.addEventListener('click', async function(){
    var type = panel.querySelector('#fyFeedbackType').value;
    var message = escText(messageEl.value);
    var name = escText(panel.querySelector('#fyFeedbackName').value);
    var contact = escText(panel.querySelector('#fyFeedbackContact').value);
    if (!message) { statusEl.textContent = '請先輸入問題描述，再送出回報。'; statusEl.classList.add('is-error'); messageEl.focus(); return; }
    statusEl.classList.remove('is-error');
    submitBtn.disabled = true;
    statusEl.textContent = '送出中...';
    try {
      var payload = {
        client_key: 'site-feedback:' + pagePath,
        client_name: name,
        source_page: pagePath,
        interaction_type: type,
        customer: { name: name, mobile: contact, line_id: contact, email: contact },
        message: message,
        payload: {
          title: document.title,
          url: location.href,
          page_path: pagePath,
          referrer: document.referrer || '',
          device_type: deviceType(),
          viewport: viewportText(),
          screen: window.screen ? String(window.screen.width) + ' × ' + String(window.screen.height) : '',
          pixel_ratio: window.devicePixelRatio || 1,
          language: navigator.language || '',
          user_agent: navigator.userAgent,
          feedback_source: 'site-feedback-widget-v2'
        }
      };
      var res = await fetch('/api/client-interactions', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      var data = await res.json().catch(function(){ return {}; });
      if (!res.ok || !data.success) throw new Error(data.error || '送出失敗');
      statusEl.textContent = '已收到，謝謝你的提醒，我們會查看並優化。';
      messageEl.value = '';
    } catch (error) {
      statusEl.classList.add('is-error');
      statusEl.textContent = error.message || '送出失敗，請稍後再試。';
    } finally {
      submitBtn.disabled = false;
    }
  });
})();

