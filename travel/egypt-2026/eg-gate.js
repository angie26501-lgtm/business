/* 埃及之旅・管理者驗證：和「群組重點」共用同一組通行碼。
   作法：用輸入的通行碼試解 admin.html 的加密內容，解得開才算通過（這裡不存放通行碼）。 */
(function(){
var K="eg_admin_v1",DAY=864e5,P=null;
function b(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})}
async function load(){if(P)return P;var r=await fetch("admin.html",{cache:"no-cache"});if(!r.ok)throw new Error("net");
  var m=(await r.text()).match(/var P=(\{[^}]*\})/);if(!m)throw new Error("net");P=JSON.parse(m[1]);return P}
async function check(pw){var p=await load();
  var km=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
  var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b(p.s),iterations:p.n,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"]);
  try{await crypto.subtle.decrypt({name:"AES-GCM",iv:b(p.i)},key,b(p.c));return true}catch(e){return false}}
function save(pw,rem){try{sessionStorage.setItem(K,pw)}catch(e){}
  try{if(rem)localStorage.setItem(K,JSON.stringify({pw:pw,exp:Date.now()+30*DAY}))}catch(e){}}
async function saved(){var c=[];try{var s=sessionStorage.getItem(K);if(s)c.push(s)}catch(e){}
  try{var l=JSON.parse(localStorage.getItem(K)||"null");if(l&&l.exp>Date.now())c.push(l.pw);else if(l)localStorage.removeItem(K)}catch(e){}
  for(var i=0;i<c.length;i++)if(await check(c[i])){try{sessionStorage.setItem(K,c[i])}catch(e){}return true}
  return false}
function clear(){try{sessionStorage.removeItem(K)}catch(e){}try{localStorage.removeItem(K)}catch(e){}}
window.EgGate={check:check,save:save,saved:saved,clear:clear};
/* 受保護頁：<script src="eg-gate.js" data-protect="檔名"></script> */
var me=document.currentScript,page=me&&me.getAttribute("data-protect");
if(page){document.documentElement.style.visibility="hidden";
  var out=function(){location.replace("manager.html?next="+encodeURIComponent(page))};
  saved().then(function(ok){if(ok)document.documentElement.style.visibility="";else out()},out)}
})();
