/* 點圖片放大檢視（再點一下或按 ✕ 關閉） */
(function(){
 var st=document.createElement('style');st.textContent='#zmv{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.88);display:none;align-items:center;justify-content:center;padding:12px;touch-action:pinch-zoom}#zmv.on{display:flex}#zmv img{max-width:100%;max-height:88vh;object-fit:contain;border-radius:10px;background:#fff}#zmv button{position:fixed;top:12px;right:12px;width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#222;font-size:22px;cursor:pointer}#zmv .cap{position:fixed;left:0;right:0;bottom:14px;text-align:center;color:#f5ecd9;font-size:14px;padding:0 60px}img.zmok{cursor:zoom-in}';document.head.appendChild(st);
 var v=document.createElement('div');v.id='zmv';v.setAttribute('role','dialog');v.setAttribute('aria-label','放大圖片');v.innerHTML='<img alt=""><button type="button" aria-label="關閉">✕</button><div class="cap">點一下關閉</div>';
 var ok=function(im){if(!im||im.tagName!=='IMG')return false;if(im.closest('#zmv,.mqc,#shm,#shb'))return false;var w=im.naturalWidth||0;return w>=120&&im.getBoundingClientRect().width>=28};
 document.addEventListener('mouseover',function(e){var t=e.target;if(t.tagName==='IMG'&&!t.classList.contains('zmok')&&ok(t))t.classList.add('zmok')},true);
 document.addEventListener('click',function(e){var im=e.target;if(!ok(im))return;e.preventDefault();e.stopPropagation();var i=v.querySelector('img');i.src=im.currentSrc||im.src;i.alt=im.alt||'';v.classList.add('on')},true);
 v.addEventListener('click',function(){v.classList.remove('on')});document.addEventListener('keydown',function(e){if(e.key==='Escape')v.classList.remove('on')});
 var go=function(){document.body.appendChild(v)};if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
