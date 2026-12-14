/* 14 Des: bila supabase.co tak terjangkau (diblokir DNS/ISP di sebagian WiFi), pindah otomatis ke jalur cadangan /sbx.php di hosting sendiri. */
(function(){var D='https://ddhvewdjfpxdrkiwkceq.supabase.co',P=location.origin+'/sbx.php',of=window.fetch,K='mt_sbx';if(!of)return;
function on(){try{var t=+localStorage.getItem(K)||0;return t&&Date.now()-t<864e5}catch(e){return false}}
function mark(){try{localStorage.setItem(K,String(Date.now()))}catch(e){}}
function rw(s){return P+s.slice(D.length)}
window.fetch=function(u,o){var s=typeof u==='string'?u:(u&&u.url)||'';if(s.indexOf(D)!==0)return of.apply(this,arguments);var self=this;
if(on())return of.call(self,rw(s),o);
return of.apply(self,arguments).catch(function(e){var o2=Object.assign({},o||{}),c=new AbortController(),tm=setTimeout(function(){c.abort()},20000);o2.signal=c.signal;
return of.call(self,rw(s),o2).then(function(r){clearTimeout(tm);if(r&&r.status<500)mark();return r},function(){clearTimeout(tm);throw e})})}})();

(function(){
'use strict';
var SB_URL='https://ddhvewdjfpxdrkiwkceq.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkaHZld2RqZnB4ZHJraXdrY2VxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwNzMzODEsImV4cCI6MjExMDY0OTM4MX0.T5HJTPlbEu0_PmX2DoSi5qWkZiUGNLoIuWMiPl4UIjA',BUCKET='mujadid-turats-pdfs';
var ICONS={"map-pin":["M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0","M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6"],"copy":["M9 9h11v11H9z","M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"],"chevron-up":["m18 15-6-6-6 6"],"chevron-down":["m6 9 6 6 6-6"],"x":["M18 6 6 18","m6 6 12 12"],"upload":["M12 3v12","m17 8-5-5-5 5","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"],"check":["M20 6 9 17l-5-5"],"trash-2":["M3 6h18","M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6","M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2","M10 11v6","M14 11v6"],"book-open":["M12 5v16","M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"],"book-text":["M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20","M8 11h8","M8 7h6"],"book-copy":["M5 7a2 2 0 0 0-2 2v11","M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21","M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10"],"book-marked":["M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2","M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20"],"book-open-text":["M12 5v16","M16 13h2","M16 9h2","M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z","M6 13h2","M6 9h2"],"book-lock":["M18 6V4a2 2 0 1 0-4 0v2","M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20","M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10","M13 6h6a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1z"],"book-open-check":["M12 5v16","m16 12 2 2 4-4","M22 6V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2h4.001A2 2 0 0022 17v-1.344"],"book-check":["M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20","m9 9.5 2 2 4-4"],"library-big":["M4 3h6a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-16a1 1 0 0 1 1 -1z","M7 3v18","M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"],"notebook-tabs":["M2 6h4","M2 10h4","M2 14h4","M2 18h4","M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2z","M15 2v20","M15 7h5","M15 12h5","M15 17h5"],"audio-lines":["M2 10v3","M6 6v11","M10 3v18","M14 8v7","M18 5v13","M22 10v3"],"megaphone":["M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z","M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14","M8 6v8"],"house":["M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8","M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],"layout-grid":["M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z","M15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z","M15 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z","M4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z"],"library":["m16 6 4 14","M12 6v14","M8 8v12","M4 4v16"],"bookmark":["M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"],"user":["M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2","M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"],"search":["m21 21-4.34-4.34","M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0"],"download":["M12 15V3","M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4","m7 10 5 5 5-5"],"arrow-left":["m12 19-7-7 7-7","M19 12H5"],"menu":["M4 5h16","M4 12h16","M4 19h16"],"chevron-right":["m9 18 6-6-6-6"],"plus":["M5 12h14","M12 5v14"],"minus":["M5 12h14"],"pencil":["M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z","m15 5 4 4"],"settings":["M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915","M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"],"log-in":["m10 17 5-5-5-5","M15 12H3","M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"],"user-plus":["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2","M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0","M19 8L19 14","M22 11L16 11"],"mail":["m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7","M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z"],"lock":["M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-7a2 2 0 0 1 2 -2z","M7 11V7a5 5 0 0 1 10 0v4"],"shield-check":["M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z","m9 12 2 2 4-4"],"heart":["M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"],"info":["M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","M12 16v-4","M12 8h.01"],"clock":["M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0","M12 6v6l4 2"]};
ICONS['eye']=["M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0","M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0"];
ICONS['type']=["M4 7V4h16v3","M9 20h6","M12 4v16"];
ICONS['log-out']=["m16 17 5-5-5-5","M21 12H9","M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"];
ICONS['highlighter']=["m9 11-6 6v3h9l3-3","m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"];ICONS['eraser']=["m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21","M22 21H7","m5 11 9 9"];ICONS['undo-2']=["M9 14 4 9l5-5","M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"];ICONS['hand']=["M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2","M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2","M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8","M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"];
ICONS['moon']=["M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"];
ICONS['sparkles']=["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.936 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z","M20 3v4","M22 5h-4","M4 17v2","M5 18H3"];
ICONS['refresh-cw']=["M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8","M21 3v5h-5","M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16","M8 16H3v5"];
ICONS['chat']=["M7.9 20A9 9 0 1 0 4 16.1L2 22Z","M8 10.5h8","M8 14h5"];
ICONS['x']=["M18 6 6 18","m6 6 12 12"];
ICONS['file-text']=["M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z","M14 2v5a1 1 0 0 0 1 1h5","M10 9H8","M16 13H8","M16 17H8"];
function ic(n,s,w){s=s||22;var p=(ICONS[n]||ICONS['book-open']).map(function(d){return '<path d="'+d+'"/>'}).join('');return '<span class="ic"><svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg></span>'}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var $=function(s,r){return (r||document).querySelector(s)};
var app=$('#app'),tb=$('#tb');
/* ---------- tema fan ---------- */
var HUE=[['#2457B8','#E6EEFF'],['#0E7C70','#DDF5F1'],['#5B3FC4','#EEE8FF'],['#B7701A','#FFF1D6'],['#C0334F','#FFE6EA'],['#2E7D32','#E3F5E1']];
var FANICON={fiqih:'book-open',fikih:'book-open',nahwu:'book-text',sharaf:'book-text',hadits:'book-check',hadis:'book-check',tasawuf:'book-open-text',tafsir:'book-open-check',tauhid:'book-lock',aqidah:'book-lock',akhlak:'book-marked',balaghah:'notebook-tabs',ushul:'library-big',tajwid:'audio-lines',dakwah:'megaphone'};
function fanIcon(n){n=String(n).toLowerCase();for(var k in FANICON)if(n.indexOf(k)>-1)return FANICON[k];return 'book-open'}
/* ---------- auth & api ---------- */
var KELOLA=false;try{KELOLA=/[?&]kelola=1(&|$)/.test(location.search)&&window.parent!==window&&window.parent.location.pathname.indexOf('/admin')===0}catch(e){}
var SKEY=KELOLA?'mt_admin_sess':'mt_sess';if(KELOLA)document.documentElement.classList.add('kelola');
var S=null;try{S=JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){}
function saveS(s){if(!s||!S||(s.user&&S.user&&s.user.id!==S.user.id))setTimeout(aksesLupa,0);S=s;if(s)localStorage.setItem(SKEY,JSON.stringify(s));else localStorage.removeItem(SKEY)}
function setSess(j){if(j&&j.access_token)setTimeout(prIkat,200);if(j&&j.access_token){saveS({access_token:j.access_token,refresh_token:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,user:j.user||(S&&S.user)})}}
function bacaS(){try{return JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){return null}}
function tungguMs(n){return new Promise(function(r){setTimeout(r,n)})}
var REFP=null;
/* sesi TIDAK lagi hilang karena jaringan putus sebentar: pembaruan token dipakai bersama (satu permintaan), dicoba ulang, memakai sesi yang lebih baru
   dari tab lain bila ada, dan pengguna baru dikeluarkan bila server menolak token pembaruan dua kali berturut-turut */
function segarkan(){if(REFP)return REFP;
 REFP=(async function(){
  for(var k=0;k<3;k++){
   var f=bacaS();if(f&&f.access_token&&f.exp>Date.now()){f.user=f.user||(S&&S.user);S=f;return S.access_token}
   var rt=(f&&f.refresh_token)||(S&&S.refresh_token);if(!rt)break;
   try{var cT=new AbortController(),tT=setTimeout(function(){cT.abort()},9000);var r;try{r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:rt}),signal:cT.signal})}finally{clearTimeout(tT)}
    var j=null;try{j=await r.json()}catch(e){}
    if(r.ok&&j&&j.access_token){setSess(j);return S.access_token}
    if(r.status===400||r.status===401||r.status===403){var g=bacaS();if(g&&g.refresh_token&&g.refresh_token!==rt){S=g;continue}   /* sudah ditukar tab lain */
     if(k>=1){saveS(null);return null}}
   }catch(e){}
   await tungguMs(700*(k+1))}
  return S?S.access_token:null})().then(function(x){REFP=null;return x},function(e){REFP=null;return S?S.access_token:null});
 return REFP}
async function token(){if(KELOLA){try{var f=JSON.parse(localStorage.getItem(SKEY)||'null');if(f){f.user=f.user||(S&&S.user);S=f}}catch(e){}}if(!S)return null;if(Date.now()>S.exp)return segarkan();return S.access_token}
/* 401 dari server (token ditolak: jam perangkat meleset, sesi tertidur, token ditukar tab lain) TIDAK lagi langsung mengeluarkan pengguna:
   token dipaksa diperbarui sekali dan permintaan diulang dengan token baru (paling sering sekali per 15 detik) */
var PSG=0;
async function paksaSegar(gagal){if(!S||!S.refresh_token)return null;if(gagal&&S.access_token!==gagal&&S.exp>Date.now())return S.access_token;   /* sudah diganti tab/permintaan lain */
 if(Date.now()-PSG<15000)return null;PSG=Date.now();var lama=S.access_token,f=bacaS();
 if(f&&f.access_token&&f.access_token!==lama&&f.exp>Date.now()){S=f;return S.access_token}
 S.exp=0;try{var g=bacaS();if(g){g.exp=0;localStorage.setItem(SKEY,JSON.stringify(g))}}catch(e){}
 var t=await segarkan();return t&&t!==lama?t:null}
(function(){var of=window.fetch;if(!of)return;window.fetch=function(u,o){var p=of.apply(this,arguments);
 try{var us=typeof u==='string'?u:(u&&u.url)||'',h=o&&o.headers,tk=h&&(h.get?h.get('X-MT-Token'):h['X-MT-Token']);if(!tk||!/(^|\/)api\/[a-z0-9_]+\.php/.test(us))return p;
  return p.then(function(r){if(r.status!==401)return r;return paksaSegar(tk).then(function(t){if(!t||t===tk)return r;var h2={};if(h.forEach&&h.get)h.forEach(function(v,k){h2[k]=v});else Object.keys(h).forEach(function(k){h2[k]=h[k]});h2['X-MT-Token']=t;var o2={};Object.keys(o).forEach(function(k){o2[k]=o[k]});o2.headers=h2;return of.call(window,u,o2)},function(){return r})})}catch(e){return p}}})();
async function api(path,o){var t0=S&&S.access_token;try{return await apiDasar(path,o)}catch(e){if(e&&e.status===401&&S&&!(o&&o._r)){var t=await paksaSegar(t0);if(t)return apiDasar(path,Object.assign({},o,{_r:1}))}throw e}}
async function apiDasar(path,o){o=o||{};var t=await token();var h={apikey:SB_KEY,Authorization:'Bearer '+(t||SB_KEY)};if(o.json!==undefined){h['Content-Type']='application/json';o.body=JSON.stringify(o.json)}if(o.prefer)h.Prefer=o.prefer;if(o.headers)Object.assign(h,o.headers);var cT=new AbortController(),tT=setTimeout(function(){cT.abort()},o.timeout||15000),r,txt;try{r=await fetch(SB_URL+path,{method:o.method||'GET',headers:h,body:o.body,signal:cT.signal});txt=await r.text()}catch(e){throw (e&&e.name==='AbortError')?new Error('Failed to fetch'):e}finally{clearTimeout(tT)}var d=null;try{d=txt?JSON.parse(txt):null}catch(e){d=txt}if(!r.ok){var m=(d&&(d.message||d.msg||d.error_description||d.error))||('Galat '+r.status);var er=new Error(m);er.status=r.status;throw er}return d}
function errMsg(e){var m=String(e&&e.message||e);if(/Invalid login/i.test(m))return 'Email atau kata sandi salah.';if(/already registered|already been registered/i.test(m))return 'Email ini sudah terdaftar. Silakan masuk.';if(/Password should/i.test(m))return 'Kata sandi minimal 6 karakter.';if(/Email not confirmed/i.test(m))return 'Email belum dikonfirmasi. Periksa kotak masuk Anda.';if(/Failed to fetch|NetworkError|Load failed/i.test(m))return 'Tidak ada sambungan internet.';if(/rate limit|too many requests|security purposes|over_email_send/i.test(m))return 'Batas pendaftaran lewat email sedang terlampaui. Silakan daftar menggunakan tombol Google di atas.';if(/Unable to validate email|invalid format|valid email/i.test(m))return 'Alamat email tidak valid. Periksa penulisannya.';if(/Signup.{0,12}disabled/i.test(m))return 'Pendaftaran akun baru sedang ditutup sementara.';if(/^Galat 5\d\d$/.test(m)||/unexpected_failure|Internal Server Error/i.test(m))return 'Layanan akun sedang sibuk. Coba lagi sebentar lagi.';return m}
var ADM=null;
async function isAdmin(){if(!S)return false;if(ADM!==null)return ADM;try{ADM=!!(await api('/rest/v1/rpc/is_turats_admin',{method:'POST',json:{}}))}catch(e){ADM=false}return ADM}
/* ---------- data ---------- */
var D=null;
/* nama pengarang berhuruf Arab saja dulu menjadi satu id kosong sehingga tertukar: pakai id pengarang kitabnya */
function tulisAid(t){var sl=String(t.author).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');return sl?'tx-'+sl:(t.aid||'tx-'+String(t.author).trim().replace(/\s+/g,'-'))}
async function load(force){if(D&&!force)return D;var r=await Promise.all([api('/rest/v1/turats_authors?select=*&order=name'),api('/rest/v1/turats_categories?select=name&order=name'),api('/rest/v1/turats_books?select=*&order=created_at.desc')]);
 var au={};r[0].forEach(function(a){au[a.id]=a});
 var books=r[2].map(function(x){var pdf=x.external_pdf_url||(x.pdf_path?SB_URL+'/storage/v1/object/public/'+BUCKET+'/'+x.pdf_path.split('/').map(encodeURIComponent).join('/'):'');return{id:x.id,title:(x.title||'').trim(),ar:(x.arabic_title||'').trim(),aid:x.author_id,fan:x.fan||'Lainnya',sub:x.subcategory||'',mz:x.mazhab||'',lang:x.language||'',desc:x.description||'',pub:x.publisher,ed:x.edition,src:x.source,perm:x.distribution_permission,rel:x.relationship,pages:x.page_count,vol:x.volume_count||1,size:x.file_size_bytes,color:x.cover_color||'#7b3927',year:x.added_year,views:Number(x.view_count||0),path:x.pdf_path,pdf:pdf,pdfName:x.pdf_original_name,mean:x.meaning_pdf_url||'',meanName:x.meaning_pdf_original_name||'',meanSize:x.meaning_file_size_bytes,vols:Array.isArray(x.volume_files)?x.volume_files:[],raw:x}});
 var fans={};books.forEach(function(b){fans[b.fan]=(fans[b.fan]||0)+1});r[1].forEach(function(c){if(!(c.name in fans))fans[c.name]=0});
 var tx=[];try{var rt=await fetch('teks5/index.json',{cache:'no-cache'});if(rt.ok)tx=await rt.json()}catch(e){}
 var aList=r[0].slice();tx.filter(function(t){return t.ganti}).forEach(function(t){var o=books.filter(function(b){return b.id===t.ganti})[0];if(!o)return;o.pdf='';o.vstart=t.vstart||null;o.vols=(o.vols||[]).map(function(v){var w={};for(var k in v)w[k]=v[k];w.pdf_url='';return w});if(!o.vols.some(function(v){return v.meaning_pdf_url}))o.vols=[];o.txt={slug:t.id,pages:t.pages,vols:t.vols};o.ganti=true});var kmz={'Syafi’i':'#315948','Hanafi':'#27406b','Maliki':'#7b4a27','Hanbali':'#6d3c33'},nmAu={};aList.forEach(function(x){nmAu[String(x.name).toLowerCase()]=x.id});var ekor=[];
 tx.filter(function(t){return !t.ganti}).forEach(function(t){var massal=/^[mt]-/.test(t.id);if(massal&&kmz[t.mazhab])t.color=kmz[t.mazhab];var aid=t.aid&&au[t.aid]?t.aid:(({'Imam an-Nawawi':'yahya-an-nawawi','Imam al-Mawardi':'ali-al-mawardi','Imam as-Suyuthi':'jalaluddin-al-suyuti','Syekh Ibrahim al-Bajuri':'ibrahim-al-bajuri'})[t.author]||nmAu[String(t.author).toLowerCase()]||tulisAid(t));if(!au[aid])nmAu[String(t.author).toLowerCase()]=aid;
  if(!au[aid]){au[aid]={id:aid,name:t.author,arabic_name:t.author_ar,biography:'Pengarang kitab '+t.title+(t.death?'. Wafat '+t.death+' H.':'.')};aList.push(au[aid])}
  (massal?ekor:books)[massal?'push':'unshift']({id:'teks-'+t.id,title:t.title,ar:t.ar,aid:aid,fan:t.fan,sub:'Teks digital',mz:t.mazhab,lang:'Arab',desc:'Teks digital lengkap '+t.pages+' halaman'+(t.vols>1?' dalam '+t.vols+' jilid':'')+'. Dibaca langsung di aplikasi, dengan daftar isi per bab dan ukuran huruf yang bisa diatur.',pub:null,ed:null,src:'Perpustakaan teks Bahtsul Masail AI',perm:null,rel:null,pages:t.hal||t.pages,vol:t.vols,size:null,color:t.color,year:2026,views:0,path:null,pdf:'',pdfName:null,mean:'',meanName:'',meanSize:null,vols:[],death:t.death,mtn:t.mtn?1:0,txt:{slug:t.id,pages:t.pages,vols:t.vols},raw:{}});fans[t.fan]=(fans[t.fan]||0)+1});books=books.concat(ekor);
 D={authors:au,authorList:aList,cats:r[1].map(function(c){return c.name}),books:books,fans:fans};return D}
/* ---------- akses: akun gratis hanya kitab gratis; selebihnya Pro (server juga memeriksa lewat api/baca.php) ---------- */
var GRATIS_BAWAAN=['fathul-qarib','fathul-muin-1791128892954','teks-m-u12','ihya-ulumiddin','ar-risalah-al-qusyairiyyah','talim-mutaallim','aqidatul-awam','nashaihul-ibad','al-ajurrumiyyah','alfiyah-ibn-malik','syarah-ibnu-aqil','riyadhus-shalihin','arbain-nawawi','tafsir-jalalain','bulughul-maram'];
var AK={t:0,pro:false,admin:false,gratis:null,info:null,books:{}};
function aksesLupa(){AK={t:0,pro:false,admin:false,gratis:AK.gratis,info:AK.info,books:{}};AIINFO=null}
async function akses(paksa){
 if(!paksa&&AK.t&&Date.now()-AK.t<60000)return AK;
 var info=null,me=null,gagal=false;
 try{info=await rpc('turats_pay_info')}catch(e){gagal=true}
 if(S){try{me=await rpc('turats_my_pro')}catch(e){gagal=true}}
 var g={};((info&&info.free_books)||GRATIS_BAWAAN).forEach(function(x){g[x]=1});
 if(me)AIINFO=me;
 var bs={};((me&&me.books)||[]).forEach(function(x){bs[x]=1});AK={t:gagal?0:Date.now(),pro:!!(me&&me.pro),admin:!!(me&&me.admin),gratis:g,info:info||AK.info,books:bs};return AK}
function bukuGratis(b){var g=AK.gratis;return !!(b&&g&&(g[b.id]||(b.txt&&g['teks-'+b.txt.slug])))}
function dibeli(b){var k=AK.books;return !!(b&&k&&(k[b.id]||(b.txt&&k['teks-'+b.txt.slug])))}
function boleh(b){return AK.pro||AK.admin||bukuGratis(b)||dibeli(b)}
function bolehMakna(b){return !!(AK.pro||AK.admin||dibeli(b))}
function layarKunciMakna(b,v){rdCleanup();document.documentElement.classList.remove('rd-open');app.style.padding='';setTab('katalog');var ada=!!(b.pdf||(b.vols||[]).some(function(x){return x.pdf_url})||b.txt);
 var arab=b.txt&&b.ganti?'#/teks/'+encodeURIComponent(b.txt.slug):'#/baca/'+encodeURIComponent(b.id)+(v?'?v='+encodeURIComponent(v)+'&t=arab':'?t=arab');
 app.innerHTML=topbar('#/kitab/'+encodeURIComponent(b.id))+'<div class="dhero rise">'+cover(b,130)+'<h1>'+esc(b.title)+'</h1></div><div class="card kunci rise"><span class="ki">'+ic('lock',26,2.4)+'</span><b>'+medLabel(b)+' khusus Pro</b><p>Akun gratis membaca <strong>Edisi Arab</strong> kitab ini. PDF '+medLabel(b).toLowerCase()+' terbuka untuk Pro. Fitur nahwu-sharaf, i\u2018rab, dan terjemah tetap bisa dipakai sesuai batas harian.</p><a class="btn w" href="#/pro">'+ic('crown',19)+'Buka dengan Pro</a>'+(ada?'<a class="btn g w" style="margin-top:10px" href="'+arab+'">'+ic('book-open',19)+'Baca Edisi Arab</a>':'')+'</div>';app.scrollTop=0}
function daftarGratis(){return Object.keys(AK.gratis||{}).map(bookBy).filter(Boolean)}
function lencana(b){if(AK.pro||AK.admin)return '';if(!S&&!bukuGratis(b))return '';if(dibeli(b)&&!bukuGratis(b))return '<em class="lk free">Milikmu</em>';return bukuGratis(b)?'<em class="lk free">Gratis</em>':'<em class="lk">'+ic('lock',10,2.8)+'Pro</em>'}
function sampulK(b,w){return '<span class="cvw">'+cover(b,w)+lencana(b)+'</span>'}
function gratisInfo(){var i=AK.info||{};return{n:(i.free_books||[]).length||15,d:i.ai_free_daily==null?1:i.ai_free_daily,h:i.ai_free_days==null?7:i.ai_free_days}}
function gratisAiTxt(){var g=gratisInfo();return g.d>0?'Tanya AI '+g.d+' kali sehari'+(g.h>0?' selama '+g.h+' hari pertama':''):'Tanya AI khusus Pro'}
function gratisBarTxt(){return 'Daftar gratis untuk membuka '+gratisInfo().n+' kitab pesantren dan '+gratisAiTxt()}
function hargaPro(){var i=AK.info;return i&&i.now_price?rp(i.now_price):'Rp99.000'}
function layarKunci(b){rdCleanup();document.documentElement.classList.remove('rd-open');app.style.padding='';setTab('katalog');var g=daftarGratis();
 app.innerHTML=topbar('#/kitab/'+encodeURIComponent(b.id))+'<div class="dhero rise">'+cover(b,130)+'<h1>'+esc(b.title)+'</h1></div>'+kunciHtml(b)+
 (g.length?secHead('GRATIS','Bisa dibaca sekarang',null)+'<div class="shelf">'+g.map(shelfBook).join('')+'</div>':'');app.scrollTop=0}
function kunciLama(b){var n=D?D.books.length:0,g=Object.keys(AK.gratis||{}).length||15;
 return '<div class="card kunci rise"><span class="ki">'+ic('lock',26,2.4)+'</span><b>Kitab ini terbuka untuk Pro</b><p>Akun gratis bisa membuka '+g+' kitab pilihan. Sekali bayar <strong>'+hargaPro()+'</strong> untuk membuka '+(n?'semua '+n+' kitab':'semua kitab')+' selamanya, tanpa biaya apa pun lagi.</p><a class="btn w" href="#/pro">'+ic('crown',19)+'Buka dengan Pro</a></div>'}
function satuanOn(){return !!(AK.info&&AK.info.book_on)}
function adaMakna(b){return !!(b&&(b.mean||(b.vols||[]).some(function(v){return v.meaning_pdf_url})))}
function hargaKitab(b){var i=AK.info||{};return adaMakna(b)?(i.book_pair||5000):(i.book_single||2500)}
function pilihanHtml(b){var n=D?D.books.length:0,i=AK.info||{},hp=hargaKitab(b),pair=adaMakna(b),tj=i.trj_free==null?3:i.trj_free,hk=i.hrk_free==null?3:i.hrk_free;
 return '<div class="opsi rise"><button type="button" class="op pro" data-bpro="1"><span class="ot">'+ic('crown',22,2.2)+'<b>Langganan Pro</b><i>'+hargaPro()+'</i></span><small>Sekali bayar, selamanya. Semua '+(n||'')+' kitab terbuka, plus Tanya AI harian, terjemah dan harakat lebih banyak.</small><span class="oc">Buka semua kitab</span></button>'+
 '<button type="button" class="op satu" data-beli-kitab="'+esc(b.id)+'"><span class="ot">'+ic('book-open',22,2.2)+'<b>Beli kitab ini saja</b><i>'+rp(hp)+'</i></span><small>'+(pair?'Satu paket: <b>Edisi Arab + '+esc(medLabel(b))+'</b> kitab ini.':'Satu paket: <b>teks kitab</b> ini (belum ada makna).')+' Berupa <b class="inf">infak mesin OCR</b> yang mengubah kitab menjadi teks digital. Terbuka selamanya di akunmu.</small><span class="oc">Beli kitab ini</span></button></div>'+
 '<p class="opn">Akun gratis: terjemah '+tj+'x dan beri harakat '+hk+'x per hari. Selebihnya perlu Pro.</p>'}
function kunciHtml(b){return satuanOn()?'<div class="card kunci rise"><b>Kitab ini khusus Pro</b><p>Pilih cara membukanya.</p></div>'+pilihanHtml(b):kunciLama(b)}
function pilihBaca(b){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg sheet" role="dialog"><b>Baca kitab ini</b><p>'+esc(b.title)+' belum terbuka di akun gratis. Pilih salah satu:</p>'+pilihanHtml(b)+'<button type="button" class="btn g w" data-tutup style="margin-top:14px">Nanti saja</button></div>';document.body.appendChild(o);
 o.onclick=function(e){if(e.target===o)o.remove()};$('[data-tutup]',o).onclick=function(){o.remove()}}
async function beliKitab(id,btn,nm,wa){var b=bookBy(id);if(!b)return;if(!S){document.querySelectorAll('.ov').forEach(function(x){x.remove()});gate();return}
 if(btn)btn.disabled=true;
 try{var args={p_book:b.id};if(nm)args.p_name=nm;if(wa)args.p_wa=wa;await rpc('turats_order_create_book',args);document.querySelectorAll('.ov').forEach(function(x){x.remove()});aksesLupa();PGEN++;if(location.hash==='#/pro')route();else location.hash='#/pro'}
 catch(er){if(btn)btn.disabled=false;var m=String(er&&er.message||'');
  if(/ALREADY_OWNED/.test(m)){aksesLupa();toast('Kitab ini sudah terbuka di akunmu');route();return}
  toast(payMsg(er))}}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-bacak],[data-beli-kitab],[data-bpro]');if(!t)return;
 if(t.dataset.bacak!==undefined){var b=bookBy(t.dataset.bacak);if(b)pilihBaca(b);return}
 if(t.dataset.beliKitab){beliKitab(t.dataset.beliKitab,t);return}
 if(t.dataset.bpro){document.querySelectorAll('.ov').forEach(function(x){x.remove()});location.hash='#/pro'}});
(function(){var st=document.createElement('style');st.textContent='.opsi{display:grid;gap:12px;margin:14px 0 4px}.op{display:flex;flex-direction:column;gap:8px;text-align:left;width:100%;padding:16px;border-radius:20px;background:#fff;border:1.5px solid #D8E1F0;box-shadow:0 6px 18px rgba(36,87,184,.07);font:inherit;color:inherit;cursor:pointer}.op.pro{border-color:#E0B24A;background:linear-gradient(180deg,#FFF8E6,#fff)}.op .ot{display:flex;align-items:center;gap:10px}.op .ot b{flex:1;font-family:"Plus Jakarta Sans",sans-serif;font-size:16px}.op .ot i{font-style:normal;font-weight:800;font-size:17px;color:#2457B8}.op.pro .ot{color:#9A6A12}.op.pro .ot i{color:#9A6A12}.op small{font-size:12.5px;line-height:1.55;color:#566580}.op .oc{align-self:stretch;text-align:center;padding:12px;border-radius:14px;font-weight:800;font-size:14px;background:#2457B8;color:#fff}.op.pro .oc{background:linear-gradient(135deg,#E0B24A,#C98E1B);color:#fff}.op small b.inf{color:#12805C;background:#E3F6EC;padding:1px 7px;border-radius:7px;font-weight:800}.opn{margin:12px 2px 0;font-size:12px;line-height:1.5;color:#7a869c;text-align:center}.card.kunci{text-align:center}';document.head.appendChild(st)})();
var MOB=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function openPdf(b,src){pushRecent(b.id);mtLihat(b);var w=window.open(src,'_blank');if(!w)location.href=src}
function medKind(name,url){var n=name||'';if(/petuk|pegon|makna|gandul/i.test(n))return 'makna';if(n)return 'terjemah';return /petuk|pegon|makna/i.test(url||'')?'makna':'terjemah'}
function medLabel(b){var ks={};if(b.mean)ks[medKind(b.meanName,b.mean)]=1;(b.vols||[]).forEach(function(v){if(v.meaning_pdf_url)ks[medKind(v.meaning_pdf_name,v.meaning_pdf_url)]=1});return ks.makna&&ks.terjemah?'Makna & Terjemah':(ks.terjemah?'Terjemah':'Makna')}
function medShort(b){return medLabel(b)==='Terjemah'?'Terjemah':'Makna'}
function hasPdf(b){return !!(b.pdf||b.mean||b.vols.length||b.txt)}
function pdfFor(b,v,t){if(v){var vo=b.vols.filter(function(x){return String(x.number)===String(v)})[0];if(vo)return t==='makna'?(vo.meaning_pdf_url||''):(vo.pdf_url||'')}return t==='makna'?b.mean:b.pdf}
function bookBy(id){var r=D.books.filter(function(b){return b.id===id})[0];if(!r&&String(id).indexOf('teks-')===0){var s=String(id).slice(5);r=D.books.filter(function(b){return b.txt&&b.txt.slug===s})[0]}return r}
function autName(b){var a=D.authors[b.aid];return a?a.name:''}
/* ---------- koleksi lokal ---------- */
function lget(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function lset(k,v){localStorage.setItem(k,JSON.stringify(v))}
function isFav(id){return lget('mt_fav').indexOf(id)>-1}
function toggleFav(id){var f=lget('mt_fav'),i=f.indexOf(id);if(i>-1)f.splice(i,1);else f.unshift(id);lset('mt_fav',f);return i<0}
function pushRecent(id){var f=lget('mt_rec').filter(function(x){return x!==id});f.unshift(id);lset('mt_rec',f.slice(0,20))}
/* ---------- sampul ---------- */
function mix(h,t,a){var n=parseInt(h.slice(1),16),T=parseInt(t.slice(1),16),f=function(x,y){return Math.round(x+(y-x)*a)};return '#'+[f(n>>16,T>>16),f((n>>8)&255,(T>>8)&255),f(n&255,T&255)].map(function(v){return v.toString(16).padStart(2,'0')}).join('')}
var OCRX=/\s*[\(（](?:نص|teks)\s*OCR[\)）]\s*/gi;   /* penanda OCR cukup di judul kitab, tidak dicetak di sampul */
function cover(b,w){w=w||112;var S=w/200,c1=/^#[0-9a-f]{6}$/i.test(b.color)?b.color:'#7b3927',ar=String(b.ar||b.title).replace(OCRX,' ').trim(),jd=String(b.title).replace(OCRX,' ').trim(),L=ar.length,au=(D&&D.authors[b.aid]?D.authors[b.aid].name:'').replace(/^(Syekh|Imam|Al-Imam|Al-Syekh)\s+/i,'');
 var as=L<=9?32:L<=14?27:L<=22?21:16,ls=jd.length>30?10.5:jd.length>20?12:14;
 return '<div style="position:relative;flex:none;width:'+w+'px;height:'+Math.round(290*S)+'px"><div style="position:absolute;left:0;top:0;width:200px;height:290px;transform-origin:0 0;transform:scale('+S+');border-radius:4px 10px 10px 4px;overflow:hidden;background:linear-gradient(160deg,'+mix(c1,'#ffffff',.05)+','+c1+' 48%,'+mix(c1,'#000000',.62)+');box-shadow:0 16px 30px rgba(11,27,58,.34),inset 0 0 0 1px rgba(255,255,255,.07)">'+
 '<svg width="200" height="290" viewBox="0 0 200 290" style="position:absolute;left:0;top:0" aria-hidden="true"><defs><pattern id="mta" width="20" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V12Q0 2 10 2Q20 2 20 12V28" fill="none" stroke="#F6D27A" stroke-width=".6" opacity=".07"/></pattern><linearGradient id="mtg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C4"/><stop offset=".5" stop-color="#F6D27A"/><stop offset="1" stop-color="#C9953A"/></linearGradient><linearGradient id="mtw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient></defs><rect width="200" height="290" fill="url(#mta)"/><rect x="10" y="10" width="180" height="270" rx="4" fill="none" stroke="url(#mtg)" stroke-width="1.2" opacity=".9"/><rect x="15" y="15" width="170" height="260" rx="3" fill="none" stroke="url(#mtg)" stroke-width=".5" opacity=".6"/><path d="M36 178V108C36 76 62 54 100 54C138 54 164 76 164 108V178Z" fill="url(#mtw)" stroke="url(#mtg)" stroke-width="1.4"/><path d="M43 178V109C43 81 66 62 100 62C134 62 157 81 157 109V178" fill="none" stroke="url(#mtg)" stroke-width=".6" opacity=".7"/><path d="M28 178H172" stroke="url(#mtg)" stroke-width="1.2"/><path d="M100 46V54" stroke="url(#mtg)" stroke-width="1.4" stroke-linecap="round"/></svg>'+
 '<div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 40% at 50% 34%,rgba(255,255,255,.07),transparent 70%)"></div><div style="position:absolute;left:0;top:0;bottom:0;width:13px;background:linear-gradient(90deg,rgba(0,0,0,.5),rgba(255,255,255,.12) 60%,rgba(0,0,0,.2))"></div><div style="position:absolute;right:26px;top:0;width:13px;height:38px;background:linear-gradient(180deg,#FFF1C4,#E9B24A);clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%)"></div>'+
 '<div style="position:absolute;left:26px;right:48px;top:21px;display:flex;align-items:center;gap:6px"><span style="flex:1;height:1px;background:rgba(246,210,122,.55)"></span><span style="font-family:\'DM Sans\',sans-serif;font-weight:700;font-size:7px;letter-spacing:.2em;color:#F6D27A;text-transform:uppercase;white-space:nowrap">'+esc(b.fan)+'</span></div>'+
 '<div style="position:absolute;left:47px;width:106px;top:84px;height:92px;display:flex;align-items:center;justify-content:center;text-align:center;font-family:\'Aref Ruqaa\',Amiri,serif;font-weight:700;font-size:'+as+'px;line-height:1.55;background:linear-gradient(180deg,#FFF1C4,#F6D27A 55%,#C9953A);-webkit-background-clip:text;background-clip:text;color:transparent">'+esc(ar)+'</div>'+
 '<div style="position:absolute;left:24px;right:24px;top:204px;text-align:center;font-family:Newsreader,serif;font-weight:600;font-size:'+ls+'px;line-height:1.2;color:#fff">'+esc(jd)+'</div><div style="position:absolute;left:24px;right:24px;bottom:24px;text-align:center;font-family:\'DM Sans\',sans-serif;font-weight:500;font-size:7px;line-height:1.5;letter-spacing:.12em;text-transform:uppercase;color:rgba(246,210,122,.9)">'+esc(au)+'</div>'+
 '<div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.1),transparent 34%,transparent 72%,rgba(255,255,255,.03));pointer-events:none"></div></div></div>'}
function logo(){return '<span class="logo"><svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true"><path fill="#0A1A3C" fill-rule="evenodd" d="M6 8h14l4 6 4-6h14v32H28l-4 4-4-4H6zM23 17h2v22h-2z"/></svg><span>MUJADID <b>TURATS</b></span></span>'}
function emblem(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 96 96" aria-hidden="true" style="display:block"><defs><linearGradient id="emb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A8DF7"/><stop offset=".55" stop-color="#2457B8"/><stop offset="1" stop-color="#102A63"/></linearGradient><linearGradient id="emg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C4"/><stop offset="1" stop-color="#D9A93F"/></linearGradient></defs><rect width="96" height="96" rx="30" fill="url(#emb)"/>'+
'<path d="M18 90V46C18 24 34 15 48 9C62 15 78 24 78 46V90" fill="none" stroke="#F6D27A" stroke-width="1.4" opacity=".35"/>'+
'<g stroke="url(#emg)" stroke-width="5.5" stroke-linecap="round" fill="none"><path d="M30 59L62 80"/><path d="M66 59L34 80"/></g><path d="M25 83h15M56 83h15" stroke="url(#emg)" stroke-width="4" stroke-linecap="round"/>'+
'<path d="M48 40C40 33 29 32 19 35V59C29 56 40 57 48 64C56 57 67 56 77 59V35C67 32 56 33 48 40Z" fill="#FFFDF4" stroke="url(#emg)" stroke-width="2.6" stroke-linejoin="round"/>'+
'<path d="M48 40V63" stroke="#D9A93F" stroke-width="1.8"/><g stroke="#2457B8" stroke-width="1.7" stroke-linecap="round" fill="none" opacity=".75"><path d="M25 41.5c6-1.4 12-.8 17 2M25 47c6-1.4 12-.8 17 2M25 52.5c6-1.4 12-.8 17 2M71 41.5c-6-1.4-12-.8-17 2M71 47c-6-1.4-12-.8-17 2M71 52.5c-6-1.4-12-.8-17 2"/></g>'+
'<path d="M74 13C66 16 58 23 53 33L51 38L56 36C65 31 72 23 74 13Z" fill="url(#emg)"/><path d="M52 37L66 22" stroke="#8A6516" stroke-width="1.2" stroke-linecap="round"/></svg>'}
function syekh(s){return emblem(s)}
/* logo Mujadid Turats (sama dengan bilah atas) di kotak putih, untuk hero biru Tanya AI / Bantuan / Asisten */
function brandMark(s){return '<span style="display:grid;place-items:center;width:'+s+'px;height:'+s+'px;border-radius:'+Math.round(s*.3)+'px;background:#fff"><svg width="'+Math.round(s*.62)+'" height="'+Math.round(s*.62)+'" viewBox="0 0 48 48" aria-hidden="true"><path fill="#0A1A3C" fill-rule="evenodd" d="M6 8h14l4 6 4-6h14v32H28l-4 4-4-4H6zM23 17h2v22h-2z"/></svg></span>'}
/* ---------- potongan tampilan ---------- */
function topbar(back){return '<div class="top">'+(back?'<a class="ib" href="'+back+'" aria-label="Kembali">'+ic('arrow-left',20,2.4)+'</a>':'<a href="#/" aria-label="Mujadid Turats">'+logo()+'</a>')+(back?'<a href="#/" aria-label="Mujadid Turats">'+logo()+'</a>':'')+'<a class="ib" href="#/katalog" aria-label="Cari">'+ic('search',20)+'</a></div>'}
function rowBook(b,i){return '<a class="row" style="animation-delay:'+Math.min(i*.04,.4)+'s" href="#/kitab/'+encodeURIComponent(b.id)+'">'+sampulK(b,64)+'<span class="mid"><span class="tag">'+esc(b.fan)+'</span><b>'+esc(b.title)+'</b><small>'+esc(autName(b))+(b.mz?' · '+esc(b.mz):'')+'</small></span></a>'}
/* STATUS KARYA: matan / syarah / hasyiyah / ringkasan / mandiri. Prioritas: kolom "Hubungan karya" (diisi admin) > daftar khusus > pola judul. */
var PR_LBL={matan:'Matan',syarah:'Syarah',hasyiyah:'Hasyiyah',ringkas:'Ringkasan',mandiri:'Mandiri'};
var PR_SYK=/fathul mu['’‘]?in|fathul qarib|fathul wahhab|tuhfatul muhtaj|nihayatul muhtaj|mughnil muhtaj|kifayatul akhyar|nihayatuz zain|kasyifatus saja|maraqil ['’‘]?ubudiyah|fathul bari|irsyadus sari|faidhul qadir|nailul authar|subulus salam|['’‘]aunul ma['’‘]bud|tuhfatul ahwadzi|ad-durrul mukhtar|qathrun nada|al-iqna['’‘]? fi hall alfazh|syarh/i;
var PR_MTK=/^(al-|ash-|an-|at-|as-)?(matn|matan)\b|\bmatn\b|\bmatan\b|abi syuja|safinatun naja|alfiyah ibn malik|^al-?ajurrumiyyah|^al-?ajurumiyah|jauharatut tauhid|['’‘]aqidatul ['’‘]awam|^matn az-zubad|minhajut thalibin|qurratul ['’‘]ain|sullamut taufiq|^bidayatul hidayah|^al-yaqut an-nafis/i;
var PR_HAL=/i['’‘]?anatu?th? thalibin|hasyiyat|hasyiyah|hasyiah|hasyiyyah|hashiyah|hamisy|taqrirat|ta['’‘]liqat/i,PR_SYA=/syarh|syarah|sharh|syarhu/i;
function peran(b){if(!b)return 'mandiri';if(b._pr)return b._pr;var k=null,r=String(b.rel||'');
 if(r){if(/hasyiyah|hasyiah|حاشية/i.test(r))k='hasyiyah';else if(/syarah|syarh|شرح/i.test(r))k='syarah';else if(/matan|matn|متن/i.test(r))k='matan';else if(/ringkas|mukhtashar|مختصر/i.test(r))k='ringkas'}
 if(!k){var t=String(b.title||''),ar=String(b.ar||'');
  if(/^(matn|matan)\b/i.test(t))k='matan';
  else if(PR_HAL.test(t))k='hasyiyah';
  else if(PR_SYK.test(t))k='syarah';
  else if(PR_MTK.test(t))k='matan';
  else if(/^(al-)?mukhtashar|^(at-)?talkhish|ikhtishar/i.test(t)&&!/habir|maudhu/i.test(t))k='ringkas';
  else if(/حاشية/.test(ar))k='hasyiyah';
  else if(/شرح/.test(ar))k='syarah'}
 return b._pr=k||'mandiri'}
function peranLbl(b){return PR_LBL[peran(b)]}
function peranChip(b){var k=peran(b);return k==='mandiri'?'':'<span class="prk prk-'+k+'">'+PR_LBL[k]+'</span>'}
/* kutipan matan di dalam syarah/hasyiyah: (قوله: ...) disorot agar beda dari komentar */
var LM_REF=/^\(\s*(?:رواه|أخرجه|أخرجها|انظر|راجع|يُنظر|ينظر|متفق|ص\s|ج\s|صـ|[٠-٩0-9])/;
function lmWrap(h,b){var k=peran(b);if(k!=='hasyiyah'&&k!=='syarah')return h;
 /* hasyiyah gaya Bajuri: "قوله : ( المستعمل ) ..." -> lemma (kutipan matan/syarah) disorot */
 h=h.replace(/((?:^|[\s>])و?قوله\s*[:：]\s*)(\([^()]{1,320}\))/g,function(m,a,c){return a+'<span class="lm">'+c+'</span>'});
 /* syarah gaya Fathul Qarib/Mu'in: teks matan ada di dalam kurung -> semua kurung berisi kata Arab disorot (bukan rujukan/angka) */
 if(k==='syarah')h=h.replace(/\((?:[^()<>]|<[^>]*>){3,260}\)/g,function(m){if(LM_REF.test(m)||!/[ء-ي]{2}/.test(m)||m.indexOf('class="lm"')>-1)return m;return '<span class="lm">'+m+'</span>'});
 return h.replace(/\((?:قوله|قول المصنف|قول المتن|قوله\s*[:：])[^()]{0,400}\)/g,function(m){return '<span class="lm">'+m+'</span>'})}
(function(){var st=document.createElement('style');st.textContent='.prk{display:inline-block;font:700 10px/1 system-ui,sans-serif;padding:3px 7px;border-radius:99px;margin-right:5px;vertical-align:1px}.prk-matan{background:#E4F1E8;color:#14532d}.prk-syarah{background:#FFF1D6;color:#9a5b0a}.prk-hasyiyah{background:#E8E3F6;color:#4b3a8f}.prk-ringkas{background:#E3EEF7;color:#1d4e7a}.gm .prk{margin:3px 0 0}.lm{background:rgba(201,162,39,.16);border-radius:4px;box-shadow:0 0 0 1px rgba(201,162,39,.25);color:inherit}';document.head.appendChild(st)})();
function shelfBook(b){return '<a class="bk" href="#/kitab/'+encodeURIComponent(b.id)+'">'+sampulK(b,112)+'<b>'+esc(b.title)+'</b><small>'+esc(b.fan)+'</small></a>'}
function cols(){return localStorage.getItem('mt_cols')==='2'?2:3}
function gcard(b,i,w){return '<a class="gc" style="animation-delay:'+Math.min(i*.04,.5)+'s" href="#/kitab/'+encodeURIComponent(b.id)+(window.KMODE==='makna'?'?t=makna':'')+'"><span class="cv">'+cover(b,w)+(b.txt?'<em class="mk tk">Teks</em>':(b.mean||b.vols.length)?'<em class="mk">'+medShort(b)+'</em>':'')+lencana(b)+'</span><span class="gm"><b>'+esc(b.title)+'</b><small>'+esc(autName(b))+'</small>'+peranChip(b)+'</span></a>'}
/* kitab yang segera tayang: kartu terkunci Pro di hasil pencarian katalog (daftar di segera.json, bisa diubah tanpa deploy) */
var SGL=null,SGP=null;
function segeraMuat(){if(SGL)return Promise.resolve(SGL);if(SGP)return SGP;SGP=new Promise(function(res){var t=setTimeout(function(){res([])},3500);fetch('segera.json?v='+encodeURIComponent(BUILD),{cache:'no-cache'}).then(function(r){return r.ok?r.json():[]}).then(function(j){clearTimeout(t);SGL=(Array.isArray(j)?j:[]).filter(function(x){return x&&x.t}).map(function(x,i){return {id:'segera-'+i,title:x.t,ar:x.ar||'',author:x.a||'',fan:x.f||'',color:x.c||'',vols:[],aid:null,sg:1}});res(SGL)}).catch(function(){clearTimeout(t);res([])})});return SGP}
function segeraCocok(q,fan,d){if(!SGL||!SGL.length||!q)return [];var L=crKitab(SGL,q);if(fan)L=L.filter(function(b){return b.fan===fan});var ada=function(s){return String(s||'').toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g,'')};return L.filter(function(b){var t=ada(b.title);return !d.books.some(function(x){return ada(x.title)===t})})}
function segeraKartu(b,i,w){var pro=AK.pro||AK.admin;return '<button type="button" class="gc sg" data-sg="'+esc(b.title)+'" style="animation-delay:'+Math.min(i*.04,.5)+'s"><span class="cv"><span class="sgc">'+cover(b,w)+'</span>'+(pro?'<em class="lk free">Segera</em>':S?'<em class="lk">'+ic('lock',10,2.8)+'Pro</em>':'')+'</span><span class="gm"><b>'+esc(b.title)+'</b><small>'+esc(b.author)+'</small></span></button>'}
function segeraGrid(L){if(!L.length)return '';var c=cols(),w=c===3?88:136;return '<div class="gk c'+c+'" style="margin-top:10px">'+L.map(function(b,i){return segeraKartu(b,i,w)}).join('')+'</div>'}
async function segeraBuka(judul){if(AK.pro||AK.admin){toast('Kitab ini sedang kami siapkan. Begitu selesai langsung terbuka untukmu.');return}
 if(await ask2(judul,'Kitab ini sedang disiapkan dan akan dibuka untuk akun Pro begitu selesai. Dengan Pro, semua kitab terbuka selamanya, termasuk kitab yang baru ditambahkan.','Lihat Pro'))location.hash='#/pro'}
function gridBooks(list){var c=cols(),w=c===3?88:136;return '<div class="gk c'+c+'">'+list.map(function(b,i){return gcard(b,i,w)}).join('')+'</div>'}
function empty(icn,t,p){return '<div class="empty"><span class="ico">'+ic(icn,28)+'</span><br><b style="font-family:inherit;font-size:16px;color:#0B1B3A">'+t+'</b><br>'+p+'</div>'}
function skeleton(){return '<div class="top">'+logo()+'<span></span></div><div class="skel"></div><div class="skel"></div><div class="skel"></div>'}
function setTab(a){var T=[['home','Beranda','#/','house'],['katalog','Katalog','#/katalog','library'],['tanya','Tanya AI','#/tanya','chat'],['fan','Fan','#/fan','layout-grid'],['profil','Profil','#/profil','user']];tb.innerHTML=T.map(function(t){return '<a href="'+t[2]+'" class="'+(t[0]===a?'on':'')+(t[0]==='tanya'?' ai':'')+'">'+(t[0]==='tanya'?'<span class="aib">'+ic(t[3],21,2.2)+'</span>':ic(t[3],22))+t[1]+'</a>'}).join('');tb.classList.remove('adm');tb.style.display=a?'flex':'none'}
function toast(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}
function fmtSize(n){return n?(n/1048576).toFixed(1).replace('.',',')+' MB':''}
/* ---------- tampilan ---------- */
function hueOf(name,d){var i=Object.keys(d.fans).indexOf(name);return HUE[(i<0?0:i)%6]}
function dk(h){return mix(h,'#000000',.38)}
function stack(list,w){return '<span class="stk">'+list.slice(0,3).map(function(b,i){return '<i style="margin-left:'+(i?-Math.round(w*.5):0)+'px;transform:rotate('+((i-1)*6)+'deg);z-index:'+(3-i)+'">'+cover(b,w)+'</i>'}).join('')+'</span>'}
function fanBooks(d,n){return d.books.filter(function(b){return b.fan===n})}
function secHead(k,t,link,lt){return '<div class="sh"><div><div class="eb d">'+k+'</div><h2>'+t+'</h2></div>'+(link?'<a href="'+link+'">'+(lt||'Lihat semua')+'</a>':'')+'</div>'}
function bandShelf(d,name,dark){var bs=fanBooks(d,name).sort(function(a,b){return b.views-a.views});if(!bs.length)return '';var h=hueOf(name,d);
 return '<section class="band '+(dark?'dark':'')+'" style="--fg:'+h[0]+';--bg:'+h[1]+';--dk:'+dk(h[0])+'"><div class="bh"><span class="gl" style="width:46px;height:46px;border-radius:15px">'+ic(fanIcon(name),22)+'</span><div style="flex:1"><div class="eb">RAK '+esc(name.toUpperCase())+'</div><h2>Kitab '+esc(name)+'</h2></div><a class="bl" href="#/katalog?fan='+encodeURIComponent(name)+'">'+bs.length+' kitab '+ic('chevron-right',16)+'</a></div><div class="shelf" style="margin-top:14px">'+bs.slice(0,10).map(shelfBook).join('')+'</div></section>'}
function ajukanLink(q){return '#/ajukan'+(q?'?judul='+encodeURIComponent(q):'')}
function ajukanTombol(q){return '<br><a class="btn w" style="margin-top:14px" href="'+ajukanLink(q)+'">'+ic('book-open',18)+'Ajukan penambahan kitab</a>'}
function ajukanKartu(){return '<a class="ajk rise" href="#/ajukan"><i>'+ic('book-open',24)+'</i><span><b>Kitab yang dicari belum ada?</b><small>Ajukan penambahan kitab, kami tinjau satu per satu</small></span>'+ic('chevron-right',20)+'</a>'}
var AJST={baru:['Menunggu',''],diproses:['Diproses','p'],tersedia:['Selesai','ok'],ditolak:['Belum bisa','no']};
var AJERR={REQ_WA:'Isi nomor WhatsApp yang benar, supaya kami bisa mengabari.',REQ_TITLE:'Isi judul kitab, minimal 3 huruf.',REQ_LIMIT:'Paling banyak 5 pengajuan per hari. Coba lagi besok.',REQ_DUP:'Kitab ini sudah pernah Anda ajukan.',AUTH_REQUIRED:'Sesi masuk habis. Silakan masuk lagi.'};
async function vAjukan(){if(!S){afterLogin=location.hash;gateMsg='Masuk atau buat akun dulu untuk mengajukan kitab.';authMode='masuk';location.hash='#/profil';return}
 setTab('home');var q=parseQ().judul||'',g=PGEN;
 app.innerHTML=topbar('#/')+'<h1 style="margin-top:0">Ajukan kitab</h1><p class="hint" style="margin:0 2px 6px">Tulis kitab yang Anda butuhkan. Tim kami meninjau setiap pengajuan.</p><div class="ajhc" style="margin:0 2px 12px;padding:10px 12px;border-radius:12px;background:rgba(201,151,58,.12);border:1px solid rgba(201,151,58,.35);font-size:13px;line-height:1.5"><b>Catatan hak cipta.</b> Kami mendahulukan kitab turats yang pengarangnya sudah lama wafat. Kitab karya pengarang yang <b>masih hidup</b> atau <b>wafatnya belum lama</b> umumnya masih dilindungi hak cipta penerbit atau ahli waris (di Indonesia: seumur hidup pengarang ditambah 70 tahun), jadi hanya kami tambahkan bila ada izin. Kitab Jawi/Melayu dan kitab langka bisa butuh waktu lebih lama. Bila Anda punya PDF-nya, tulis di catatan agar kami hubungi.</div><form id="ajf" class="card" novalidate><label class="f"><span>JUDUL KITAB</span><input class="in" name="t" maxlength="150" value="'+esc(q)+'" placeholder="Contoh: Hasyiyah I\u2019anah"></label><div id="ajs"></div><label class="f"><span>PENGARANG (BOLEH KOSONG)</span><input class="in" name="a" maxlength="100" placeholder="Nama pengarang"></label><label class="f"><span>CATATAN (BOLEH KOSONG)</span><input class="in" name="n" maxlength="400" placeholder="Penerbit, jilid, atau keterangan lain"></label><div class="f ajw"><span>NOMOR WHATSAPP (UNTUK KAMI KABARI)</span>'+hpHtml('name="wa" autocomplete="tel-national"')+'</div><div id="ajm"></div><button class="btn w" style="margin-top:16px" id="ajb">Kirim pengajuan</button></form><div id="ajc"></div><div id="ajl"></div>';
 var AD=null,ajT=0;function ajSaran(){var f=$('#ajf'),e=$('#ajs');if(!f||!e||!AD)return;var q=f.t.value.trim(),L=q.length<3?[]:crKitab(AD.books,q).slice(0,4);
  e.innerHTML=L.length?'<div class="ajsr"><b>Mungkin kitab ini sudah ada:</b>'+L.map(function(b){return '<a href="#/kitab/'+encodeURIComponent(b.id)+'" data-b="'+esc(b.title)+'"><span>'+esc(b.title)+'<small>'+esc(autName(b))+'</small></span>'+ic('chevron-right',18)+'</a>'}).join('')+'</div>':'';
  [].forEach.call(e.querySelectorAll('a'),function(a){a.onclick=function(ev){ev.preventDefault();location.hash='#/katalog?tab=kitab&q='+encodeURIComponent(a.getAttribute('data-b'))}})}
 load().then(function(d){if(alive(g)){AD=d;ajSaran()}});$('#ajf').t.oninput=function(){clearTimeout(ajT);ajT=setTimeout(ajSaran,250)};
 rpc('turats_pay_info').then(function(i){var c=$('#ajc');if(alive(g)&&c&&i.wa)c.innerHTML='<a class="btn g w" style="margin-top:10px" target="_blank" rel="noopener" href="'+waLink(i.wa,'Assalamualaikum, saya mencari kitab: '+($('#ajf').t.value.trim()||'...'))+'">Tanya admin lewat WhatsApp</a>';
  if(c&&c.firstChild)c.firstChild.onclick=function(){this.href=waLink(i.wa,'Assalamualaikum, saya mencari kitab: '+($('#ajf').t.value.trim()||'...'))}}).catch(function(){});
 function pesan(k,t){$('#ajm').innerHTML='<div class="msg '+k+'">'+esc(t)+'</div>'}
 async function daftar(){try{var L=await rpc('turats_request_mine');if(!alive(g)||!L||!L.length)return;$('#ajl').innerHTML='<div class="cnt"><span>Pengajuan Anda</span></div>'+L.map(function(x){var st=AJST[x.status]||AJST.baru;return '<div class="ajr"><span><b>'+esc(x.title)+'</b><small>'+esc(x.author||'Pengarang tidak diisi')+'</small></span><em class="'+st[1]+'">'+st[0]+'</em></div>'}).join('')}catch(e){}}
 $('#ajf').onsubmit=async function(e){e.preventDefault();var f=e.target,t=f.t.value.trim();if(t.length<3){pesan('e',AJERR.REQ_TITLE);return}var cc=f.querySelector('.hpc').value,wa=hpRakit(cc,f.wa.value);if(wa.replace(/\D/g,'').length<9){pesan('e',AJERR.REQ_WA);f.wa.focus();return}var b=$('#ajb');b.disabled=true;
  try{await rpc('turats_request_add',{p_title:t,p_wa:wa,p_author:f.a.value.trim(),p_note:f.n.value.trim()});localStorage.setItem('mt_cc',cc);localStorage.setItem('mt_wa',f.wa.value);f.t.value=f.a.value=f.n.value='';pesan('o','Pengajuan terkirim. Terima kasih, kami akan meninjaunya.');daftar()}
  catch(er){var m=String(er&&er.message||''),k=Object.keys(AJERR).filter(function(x){return m.indexOf(x)>-1})[0];pesan('e',k?AJERR[k]:errMsg(er))}
  b.disabled=false};
 daftar()}
async function vHome(){var d=await load();var n=d.books.length,fansAll=Object.keys(d.fans).filter(function(k){return d.fans[k]>0}),fanSorted=fansAll.slice().sort(function(a,b){return d.fans[b]-d.fans[a]});
 var rec=lget('mt_rec').map(bookBy).filter(Boolean),multi=d.books.filter(function(b){return b.vol>1}).sort(function(a,b){return b.vol-a.vol}).slice(0,6);
 var popular=d.books.slice().sort(function(a,b){return b.views-a.views}).slice(0,5),withPdf=d.books.filter(hasPdf).length;
 var cnt={};d.books.forEach(function(b){cnt[b.aid]=(cnt[b.aid]||0)+1});var topAu=d.authorList.slice().sort(function(a,b){return(cnt[b.id]||0)-(cnt[a.id]||0)}).slice(0,6);
 var mzs={};d.books.forEach(function(b){if(b.mz)mzs[b.mz]=(mzs[b.mz]||0)+1});
 var hero=d.books.filter(function(b){return !b.txt||b.ganti}).slice(0,3);
 var tiles=[['Kitab',n,'library',0],['Pengarang',d.authorList.length,'user',1],['Fan ilmu',fansAll.length,'layout-grid',2],['Multi jilid',d.books.filter(function(b){return b.vol>1}).length,'book-copy',3]];
 popApk(PGEN);if(!AK.info&&!S){var gi=PGEN;rpc('turats_pay_info').then(function(i){if(!i)return;AK.info=i;var e=document.getElementById('lbt');if(e&&alive(gi))e.textContent=gratisBarTxt()}).catch(function(){})}setTab('home');app.innerHTML=topbar()+
 '<section class="hero rise"><div class="hcopy"><div class="eb">PERPUSTAKAAN DIGITAL TURATS</div><h1>Jelajahi warisan <em>ilmu ulama</em></h1><p class="sub">Baca dan unduh kitab dari berbagai fan ilmu, mazhab, dan pengarang.</p></div><div class="hbooks" aria-hidden="true">'+hero.map(function(b,i){return '<i style="--r:'+((i-1)*9)+'deg;--y:'+(i===1?0:14)+'px;z-index:'+(i===1?3:1)+'">'+cover(b,i===1?82:70)+'</i>'}).join('')+'</div>'+
 '<div class="hmode" role="tablist">'+[['kitab','Kitab'],['pengarang','Pengarang'],['ibarat','Ibarat']].map(function(m){return '<button type="button" role="tab" data-hm="'+m[0]+'" class="'+(hMode===m[0]?'on':'')+'">'+m[1]+'</button>'}).join('')+'</div><form class="hsearch" id="hs"><span style="display:flex">'+ic('search',19)+'</span><input type="search" name="q" dir="auto" placeholder="'+HPH[hMode]+'" aria-label="Pencarian"><button class="gobtn" aria-label="Cari">'+ic('arrow-left',18,2.6).replace('<svg','<svg style="transform:rotate(180deg)"')+'</button></form></section>'+
 ''+
 (AK.pro||AK.admin?'':(function(){var g=daftarGratis();return g.length?secHead('GRATIS',g.length+' kitab gratis untukmu',null)+'<div class="shelf">'+g.map(shelfBook).join('')+'</div>'+(S?'<a class="probar" href="#/pro"><i>'+ic('crown',22,2.2)+'</i><span><b>Buka semua '+n+' kitab</b><small>'+hargaPro()+' sekali bayar, selamanya</small></span>'+ic('chevron-right',18)+'</a>':''):''})())+(AK.pro||AK.admin||!satuanOn()?'':(function(){var P=d.books.filter(function(b){return !boleh(b)}).sort(function(a,b){return b.views-a.views}).slice(0,12);return P.length?secHead('PRO','Kitab Pro · buka satuan atau semua','#/katalog')+'<div class="shelf">'+P.map(shelfBook).join('')+'</div>':''})())+'<div class="tiles">'+tiles.map(function(t,i){var h=HUE[t[3]];return '<div class="tile rise" style="animation-delay:'+(i*.07)+'s;--fg:'+h[0]+';--bg:'+h[1]+'"><span class="tg">'+ic(t[2],22)+'</span><b data-n="'+t[1]+'">'+t[1]+'</b><span>'+t[0]+'</span><i class="wm">'+ic(t[2],64,1.4)+'</i></div>'}).join('')+'</div>'+
 (function(){var L=null;try{L=JSON.parse(localStorage.getItem('mt_last')||'null')}catch(e){}var lb=L&&bookBy(L.id)||rec[0];if(!lb)return '';var pg=(L&&L.id===lb.id)?L:null;var href=lb.txt&&!(lb.ganti&&pg&&pg.t==='makna')?'#/teks/'+encodeURIComponent(lb.txt.slug)+(pg&&(!lb.ganti||pg.t==='teks')?'?p='+pg.p:''):'#/baca/'+encodeURIComponent(lb.id)+(pg?'?'+(pg.v?'v='+encodeURIComponent(pg.v)+'&':'')+'t='+(pg.t||'arab')+'&p='+pg.p:'');return '<a class="cont" href="'+href+'">'+cover(lb,74)+'<span class="mid"><div class="eb d">LANJUTKAN MEMBACA</div><b>'+esc(lb.title)+'</b><small>'+esc(autName(lb))+'</small>'+(pg&&pg.n?'<span class="bar" style="--fg:#2457B8"><i style="width:'+Math.round(pg.p/pg.n*100)+'%"></i></span><small style="margin-top:4px">Halaman '+pg.p+' dari '+pg.n+'</small>':'')+'<span class="go">'+ic('book-open',16)+'Buka kembali</span></span></a>'})()+
 (rec.length>1?secHead('RIWAYAT','Terakhir dibaca','#/koleksi')+'<div class="shelf">'+rec.slice(1,9).map(shelfBook).join('')+'</div>':'')+
 secHead('JELAJAHI ILMU','Fan ilmu populer','#/fan')+'<div class="ftiles">'+fanSorted.slice(0,4).map(function(f,i){var h=hueOf(f,d);return '<a class="ft" style="--fg:'+h[0]+';--dk:'+dk(h[0])+'" href="#/katalog?fan='+encodeURIComponent(f)+'"><span class="tg">'+ic(fanIcon(f),22)+'</span><b>'+esc(f)+'</b><small>'+d.fans[f]+' kitab</small><i class="wm">'+ic(fanIcon(f),70,1.3)+'</i></a>'}).join('')+'</div>'+
 (function(){var tl=d.books.filter(function(b){return b.txt&&!b.ganti});return tl.length?'<div class="band tband"><div class="bh"><span class="gl" style="width:46px;height:46px;border-radius:15px;background:#2457B8;color:#fff">'+ic('file-text',22)+'</span><div style="flex:1"><div class="eb">TEKS DIGITAL</div><h2>Fikih Syafi’i</h2></div><a class="bl" href="#/katalog?tk=1">'+tl.length+' kitab '+ic('chevron-right',16)+'</a></div><div class="shelf" style="margin-top:14px">'+tl.slice(0,10).map(shelfBook).join('')+'<a class="bk" href="#/katalog?tk=1" style="justify-content:center;align-items:center;text-align:center"><b>Lihat semua</b><small>'+tl.length+' kitab</small></a>'+'</div></div>':''})()+
 secHead('BARU MASUK','Terbaru ditambahkan','#/katalog')+'<div class="shelf">'+d.books.filter(function(b){return !b.txt||b.ganti}).slice(0,10).map(shelfBook).join('')+'</div>'+
 bandShelf(d,fanSorted.filter(function(f){return /tafsir/i.test(f)})[0]||fanSorted[0],true)+
 (multi.length?secHead('KITAB BERJILID','Multi jilid',null)+'<div class="mgrid">'+multi.map(function(b){return '<a class="mc" href="#/kitab/'+encodeURIComponent(b.id)+'">'+cover(b,86)+'<b>'+esc(b.title)+'</b><span class="tag">'+b.vol+' jilid</span></a>'}).join('')+'</div>':'')+
 secHead('PALING DIMINATI','Paling banyak dibaca','#/katalog')+'<div class="rank">'+popular.map(function(b,i){return '<a class="rk" href="#/kitab/'+encodeURIComponent(b.id)+'"><span class="no">'+(i+1)+'</span>'+cover(b,46)+'<span class="mid"><b>'+esc(b.title)+'</b><small>'+esc(autName(b))+'</small></span><span class="vw">'+ic('eye',14)+b.views+'</span></a>'}).join('')+'</div>'+
 bandShelf(d,fanSorted.filter(function(f){return !/tafsir/i.test(f)})[0],false)+
 secHead('PARA PEWARIS ILMU','Pengarang pilihan','#/katalog?tab=pengarang')+'<div class="shelf">'+topAu.map(function(a){return '<a class="ac" href="#/pengarang/'+encodeURIComponent(a.id)+'"><span class="av em" style="width:64px;height:64px">'+syekh(64)+'</span><b>'+esc(a.name)+'</b><small>'+(cnt[a.id]||0)+' kitab</small></a>'}).join('')+'</div>'+
 (Object.keys(mzs).length?secHead('BERDASARKAN MAZHAB','Telusuri mazhab',null)+'<div class="mz">'+Object.keys(mzs).map(function(m,i){var h=HUE[(i+1)%6];return '<a href="#/katalog?mz='+encodeURIComponent(m)+'" style="--fg:'+h[0]+';--bg:'+h[1]+'"><b>'+esc(m)+'</b><small>'+mzs[m]+' kitab</small></a>'}).join('')+'</div>':'');
 app.insertAdjacentHTML('beforeend',ajukanKartu());
 app.querySelectorAll('[data-hm]').forEach(function(x){x.onclick=function(){hMode=x.dataset.hm;app.querySelectorAll('[data-hm]').forEach(function(y){y.classList.toggle('on',y===x)});var i=$('#hs').q;i.placeholder=HPH[hMode];i.focus()}});
 $('#hs').onsubmit=function(e){e.preventDefault();var q=this.q.value.trim(),u=encodeURIComponent(q);location.hash=hMode==='ibarat'?'#/ibarat?q='+u:hMode==='pengarang'?'#/katalog?tab=pengarang&q='+u:'#/katalog?tab=kitab&q='+u};
 (function(){var el=$('#hs').q,t=null;$('#hs').addEventListener('submit',function(){clearTimeout(t)});el.addEventListener('input',function(){clearTimeout(t);if(hMode==='ibarat'||el.value.trim().length<3)return;t=setTimeout(function(){if(!el.isConnected||hMode==='ibarat'||el.value.trim().length<3)return;HSOTO=el;var u=encodeURIComponent(el.value.trim());location.hash=hMode==='pengarang'?'#/katalog?tab=pengarang&q='+u:'#/katalog?tab=kitab&q='+u},600)})})();
 app.querySelectorAll('.tile b[data-n]').forEach(function(el){var t=+el.dataset.n,s=Date.now();(function f(){var p=Math.min(1,(Date.now()-s)/900);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})()})}
var fanSort='banyak',fanQ='';
var hMode='kitab',HPH={kitab:'Cari judul kitab',pengarang:'Cari nama pengarang',ibarat:'Tulis potongan ibarat Arab'};
/* cari ibarat langsung di isi kitab (tanpa AI, tidak memotong jatah) */
async function vIbarat(){if(!S){gate();return}var d=await load();setTab('home');var q=(parseQ().q||'').trim(),g=PGEN;
 app.innerHTML=topbar('#/')+'<h1 style="margin-top:0">Cari ibarat</h1><form class="search" id="ibf"><span style="display:flex">'+ic('search',19)+'</span><input type="search" id="ibq" dir="auto" value="'+esc(q)+'" placeholder="مثال: لمس المرأة ينقض الوضوء" autocomplete="off" aria-label="Ibarat yang dicari"></form><p class="hint" style="margin:8px 2px 0">Tulis potongan ibarat dalam huruf Arab, 2 kata atau lebih. Pencarian langsung ke isi kitab, tanpa memotong jatah Tanya AI. Ibarat dari kitab Pro tampil terkunci untuk akun gratis.</p><div id="ibr"></div>';
 $('#ibf').onsubmit=function(e){e.preventDefault();var v=$('#ibq').value.trim();if(!v)return;if(v===q){vIbarat();return}location.hash='#/ibarat?q='+encodeURIComponent(v)};
 var box=$('#ibr');if(!q){box.innerHTML=empty('search','Belum ada yang dicari','');return}
 if(!/[\u0621-\u064A]/.test(q)){box.innerHTML=empty('search','Tulis dalam huruf Arab','Untuk bertanya dengan bahasa Indonesia, pakai <a href="#/tanya"><u>Tanya AI</u></a>.');return}
 box.innerHTML='<div class="skel" style="height:120px;margin-top:14px"></div><div class="skel" style="height:120px;margin-top:10px"></div>';
 try{var r=await aiCari([[q]]);if(!alive(g))return;var hit=ibUrut((r.hits||[]).filter(function(x){return bookBy('teks-'+x.slug)})).slice(0,24),nkk=hit.filter(function(x){return x.kunci}).length;
  box.innerHTML=hit.length?'<div class="cnt"><span>'+hit.length+' ibarat paling dekat'+(nkk?' · '+nkk+' di kitab Pro':'')+'</span></div><div class="list">'+hit.map(function(x,i){return aiHitHtml(x,r.words,i)}).join('')+'</div>':empty('search','Ibarat belum ditemukan','Coba potongan yang lebih pendek atau kata yang berbeda.')}
 catch(e){if(!alive(g))return;box.innerHTML=empty('info','Pencarian belum berhasil',esc(e&&e.message==='SESI'?'Sesi masuk habis. Silakan masuk lagi.':e&&e.message==='JARINGAN'?'Periksa sambungan internet Anda.':(e&&e.message)||'Coba lagi.'))}}
async function vFan(){var d=await load();setTab('fan');draw();function draw(){var q=fanQ.toLowerCase();var all=Object.keys(d.fans).map(function(k,i){return{name:k,count:d.fans[k],hue:HUE[i%6]}});var total=d.books.length||1;
 var list=all.filter(function(f){return !q||f.name.toLowerCase().indexOf(q)>-1});list.sort(function(a,b){return fanSort==='banyak'?b.count-a.count||a.name.localeCompare(b.name):a.name.localeCompare(b.name)});
 var topf=all.slice().sort(function(a,b){return b.count-a.count})[0],tb2=fanBooks(d,topf.name);var max=Math.max.apply(null,all.map(function(f){return f.count}).concat([1]));
 var seg=all.filter(function(f){return f.count>0}).sort(function(a,b){return b.count-a.count});
 app.innerHTML=topbar()+'<section class="fhero rise" style="--fg:'+topf.hue[0]+';--dk:'+dk(topf.hue[0])+'"><div class="eb">JELAJAHI ILMU</div><h1>Fan Ilmu</h1><p class="sub">'+Object.keys(d.fans).length+' bidang ilmu, '+d.books.length+' kitab. Pilih satu untuk membuka raknya.</p>'+
 '<div class="dist">'+seg.map(function(f){return '<i style="flex:'+f.count+';background:'+f.hue[0]+'" title="'+esc(f.name)+'"></i>'}).join('')+'</div><div class="lg">'+seg.slice(0,4).map(function(f){return '<span><i style="background:'+f.hue[0]+'"></i>'+esc(f.name)+' <b>'+f.count+'</b></span>'}).join('')+'</div>'+
 '<a class="ffeat" href="#/katalog?fan='+encodeURIComponent(topf.name)+'"><div class="fcp"><div class="eb">FAN TERBESAR</div><h2>'+esc(topf.name)+'</h2><p>'+topf.count+' kitab · '+Math.round(topf.count/total*100)+'% dari katalog</p><span class="go">Buka rak '+ic('chevron-right',16)+'</span></div>'+stack(tb2,64)+'</a></section>'+
 '<label class="search"><span style="display:flex">'+ic('search',19)+'</span><input type="search" id="fq" placeholder="Cari fan ilmu" value="'+esc(fanQ)+'" aria-label="Cari fan ilmu"></label>'+
 '<div class="chips" style="margin-bottom:0"><button class="chip '+(fanSort==='banyak'?'on':'')+'" data-s="banyak">Terbanyak</button><button class="chip '+(fanSort==='abjad'?'on':'')+'" data-s="abjad">A sampai Z</button></div>'+
 '<div class="fgrid">'+list.map(function(f,i){var bs=fanBooks(d,f.name);return '<a class="fcard" style="animation-delay:'+Math.min(i*.04,.4)+'s;--fg:'+f.hue[0]+';--bg:'+f.hue[1]+'" href="#/katalog?fan='+encodeURIComponent(f.name)+'"><span class="hr"><span class="gl" style="width:46px;height:46px;border-radius:15px">'+ic(fanIcon(f.name),23)+'</span><span class="n">'+f.count+'</span></span><b>'+esc(f.name)+'</b><small>'+(bs[0]?esc(bs[0].title):'Belum ada kitab')+(bs.length>1?' dan '+(bs.length-1)+' lainnya':'')+'</small><span class="bar"><i style="width:'+Math.max(6,Math.round(f.count/max*100))+'%"></i></span>'+(bs.length?stack(bs,34):'')+'</a>'}).join('')+'</div>'+(list.length?'':empty('search','Fan tidak ditemukan','Coba kata kunci lain.'));
 var fq=$('#fq');fq.oninput=function(){fanQ=this.value;var p=this.selectionStart;draw();var n=$('#fq');n.focus();n.setSelectionRange(p,p)};app.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){fanSort=b.dataset.s;draw()}})}}
/* pindah dari kotak cari beranda: ketikan dan kursor dilanjutkan di kotak halaman pencarian */
var HSOTO=null;
function hsLanjut(inp,pakai){var o=HSOTO;HSOTO=null;if(!o||!inp)return;var v=o.value;inp.value=v;inp.focus();try{inp.setSelectionRange(v.length,v.length)}catch(e){}pakai(v)}
function parseQ(){var q=location.hash.split('?')[1]||'';var o={};q.split('&').forEach(function(p){if(p){var kv=p.split('=');o[kv[0]]=decodeURIComponent((kv[1]||'').replace(/\+/g,' '))}});return o}
function katTab(a){return '<div class="seg ktab"><a class="'+(a==='kitab'?'on':'')+'" href="#/katalog?tab=kitab">Kitab</a><a class="'+(a==='pengarang'?'on':'')+'" href="#/katalog?tab=pengarang">Per pengarang</a><a class="'+(a==='makna'?'on':'')+'" href="#/katalog?tab=makna">Makna</a></div>'}
var auQ='',auSort='banyak';
function vAuthors(d){setTab('katalog');var gs=auGroups(d);var Pq=parseQ().q;if(Pq!=null)auQ=Pq;
 app.innerHTML=topbar()+'<h1 style="margin-top:0">Katalog</h1>'+katTab('pengarang')+'<label class="search"><span style="display:flex">'+ic('search',19)+'</span><input type="search" id="auq" placeholder="Cari nama pengarang" value="'+esc(auQ)+'" autocomplete="off"></label><div class="chips"><button type="button" class="chip '+(auSort==='banyak'?'on':'')+'" data-as="banyak">Kitab terbanyak</button><button type="button" class="chip '+(auSort==='abjad'?'on':'')+'" data-as="abjad">A sampai Z</button></div><div id="aul"></div>';
 var nama=function(g){return g.a.name.replace(/^(Al-Hafizh|Imam|Syekh|Sayyidina|Sayyid|Habib|KH|Buya|Teungku)\s+/i,'')};
 function isi(){var q=auQ.trim();var L=q?crCari(gs,q,function(g){return [g.a.name,'',g.a.arabic_name,'']}):gs.slice();
  if(!q||auSort==='abjad')L.sort(auSort==='abjad'?function(x,y){return nama(x).localeCompare(nama(y))}:function(x,y){return y.books.length-x.books.length||nama(x).localeCompare(nama(y))});
  $('#aul').innerHTML='<div class="cnt"><span>'+L.length+' pengarang</span></div><div class="list">'+L.map(function(g){return '<a class="row aur" href="#/pengarang/'+encodeURIComponent(g.a.id)+'">'+stack(g.books,40)+'<span class="mid"><b style="margin:0;font-size:13.5px">'+esc(g.a.name)+'</b>'+(g.a.arabic_name?'<small class="arn" dir="rtl">'+esc(g.a.arabic_name)+'</small>':'')+'<small>'+g.books.length+' kitab · '+esc(g.books.map(function(b){return b.fan}).filter(function(f,i,a){return a.indexOf(f)===i}).slice(0,3).join(', '))+'</small></span>'+ic('chevron-right',20)+'</a>'}).join('')+'</div>'+(L.length?'':empty('search','Pengarang tidak ditemukan',ajukanTombol('')+''))}
 $('#auq').oninput=function(){auQ=this.value;isi()};hsLanjut($('#auq'),function(v){if(v!==auQ){auQ=v;isi()}});
 app.querySelectorAll('[data-as]').forEach(function(x){x.onclick=function(){auSort=x.dataset.as;app.querySelectorAll('[data-as]').forEach(function(y){y.classList.toggle('on',y===x)});isi()}});isi()}
function fpilih(judul,cur,L,cb){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg sheet fsheet" role="dialog"><b>'+judul+'</b><div class="fopt">'+L.map(function(x){return '<button type="button" data-v="'+esc(x[0])+'" class="'+(x[0]===cur?'on':'')+'"><u></u><span>'+esc(x[1])+'</span>'+(x[2]!=null?'<i>'+x[2]+'</i>':'')+'</button>'}).join('')+'</div></div>';document.body.appendChild(o);o.onclick=function(e){var b=e.target.closest('[data-v]');if(b){o.remove();cb(b.getAttribute('data-v'))}else if(e.target===o)o.remove()}}
async function vKatalog(){var d=await load();var P=parseQ();if(P.q)await segeraMuat();var TB=P.tab||(function(){try{return localStorage.getItem('mt_kt')||''}catch(e){return ''}})();try{localStorage.setItem('mt_kt',TB)}catch(e){}if(TB==='pengarang')return vAuthors(d);var MK=TB==='makna';window.KMODE=MK?'makna':'';function bMk(b){return !!(b.mean||(b.vols||[]).some(function(v){return v.meaning_pdf_url}))}var BK=MK?d.books.filter(bMk):d.books;var S0={tab:MK?'makna':'',fan:P.fan||'',q:P.q||'',mz:P.mz||'',tk:P.tk||'',pg:Math.max(1,parseInt(P.pg,10)||1)},PER=24;setTab('katalog');
 var mzs=[];BK.forEach(function(b){if(b.mz&&mzs.indexOf(b.mz)<0)mzs.push(b.mz)});
 var FANC={};if(MK)BK.forEach(function(b){FANC[b.fan]=(FANC[b.fan]||0)+1});else FANC=d.fans;var fans=Object.keys(FANC).filter(function(k){return FANC[k]>0});
 function u(o){var m=Object.assign({},S0,{pg:''},o),s=Object.keys(m).filter(function(k){return m[k]}).map(function(k){return k+'='+encodeURIComponent(m[k])}).join('&');return '#/katalog'+(s?'?'+s:'')}
 function chipsHtml(){function fb(id,cap,val,on){return '<button type="button" class="flt'+(on?' on':'')+'" id="'+id+'" aria-haspopup="dialog"><small>'+cap+'</small><b><span>'+esc(val)+'</span><i class="car"></i></b></button>'}
  return '<div class="fbar">'+fb('ffan','Fan ilmu',S0.fan||'Semua',S0.fan)+(mzs.length?fb('fmz','Mazhab',S0.mz||'Semua',S0.mz):'')+
   '<button type="button" class="flt'+(S0.tk?' on':'')+'" id="ftk" aria-pressed="'+(S0.tk?'true':'false')+'"><small>Teks digital</small><b><span>'+(S0.tk?'Aktif':'Mati')+'</span><i class="sak"></i></b></button></div>'+
   (S0.fan||S0.mz||S0.tk?'<div class="fclr"><a href="#/katalog'+(MK?'?tab=makna'+(S0.q?'&q='+encodeURIComponent(S0.q):''):(S0.q?'?q='+encodeURIComponent(S0.q):''))+'">Hapus semua saringan</a></div>':'')}
 function pager(n){if(n<2)return '';var c=S0.pg,L=[],last=0;for(var i=1;i<=n;i++){if(i===1||i===n||Math.abs(i-c)<=1){if(last&&i-last>1)L.push('<span class="pgd">…</span>');L.push('<button type="button" data-pg="'+i+'" class="'+(i===c?'on':'')+'">'+i+'</button>');last=i}}
  return '<nav class="pgr" aria-label="Halaman"><button type="button" data-pg="'+(c-1)+'"'+(c<2?' disabled':'')+' aria-label="Sebelumnya">‹</button>'+L.join('')+'<button type="button" data-pg="'+(c+1)+'"'+(c>=n?' disabled':'')+' aria-label="Berikutnya">›</button></nav>'}
 function resHtml(){var ql=S0.q.toLowerCase();var res=BK.filter(function(b){return(!S0.fan||b.fan===S0.fan)&&(!S0.mz||b.mz===S0.mz)&&(!S0.tk||(b.txt&&!b.ganti))});if(ql)res=crKitab(res,S0.q);
  var sgl=(!S0.tk&&!S0.mz&&ql&&!MK)?segeraCocok(S0.q,S0.fan,d):[];
  var pages=Math.max(1,Math.ceil(res.length/PER));if(S0.pg>pages)S0.pg=pages;
  return '<div class="cnt"><span>'+(res.length+sgl.length)+(MK?' kitab makna ditemukan':' kitab ditemukan')+(pages>1?' · halaman '+S0.pg+' dari '+pages:'')+'</span><span class="dens"><button data-c="2" class="'+(cols()===2?'on':'')+'" aria-label="Dua kolom">'+ic('layout-grid',16)+'</button><button data-c="3" class="'+(cols()===3?'on':'')+'" aria-label="Tiga kolom">'+ic('menu',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button></span></div>'+(res.length?gridBooks(res.slice((S0.pg-1)*PER,S0.pg*PER)):'')+(S0.pg>=pages?segeraGrid(sgl):'')+pager(pages)+(res.length||sgl.length?'':empty('search',S0.q?'Kitab belum ada di katalog':'Tidak ditemukan',(S0.q?'"'+esc(S0.q)+'" belum kami temukan. Periksa ejaannya, atau ajukan agar ditambahkan.':'Coba kata kunci atau saringan lain.')+ajukanTombol(S0.q)))}
 app.innerHTML=topbar()+'<h1 style="margin-top:0">Katalog</h1>'+katTab(MK?'makna':'kitab')+(MK?'<p class="mkinfo">Kitab dengan makna Jawa (Pegon) di bawah baris Arab. Makna dibuka dengan akun Pro.</p>':'')+'<form class="search" id="ks"><span style="display:flex">'+ic('search',19)+'</span><input type="search" id="kq" name="q" value="'+esc(S0.q)+'" placeholder="Ketik 3 huruf untuk mencari" autocomplete="off" aria-label="Cari kitab"></form><div id="kchips">'+chipsHtml()+'</div><div id="kres">'+resHtml()+'</div>';
 function refil(){try{history.replaceState(null,'',u({pg:''}))}catch(e){}S0.pg=1;$('#kchips').innerHTML=chipsHtml();$('#kres').innerHTML=resHtml();wire()}
 function wire(){var ff=$('#ffan'),fm=$('#fmz'),ft=$('#ftk');if(ff)ff.onclick=function(){fpilih('Pilih fan ilmu',S0.fan,[['','Semua fan',BK.length]].concat(fans.map(function(f){return [f,f,FANC[f]]})),function(v){S0.fan=v;refil()})};if(fm)fm.onclick=function(){fpilih('Pilih mazhab',S0.mz,[['','Semua mazhab',null]].concat(mzs.map(function(m){return [m,m,BK.filter(function(b){return b.mz===m}).length]})),function(v){S0.mz=v;refil()})};if(ft)ft.onclick=function(){S0.tk=S0.tk?'':'1';refil()};app.querySelectorAll('[data-pg]').forEach(function(x){x.onclick=function(){if(x.disabled)return;S0.pg=+x.dataset.pg;try{history.replaceState(null,'',u({pg:S0.pg>1?S0.pg:''}))}catch(e){}$('#kres').innerHTML=resHtml();wire();var t=$('#kq');if(t&&t.scrollIntoView)t.scrollIntoView({block:'start'})}});app.querySelectorAll('[data-sg]').forEach(function(x){x.onclick=function(){segeraBuka(x.getAttribute('data-sg'))}});app.querySelectorAll('[data-c]').forEach(function(x){x.onclick=function(){localStorage.setItem('mt_cols',x.dataset.c);$('#kres').innerHTML=resHtml();wire()}})}
 function apply(v){if(v===S0.q)return;S0.q=v;S0.pg=1;try{history.replaceState(null,'',u({}))}catch(e){}$('#kchips').innerHTML=chipsHtml();$('#kres').innerHTML=resHtml();wire()}
 var tmr=null,kq=$('#kq');hsLanjut(kq,function(v){if(v.trim()!==S0.q)apply(v.trim())});
 kq.oninput=function(){var v=this.value.trim();clearTimeout(tmr);tmr=setTimeout(function(){if(v.length>0&&v.length<3)return;apply(v)},220)};
 $('#ks').onsubmit=function(e){e.preventDefault();clearTimeout(tmr);apply(kq.value.trim());kq.blur()};
 wire()}
function volHtml(b,uc,ed){var ml=medLabel(b);var L=null;try{L=JSON.parse(localStorage.getItem('mt_last')||'null')}catch(e){}var nA=b.vols.filter(function(v){return v.pdf_url}).length+((b.ganti&&b.txt&&b.vstart)?1:0),nP=b.vols.filter(function(v){return v.meaning_pdf_url}).length;
 var whole=Object.keys(uc).filter(function(k){return uc[k]>1}).map(function(k){var fv=b.vols.filter(function(x){return x.pdf_url===k})[0];return '<a class="vwhole" href="#/baca/'+encodeURIComponent(b.id)+'?v='+encodeURIComponent(fv.number)+'&t=arab"><span class="vi">'+ic('book-open',20)+'</span><span class="vm"><b>Seluruh jilid dalam satu berkas</b><small>Edisi Arab lengkap</small></span>'+ic('chevron-right',18)+'</a>'}).join('');
 var tiles=b.vols.map(function(v,i){var n=v.number||i+1,tj=(ed==='arab'&&b.ganti&&b.txt&&b.vstart&&b.vstart[n])?b.vstart[n]:0,u=ed==='makna'?v.meaning_pdf_url:v.pdf_url,sh=ed==='arab'&&v.pdf_url&&uc[v.pdf_url]>1,ok=(u&&!sh)||tj,last=L&&L.id===b.id&&String(L.v)===String(n)&&(L.t||'arab')===ed,anyLast=L&&L.id===b.id&&String(L.v)===String(n);
  var inner='<small>JILID</small><b>'+esc(n)+'</b><span class="dt"><i class="a'+(v.pdf_url?' y':'')+'"></i><i class="p'+(v.meaning_pdf_url?' y':'')+'"></i></span>'+(anyLast?'<em class="lt">'+(last?'TERAKHIR':'PERNAH')+' · HLM '+L.p+'</em>':'');
  return ok?'<a class="vt'+(anyLast?' on':'')+'" href="'+(tj?'#/teks/'+encodeURIComponent(b.txt.slug)+'?p='+tj:'#/baca/'+encodeURIComponent(b.id)+'?v='+encodeURIComponent(n)+'&t='+ed)+'">'+inner+'</a>':'<span class="vt off">'+inner+'</span>'}).join('');
 return '<div class="card vcard" id="vcard"><div class="vh"><div><h3>Daftar jilid</h3><p>'+b.vols.length+' jilid · ketuk untuk membaca</p></div></div>'+(ed==='arab'?whole:'')+'<div class="vgrid">'+tiles+'</div><div class="vleg2">'+(b.ganti?'<span>'+(b.vstart?'Ketuk jilid untuk langsung membaca teks jilid itu':'Teks Arab dibaca lewat tombol di atas')+'</span>':'<span><i class="a y"></i>ada Arab</span>')+'<span><i class="p y"></i>ada '+ml.toLowerCase()+'</span></div></div>'}
function affGet(){try{return JSON.parse(localStorage.getItem('mt_aff')||'{}')}catch(e){return{}}}
function affBump(b){var a=affGet();a.f=a.f||{};a.a=a.a||{};a.f[b.fan]=(a.f[b.fan]||0)+1;a.a[b.aid]=(a.a[b.aid]||0)+1;try{localStorage.setItem('mt_aff',JSON.stringify(a))}catch(e){}}
function profil(){var a=affGet(),F={},A={},add=function(m,k,w){if(k)m[k]=(m[k]||0)+w};
 Object.keys(a.f||{}).forEach(function(k){add(F,k,a.f[k])});Object.keys(a.a||{}).forEach(function(k){add(A,k,a.a[k])});
 lget('mt_fav').map(bookBy).filter(Boolean).forEach(function(b){add(F,b.fan,3);add(A,b.aid,3)});
 lget('mt_rec').map(bookBy).filter(Boolean).forEach(function(b){add(F,b.fan,2);add(A,b.aid,2)});
 var tot=0;Object.keys(F).forEach(function(k){tot+=F[k]});return{F:F,A:A,tot:tot}}
function pop(b){return Math.log10(1+(b.views||0))*.5+(b.mean?.2:0)}
function recoms(cur){var P=profil(),rec=lget('mt_rec'),fav=lget('mt_fav'),others=D.books.filter(function(b){return b.id!==cur.id&&hasPdf(b)});
 var s1=others.map(function(b){var s=0;if(b.aid===cur.aid)s+=4;if(b.fan===cur.fan)s+=3;if(cur.mz&&b.mz===cur.mz)s+=1.5;if(cur.sub&&b.sub===cur.sub&&cur.sub!==cur.fan)s+=1;return{b:b,s:s>0?s+pop(b):0,why:b.aid===cur.aid?'Pengarang sama':'Sefan · '+b.fan}}).filter(function(x){return x.s>0}).sort(function(a,c){return c.s-a.s}).slice(0,8);
 var used={};s1.forEach(function(x){used[x.b.id]=1});
 var top=Object.keys(P.F).sort(function(a,c){return P.F[c]-P.F[a]}).slice(0,2),personal=P.tot>=4;
 var s2=others.filter(function(b){return !used[b.id]&&fav.indexOf(b.id)<0}).map(function(b){var s=personal?(P.F[b.fan]||0)*1.2+(P.A[b.aid]||0)*1.5:0;if(rec.slice(0,4).indexOf(b.id)>-1)s-=3;return{b:b,s:s+pop(b)*(personal?1:3),why:personal?((P.A[b.aid]||0)>=3?'Pengarang favorit':'Minat: '+b.fan):'Banyak dibaca'}}).sort(function(a,c){return c.s-a.s}).slice(0,8);
 return{s1:s1,s2:s2,personal:personal,top:top}}
function recCard(x){return '<a class="rc" href="#/kitab/'+encodeURIComponent(x.b.id)+'">'+sampulK(x.b,112)+'<b>'+esc(x.b.title)+'</b><span class="why">'+esc(x.why)+'</span></a>'}
function recHtml(cur){var R=recoms(cur);if(!R.s1.length&&!R.s2.length)return '';
 return '<section class="recs"><div class="rh"><span class="rk">'+ic('sparkles',15)+'REKOMENDASI</span><h2>Untuk Anda</h2></div>'+
 (R.s1.length?'<div class="rsub">Karena Anda membuka <b>'+esc(cur.title)+'</b></div><div class="shelf">'+R.s1.map(recCard).join('')+'</div>':'')+
 (R.s2.length?'<div class="rsub">'+(R.personal?'Sesuai kebiasaan baca Anda'+(R.top.length?': <b>'+R.top.map(esc).join(' dan ')+'</b>':''):'Pilihan yang banyak dibaca')+'</div><div class="shelf">'+R.s2.map(recCard).join('')+'</div>':'')+'</section>'}
async function vDetail(id,t0){var d=await load();var b=bookBy(id);if(!b){setTab('katalog');app.innerHTML=topbar('#/katalog')+empty('info','Kitab tidak ditemukan','Mungkin sudah dihapus dari katalog.');return}
 if(!S){await akses();if(!S&&!boleh(b)){gate('Masuk atau buat akun gratis dulu untuk membuka kitab ini.');return}}
 setTab('katalog');var a=d.authors[b.aid],fav=isFav(b.id),hasM=!!(b.mean||b.vols.some(function(x){return x.meaning_pdf_url})),hasA=!!(b.pdf||b.txt||b.vols.some(function(x){return x.pdf_url})||(b.ganti&&b.vstart)),MM=hasM&&(t0==='makna'||!hasA),tab=MM?'makna':'arab';var ved=MM?'makna':'arab';affBump(b);draw();
 function draw(){var cur=tab==='makna'?b.mean:b.pdf;var uc={};b.vols.forEach(function(x){if(x.pdf_url)uc[x.pdf_url]=(uc[x.pdf_url]||0)+1});var rows=[['Pengarang',a?'<a href="#/pengarang/'+encodeURIComponent(a.id)+'" style="color:#2457B8">'+esc(a.name)+'</a>':''],['Fan',esc(b.fan+(b.sub&&b.sub!==b.fan?' · '+b.sub:''))],['Mazhab',esc(b.mz)],['Bahasa',esc(b.lang)],['Halaman',b.pages?b.pages+' halaman'+(b.vol>1?' · '+b.vol+' jilid':''):''],['Ukuran berkas',fmtSize(tab==='makna'?b.meanSize:b.size)],['Wafat pengarang',b.death?b.death+' H':''],['Status karya',peranLbl(b)],['Hubungan karya',esc(b.rel)],['Penerbit',esc(b.pub)],['Edisi',esc(b.ed)],['Sumber',esc(b.src)],['Hak distribusi',esc(b.perm)]].filter(function(r){return r[1]});
 app.innerHTML=topbar('#/katalog')+'<div class="dhero rise">'+cover(b,150)+'<h1>'+esc(b.title)+'</h1>'+(b.ar?'<div class="ar">'+esc(b.ar)+'</div>':'')+(a?'<div class="au">'+esc(a.name)+'</div>':'')+'<div class="tags"><span class="tag">'+esc(b.fan)+'</span><span class="tag prt-'+peran(b)+'">'+peranLbl(b)+'</span>'+(b.mz?'<span class="tag">'+esc(b.mz)+'</span>':'')+(b.pages?'<span class="tag">'+b.pages+' hlm</span>':'')+(b.mean&&MM?'<span class="tag" style="background:#FFF1D6;color:#B7701A">Ada '+medLabel(b).toLowerCase()+'</span>':'')+'<span class="tag" style="display:inline-flex;gap:4px;align-items:center">'+ic('eye',12)+b.views+'</span></div></div>'+
 (false&&b.mean&&b.pdf?'<div class="seg" style="margin-top:16px"><button data-t="arab" class="'+(tab==='arab'?'on':'')+'">Edisi Arab</button><button data-t="makna" class="'+(tab==='makna'?'on':'')+'">'+medLabel(b)+(bolehMakna(b)?'':' \u00b7 Pro')+'</button></div>':'')+
 (!boleh(b)?(satuanOn()?'':kunciHtml(b))+'<div class="acts">'+(satuanOn()?'<button class="btn" data-bacak="'+esc(b.id)+'" style="grid-column:1/3">'+ic('book-open',20)+'Baca kitab</button>':'')+'<button class="btn g'+(fav?' on':'')+'" id="fav" style="grid-column:1/3">'+ic('bookmark',19)+'<span>'+(fav?'Tersimpan':'Simpan')+'</span></button></div>':'<div class="acts">'+(!MM&&b.txt?'<a class="btn" style="grid-column:1/3" href="#/teks/'+encodeURIComponent(b.txt.slug)+'">'+ic('book-open',20)+(b.ganti?'Baca teks Arab':'Baca teks')+'</a>'+(false&&cur?'<a class="btn g" data-read="'+esc(b.id)+'||makna" href="#/baca/'+encodeURIComponent(b.id)+'?t=makna">'+ic('book-open',19)+'Baca '+medLabel(b).toLowerCase()+'</a><button class="btn g" id="dl">'+ic('download',19)+'Unduh '+medLabel(b).toLowerCase()+'</button>':''):cur?'<a class="btn" data-read="'+esc(b.id)+'||'+tab+'" href="#/baca/'+encodeURIComponent(b.id)+'?t='+tab+'">'+ic('book-open',20)+'Baca sekarang</a><button class="btn g" id="dl">'+ic('download',19)+'Unduh PDF</button>':(b.vols.length?'':'<span class="btn w" style="grid-column:1/3;background:#E8EEF8;color:#566580;box-shadow:none">PDF belum tersedia</span>'))+'<button class="btn g'+(fav?' on':'')+'" id="fav" style="'+((MM||!b.ganti)&&(cur||b.vols.length)?'':'grid-column:1/3')+'">'+ic('bookmark',19)+'<span>'+(fav?'Tersimpan':'Simpan')+'</span></button></div>')+
 (!MM&&!b.txt&&boleh(b)&&(cur||b.vols.length)?'<div class="card" style="font-size:13px;line-height:1.6;color:#566580">Mohon maaf, untuk kitab ini yang tersedia hanya PDF. Kami belum menemukan naskah aslinya dalam bentuk teks.</div>':'')+
 (b.vols.length&&boleh(b)?volHtml(b,uc,ved):'')+
 (b.desc?'<div class="card"><h3>Tentang kitab</h3><p>'+esc(b.desc)+'</p></div>':'')+'<div class="card"><h3>Informasi</h3><dl class="kv">'+rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'}).join('')+'</dl></div>'+recHtml(b);
 app.querySelectorAll('[data-t]').forEach(function(x){x.onclick=function(){tab=x.dataset.t;draw()}});
 function wireVol(){app.querySelectorAll('[data-ved]').forEach(function(x){x.onclick=function(){if(x.disabled)return;ved=x.dataset.ved;try{sessionStorage.setItem('mt_ved|'+b.id,ved)}catch(e){}var c=$('#vcard');if(c){c.outerHTML=volHtml(b,uc,ved);wireVol()}}})}
 wireVol();offKartu(b,a?a.name:'').catch(function(){});
 var fb=$('#fav');fb.onclick=function(){var on=toggleFav(b.id);logAct(on?'favorite_add':'favorite_remove',b.id);fb.classList.toggle('on',on);fb.querySelector('span:last-child').textContent=on?'Tersimpan':'Simpan';toast(on?'Ditambahkan ke Koleksi':'Dihapus dari Koleksi')};
 var db=$('#dl');if(db)db.onclick=function(){if(!bolehMakna(b)&&(tab==='makna'||b.ganti)){location.hash='#/baca/'+encodeURIComponent(b.id)+'?t=makna';return}dl(b,cur)}}}
var PDFJS=null,WORKER='https://mujadid-turats-pdf-api.goquser.workers.dev';
function loadPdfjs(){if(PDFJS)return Promise.resolve(PDFJS);return new Promise(function(res,rej){var s=document.createElement('script');s.src='pdfjs/pdf.min.js?v=3.11.174';s.onload=function(){var l=window['pdfjs-dist/build/pdf'];if(!l)return rej(new Error('pdfjs'));l.GlobalWorkerOptions.workerSrc='pdfjs/pdf.worker.min.js?v=3.11.174';PDFJS=l;res(l)};s.onerror=function(){rej(new Error('pdfjs'))};document.head.appendChild(s)})}
var WBLK=null;
function wCek(){if(WBLK)return WBLK;var batas=new Promise(function(r){setTimeout(function(){r(true)},7000)});WBLK=Promise.race([fetch(WORKER+'/?cek='+Date.now(),{mode:'no-cors',cache:'no-store'}).then(function(){return false},function(){return true}),batas]).then(function(x){if(x)setTimeout(function(){WBLK=null},60000);return x});return WBLK}
var PDFMAXPX=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)?2400000:4200000,IOSP=PDFMAXPX<3e6;
function lewatSini(u,unduh){return 'api/pdf.php?'+(unduh?'unduh=1&':'')+'u='+encodeURIComponent(u)}
/* baca PDF per potongan lewat domain sendiri */
async function pdfPotong(lib,url,hd){var CH=262144;async function amb(a,b){for(var i=0;;i++){var r=null;try{r=await fetch(url+'&r='+a+'-'+b,{headers:hd||{},cache:'no-store'});if(r.ok)return{d:new Uint8Array(await r.arrayBuffer()),n:Number(r.headers.get('X-Total'))||0}}catch(e){}if(i>=2||(r&&(r.status===401||r.status===402||r.status===403)))throw new Error('PDF belum bisa diambil'+(r?' ('+r.status+')':''));await new Promise(function(ok){setTimeout(ok,900*(i+1))})}}
 var x=await amb(0,CH-1),n=x.n||x.d.length,T=new lib.PDFDataRangeTransport(n,x.d);T.requestDataRange=function(a,b){var ke=[];for(var p=a;p<b;p+=4194304)ke.push([p,Math.min(b,p+4194304)]);ke.forEach(function(q){amb(q[0],q[1]-1).then(function(y){T.onDataRange(q[0],y.d)},function(){toast('Sambungan terputus, buka ulang kitabnya')})})};
 return{range:T,disableAutoFetch:true,disableStream:true,rangeChunkSize:CH}}
function pdfUrlFor(src){try{var h=new URL(src).hostname;if(/workers\.dev$/.test(h))return{url:src,auth:true}}catch(e){}return{url:WORKER+'/proxy?u='+encodeURIComponent(src),auth:true}}
/* salinan PDF di penyimpanan Supabase milik sendiri (tanpa batas harian Cloudflare); Worker jadi cadangan */
function sbPdf(u){var m=/^https:\/\/mujadid-turats-pdf-api\.goquser\.workers\.dev\/pdfs\/(books\/[^?#]+)/.exec(u||'');return m?SB_URL+'/storage/v1/object/public/'+BUCKET+'/'+m[1]:''}
var SBOK={};
function sbCek(u){var s=sbPdf(u);if(!s)return Promise.resolve(null);if(SBOK[s]!==undefined)return Promise.resolve(SBOK[s]);var info=s.replace('/object/public/','/object/info/public/');return Promise.race([fetch(info,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){return j&&j.size?{u:s,n:Number(j.size)}:null},function(){return null}),new Promise(function(r){setTimeout(function(){r(null)},6000)})]).then(function(x){SBOK[s]=x;if(!x)setTimeout(function(){delete SBOK[s]},60000);return x})}
/* simpanan potongan PDF di perangkat (Cache Storage): buka kitab yang sama kedua kali langsung cepat; kunci memuat ukuran berkas agar berkas yang diganti tidak salah pakai */
var PDFC=null;function pdfCache(){if(PDFC)return PDFC;try{PDFC=window.caches?caches.open('mt-pdf-v1').catch(function(){return null}):Promise.resolve(null)}catch(e){PDFC=Promise.resolve(null)}return PDFC}
async function pdfCRead(k){try{var c=await pdfCache();if(!c)return null;var r=await c.match(k);return r?new Uint8Array(await r.arrayBuffer()):null}catch(e){return null}}
async function pdfCWrite(k,u8){try{var c=await pdfCache();if(!c)return;await c.put(k,new Response(u8.slice().buffer));var ks=await c.keys();if(ks.length>260)for(var i=0;i<60;i++)await c.delete(ks[i])}catch(e){}}
async function pdfPotongSb(lib,url,n){var CH=1048576;async function amb(a,b){for(var i=0;;i++){try{var r=await fetch(url,{headers:{Range:'bytes='+a+'-'+b},cache:'no-store'});if(r.status===206)return new Uint8Array(await r.arrayBuffer());if(r.status===200)return new Uint8Array(await r.arrayBuffer()).slice(a,b+1)}catch(e){}if(i>=2)throw new Error('PDF belum bisa diambil');await new Promise(function(ok){setTimeout(ok,900*(i+1))})}}
 var d0=await amb(0,Math.min(n,CH)-1),T=new lib.PDFDataRangeTransport(n,d0);T.requestDataRange=function(a,b){for(var p=a;p<b;p+=4194304)(function(p0){var p1=Math.min(b,p0+4194304);amb(p0,p1-1).then(function(y){T.onDataRange(p0,y)},function(){toast('Sambungan terputus, buka ulang kitabnya')})})(p)};
 return{range:T,disableAutoFetch:true,disableStream:true,rangeChunkSize:CH}}

/* PDF utuh disimpan di perangkat: unduh sekali (4 potongan paralel), buka berikutnya langsung dari perangkat. Maks 15 kitab / 700 MB, yang lama dibuang. */
var PDFU='mt-pdf-utuh-v1',PDFU_MAKS=150*1048576;
try{if(window.caches)caches.delete('mt-pdf-v1').catch(function(){})}catch(e){}
function pdfuDaftar(){try{return JSON.parse(localStorage.getItem('mt_pdfu')||'[]')}catch(e){return[]}}
function pdfuSimpanDaftar(L){try{localStorage.setItem('mt_pdfu',JSON.stringify(L))}catch(e){}}
async function pdfuAmbil(k){try{if(!window.caches)return null;var c=await caches.open(PDFU),r=await c.match(k);if(!r)return null;var u8=new Uint8Array(await r.arrayBuffer());var L=pdfuDaftar().filter(function(x){return x.k!==k});L.push({k:k,n:u8.length,t:Date.now()});pdfuSimpanDaftar(L);return u8}catch(e){return null}}
async function pdfuTaruh(k,blob){try{if(!window.caches)return false;var c=await caches.open(PDFU),L=pdfuDaftar().filter(function(x){return x.k!==k});L.push({k:k,n:blob.size,t:Date.now()});L.sort(function(a,b){return a.t-b.t});
 var tot=L.reduce(function(a,x){return a+x.n},0);while(L.length>1&&(L.length>15||tot>700*1048576)){var o=L.shift();tot-=o.n;try{await c.delete(o.k)}catch(e){}}
 await c.put(k,new Response(blob,{headers:{'Content-Type':'application/pdf','Content-Length':String(blob.size)}}));pdfuSimpanDaftar(L);return true}catch(e){return false}}
async function pdfSekali(url,n,prog){var k=url+'?n='+n,ada=await pdfuAmbil(k);if(ada&&ada.length===n)return{data:ada,dariPerangkat:true};
 if(n>PDFU_MAKS)return null;var buf=new Uint8Array(n),P=4194304,parts=[],got=0,i;for(i=0;i<n;i+=P)parts.push(i);
 async function satu(a){var b=Math.min(n,a+P)-1;for(var t=0;;t++){try{var r=await fetch(url,{headers:{Range:'bytes='+a+'-'+b},cache:'no-store'});if(r.status===206||r.status===200){var u=new Uint8Array(await r.arrayBuffer());if(r.status===200)u=u.slice(a,b+1);if(u.length===b-a+1){buf.set(u,a);got+=u.length;prog(Math.min(99,Math.round(got/n*100)));return}}}catch(e){}if(t>=3)throw new Error('PDF belum bisa diambil');await new Promise(function(ok){setTimeout(ok,1000*(t+1))})}}
 var idx=0;async function pekerja(){while(idx<parts.length){var a=parts[idx++];await satu(a)}}
 await Promise.all([pekerja(),pekerja(),pekerja(),pekerja()]);
 var blob=new Blob([buf],{type:'application/pdf'});pdfuTaruh(k,blob).then(function(ok){if(ok)toast('Kitab tersimpan di perangkat. Berikutnya langsung terbuka.')});
 return{data:buf,dariPerangkat:false}}
function pgKey(id,v,t){return 'mt_pg|'+id+'|'+(v||'')+'|'+(t||'arab')}
function saveLast(b,v,t,p,n){lset('mt_last',{id:b.id,v:v||'',t:t||'arab',p:p,n:n});try{localStorage.setItem(pgKey(b.id,v,t),String(p))}catch(e){}}
/*HL-BEGIN*/
/* ===== Stabilo: PDF (batang lurus per baris, pecahan halaman) dan kitab teks (sorot kata/baris, posisi huruf dasar tanpa harakat).
   Tersimpan di perangkat per kitab/jilid/edisi. Palet dan alat dipakai bersama oleh kedua pembaca. ===== */
var HLC=['#FFE14D','#8CE58C','#FF9DC2','#7CCBFF','#FFB45E'];
function hlKey(b,v,t){return 'mt_hl|'+b.id+'|'+(v||'')+'|'+(t||'arab')}
function hlLoad(k){try{var o=JSON.parse(localStorage.getItem(k)||'null');return o&&o.p?o:{p:{}}}catch(e){return{p:{}}}}
function hlWarna(){var c=HLC[0];try{var x=localStorage.getItem('mt_hlc');if(HLC.indexOf(x)>-1)c=x}catch(e){}return c}
function hlSimpan(H,key,toast){try{var n=0;for(var k in H.data.p){if(H.data.p[k]&&H.data.p[k].length)n++;else delete H.data.p[k]}if(n){H.data.u=Date.now();localStorage.setItem(key,JSON.stringify(H.data))}else localStorage.removeItem(key)}catch(e){toast('Penyimpanan perangkat penuh, stabilo tidak tersimpan')}}
/* palet & alat (satu untuk PDF dan teks). ops: {cancel, urung} */
function hlUi(c,H,ops){
 var tb=null;
 function sync(){c.rd.classList.toggle('hlon',H.pen);c.rd.classList.toggle('hldraw',H.pen&&H.mode!=='hand');if(c.btn)c.btn.classList.toggle('on',H.pen);
  if(!tb)return;[].forEach.call(tb.querySelectorAll('[data-m]'),function(b){b.classList.toggle('on',b.dataset.m===H.mode)});[].forEach.call(tb.querySelectorAll('[data-c]'),function(b){b.classList.toggle('on',b.dataset.c===H.c&&H.mode==='pen')});
  var u=tb.querySelector('[data-u]');if(u)u.disabled=!H.undo.length}
 function buka(){
  if(H.pen&&tb&&tb.isConnected){sync();return}   /* sudah terbuka: tetap terbuka (tidak menutup sendiri) */
  if(tb){try{tb.remove()}catch(_){}tb=null}
  H.pen=true;H.mode='pen';
  tb=document.createElement('div');tb.className='hltb';tb.id='hltb';
  tb.innerHTML='<div class="hlc">'+HLC.map(function(x){return '<button type="button" class="hld" data-c="'+x+'" style="background:'+x+'" aria-label="Warna stabilo"></button>'}).join('')+'</div>'+
   '<div class="hlm"><button type="button" data-m="hand" aria-label="Geser halaman">'+c.ic('hand',20)+'<span>Geser</span></button><button type="button" data-m="pen" aria-label="Stabilo">'+c.ic('highlighter',20)+'<span>Stabilo</span></button><button type="button" data-m="erase" aria-label="Hapus stabilo">'+c.ic('eraser',20)+'<span>Hapus</span></button><button type="button" data-u="1" aria-label="Urungkan">'+c.ic('undo-2',20)+'<span>Urung</span></button><button type="button" class="ok" data-x="1" aria-label="Selesai">'+c.ic('check',20,2.6)+'<span>Selesai</span></button></div>';
  c.rd.appendChild(tb);
  tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
   if(b.dataset.c){H.c=b.dataset.c;H.mode='pen';try{localStorage.setItem('mt_hlc',H.c)}catch(_){}}
   else if(b.dataset.m){H.mode=b.dataset.m;ops.cancel()}
   else if(b.dataset.u){ops.urung();sync();return}
   else if(b.dataset.x){tutup();return}
   sync()});
  sync();
  var n=0;for(var k in H.data.p)n+=(H.data.p[k]||[]).length;
  if(!c.hint){c.hint=1;c.toast(c.teks?(n?'Stabilo aktif. Seret satu jari pada tulisan untuk menyorot.':'Seret satu jari pada tulisan untuk menyorot kata atau baris. Ketuk Geser untuk menggulir.'):(n?'Stabilo aktif. Seret pada baris untuk menyorot.':'Seret satu jari pada baris untuk menyorot. Ketuk Geser untuk menggulir.'))}}
 function tutup(){ops.cancel();H.pen=false;H.ptr={};sync();if(tb){try{tb.remove()}catch(_){}tb=null}}
 if(c.btn)c.btn.onclick=function(){buka()};
 /* tombol melayang: tetap terjangkau walau bar atas tersembunyi saat menggulir atau judul kitab panjang */
 var fab=document.createElement('button');fab.type='button';fab.className='hlfab';fab.id='hlfab';fab.setAttribute('aria-label','Stabilo');fab.innerHTML=c.ic('highlighter',22);fab.onclick=function(){buka()};c.rd.appendChild(fab);
 return{sync:sync,buka:buka,tutup:tutup}}
function hlId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}

/* ---------- PDF: batang lurus, pecahan halaman ---------- */
function hlPasang(c){
 var st=c.st,rs=c.rs,key=c.key,pageEl=c.pageEl,ui=null;
 var H={pen:false,mode:'pen',c:hlWarna(),data:hlLoad(key),undo:[],act:null,ptr:{}};st.hl=H;
 function clamp(x){return x<0?0:x>1?1:x}
 function save(){hlSimpan(H,key,c.toast)}
 function mk(s,cls){var d=document.createElement('div');d.className='hl'+(cls?' '+cls:'');d.style.cssText='left:'+(s[1]*100).toFixed(3)+'%;width:'+((s[2]-s[1])*100).toFixed(3)+'%;top:'+(s[3]*100).toFixed(3)+'%;height:'+((s[4]-s[3])*100).toFixed(3)+'%;background:'+s[0];return d}
 function wrap(i){var el=pageEl(i);if(!el)return null;var w=el.querySelector('.hlw');if(!w){w=document.createElement('div');w.className='hlw';el.appendChild(w)}return w}
 function draw(i){var w=wrap(i);if(!w)return;w.innerHTML='';(H.data.p[i]||[]).forEach(function(s){w.appendChild(mk(s))})}
 st.hlDraw=function(){for(var k in H.data.p)draw(+k)};
 function pageAt(cx,cy){var a=Math.max(1,st.cur-3),z=Math.min(st.n,st.cur+3);for(var i=a;i<=z;i++){var el=pageEl(i);if(!el)continue;var r=el.getBoundingClientRect();if(cy>=r.top&&cy<=r.bottom&&r.width>0)return{i:i,r:r}}return null}
 /* rapatkan batang ke tinggi baris tulisan yang sebenarnya (dibaca dari kanvas halaman); tanpa kanvas pakai tebal bawaan */
 function snap(i,fy){var fb=Math.min(0.06,0.034/st.ratio),def=[clamp(fy-fb/2),clamp(fy+fb/2)],el=pageEl(i),cv=el&&el.querySelector('canvas');
  if(!cv||cv.width<40||cv.height<40)return def;
  try{var W=cv.width,Hh=cv.height,xa=Math.floor(W*0.05),xb=Math.floor(W*0.95),w=xb-xa,r0=Math.round(fy*Hh),R=Math.round(Hh*0.045),ya=Math.max(0,r0-R),yb=Math.min(Hh-1,r0+R),rows=yb-ya+1;if(rows<6)return def;
   var d=cv.getContext('2d').getImageData(xa,ya,w,rows).data,ink=[],y,x,n,o,q;
   for(y=0;y<rows;y++){n=0;o=y*w*4;for(x=0;x<w;x++){q=o+x*4;if(d[q]*0.3+d[q+1]*0.59+d[q+2]*0.11<150)n++}ink.push(n)}
   var thr=Math.max(2,w*0.012),c0=r0-ya,k0=-1;
   for(var dd=0;dd<=R&&k0<0;dd++){if(c0-dd>=0&&ink[c0-dd]>=thr)k0=c0-dd;else if(c0+dd<rows&&ink[c0+dd]>=thr)k0=c0+dd}
   if(k0<0)return def;
   function band(G){var t=k0,b=k0,g=0,k;for(k=k0-1;k>=0;k--){if(ink[k]>=thr){t=k;g=0}else if(++g>G)break}g=0;for(k=k0+1;k<rows;k++){if(ink[k]>=thr){b=k;g=0}else if(++g>G)break}return[t,b]}
   var bd=band(Math.max(2,Math.round(Hh*0.0022)));if(bd[1]-bd[0]+1>Hh*0.05)bd=band(1);
   var h=bd[1]-bd[0]+1;if(h>Hh*0.05||h<Hh*0.006)return def;
   var pad=Math.round(h*0.16)+1;return[clamp((ya+bd[0]-pad)/Hh),clamp((ya+bd[1]+pad+1)/Hh)]}catch(e){return def}}
 function upd(a){var el=pageEl(a.i);if(!el)return;var w=wrap(a.i);if(!a.el){a.el=mk([H.c,0,0,a.y[0],a.y[1]],'hlp');w.appendChild(a.el)}
  var x0=Math.min(a.x0,a.x1),x1=Math.max(a.x0,a.x1);a.el.style.left=(x0*100)+'%';a.el.style.width=((x1-x0)*100)+'%'}
 function cancel(){if(H.act&&H.act.el)H.act.el.remove();H.act=null}
 function hapusDi(p,cx,cy){var L=H.data.p[p.i]||[],fx=(cx-p.r.left)/p.r.width,fy=(cy-p.r.top)/p.r.height,tol=0.012;
  for(var k=L.length-1;k>=0;k--){var s=L[k];if(fx>=s[1]-tol&&fx<=s[2]+tol&&fy>=s[3]-tol&&fy<=s[4]+tol){L.splice(k,1);H.undo.push({t:'del',i:p.i,s:s,k:k});draw(p.i);save();ui.sync();return true}}return false}
 function onDown(e){if(!H.pen||H.mode==='hand')return;if(e.pointerType==='mouse'&&e.button!==0)return;
  H.ptr[e.pointerId]=1;if(Object.keys(H.ptr).length>1){cancel();return}
  var p=pageAt(e.clientX,e.clientY);if(!p)return;
  if(H.mode==='erase'){hapusDi(p,e.clientX,e.clientY);e.preventDefault();return}
  var fx=clamp((e.clientX-p.r.left)/p.r.width),fy=(e.clientY-p.r.top)/p.r.height;
  H.act={i:p.i,id:e.pointerId,x0:fx,x1:fx,y:snap(p.i,fy),el:null};try{rs.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}
 function onMove(e){var a=H.act;if(!a||e.pointerId!==a.id)return;var el=pageEl(a.i);if(!el)return;var r=el.getBoundingClientRect();a.x1=clamp((e.clientX-r.left)/r.width);upd(a);e.preventDefault()}
 function onUp(e){delete H.ptr[e.pointerId];var a=H.act;if(!a||e.pointerId!==a.id)return;H.act=null;if(a.el)a.el.remove();
  if(e.type==='pointercancel')return;
  var x0=Math.min(a.x0,a.x1),x1=Math.max(a.x0,a.x1);if(x1-x0<0.012)return;
  var s=[H.c,+x0.toFixed(4),+x1.toFixed(4),+a.y[0].toFixed(4),+a.y[1].toFixed(4)];(H.data.p[a.i]=H.data.p[a.i]||[]).push(s);H.undo.push({t:'add',i:a.i,s:s});draw(a.i);save();ui.sync()}
 rs.addEventListener('pointerdown',onDown);rs.addEventListener('pointermove',onMove);rs.addEventListener('pointerup',onUp);rs.addEventListener('pointercancel',onUp);
 function urung(){var u=H.undo.pop();if(!u)return;var L=(H.data.p[u.i]=H.data.p[u.i]||[]);if(u.t==='add'){var k=L.lastIndexOf(u.s);if(k>-1)L.splice(k,1)}else L.splice(Math.min(u.k,L.length),0,u.s);draw(u.i);save()}
 ui=hlUi({rd:c.rd,btn:c.btn,toast:c.toast,ic:c.ic},H,{cancel:cancel,urung:urung});
 st.hlTutup=ui.tutup}

/* ---------- Kitab teks: sorot kata/baris; posisi dihitung dari huruf dasar (tanpa harakat) sehingga tetap pas saat harakat/huruf berubah ---------- */
var HLDIA=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/;
function hlTeks(c){
 var st=c.st,rs=c.rs,key=c.key,ui=null;
 var H={pen:false,mode:'pen',c:hlWarna(),data:hlLoad(key),undo:[],act:null,ptr:{}};st.hl=H;if(c.judul)H.data.j=c.judul;
 function save(){hlSimpan(H,key,c.toast)}
 function spTeks(el,id){return [].map.call(el.querySelectorAll('.hlt[data-h="'+id+'"]'),function(x){return x.textContent}).join(' ').replace(/\s+/g,' ').trim()}
 function flat(el){var root=el&&el.querySelector('.ttx');if(!root)return null;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),L=[],S=[],n,t=0;
  while((n=w.nextNode())){var v=n.nodeValue,k=0;for(var j=0;j<v.length;j++)if(!HLDIA.test(v.charAt(j)))k++;L.push(n);S.push(t);t+=k}
  return{root:root,L:L,S:S,N:t}}
 function idxOf(f,node,off){var k=f.L.indexOf(node);if(k<0)return -1;var v=node.nodeValue,n=0;for(var j=0;j<off&&j<v.length;j++)if(!HLDIA.test(v.charAt(j)))n++;return f.S[k]+n}
 function offOf(v,rel){var n=0,j=0;while(j<v.length&&n<rel){if(!HLDIA.test(v.charAt(j)))n++;j++}while(j<v.length&&HLDIA.test(v.charAt(j)))j++;return j}
 function nodeCount(v){var k=0;for(var j=0;j<v.length;j++)if(!HLDIA.test(v.charAt(j)))k++;return k}
 function wrap(el,s,e,col,id){var f=flat(el);if(!f||e<=s)return;
  for(var k=f.L.length-1;k>=0;k--){var node=f.L[k],v=node.nodeValue,a=f.S[k],b=a+nodeCount(v);if(e<=a||s>=b)continue;
   var rs_=Math.max(s,a)-a,re=Math.min(e,b)-a,cs=rs_<=0?0:offOf(v,rs_),ce=re>=nodeCount(v)?v.length:offOf(v,re);if(ce<=cs)continue;
   var mid=node;if(ce<v.length)node.splitText(ce);if(cs>0)mid=node.splitText(cs);
   var sp=document.createElement('span');sp.className='hlt'+(id==='pv'?' hlp':'');sp.setAttribute('data-h',id);sp.setAttribute('style','--hc:'+col+'99;--hn:'+col+'66');mid.parentNode.insertBefore(sp,mid);sp.appendChild(mid)}}
 function unwrap(el,id){[].slice.call(el.querySelectorAll('.hlt[data-h="'+id+'"]')).forEach(function(sp){var p=sp.parentNode;while(sp.firstChild)p.insertBefore(sp.firstChild,sp);sp.remove();p.normalize()})}
 st.hlApply=function(el,i){var L=H.data.p[i];if(!L||!L.length||el.classList.contains('cv'))return;var ch=0;L.forEach(function(s){wrap(el,s[1],s[2],s[0],s[3]);if(s[4]==null){var x=spTeks(el,s[3]);if(x){s[4]=x;ch=1}}});if(ch)save()};
 function caret(x,y){var r=null;if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);else if(document.caretPositionFromPoint){var p=document.caretPositionFromPoint(x,y);if(p){r=document.createRange();r.setStart(p.offsetNode,p.offset)}}
  return r&&r.startContainer&&r.startContainer.nodeType===3?{node:r.startContainer,off:r.startOffset}:null}
 function caretMan(f,x,y){var best=null,bd=1e9,r=document.createRange();
  for(var k=0;k<f.L.length;k++){var n=f.L[k],len=n.nodeValue.length;if(!len)continue;r.selectNodeContents(n);var nb=r.getBoundingClientRect();if(!nb.width||y<nb.top-100||y>nb.bottom+100)continue;
   for(var j=0;j<len;j++){r.setStart(n,j);r.setEnd(n,j+1);var cr=r.getClientRects();for(var m=0;m<cr.length;m++){var c=cr[m];if(!c.width&&!c.height)continue;var dy=y<c.top?c.top-y:(y>c.bottom?y-c.bottom:0),dx=x<c.left?c.left-x:(x>c.right?x-c.right:0),d=dy*1000+dx;if(d<bd){bd=d;best={node:n,off:j}}}}}
  return bd<90000?best:null}
 function caretOn(f,x,y){var D=[0,-6,6,-12,12],rd=c.rd,had=rd.classList.contains('hlq');rd.classList.add('hlq');try{for(var i=0;i<D.length;i++){var q=caret(x,y+D[i]);if(q&&f.root.contains(q.node)){var v=q.node.nodeValue;if(v&&q.off<=v.length)return q}}}finally{if(!had)rd.classList.remove('hlq')}
  return caretMan(f,x,y)}
 function lineRect(q){var v=q.node.nodeValue,a=Math.min(q.off,Math.max(0,v.length-1)),r=document.createRange();r.setStart(q.node,a);r.setEnd(q.node,Math.min(v.length,a+1));var b=r.getBoundingClientRect();return b}
 function pageOf(t){var el=t&&t.closest?t.closest('.tp'):null;if(!el||el.classList.contains('cv')||el.classList.contains('trj-on'))return null;var i=parseInt(el.dataset.pg,10);return i?{el:el,i:i}:null}
 function cancel(){var a=H.act;H.act=null;if(a&&a.el)unwrap(a.el,'pv')}
 function onDown(e){if(!H.pen||H.mode==='hand')return;if(e.pointerType==='mouse'&&e.button!==0)return;
  H.ptr[e.pointerId]=1;if(Object.keys(H.ptr).length>1){cancel();return}
  var pg=pageOf(e.target);if(!pg)return;
  if(H.mode==='erase'){var h=e.target.closest&&e.target.closest('.hlt');if(h){var id=h.getAttribute('data-h'),L=H.data.p[pg.i]||[];for(var k=L.length-1;k>=0;k--)if(L[k][3]===id){var s=L.splice(k,1)[0];H.undo.push({t:'del',i:pg.i,s:s,k:k});unwrap(pg.el,id);save();ui.sync();break}}e.preventDefault();return}
  var f=flat(pg.el);if(!f)return;var q=caretOn(f,e.clientX,e.clientY);if(!q)return;var lr=lineRect(q),i0=idxOf(f,q.node,q.off);if(i0<0)return;
  H.act={i:pg.i,el:pg.el,id:e.pointerId,i0:i0,x0:e.clientX,y0:e.clientY,ym:(lr.top+lr.bottom)/2,lh:Math.max(8,lr.height),i1:i0,moved:false};try{rs.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}
 function span_(a){var f=flat(a.el);if(!f)return null;var s=Math.min(a.i0,a.i1),e=Math.max(a.i0,a.i1);return{s:s,e:e,f:f}}
 function onMove(e){var a=H.act;if(!a||e.pointerId!==a.id)return;if(!a.moved&&Math.abs(e.clientX-a.x0)<4&&Math.abs(e.clientY-a.y0)<4)return;a.moved=true;
  var f=flat(a.el);if(!f)return;var y=Math.abs(e.clientY-a.y0)>a.lh*1.3?e.clientY:a.ym;var q=caretOn(f,e.clientX,y);if(!q){e.preventDefault();return}
  var i1=idxOf(f,q.node,q.off);if(i1<0)return;a.i1=i1;unwrap(a.el,'pv');var lo=Math.min(a.i0,a.i1),hi=Math.max(a.i0,a.i1);if(hi>lo)wrap(a.el,lo,hi,H.c,'pv');e.preventDefault()}
 function onUp(e){delete H.ptr[e.pointerId];var a=H.act;if(!a||e.pointerId!==a.id)return;H.act=null;unwrap(a.el,'pv');if(e.type==='pointercancel'||!a.moved)return;
  var f=flat(a.el);if(!f)return;var lo=Math.min(a.i0,a.i1),hi=Math.max(a.i0,a.i1);if(hi-lo<1)return;
  /* rapatkan ke batas kata di dalam satu simpul teks */
  var T='';f.L.forEach(function(n){for(var j=0;j<n.nodeValue.length;j++)if(!HLDIA.test(n.nodeValue.charAt(j)))T+=n.nodeValue.charAt(j);});
  function batas(k){for(var m=f.L.length-1;m>=0;m--)if(f.S[m]<=k)return f.S[m];return 0}
  var s=lo,t=hi;var bs=batas(lo),be=(function(){for(var m=0;m<f.L.length;m++){var z=f.S[m]+nodeCount(f.L[m].nodeValue);if(z>=hi)return z}return f.N})();
  while(s>bs&&!/\s/.test(T.charAt(s-1)))s--;while(t<be&&!/\s/.test(T.charAt(t)))t++;
  while(t>s&&/\s/.test(T.charAt(t-1)))t--;
  if(t-s<1)return;
  var id=hlId(),ent=[H.c,s,t,id];(H.data.p[a.i]=H.data.p[a.i]||[]).push(ent);H.undo.push({t:'add',i:a.i,s:ent});wrap(a.el,s,t,H.c,id);ent[4]=spTeks(a.el,id);ent[5]=Date.now();save();ui.sync()}
 rs.addEventListener('pointerdown',onDown);rs.addEventListener('pointermove',onMove);rs.addEventListener('pointerup',onUp);rs.addEventListener('pointercancel',onUp);
 function urung(){var u=H.undo.pop();if(!u)return;var L=(H.data.p[u.i]=H.data.p[u.i]||[]),el=st.nodes&&st.nodes[u.i];
  if(u.t==='add'){var k=L.lastIndexOf(u.s);if(k>-1)L.splice(k,1);if(el)unwrap(el,u.s[3])}else{L.splice(Math.min(u.k,L.length),0,u.s);if(el)wrap(el,u.s[1],u.s[2],u.s[0],u.s[3])}save()}
 ui=hlUi({rd:c.rd,btn:c.btn,toast:c.toast,ic:c.ic,teks:true},H,{cancel:cancel,urung:urung});
 st.hlTutup=ui.tutup}
/*HL-END*/

/* ===== PENA: coretan tangan bebas di halaman PDF dan kitab teks. Tersimpan di perangkat per kitab/jilid.
   PDF: titik dalam satuan 1/1000 lebar halaman (ikut zoom). Teks: titik dikaitkan ke baris (<p>) terdekat dalam
   satuan 1/100 ukuran huruf baris itu, diukur dari tepi kanan-atas baris, sehingga tetap menempel pada tulisannya
   walau halaman diperkecil/diperbesar atau ukuran huruf diubah. Digambar ulang otomatis saat ukuran halaman berubah. ===== */
var PNC=['#1B1B1B','#E0322B','#1E63D6','#1E9E4A','#8A3FD1','#F08A1C'],PNS=[{w:2,n:'Tipis'},{w:4,n:'Sedang'},{w:8,n:'Tebal'}];
ICONS['pen-line']=["M12 20h9","M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"];
function pnPref(k,def,ok){try{var x=localStorage.getItem(k);if(x!=null&&ok(x))return x}catch(e){}return def}
function penPasang(c){
 var st=c.st,rs=c.rs,rd=c.rd,key=c.key,TX=!!c.teks,tb=null,NS='http://www.w3.org/2000/svg';
 var P={on:false,mode:'pen',c:pnPref('mt_pnc',PNC[0],function(x){return PNC.indexOf(x)>-1}),s:+pnPref('mt_pns','1',function(x){return /^[0-2]$/.test(x)}),data:{p:{}},undo:[],act:null,ptr:{}};
 try{var o=JSON.parse(localStorage.getItem(key)||'null');if(o&&o.p)P.data=o}catch(e){}
 st.pn=P;
 function save(){try{var n=0;for(var k in P.data.p){if(P.data.p[k]&&P.data.p[k].length)n++;else delete P.data.p[k]}if(n){P.data.u=Date.now();localStorage.setItem(key,JSON.stringify(P.data))}else localStorage.removeItem(key)}catch(e){c.toast('Penyimpanan perangkat penuh, coretan tidak tersimpan')}}
 /* ---- geometri: semua hitungan dalam px CSS lokal halaman (tidak terpengaruh transform cubit) ---- */
 function box(n,el){var x=0,y=0,m=n;while(m&&m!==el){x+=m.offsetLeft;y+=m.offsetTop;m=m.offsetParent}return{l:x,t:y,r:x+n.offsetWidth,b:y+n.offsetHeight}}
 function lokal(el,x,y){var r=el.getBoundingClientRect(),k=el.offsetWidth/(r.width||1);return[(x-r.left)*k,(y-r.top)*k]}
 function jangkar(el){var L=[].slice.call(el.querySelectorAll('.ttx p'));if(!L.length)L=[el.querySelector('.ttx')||el];return L}
 function asal(el,a){var L=jangkar(el),n=L[a]||L[L.length-1]||el,b=box(n,el),f=parseFloat(getComputedStyle(n).fontSize)||16;return{x:b.r,y:b.t,f:f/100}}
 /* stroke tersimpan -> {w, P:[[x,y]...]} px halaman */
 function dek(el,k){var a=typeof k.p==='string'?k.p.split(' ').map(function(v){var q=v.split(',');return[+q[0],+q[1]]}):k.p;
  if(TX){var o=asal(el,k.a||0);return{w:k.w*o.f,P:a.map(function(q){return[o.x+q[0]*o.f,o.y+q[1]*o.f]})}}
  var u=el.offsetWidth/1000;return{w:k.w*u,P:a.map(function(q){return[q[0]*u,q[1]*u]})}}
 function pts(a){return a.map(function(q){return (Math.round(q[0]*10)/10)+','+(Math.round(q[1]*10)/10)}).join(' ')}
 function svgOf(el,make){var s=el.querySelector(':scope>svg.pnw');if(!s&&make){s=document.createElementNS(NS,'svg');s.setAttribute('class','pnw');s.setAttribute('aria-hidden','true');s.setAttribute('preserveAspectRatio','none');el.appendChild(s)}
  if(s)s.setAttribute('viewBox','0 0 '+(el.offsetWidth||1)+' '+(el.offsetHeight||1));return s}
 function garis(g,col){var l=document.createElementNS(NS,'polyline');l.setAttribute('points',pts(g.P));l.setAttribute('stroke',col);l.setAttribute('stroke-width',Math.max(0.6,g.w).toFixed(2));return l}
 var RO=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){var el=e.target.closest?e.target.closest(c.sel):null;if(el){var i=c.idx(el);if(i)draw(i)}})}):null;
 function amati(el){if(!RO)return;if(el.__pnro!==1){el.__pnro=1;RO.observe(el)}if(TX){var t=el.querySelector('.ttx');if(t&&t.__pnro!==1){t.__pnro=1;RO.observe(t)}}}
 function draw(i){var el=c.pageEl(i);if(!el||el.classList.contains('cv')||!el.isConnected)return;var L=P.data.p[i]||[],s=svgOf(el,L.length>0);if(!s)return;
  while(s.firstChild)s.removeChild(s.firstChild);L.forEach(function(k){s.appendChild(garis(dek(el,k),k.c))});if(L.length)amati(el)}
 st.pnDraw=function(){for(var k in P.data.p)draw(+k)};
 st.pnApply=function(el,i){if(P.data.p[i]&&P.data.p[i].length){draw(i);amati(el)}};
 function pageOf(t){var el=t&&t.closest?t.closest(c.sel):null;if(!el||el.classList.contains('cv')||!rd.contains(el))return null;var i=c.idx(el);return i?{el:el,i:i}:null}
 function d2(p,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L:0;t=t<0?0:t>1?1:t;var x=a[0]+t*dx-p[0],y=a[1]+t*dy-p[1];return x*x+y*y}
 function hapusDi(g,x,y){var q=lokal(g.el,x,y),L=P.data.p[g.i]||[];
  for(var k=L.length-1;k>=0;k--){var G=dek(g.el,L[k]),a=G.P,tol=G.w/2+12;
   for(var j=0;j<a.length;j++){if(d2(q,a[j],a[j+1]||a[j])<=tol*tol){var s=L.splice(k,1)[0];P.undo.push({t:'del',i:g.i,s:s,k:k});draw(g.i);save();sync();return}}}}
 function onDown(e){if(!P.on||P.mode==='hand')return;if(e.pointerType==='mouse'&&e.button!==0)return;
  P.ptr[e.pointerId]=1;if(Object.keys(P.ptr).length>1){batal();return}
  var g=pageOf(e.target)||pageOf(document.elementFromPoint(e.clientX,e.clientY));if(!g)return;e.preventDefault();e.stopImmediatePropagation();
  if(P.mode==='erase'){P.act={er:1,g:g,id:e.pointerId};hapusDi(g,e.clientX,e.clientY);try{rs.setPointerCapture(e.pointerId)}catch(_){}return}
  var q=lokal(g.el,e.clientX,e.clientY),wpx=PNS[P.s].w*(g.el.offsetWidth/(g.el.getBoundingClientRect().width||1));
  var a=0;if(TX){var L=jangkar(g.el),bd=1e9;L.forEach(function(n,j){var b=box(n,g.el),d=q[1]<b.t?b.t-q[1]:q[1]>b.b?q[1]-b.b:0;if(d<bd){bd=d;a=j}})}
  var s=svgOf(g.el,true),l=garis({w:wpx,P:[q]},P.c);s.appendChild(l);
  P.act={g:g,id:e.pointerId,a:a,wpx:wpx,P:[q],l:l};try{rs.setPointerCapture(e.pointerId)}catch(_){}}
 function onMove(e){var a=P.act;if(!a||e.pointerId!==a.id)return;e.preventDefault();e.stopImmediatePropagation();
  if(a.er){var g=pageOf(document.elementFromPoint(e.clientX,e.clientY))||a.g;hapusDi(g,e.clientX,e.clientY);return}
  var ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];if(!ev.length)ev=[e];
  ev.forEach(function(x){var q=lokal(a.g.el,x.clientX,x.clientY),L=a.P[a.P.length-1],dx=q[0]-L[0],dy=q[1]-L[1];if(dx*dx+dy*dy>=1.5)a.P.push(q)});
  a.l.setAttribute('points',pts(a.P))}
 function onUp(e){delete P.ptr[e.pointerId];var a=P.act;if(!a||e.pointerId!==a.id)return;P.act=null;if(a.er)return;
  if(e.type==='pointercancel'){a.l.remove();return}
  if(a.P.length===1)a.P.push([a.P[0][0]+0.5,a.P[0][1]]);   /* ketukan = titik */
  var el=a.g.el,k;
  if(TX){var o=asal(el,a.a);k={c:P.c,a:a.a,w:Math.round(a.wpx/o.f*10)/10,p:a.P.map(function(q){return Math.round((q[0]-o.x)/o.f)+','+Math.round((q[1]-o.y)/o.f)}).join(' ')}}
  else{var u=1000/(el.offsetWidth||1);k={c:P.c,w:Math.round(a.wpx*u*10)/10,p:a.P.map(function(q){return Math.round(q[0]*u)+','+Math.round(q[1]*u)}).join(' ')}}
  (P.data.p[a.g.i]=P.data.p[a.g.i]||[]).push(k);P.undo.push({t:'add',i:a.g.i,s:k});draw(a.g.i);save();sync()}
 function batal(){var a=P.act;P.act=null;if(a&&a.l)a.l.remove()}
 rs.addEventListener('pointerdown',onDown,true);rs.addEventListener('pointermove',onMove,true);rs.addEventListener('pointerup',onUp,true);rs.addEventListener('pointercancel',onUp,true);
 rs.addEventListener('touchmove',function(e){if(P.on&&P.mode!=='hand'&&P.act)e.preventDefault()},{passive:false,capture:true});
 function urung(){var u=P.undo.pop();if(!u)return;var L=(P.data.p[u.i]=P.data.p[u.i]||[]);if(u.t==='add'){var k=L.lastIndexOf(u.s);if(k>-1)L.splice(k,1)}else L.splice(Math.min(u.k,L.length),0,u.s);draw(u.i);save()}
 function sync(){rd.classList.toggle('pnon',P.on);rd.classList.toggle('hlon',P.on);rd.classList.toggle('hldraw',P.on&&P.mode!=='hand');
  if(!tb)return;[].forEach.call(tb.querySelectorAll('[data-m]'),function(b){b.classList.toggle('on',b.dataset.m===P.mode)});
  [].forEach.call(tb.querySelectorAll('[data-c]'),function(b){b.classList.toggle('on',b.dataset.c===P.c)});
  [].forEach.call(tb.querySelectorAll('[data-s]'),function(b){b.classList.toggle('on',+b.dataset.s===P.s)});
  var u=tb.querySelector('[data-u]');if(u)u.disabled=!P.undo.length}
 function buka(){if(P.on&&tb&&tb.isConnected){sync();return}
  if(st.hl&&st.hl.pen&&st.hlTutup)st.hlTutup();   /* stabilo dan pena tidak aktif bersamaan */
  if(tb){try{tb.remove()}catch(_){}tb=null}
  P.on=true;P.mode='pen';
  tb=document.createElement('div');tb.className='hltb pntb';tb.id='pntb';
  tb.innerHTML='<div class="hlc">'+PNC.map(function(x){return '<button type="button" class="hld" data-c="'+x+'" style="background:'+x+'" aria-label="Warna pena"></button>'}).join('')+'</div>'+
   '<div class="pnsz">'+PNS.map(function(z,j){return '<button type="button" data-s="'+j+'" aria-label="Ukuran '+z.n+'"><i style="width:'+(z.w*2+4)+'px;height:'+(z.w*2+4)+'px"></i><span>'+z.n+'</span></button>'}).join('')+'</div>'+
   '<div class="hlm"><button type="button" data-m="hand" aria-label="Geser halaman">'+c.ic('hand',20)+'<span>Geser</span></button><button type="button" data-m="pen" aria-label="Pena">'+c.ic('pen-line',20)+'<span>Pena</span></button><button type="button" data-m="erase" aria-label="Hapus coretan">'+c.ic('eraser',20)+'<span>Hapus</span></button><button type="button" data-u="1" aria-label="Urungkan">'+c.ic('undo-2',20)+'<span>Urung</span></button><button type="button" class="ok" data-x="1" aria-label="Selesai">'+c.ic('check',20,2.6)+'<span>Selesai</span></button></div>';
  rd.appendChild(tb);
  tb.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
   if(b.dataset.c){P.c=b.dataset.c;P.mode='pen';try{localStorage.setItem('mt_pnc',P.c)}catch(_){}}
   else if(b.dataset.s){P.s=+b.dataset.s;P.mode='pen';try{localStorage.setItem('mt_pns',String(P.s))}catch(_){}}
   else if(b.dataset.m){P.mode=b.dataset.m;batal()}
   else if(b.dataset.u){urung();sync();return}
   else if(b.dataset.x){tutup();return}
   sync()});
  sync();
  if(!c.hint){c.hint=1;c.toast('Pena aktif. Tulis atau coret dengan satu jari. Ketuk Geser untuk menggulir halaman.')}}
 function tutup(){batal();P.on=false;P.ptr={};sync();rd.classList.remove('hlon','hldraw');if(tb){try{tb.remove()}catch(_){}tb=null}}
 st.pnTutup=tutup;
 var fab=document.createElement('button');fab.type='button';fab.className='pnfab';fab.id='pnfab';fab.setAttribute('aria-label','Pena');fab.innerHTML=c.ic('pen-line',21);fab.onclick=buka;rd.appendChild(fab);
 /* stabilo dibuka saat pena aktif: tutup pena lebih dulu */
 rd.addEventListener('click',function(e){if(P.on&&e.target.closest&&e.target.closest('#hlfab,#rhl'))tutup()},true);
 st.pnDraw()}
/*PN-END*/

/* ===== Penanda halaman: label samar di pojok tiap lembar (ketuk = tandai/hapus), daftar di Menu baca. Tersimpan di perangkat per kitab. ===== */
var BMSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v18l-8-5-8 5z"/></svg>';
function bmLoad(k){try{var o=JSON.parse(localStorage.getItem(k)||'null');return o&&o.b?o:{b:{}}}catch(e){return{b:{}}}}
function bmPasang(c){var st=c.st,key=c.key,D=bmLoad(key);if(c.judul)D.j=c.judul;
 function simpan(){try{if(Object.keys(D.b).length){D.u=Date.now();localStorage.setItem(key,JSON.stringify(D))}else localStorage.removeItem(key)}catch(e){c.toast('Penyimpanan perangkat penuh, penanda tidak tersimpan')}}
 function ada(i){return !!D.b[c.nOf(i)]}
 function ganti(i){var n=c.nOf(i);if(D.b[n]){delete D.b[n];simpan();c.toast('Penanda halaman '+i+' dihapus');return false}
  D.b[n]={t:Date.now(),s:c.snip?c.snip(i):''};simpan();c.toast('Halaman '+i+' ditandai');return true}
 function gambar(el,i){if(!el||el.classList.contains('cv'))return;var o=el.querySelector('.bmr');
  if(!o){o=document.createElement('button');o.type='button';o.className='bmr';o.setAttribute('aria-label','Penanda halaman');o.innerHTML=BMSVG;
   o.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();var ii=+o.dataset.i;ganti(ii);o.classList.toggle('on',ada(ii))});el.appendChild(o)}
  o.dataset.i=i;o.classList.toggle('on',ada(i))}
 function segarkan(){try{c.semua().forEach(function(x){gambar(x[0],x[1])})}catch(e){}}
 function daftar(){return Object.keys(D.b).map(Number).sort(function(a,b){return a-b}).map(function(n){return{n:n,i:c.iOf(n),s:D.b[n].s||''}})}
 st.bm={ada:ada,ganti:function(i){var r=ganti(i);segarkan();return r},daftar:daftar,pergi:function(n){c.pergi(c.iOf(n))},hapus:function(n){delete D.b[n];simpan();segarkan()}};
 st.bmApply=gambar}
function bmLista(st){var B=st&&st.bm;if(!B)return;var o=document.createElement('div');o.className='ov';
 function isi(){var L=B.daftar(),cur=st.cur||1,on=B.ada(cur);
  o.innerHTML='<div class="dlg sheet bmd"><b>Penanda halaman</b><button type="button" class="btn bmc" id="bmc">'+ic('bookmark',18)+(on?'Hapus penanda halaman '+cur:'Tandai halaman '+cur+' ini')+'</button><div class="bml">'+(L.length?L.map(function(x){return '<div class="bmrow"><button type="button" class="bmgo" data-n="'+x.n+'"><i>'+ic('bookmark',16)+'</i><span><b>Halaman '+x.i+'</b>'+(x.s?'<small dir="rtl" lang="ar">'+esc(x.s)+'</small>':'')+'</span></button><button type="button" class="bmx" data-x="'+x.n+'" aria-label="Hapus penanda">'+ic('x',18)+'</button></div>'}).join(''):'<p class="bme">Belum ada penanda. Ketuk label kecil di pojok halaman, atau tombol di atas, untuk menandai.</p>')+'</div><div class="dr" style="margin-top:12px"><button class="btn" id="bmt">Tutup</button></div></div>';
  o.querySelector('#bmc').onclick=function(){B.ganti(cur);isi()};o.querySelector('#bmt').onclick=function(){o.remove()};
  o.querySelectorAll('[data-n]').forEach(function(x){x.onclick=function(){o.remove();B.pergi(+x.dataset.n)}});
  o.querySelectorAll('[data-x]').forEach(function(x){x.onclick=function(){B.hapus(+x.dataset.x);isi()}})}
 isi();o.onclick=function(e){if(e.target===o)o.remove()};document.body.appendChild(o)}
var RD=null;
function rdFlush(fin){if(!RD||!RD.b)return;var now=Date.now();if(RD.t0){RD.acc+=now-RD.t0;RD.t0=fin?0:now}var m=Math.round(RD.acc/6000)/10;if(m>=0.3){logAct('read_time',RD.b.id,{minutes:m});RD.acc=0}}
document.addEventListener('visibilitychange',function(){if(!RD)return;if(document.hidden)rdFlush(true);else RD.t0=Date.now()});
function rdCleanup(){if(RD){rdFlush(true);RD.dead=true;try{RD.obs&&RD.obs.disconnect()}catch(e){}try{RD.doc&&RD.doc.destroy()}catch(e){}RD=null}document.documentElement.classList.remove('rd-open')}
async function vBaca(id,v,t,p0){var d=await load();var b=bookBy(id);t=t||'arab';if(b&&b.ganti&&t!=='makna'){location.replace('#/teks/'+encodeURIComponent(b.txt.slug));return}var src=b?pdfFor(b,v,t):'';if(!b||!src){location.hash='#/kitab/'+encodeURIComponent(id);return}
 if(!boleh(b)){await akses(true);if(!boleh(b)){if(!S){gate('Masuk atau buat akun gratis dulu untuk membuka kitab ini.');return}layarKunci(b);return}}
 if(t==='makna'&&!bolehMakna(b)){await akses(true);if(!bolehMakna(b)){if(!S){gate('Masuk atau buat akun gratis dulu untuk membuka edisi makna.');return}layarKunciMakna(b,v);return}}
 if(!S){var gkT=PGEN;if(!(await tamuPilih(b)))return;if(gkT!==PGEN)return}
 setTab(null);pushRecent(b.id);logAct('read',b.id);mtLihat(b);
 var other=t==='makna'?'arab':'makna',osrc=pdfFor(b,v,other);var lab=(t==='makna'?medLabel(b):'Edisi Arab')+(v?' · Jilid '+v:'');
 var back='#/kitab/'+encodeURIComponent(b.id)+(t==='makna'?'?t=makna':'');
 var night=localStorage.getItem('mt_night')==='1';
 var vrail=false;if(b.vols.length>1){var uu={};b.vols.forEach(function(vv){var x=pdfFor(b,vv.number,t);if(x)uu[x]=1});vrail=Object.keys(uu).length>1}
 app.style.padding='0';document.documentElement.classList.add('rd-open');
 app.innerHTML='<div class="rd'+(night?' night':'')+(vrail?' hasv':'')+'" id="rd"><div class="rtop" id="rtop"><a class="ib" href="'+back+'" aria-label="Tutup pembaca">'+ic('arrow-left',20,2.4)+'</a><div class="rt"><b>'+esc(b.title)+'</b><small>'+esc(lab)+'</small></div><button class="ib" id="rhl" aria-label="Stabilo">'+ic('highlighter',19)+'</button><button class="ib" id="rnight" aria-label="Mode malam">'+ic('moon',19)+'</button><button class="ib" id="rzo" aria-label="Perkecil">'+ic('minus',19)+'</button><button class="ib" id="rzi" aria-label="Perbesar">'+ic('plus',19)+'</button><button class="ib" id="rmore" aria-label="Menu">'+ic('menu',19)+'</button></div>'+
 '<div class="rscroll" id="rs"><div class="rpages" id="rpg"></div></div>'+(vrail?'<div class="rvol" id="rvol"><span class="rl">JILID</span>'+b.vols.map(function(vv,i){var n=vv.number||i+1,has=pdfFor(b,n,t);return '<a class="'+(String(n)===String(v)?'on':'')+(has?'':' off')+'" href="#/baca/'+encodeURIComponent(b.id)+'?v='+encodeURIComponent(n)+'&t='+t+'">'+n+'</a>'}).join('')+'</div>':'')+'<div class="rscrub" id="rsc"><b id="rsbub"></b><i id="rsth"></i></div><button class="rpill" id="rpill">1</button><div class="rbar"><i id="rbar"></i></div>'+
 '<div class="rload" id="rld"><div class="bkl"><i></i><i></i><i></i><i></i></div><b>Membuka kitab</b><small id="rlt">Menyiapkan penampil…</small><div class="lbarx"><i id="rlb"></i></div></div></div>';
 var rd=$('#rd'),rs=$('#rs'),rpg=$('#rpg'),rtop=$('#rtop'),rv=$('#rvol'),pill=$('#rpill'),rbar=$('#rbar'),rlt=$('#rlt'),rlb=$('#rlb');
 var st={b:b,acc:0,t0:Date.now(),dead:false,zoom:1,doc:null,n:0,ratio:1.41,pw:300,cur:1,obs:null,rendered:{}};RD=st;
 function fail(msg){if(st.dead)return;rd.querySelector('#rld').innerHTML='<div class="rfail"><span class="ico">'+ic('info',30)+'</span><b>PDF belum bisa ditampilkan di sini</b><p>'+esc(msg||'Silakan buka atau unduh PDF-nya.')+'</p><a class="btn w" href="'+esc(src)+'" target="_blank" rel="noopener">'+ic('book-open',20)+'Buka PDF di tab baru</a><button class="btn g w" id="fdl" style="margin-top:10px">'+ic('download',19)+'Unduh PDF</button><a class="btn g w" style="margin-top:10px" href="'+back+'">Kembali</a></div>';var f=$('#fdl');if(f)f.onclick=function(){dl(b,src)}}
 function bars(h){rtop.classList.toggle('hide',!!h);if(rv)rv.classList.toggle('hide',!!h)}
 if(rv){var ac=rv.querySelector('a.on');if(ac)setTimeout(function(){rv.scrollLeft=Math.max(0,ac.offsetLeft-rv.clientWidth/2+ac.offsetWidth/2)},50)}
 $('#rnight').onclick=function(){night=!night;rd.classList.toggle('night',night);localStorage.setItem('mt_night',night?'1':'0')};
 $('#rmore').onclick=function(){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg"><b>'+esc(b.title)+'</b><p>'+esc(lab)+(st.n?' · '+st.n+' halaman':'')+'</p><div class="menu" style="margin-top:0"><button class="mi" id="mbk"><i>'+ic('bookmark',22)+'</i><b>Penanda halaman'+(st.bm&&st.bm.daftar().length?' ('+st.bm.daftar().length+')':'')+'</b></button><button class="mi" id="mgo"><i>'+ic('search',22)+'</i><b>Pergi ke halaman…</b></button>'+(osrc?'<a class="mi" href="#/baca/'+encodeURIComponent(b.id)+'?'+(v?'v='+encodeURIComponent(v)+'&':'')+'t='+other+'"><i>'+ic('book-copy',22)+'</i><b>'+(other==='makna'?'Lihat '+medLabel(b).toLowerCase()+(bolehMakna(b)?'':' (Pro)'):'Lihat edisi Arab')+'</b></a>':'')+'<button class="mi" id="mdl"><i>'+ic('download',22)+'</i><b>Unduh PDF</b></button><a class="mi" href="'+esc(src)+'" target="_blank" rel="noopener"><i>'+ic('file-text',22)+'</i><b>Buka di tab baru</b></a></div><div class="dr" style="margin-top:12px"><button class="btn g" id="mx">Tutup</button></div></div>';document.body.appendChild(o);o.onclick=function(e){if(e.target===o)o.remove()};$('#mx',o).onclick=function(){o.remove()};$('#mdl',o).onclick=function(){o.remove();dl(b,src)};$('#mgo',o).onclick=function(){o.remove();goto_()};$('#mbk',o).onclick=function(){o.remove();bmLista(st)};var ol=o.querySelector('a.mi');if(ol)ol.onclick=function(){o.remove()}};
 pill.onclick=goto_;
 function goto_(){if(!st.n)return;var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg"><b>Pergi ke halaman</b><p>Masukkan nomor 1 sampai '+st.n+'.</p><input class="in" id="gp" type="number" min="1" max="'+st.n+'" inputmode="numeric" placeholder="'+st.cur+'"><div class="dr" style="margin-top:14px"><button class="btn g" id="gx">Batal</button><button class="btn" id="gg">Buka</button></div></div>';document.body.appendChild(o);var inp=$('#gp',o);setTimeout(function(){inp.focus()},50);$('#gx',o).onclick=function(){o.remove()};function go(){var n=parseInt(inp.value,10);if(n>=1&&n<=st.n){o.remove();scrollToPage(n)}else toast('Nomor halaman tidak valid')}$('#gg',o).onclick=go;inp.onkeydown=function(e){if(e.key==='Enter')go()}}
 function pageEl(i){return rpg.children[i-1]}
 function scrollToPage(n){var el=pageEl(n);if(el)rs.scrollTop=el.offsetTop-52}
 function layout(){var cw=rs.clientWidth;st.pw=Math.round((cw-16)*st.zoom);rpg.style.setProperty('--pw',st.pw+'px');rpg.style.setProperty('--ar',String(st.ratio));rs.style.overflowX=st.zoom>1.01?'auto':'hidden';rs.style.touchAction=st.zoom>1.01?'pan-x pan-y':'pan-y';rpg.style.minWidth=Math.max(cw,st.pw+16)+'px'}
 function curPage(){var top=rs.scrollTop+rs.clientHeight*0.35,lo=1,hi=st.n;while(lo<hi){var mid=(lo+hi+1)>>1;if(pageEl(mid).offsetTop<=top)lo=mid;else hi=mid-1}return lo}
 var GC=gulirCepat($('#rsc'),$('#rsth'),$('#rsbub'),rs,{halaman:function(){return st.n?curPage():1},jumlah:function(){return st.n||1},mulai:function(){bars(1)},pindah:function(){},usai:function(){}});
 function thumbPos(){GC.posisi()}
 function showSc(){GC.muncul()}
 var tick=false,saveT=null,lastY=0;
 rs.addEventListener('scroll',function(){var y=rs.scrollTop;thumbPos();showSc();if(y>lastY+8&&y>80)bars(1);else if(y<lastY-8)bars(0);lastY=y;if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;if(st.dead||!st.n)return;var c=curPage();if(c!==st.cur){st.cur=c;pill.textContent=c+' / '+st.n;rbar.style.width=(c/st.n*100)+'%';pump();clearTimeout(st.tt);st.tt=setTimeout(trim,500)}clearTimeout(saveT);saveT=setTimeout(function(){saveLast(b,v,t,st.cur,st.n)},700)})},{passive:true});
 async function renderPage(i){if(st.dead||st.rendered[i])return;st.rendered[i]=1;var el=pageEl(i);try{var pg=await st.doc.getPage(i);if(st.dead||!st.rendered[i])return;var base=pg.getViewport({scale:1}),dpr=Math.min(window.devicePixelRatio||1,2),sc=(st.pw/base.width)*dpr,ar=base.width*base.height*sc*sc;if(ar>PDFMAXPX)sc*=Math.sqrt(PDFMAXPX/ar);var vp=pg.getViewport({scale:sc});var cv=document.createElement('canvas');cv.width=Math.floor(vp.width);cv.height=Math.floor(vp.height);var ctx=cv.getContext('2d');await pg.render({canvasContext:ctx,viewport:vp}).promise;if(st.dead||!st.rendered[i])return;var old=el.querySelector('canvas');if(old)old.remove();el.appendChild(cv);el.classList.add('ok');try{pg.cleanup()}catch(_){}}catch(e){if(!st.dead)delete st.rendered[i]}}
 function unrender(i){delete st.rendered[i];var el=pageEl(i),c=el&&el.querySelector('canvas');if(c){c.width=1;c.height=1;c.remove()}if(el)el.classList.remove('ok')}
 function bgN(){return st.zoom>1.3?2:(IOSP?7:14)}
 function bgB(){return st.zoom>1.3?1:3}
 function want(){var c=st.cur,a=[],k;for(k=0;k<=bgN();k++)a.push(c+k);for(k=1;k<=bgB();k++)a.push(c-k);return a.filter(function(i){return i>=1&&i<=st.n&&!st.rendered[i]})}
 async function pump(){if(st.pumping||st.dead||!st.n)return;st.pumping=true;try{var w=want();for(var j=0;j<w.length&&!st.dead;j++){if(w[j]<st.cur-bgB()||w[j]>st.cur+bgN())continue;await renderPage(w[j]);await new Promise(function(r){setTimeout(r,80)})}}finally{st.pumping=false}}
 function trim(){if(st.dead)return;Object.keys(st.rendered).forEach(function(k){k=+k;if(st.rendered[k]&&(k<st.cur-bgB()-1||k>st.cur+bgN()+2))unrender(k)})}
 function rerenderVisible(){var ks=Object.keys(st.rendered);ks.forEach(function(k){delete st.rendered[k];var el=pageEl(+k);if(el)el.classList.remove('ok');if(Math.abs(+k-st.cur)>(st.zoom>1.3?1:4)){unrender(+k);return}st.rendered[k]=0;renderPage(+k)});setTimeout(pump,300)}
 function jangkarPdf(x,y){var X=rs.scrollLeft+x,Y=rs.scrollTop+y,L=rpg.children,el=pageEl(st.cur)||L[0];if(!el)return null;var i=Array.prototype.indexOf.call(L,el);while(i>0&&L[i].offsetTop>Y)i--;while(i<L.length-1&&L[i+1].offsetTop<=Y)i++;el=L[i];return{i:i,fx:(X-el.offsetLeft)/(el.offsetWidth||1),fy:(Y-el.offsetTop)/(el.offsetHeight||1)}}
 function taruhPdf(j,x,y){var el=j&&rpg.children[j.i];if(!el)return;rs.scrollTop=el.offsetTop+j.fy*el.offsetHeight-y;rs.scrollLeft=Math.max(0,el.offsetLeft+j.fx*el.offsetWidth-x)}
 function setZoom(z,j,x,y){z=Math.max(1,Math.min(3.5,z));if(Math.abs(z-st.zoom)<0.01)return;if(x==null){x=rs.clientWidth/2;y=rs.clientHeight/2;j=jangkarPdf(x,y)}st.zoom=z;layout();taruhPdf(j,x,y);clearTimeout(st.zt);st.zt=setTimeout(rerenderVisible,220)}
 $('#rzi').onclick=function(){setZoom(st.zoom+0.25)};$('#rzo').onclick=function(){setZoom(st.zoom-0.25)};
 hlPasang({st:st,rd:rd,rs:rs,pageEl:pageEl,key:hlKey(b,v,t),toast:toast,ic:ic,btn:$('#rhl')});
 bmPasang({st:st,key:hlKey(b,v,t).replace('mt_hl|','mt_bm|'),judul:b.title,toast:toast,nOf:function(i){return i},iOf:function(n){return n},pergi:function(i){scrollToPage(i)},semua:function(){return [].map.call(rpg.children,function(el,k){return [el,k+1]})}});
 penPasang({st:st,rd:rd,rs:rs,pageEl:pageEl,sel:'.rp',idx:function(el){return Array.prototype.indexOf.call(rpg.children,el)+1},key:hlKey(b,v,t).replace('mt_hl|','mt_pn|'),toast:toast,ic:ic});
 cubitPasang(rs,{maks:3.5,bisu:function(){return (st.hl&&st.hl.pen)||(st.pn&&st.pn.on)},zoom:function(){return st.zoom},jangkar:jangkarPdf,terapkan:setZoom,ketuk:function(){bars(rtop.classList.contains('hide')?0:1)},
  pratinjau:function(p,t){rpg.style.transformOrigin=(p.X-rpg.offsetLeft)+'px '+(p.Y-rpg.offsetTop)+'px';rpg.style.transform=t}});
 var lebar=rs.clientWidth,onResize=function(){if(st.dead){window.removeEventListener('resize',onResize);return}if(Math.abs(rs.clientWidth-lebar)<2)return;lebar=rs.clientWidth;var x=lebar/2,y=rs.clientHeight*0.35,j=jangkarPdf(x,y);layout();taruhPdf(j,x,y);clearTimeout(st.zt);st.zt=setTimeout(rerenderVisible,250)};window.addEventListener('resize',onResize);
 try{var lib=await loadPdfjs();if(st.dead)return;rlt.textContent='Mengunduh…';var sbu=await sbCek(src);if(st.dead)return;var cfg,blk;if(sbu){if(S&&!(await token())){gate();return}cfg={url:sbu.u,auth:false};blk=false}else{cfg=pdfUrlFor(src);blk=await wCek();if(st.dead)return;if(blk&&cfg.url.indexOf(WORKER+'/')===0)cfg.url=lewatSini(cfg.url);else blk=false}var opt={url:cfg.url,disableAutoFetch:true,rangeChunkSize:1048576};if(cfg.auth){var tk=await token();if(!tk){gate();return}opt.httpHeaders=blk?{'X-MT-Token':tk}:{Authorization:'Bearer '+tk}}if(blk){opt=await pdfPotong(lib,cfg.url,opt.httpHeaders);if(st.dead)return}if(sbu){var utuh=null;try{utuh=await pdfSekali(sbu.u,sbu.n,function(pc){if(st.dead)return;rlb.style.width=pc+'%';rlt.textContent='Mengunduh… '+pc+'% (sekali saja, lalu tersimpan di perangkat)'})}catch(e){utuh=null}if(st.dead)return;if(utuh){opt={data:utuh.data};rlb.style.width='100%';rlt.textContent=utuh.dariPerangkat?'Membuka dari perangkat…':'Membuka…'}else{opt=await pdfPotongSb(lib,sbu.u,sbu.n);if(st.dead)return}}
  var task=lib.getDocument(opt);task.onProgress=function(p){if(p.total){var pc=Math.round(p.loaded/p.total*100);rlb.style.width=pc+'%';rlt.textContent='Mengunduh… '+pc+'%'}else{rlt.textContent='Mengunduh… '+Math.round(p.loaded/1024)+' KB'}};
  st.doc=await task.promise;if(st.dead){try{st.doc.destroy()}catch(e){}return}st.n=st.doc.numPages;
  var p1=await st.doc.getPage(1),v1=p1.getViewport({scale:1});st.ratio=v1.height/v1.width;layout();
  var frag=document.createDocumentFragment();for(var i=1;i<=st.n;i++){var pe=document.createElement('div');pe.className='rp';pe.innerHTML='<span class="rn">'+i+'</span>';if(st.bmApply)st.bmApply(pe,i);frag.appendChild(pe)}rpg.appendChild(frag);if(st.hlDraw)st.hlDraw();if(st.pnDraw)st.pnDraw();
  st.obs=new IntersectionObserver(function(es){es.forEach(function(e){var i=Array.prototype.indexOf.call(rpg.children,e.target)+1;if(e.isIntersecting)renderPage(i)})},{root:rs,rootMargin:'120% 0px'});
  for(var j=0;j<rpg.children.length;j++)st.obs.observe(rpg.children[j]);
  var start=parseInt(p0,10)||parseInt(localStorage.getItem(pgKey(b.id,v,t)),10)||1;start=Math.max(1,Math.min(st.n,start));
  st.cur=start;pill.textContent=start+' / '+st.n;rbar.style.width=(start/st.n*100)+'%';scrollToPage(start);saveLast(b,v,t,start,st.n);setTimeout(pump,400);
  var ld=$('#rld');ld.classList.add('off');setTimeout(function(){ld.remove()},500);if(start===1)setTimeout(function(){bars(1)},2500)}
 catch(e){var m=String(e&&e.message||e);fail(/401|Unauthorized|Masuk/i.test(m)?'Sesi masuk habis. Masuk lagi lalu coba kembali.':'Server PDF sedang penuh atau gangguan (batas harian terlampaui). Coba lagi beberapa saat atau besok pagi pukul 08.00 WITA.')}}
/* gulir cepat: gagang HARUS diketuk dulu (berubah biru), baru bisa digeser. Geserannya relatif dari posisi sekarang, jadi tidak pernah loncat saat tersentuh. */
function gulirCepat(sc,th,bub,rs,o){var siap=false,tarik=null,sembunyi=null,lupa=null,ketuk=null;
 function maks(){return Math.max(1,rs.scrollHeight-rs.clientHeight)}
 function jalur(){return Math.max(1,sc.clientHeight-th.offsetHeight)}
 function posisi(){var y=Math.max(0,Math.min(1,rs.scrollTop/maks()))*jalur();th.style.transform='translateY('+y+'px)';bub.style.transform='translateY('+y+'px)';if(siap)bub.textContent=(tarik?'':'Geser · ')+o.halaman()+' / '+o.jumlah()}
 function muncul(){sc.classList.add('on');clearTimeout(sembunyi);if(!siap&&!tarik)sembunyi=setTimeout(function(){sc.classList.remove('on')},1700)}
 function lepas(){siap=false;tarik=null;clearTimeout(lupa);sc.classList.remove('siap','drag');muncul()}
 function nanti(){clearTimeout(lupa);lupa=setTimeout(lepas,3500)}
 function aktif(){siap=true;sc.classList.add('siap','on');clearTimeout(sembunyi);o.mulai();posisi();nanti()}
 th.addEventListener('pointerdown',function(e){if(!siap){ketuk={x:e.clientX,y:e.clientY,t:Date.now()};return}
  e.preventDefault();clearTimeout(lupa);tarik={y:e.clientY,r:rs.scrollTop/maks()};try{th.setPointerCapture(e.pointerId)}catch(_){}sc.classList.add('drag');posisi()});
 th.addEventListener('pointermove',function(e){if(!tarik)return;e.preventDefault();var r=Math.max(0,Math.min(1,tarik.r+(e.clientY-tarik.y)/jalur()));rs.scrollTop=r*maks();o.pindah();posisi()});
 function selesai(e){if(tarik){tarik=null;sc.classList.remove('drag');o.usai();posisi();nanti();return}
  if(ketuk&&e.type==='pointerup'&&Math.abs(e.clientY-ketuk.y)<8&&Math.abs(e.clientX-ketuk.x)<10&&Date.now()-ketuk.t<600)aktif();ketuk=null}
 th.addEventListener('pointerup',selesai);th.addEventListener('pointercancel',selesai);
 th.addEventListener('click',function(e){e.stopPropagation()});
 rs.addEventListener('touchstart',function(){if(siap&&!tarik)lepas()},{passive:true});
 return{posisi:posisi,muncul:muncul,sibuk:function(){return !!tarik}}}
/* cubit untuk zoom: titik di antara dua jari tetap berada di bawah jari sesudah dilepas */
function cubitPasang(rs,o){var p=null,usai=0,tap=0;
 function tengah(t){var r=rs.getBoundingClientRect();return{x:(t[0].clientX+t[1].clientX)/2-r.left,y:(t[0].clientY+t[1].clientY)/2-r.top,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)}}
 rs.addEventListener('touchstart',function(e){if(e.touches.length===2){var m=tengah(e.touches);p={d:Math.max(1,m.d),z:o.zoom(),k:1,x:m.x,y:m.y,x2:m.x,y2:m.y,j:o.jangkar(m.x,m.y),X:rs.scrollLeft+m.x,Y:rs.scrollTop+m.y,beku:false};tap=0}},{passive:true});
 rs.addEventListener('touchmove',function(e){if(!p)return;e.preventDefault();if(p.beku||e.touches.length!==2)return;var m=tengah(e.touches);p.k=Math.max(1/p.z,Math.min(o.maks/p.z,m.d/p.d));p.x2=m.x;p.y2=m.y;o.pratinjau(p,'translate('+(p.x2-p.x)+'px,'+(p.y2-p.y)+'px) scale('+p.k+')')},{passive:false});
 function akhir(e){if(p){p.beku=true;if(e.touches.length)return;var q=p;p=null;usai=Date.now();o.pratinjau(q,'');if(Math.abs(q.k-1)>0.03)o.terapkan(q.z*q.k,q.j,q.x2,q.y2);return}
  if(o.bisu&&o.bisu())return;
  if(e.type!=='touchend'||Date.now()-usai<500||e.changedTouches.length!==1||e.touches.length)return;
  var r=rs.getBoundingClientRect(),x=e.changedTouches[0].clientX-r.left,y=e.changedTouches[0].clientY-r.top,now=Date.now();
  if(now-tap<300){tap=0;o.terapkan(o.zoom()>1.2?1:2.2,o.jangkar(x,y),x,y)}else{tap=now;setTimeout(function(){if(tap&&Date.now()-tap>=290){tap=0;o.ketuk()}},300)}}
 rs.addEventListener('touchend',akhir,{passive:true});rs.addEventListener('touchcancel',akhir,{passive:true})}
function arNum(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function arNorm(t){return String(t||'').replace(/[ً-ْـ]/g,'').replace(/\s+/g,' ').trim()}
function runHead(toc,i){var t='';for(var k=0;k<toc.length;k++){if(toc[k].i<=i)t=toc[k].t;else break}return t}
var TXDIR='teks5',TXC={},TXORD=[],TXV={'m-u55':'20261212i','ocr-nailur-raja':'20261208k','hasyiyah-al-bajuri':'20261208b','ocr-taisir-mushthalah-hadits':'20261208c','ocr-idhahul-mubham':'20261208d','ocr-syarh-ummul-barahin':'20261208d','ocr-rawaiul-bayan':'20261208d','ocr-kanzur-raghibin':'20261208d','g-al-munqidz-min-ad-dhalal':'20261209a','ocr-nuzhatul-muttaqin':'20261209b','ocr-alamul-anam-bulughul-maram':'20261209c','g-al-munqidz-min-ad-dhalal':'20261209d','g-ihya-ulumiddin':'20261209g1','m-u12':'20261209g1','g-fathul-muin-1791128892954':'20261209g1','g-fathul-qarib':'20261213f1','g-riyadhus-shalihin':'20261209g1','g-bulughul-maram':'20261209g1','g-arbain-nawawi':'20261209g1','g-al-hikam':'20261209g1','g-al-munqidz-min-ad-dhalal':'20261209g1','g-ar-risalah-al-qusyairiyyah':'20261209g1','g-ihya-ulumiddin':'20261209g2','m-u12':'20261209g2','g-fathul-muin-1791128892954':'20261209g2','g-fathul-qarib':'20261213f1','g-riyadhus-shalihin':'20261209g2','g-bulughul-maram':'20261209g2','g-arbain-nawawi':'20261209g2','g-al-hikam':'20261209g2','g-al-munqidz-min-ad-dhalal':'20261209g2','g-ar-risalah-al-qusyairiyyah':'20261209g2','ocr-taudhihul-ahkam-bulughul-maram':'20261209t'};
function jsonT(url,ms,kali,hdr){return new Promise(function(res,rej){var ctl=new AbortController(),done=0,tm=setTimeout(function(){ctl.abort()},ms);
 fetch(url,{signal:ctl.signal,headers:hdr||{}}).then(function(r){if(!r.ok){var er=new Error('unduh '+r.status);er.status=r.status;return r.json().then(function(j){er.kunci=j&&j.kunci;er.msg=j&&j.error;throw er},function(){throw er})}return r.json()}).then(function(j){clearTimeout(tm);res(j)}).catch(function(e){clearTimeout(tm);if(kali>1&&!(e.status>=400&&e.status<500))jsonT(url,ms+6000,kali-1,hdr).then(res,rej);else rej(e)})})}
var BHT=0;function bacaHarian(m){if(Date.now()-BHT<60000)return;BHT=Date.now();toast(m||'Batas membaca harian akun Pro sudah tercapai. Lanjutkan besok.')}
function txNet(slug,f,ms,kali){return token().then(function(t){return jsonT('api/baca.php?s='+encodeURIComponent(slug)+'&f='+f+(f==='meta'?'&tv=2':'')+((TXV[slug]||/^ocr-/.test(slug))?'&rv='+(TXV[slug]||'')+(/^ocr-/.test(slug)?'g1':''):''),ms,kali,t?{'X-MT-Token':t}:{})})}
/* ---------- unduhan offline: teks kitab disimpan di perangkat (IndexedDB), BUKAN berkas PDF; tampil di pembaca yang sama tanpa internet ---------- */
var OFFL={};try{OFFL=JSON.parse(localStorage.getItem('mt_offl')||'{}')||{}}catch(e){OFFL={}}
function offSimpanL(){try{localStorage.setItem('mt_offl',JSON.stringify(OFFL))}catch(e){}}
var OFFDB=null;
function offDb(){if(OFFDB)return OFFDB;OFFDB=new Promise(function(res,rej){try{var q=indexedDB.open('mt-off',1);q.onupgradeneeded=function(){var d=q.result;if(!d.objectStoreNames.contains('buku'))d.createObjectStore('buku',{keyPath:'slug'});if(!d.objectStoreNames.contains('pot'))d.createObjectStore('pot')};q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)};q.onblocked=function(){rej(new Error('blocked'))}}catch(e){rej(e)}});OFFDB.catch(function(){OFFDB=null});return OFFDB}
function offTx(st,mode,fn){return offDb().then(function(d){return new Promise(function(res,rej){var t=d.transaction(st,mode),r=fn(t.objectStore(st));t.oncomplete=function(){res(r&&r.result)};t.onerror=t.onabort=function(){rej(t.error||new Error('idb'))}})})}
function offGet(st,k){return offTx(st,'readonly',function(s){return s.get(k)})}
function offPut(st,v,k){return offTx(st,'readwrite',function(s){return k===undefined?s.put(v):s.put(v,k)})}
function offSemua(){return offTx('buku','readonly',function(s){return s.getAll()})}
function offKunciAda(slug){return offTx('pot','readonly',function(s){return s.getAllKeys(IDBKeyRange.bound(slug+'/',slug+'/￿'))}).then(function(a){var m={};(a||[]).forEach(function(k){m[k]=1});return m})}
function offHapus(slug){return offDb().then(function(d){return new Promise(function(res,rej){var t=d.transaction(['buku','pot'],'readwrite');t.objectStore('buku').delete(slug);var p=t.objectStore('pot'),c=p.openKeyCursor(IDBKeyRange.bound(slug+'/',slug+'/￿'));c.onsuccess=function(){var k=c.result;if(k){p.delete(k.key);k.continue()}};t.oncomplete=res;t.onerror=t.onabort=function(){rej(t.error||new Error('idb'))}})}).then(function(){delete OFFL[slug];offSimpanL()})}
function offBaca(slug,f){return f==='meta'?offGet('buku',slug).then(function(r){return r&&r.lengkap!==undefined?r.meta:null}):offGet('pot',slug+'/'+f).then(function(r){return r||null})}
/* kitab yang sudah diunduh lengkap dibaca dari perangkat (cepat, tanpa memakai jatah baca harian); versi teks berubah -> jaringan dulu, perangkat sebagai cadangan */
function txAmbil(slug,f,ms,kali){var o=OFFL[slug];if(!o)return txNet(slug,f,ms,kali);
 var segar=(o.v||'')===(TXV[slug]||'');
 if(segar||navigator.onLine===false)return offBaca(slug,f).then(function(r){return r||txNet(slug,f,ms,kali)},function(){return txNet(slug,f,ms,kali)});
 return txNet(slug,f,ms,kali).catch(function(e){if(e&&e.status>=400&&e.status<500)throw e;return offBaca(slug,f).then(function(r){if(r)return r;throw e})})}
/* simpan cangkang aplikasi (halaman, skrip, huruf) supaya aplikasi terbuka tanpa internet */
async function offBekal(){try{if(!window.caches)return;var c=await caches.open('mt-shell-v1'),us={};
 us[new URL('index.html',location.href).href]=1;us[new URL('./',location.href).href]=1;us[new URL('teks5/index.json',location.href).href]=1;us[new URL('whatsnew.json',location.href).href]=0;
 document.querySelectorAll('script[src],link[rel=stylesheet],link[rel=icon],link[rel=manifest],link[rel=apple-touch-icon]').forEach(function(e){var u=e.src||e.href;if(u&&u.indexOf(location.origin)===0)us[u]=1});
 await Promise.all(Object.keys(us).filter(function(u){return us[u]}).map(function(u){return fetch(u,{cache:'reload'}).then(function(r){if(r.ok&&!r.redirected)return c.put(u,r)}).catch(function(){})}));
 var l=document.querySelector('link[href*="fonts.googleapis.com/css2"]');
 if(l){var cr=await fetch(l.href);if(cr.ok){var t=await cr.text();await c.put(l.href,new Response(t,{headers:{'content-type':'text/css; charset=utf-8'}}));
  var re=/\/\*\s*([a-z-]+)\s*\*\/\s*@font-face\s*\{[^}]*?url\((https:[^)]+)\)/g,m,fu=[];while((m=re.exec(t)))if(/^(arabic|latin|latin-ext)$/.test(m[1]))fu.push(m[2]);
  await Promise.all(fu.map(function(u){return caches.match(u).then(function(h){if(h)return;return fetch(u).then(function(r){if(r.ok)return c.put(u,r)})}).catch(function(){})}))}}
 }catch(e){}}
var OFFJ={},OFFBAL=0;
/* unduh semua potongan teks sebuah kitab. Memakai jalur baca biasa (hak akses & batas harian Pro tetap berlaku); bisa dilanjutkan bila terhenti. */
function offUnduh(b,au,cb){var slug=b.txt.slug;if(OFFJ[slug])return OFFJ[slug].pr;
 var J={batal:false,n:0,tot:0,gagal:null};
 J.pr=(async function(){
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(e){}
  var meta=await txNet(slug,'meta',20000,3),tot=meta.chunks||Math.ceil(meta.n/meta.ch),v=TXV[slug]||'';J.tot=tot;
  var rec=null;try{rec=await offGet('buku',slug)}catch(e){}
  if(rec&&(rec.v||'')!==v){await offHapus(slug);rec=null}
  var ada=await offKunciAda(slug),bytes=(rec&&rec.bytes)||0,rb=Object.assign({},b);delete rb.raw;
  J.n=Object.keys(ada).length;if(cb)cb(J);
  function catat(lengkap){return offPut('buku',{slug:slug,b:rb,au:au||'',meta:meta,v:v,tot:tot,lengkap:lengkap,bytes:bytes,t:Date.now()})}
  await catat(false);
  var idx=[];for(var c=0;c<tot;c++)if(!ada[slug+'/'+c])idx.push(c);
  var ulang=0;
  async function kerja(){while(idx.length&&!J.batal&&!J.gagal){var c=idx.shift();
   try{var j=await txNet(slug,c,25000,3);await offPut('pot',j,slug+'/'+c);bytes+=JSON.stringify(j).length;J.n++;if(cb)cb(J)}
   catch(e){if(e&&e.status===429&&!e.kunci&&ulang++<12){idx.unshift(c);await tungguMs(6000);continue}J.gagal=e||new Error('gagal')}}}
  await Promise.all([kerja(),kerja(),kerja()]);
  var lengkap=J.n>=tot&&!J.gagal;
  try{await catat(lengkap)}catch(e){J.gagal=J.gagal||e}
  if(lengkap){OFFL[slug]={v:v,n:tot,b:bytes};offSimpanL();offBekal()}
  return {ok:lengkap,batal:J.batal,gagal:J.gagal}})().then(function(r){delete OFFJ[slug];return r},function(e){delete OFFJ[slug];return {ok:false,gagal:e}});
 OFFJ[slug]=J;return J.pr}
function offPesan(e){var s=e&&e.status,k=e&&e.kunci;if(k==='harian')return 'Batas membaca harian akun Pro tercapai. Unduhan tersimpan sebagian; lanjutkan besok.';if(s===402)return 'Kitab ini khusus akun Pro.';if(s===401)return 'Sesi masuk habis. Masuk lagi, lalu ulangi.';if(e&&(e.name==='QuotaExceededError'||/quota/i.test(e.message||'')))return 'Ruang penyimpanan perangkat penuh.';return 'Unduhan terhenti (sambungan internet). Ketuk Lanjutkan untuk meneruskan.'}
function offMB(n){return n?(n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1).replace('.',',')+' MB'):''}
/* kartu "Baca tanpa internet" di halaman detail kitab */
async function offKartu(b,au){if(!b.txt||!boleh(b)||!window.indexedDB)return;var slug=b.txt.slug,host=document.querySelector('.acts');if(!host||document.getElementById('offk'))return;
 var el=document.createElement('div');el.className='card offk';el.id='offk';host.after(el);
 var rec=null;try{rec=await offGet('buku',slug)}catch(e){}
 function gambar(msg){var J=OFFJ[slug];
  if(J){var p=J.tot?Math.round(J.n/J.tot*100):0;el.innerHTML='<h3>Baca tanpa internet</h3><p>Mengunduh teks kitab… '+J.n+' dari '+(J.tot||'?')+' bagian</p><div class="offbar"><i style="width:'+p+'%"></i></div><button class="btn g" id="offx">Hentikan</button>';$('#offx').onclick=function(){J.batal=true;this.disabled=true};return}
  if(rec&&rec.lengkap&&OFFL[slug]){el.innerHTML='<h3>Baca tanpa internet</h3><p class="offok">'+ic('check',16,2.6)+'<span>Tersimpan di perangkat'+(rec.bytes?' · '+offMB(rec.bytes):'')+'. Bisa dibaca tanpa internet.</span></p><button class="btn g" id="offh">Hapus dari perangkat</button>';
   $('#offh').onclick=async function(){if(!confirm('Hapus unduhan kitab ini dari perangkat?'))return;await offHapus(slug);rec=null;toast('Unduhan dihapus');gambar()};return}
  var sebagian=rec&&!rec.lengkap&&rec.tot;
  el.innerHTML='<h3>Baca tanpa internet</h3><p>'+(msg||(sebagian?'Unduhan sebelumnya belum selesai. Lanjutkan untuk meneruskan.':'Simpan teks kitab ini di perangkat supaya bisa dibaca tanpa internet. Bukan berkas PDF: langsung tampil di pembaca yang sama.'))+'</p><div class="acts"><button class="btn" id="offu" style="grid-column:1/3">'+ic('download',19)+(sebagian?'Lanjutkan unduhan':'Unduh untuk dibaca offline')+'</button>'+(sebagian?'<button class="btn g" id="offh" style="grid-column:1/3">Hapus unduhan sebagian</button>':'')+'</div>';
  $('#offu').onclick=mulai;var hb=$('#offh');if(hb)hb.onclick=async function(){await offHapus(slug);rec=null;gambar()}}
 async function mulai(){if(navigator.onLine===false){toast('Perlu internet untuk mengunduh.');return}
  var pr=offUnduh(b,au,function(){if(document.getElementById('offk')===el)gambar()});gambar();
  var r=await pr;try{rec=await offGet('buku',slug)}catch(e){}
  if(document.getElementById('offk')!==el){if(r.ok)toast('Kitab tersimpan untuk dibaca offline');return}
  if(r.ok){toast('Kitab tersimpan untuk dibaca offline');gambar()}else if(r.batal)gambar('Unduhan dihentikan. Bisa dilanjutkan kapan saja.');else gambar(offPesan(r.gagal))}
 gambar()}
/* daftar kitab yang diunduh: #/offline (juga jadi layar awal bila perangkat tanpa internet) */
async function vOffline(){setTab('profil');var L=[];try{L=(await offSemua()).filter(function(r){return r.lengkap&&OFFL[r.slug]})}catch(e){}
 L.sort(function(a,b){return b.t-a.t});var tot=0;L.forEach(function(r){tot+=r.bytes||0});
 var on=navigator.onLine!==false;
 app.innerHTML=topbar('#/')+'<h1 style="margin-top:0">Kitab offline</h1><div class="sub" style="color:#566580;font-size:13.5px;line-height:1.6;margin:6px 2px 14px">'+(L.length?L.length+' kitab tersimpan di perangkat'+(tot?' · '+offMB(tot):'')+'. Dibaca tanpa internet; I’rab, terjemah, dan Tanya AI tetap perlu internet.':'Belum ada kitab yang diunduh. Buka halaman sebuah kitab teks, lalu ketuk “Unduh untuk dibaca offline”.')+'</div>'+
  L.map(function(r){var b=r.b;return '<div class="offr"><a class="offc" href="#/teks/'+encodeURIComponent(r.slug)+'">'+cover(b,52)+'</a><div class="offm"><a href="#/teks/'+encodeURIComponent(r.slug)+'"><b>'+esc(b.title)+'</b></a><small>'+esc(r.au||'')+(r.au?' · ':'')+offMB(r.bytes)+'</small></div><a class="btn" href="#/teks/'+encodeURIComponent(r.slug)+'">Baca</a><button class="ib offd" data-s="'+esc(r.slug)+'" aria-label="Hapus">'+ic('trash-2',18)+'</button></div>'}).join('')+
  (on?'':'<div class="sub" style="color:#8a94a8;font-size:12.5px;margin-top:14px">Sedang tanpa internet.</div>')+'<a class="btn g" href="#/" style="margin-top:18px">Buka beranda</a>';
 app.querySelectorAll('.offd').forEach(function(x){x.onclick=async function(){if(!confirm('Hapus unduhan kitab ini dari perangkat?'))return;await offHapus(x.dataset.s);vOffline()}})}
function offTaut(){return Object.keys(OFFL).length?'<br><a class="btn g" href="#/offline" style="margin-top:10px">Buka kitab yang sudah diunduh</a>':''}
function txChunk(slug,c){var k=slug+'/'+c;if(TXC[k])return TXC[k].pr;var o=TXC[k]={data:null};o.pr=txAmbil(slug,c,14000,3).then(function(j){o.data=j;return j}).catch(function(e){delete TXC[k];if(e&&e.kunci==='harian')bacaHarian(e.msg);throw e});TXORD.push(k);while(TXORD.length>24)delete TXC[TXORD.shift()];return o.pr}
function txCached(slug,c){var o=TXC[slug+'/'+c];return o&&o.data}
/* ---------- bentuk kata Arab (harus sama dengan pembuat indeks) ---------- */
var ARDIAC=/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
function arKey(w){w=String(w).replace(ARDIAC,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ء/g,'');
 var P=['وبال','فبال','وال','فال','بال','كال','ولل','ال','لل'];for(var i=0;i<P.length;i++)if(w.indexOf(P[i])===0&&w.length-P[i].length>=2)return w.slice(P[i].length);
 if(w.length>3&&(w[0]==='و'||w[0]==='ف')){w=w.slice(1);if(w.indexOf('ال')===0&&w.length>3)w=w.slice(2)}return w}
var ARWORD=/[ء-يؐ-ًؚ-ٰٟٱ-ۓۖ-ۭ]+/g;
function markAr(text,set){if(!set)return esc(text);text=String(text);var T=[],m;ARWORD.lastIndex=0;while((m=ARWORD.exec(text)))T.push({a:m.index,z:m.index+m[0].length,k:arKey(m[0])});
 var kena=[];T.forEach(function(t,i){if(set[t.k])kena.push(i)});if(!kena.length)return esc(text);
 var G=[],g=[kena[0]];for(var i=1;i<kena.length;i++){if(kena[i]-kena[i-1]<=6)g.push(kena[i]);else{G.push(g);g=[kena[i]]}}G.push(g);
 var tunggal=Object.keys(set).length<2;
 var P=G.map(function(x){var u={};x.forEach(function(i){u[T[i].k]=1});return{a:x[0],z:x[x.length-1],n:Object.keys(u).length}}).filter(function(x){return x.n>=2||tunggal});
 if(!P.length)return esc(text);
 P.sort(function(a,b){return b.n-a.n||(a.z-a.a)-(b.z-b.a)});var top=P[0].n;P=P.filter(function(x){return x.n>=Math.max(tunggal?1:2,top-1)}).slice(0,2).sort(function(a,b){return a.a-b.a});
 var batas=/[\.،؛؟:!\(\)\{\}«»\n]/,out='',last=0;
 P.forEach(function(x){var a=x.a,z=x.z,i;for(i=0;i<4&&a>0&&!batas.test(text.slice(T[a-1].z,T[a].a));i++)a--;for(i=0;i<4&&z<T.length-1&&!batas.test(text.slice(T[z].z,T[z+1].a));i++)z++;
  var mulai=Math.max(T[a].a,last),akhir=T[z].z;if(akhir<=mulai)return;out+=esc(text.slice(last,mulai))+'<mark>'+esc(text.slice(mulai,akhir))+'</mark>';last=akhir});
 return out+esc(text.slice(last))}
function txCover(pg,cx){var m=String(pg.au||'').match(/^(.*?)\s*\((ت[^)]*)\)\s*$/),nm=m?m[1]:pg.au,dt=m?m[2]:'';
 var ti=String(pg.ti||''),parts=ti.split(/\s*=\s*/),main=parts[0],alt=parts[1]||'';var L=main.replace(ARDIAC,'').length,fs=L<=16?3.5:L<=26?3:L<=40?2.45:2;
 var ex=(pg.ex||[]).filter(function(r){return r[0].indexOf('المصدر')!==0}).slice(0,3).map(function(r){return '<div><span>'+esc(r[0])+'</span> '+esc(r[1])+'</div>'}).join('');
 var corner='<path d="M10 66C44 66 66 44 66 10"/><path d="M10 52C37 52 52 37 52 10" stroke-width=".7"/><path d="M18 38C31 38 38 31 38 18"/><circle cx="24" cy="24" r="3.2" fill="url(#cvg)" stroke="none"/>';
 return '<svg class="tcv-fr" viewBox="0 0 300 424" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C9"/><stop offset=".45" stop-color="#E9C873"/><stop offset="1" stop-color="#A8812F"/></linearGradient><pattern id="cvp" width="24" height="34" patternUnits="userSpaceOnUse"><path d="M0 34V14Q0 2 12 2Q24 2 24 14V34" fill="none" stroke="#F6D98A" stroke-width=".5" opacity=".09"/></pattern></defs>'+
  '<rect width="300" height="424" fill="url(#cvp)"/><g fill="none" stroke="url(#cvg)" stroke-width="1.4"><rect x="10" y="10" width="280" height="404" rx="14" stroke-width="2.2"/><rect x="18" y="18" width="264" height="388" rx="9" stroke-width=".8"/><g stroke-width="1">'+corner+'</g><g transform="translate(300 0) scale(-1 1)" stroke-width="1">'+corner+'</g><g transform="translate(0 424) scale(1 -1)" stroke-width="1">'+corner+'</g><g transform="translate(300 424) scale(-1 -1)" stroke-width="1">'+corner+'</g>'+
  '<path d="M44 292V170C44 108 98 84 150 62C202 84 256 108 256 170V292" stroke-width="1.8"/><path d="M52 292V172C52 116 102 93 150 72C198 93 248 116 248 172V292" stroke-width=".7"/><path d="M44 292H256" stroke-width="1.8"/><path d="M150 62V46"/><circle cx="150" cy="42" r="4" fill="url(#cvg)" stroke="none"/></g></svg>'+
  '<div class="tcv"><div class="tcv-bs">﷽</div><div class="tcv-mid"><div class="tcv-t" style="font-size:'+fs+'em">'+esc(main)+'</div>'+(alt?'<div class="tcv-s">'+esc(alt)+'</div>':'')+'</div>'+
  '<div class="tcv-by"><div class="tcv-k"><i></i><span>تأليف</span><i></i></div><div class="tcv-a">'+esc(nm)+'</div>'+(dt?'<div class="tcv-d">'+esc(dt)+'</div>':'')+'</div>'+
  '<div class="tcv-x">'+ex+'</div><div class="tcv-f">مُجَدِّدُ التُّرَاثِ</div></div>'}
/* pembersih teks kitab: sisa penanda sumber (@@ ayat, % pemisah bait, § dll) dibuang; harakat opsional */
var HKRE=/[ً-ٰٟـۖ-ۭ]/g;
function txClean(l){var s=String(l);
 var n=(s.match(/@+/g)||[]).length;if(n){if(n%2===0){var k=0;s=s.replace(/@+/g,function(){return (k++%2===0)?'﴿':'﴾'})}else s=s.replace(/@+/g,'')}
 s=s.replace(/\s*%\s*/g,'\u2003').replace(/[~#|^_*\\§\u200b\u200e\u200f\u2028\u2029]+/g,' ').replace(/ـ+/g,'').replace(/[ \t]{2,}/g,' ').trim();
 if(!RF.hk())s=s.replace(HKRE,'');
 return s}
var BABKW={'كتاب':1,'باب':1,'فصل':1,'فرع':1,'تتمة':1,'خاتمة':1,'مقدمة':1,'مبحث':1,'مطلب':1},BABSTOP={'وهو':1,'أي':1,'قال':1,'وقال':1,'لأن':1,'وهي':1,'فيه':1,'وفيه':1,'هو':1,'هي':1,'إذا':1,'أن':1,'وإن':1,'إن':1,'اعلم':1},KTBNO={'الله':1,'ربنا':1,'الإمام':1,'المصنف':1,'الشارح':1,'المؤلف':1,'العزيز':1,'سيبويه':1};
/* ATURAN KETAT (jangan sampai bab salah): judul hanya dikenali bila (1) cocok dengan daftar isi, atau (2) satu baris pendek tanpa tanda baca yang diawali kata bab,
   atau (3) "فصل في ..." pendek di ujung paragraf. Kalimat panjang yang kebetulan diawali "باب/فصل" tidak pernah dijadikan judul tanpa daftar isi. */
function txKw(l){var w=l.split(/\s+/),f=w[0].replace(HKRE,'').replace(/^[\(\[«"]+/,'').replace(/ٱ/g,'ا');if(!BABKW[f]||w.length<2)return null;var w1=w[1].replace(HKRE,'');
 if(f==='كتاب'&&(w1.indexOf('ال')!==0||KTBNO[w1.replace(/^ال/,'ال')]))return null;
 if(/^(أو|و|ثم|لا|لم|لن|ما|من)$/.test(w1)&&f!=='باب')return null;if(f==='باب'&&/^(أو|و|ثم)$/.test(w1))return null;
 if(f!=='باب'&&f!=='فصل'&&f!=='كتاب'&&w.length>3&&w1!=='في'&&w1.indexOf('ال')!==0)return null;   /* فرع/تتمة/مقدمة... hanya bila "في ..."/"ال..." atau sangat pendek */
 return {f:f,w:w}}
function txBab(l){var k=txKw(l);if(!k)return null;var w=k.w;if(w.length>7||/[،,:;؛.()\[\]«»"﴿﴾؟?!]/.test(l))return null;return [l,'']}
/* daftar isi menentukan bab: baris yang diawali judul daftar isi (untuk lembar itu) dijadikan judul. toc.i = indeks lembar 0-based (sama dengan cx.i) */
function txNz(s){return String(s).replace(HKRE,'').replace(/[^ء-غف-ي0-9a-zA-Z]+/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function txToc(l,list){var nl=txNz(l);for(var k=0;k<list.length;k++){var e=list[k];if(e.u||e.n.length<3)continue;var p=e.n.slice(0,Math.min(e.n.length,36));if(nl.indexOf(p)!==0)continue;
  if(nl.length<=e.n.length+4){e.u=1;return [l,'']}                 /* seluruh baris = judul di daftar isi */
  var kw=txKw(l);if(!kw)continue;                                    /* judul panjang menempel: hanya bila diawali kata bab yang sah (entri daftar isi yang janggal diabaikan) */
  var w=kw.w,c=1;while(c<w.length&&c<5){var x=w[c].replace(HKRE,'');if(BABSTOP[x]||/[\.:؛]$/.test(w[c-1])||(c>=3&&/^و[أيتن]/.test(x)))break;c++}
  if(c<2)continue;e.u=1;return [w.slice(0,c).join(' ').replace(/[:：]\s*$/,''),w.slice(c).join(' ')]}return null}
/* "فصل في ..." menempel di ujung paragraf sebelumnya */
var FSLNO={'في':1,'هذا':1,'هذه':1,'ذلك':1,'من':1,'باب':1,'كتاب':1,'بين':1,'على':1,'كل':1,'أي':1,'ثم':1,'أو':1,'و':1};
function txFasl(l){var w=l.split(/\s+/),n=w.length;if(n<4)return null;for(var k=Math.max(1,n-6);k<n-1;k++){var x=w[k].replace(HKRE,'');if(x!=='فصل')continue;var y=w[k+1].replace(HKRE,''),pv=w[k-1].replace(HKRE,'');
  var hd=w.slice(k).join(' ');if(y==='في'&&!FSLNO[pv]&&n-k<=6&&n-k>=3&&!/[،,:;؛.()\[\]«»"﴿﴾؟?!]/.test(hd))return [hd,'',w.slice(0,k).join(' ')]}return null}
/* ayat & hadis dipisah jadi paragraf sendiri (nama surat kecil di bawah ayat), berlaku untuk semua kitab teks */
var TQ_HD=/(رسول الله|النبي|نبيه|ﷺ|صلى الله|عليه الصلاة|عليه السلام|حديث|الخبر|الأثر)/;
function txBlk(l,hs){
 if(l.indexOf('﴿')<0&&l.indexOf('«')<0)return null;
 var re=/﴿([^﴾﴿]*)﴾|«([^«»]*)»/g,m,last=0,cur='',plain='',out='',blk=0;
 function nw(x){return x.split(/\s+/).filter(Boolean).length}
 function add(x){if(!x)return;plain+=x;cur+=markAr(x,hs)}
 function addH(x,h){plain+=x;cur+=h}
 function flush(){if((plain.match(/[ء-ي]/g)||[]).length>=3)out+='<p>'+cur+'</p>';cur='';plain=''}
 while((m=re.exec(l))){
  var pre=l.slice(last,m.index),rest=l.slice(re.lastIndex);
  if(m[1]!==undefined){
   var body=m[1].trim(),w=nw(body),rm=rest.match(/^\s*[\[\(]([^\]\)\n]{2,45})[\]\)]\s*[.،]?/),isRef=!!(rm&&/[:：]|[٠-٩0-9]/.test(rm[1]));
   if(w>=4||(isRef&&w>=2)){
    add(pre);flush();
    var ref=isRef?rm[1].replace(/^\s*سورة\s+/,'').replace(/\s*[:：]\s*/,': ').replace(/(^|\s)(?:الآية|الاية|آية)\s+/,'$1').trim():'';
    out+='<div class="tq tq-ay"><span class="tq-b">﴿'+markAr(body,hs)+'﴾</span>'+(ref?'<span class="tq-r">'+esc(ref)+'</span>':'')+'</div>';blk=1;
    if(isRef)re.lastIndex+=rm[0].length;last=re.lastIndex;continue}
   add(pre);addH(m[0],'<span class="tq-ai">﴿'+markAr(body,hs)+'﴾</span>');last=re.lastIndex;continue}
  var hb=m[2].trim(),ctx=(plain+pre).slice(-100);
  if(nw(hb)>=6&&TQ_HD.test(ctx)){
   add(pre);flush();
   var rw=rest.match(/^\s*[\(\[]?\s*((?:رواه|أخرجه|رواية|متفق عليه|صححه|حسنه|رواه)[^\n.\)\]]{0,80})[\)\]]?\s*[.،]?/);
   out+='<div class="tq tq-hd"><span class="tq-b">«'+markAr(hb,hs)+'»</span>'+(rw?'<span class="tq-r">'+esc(rw[1].trim())+'</span>':'')+'</div>';blk=1;
   if(rw)re.lastIndex+=rw[0].length;last=re.lastIndex;continue}
  add(pre+m[0]);last=re.lastIndex}
 add(l.slice(last));flush();
 return blk?out:null}
/* PERBAIKAN TATA LETAK (12 Des): (1) catatan kaki yang tercampur di badan dipisah ke blok catatan kaki; (2) sisa "اه"/"اه ش ق" yang jadi paragraf sendiri
   digabung ke paragraf sebelumnya; (3) baris yang terpotong di tengah kalimat (kitab bertanda baca) disambung; (4) spasi sebelum ، ؛ : . dan di dalam kurung dirapikan */
var TX_FN=/^\s*[(\[]\s*([١-٩٠0-9]{1,3})\s*[)\]]\s*\S/,TX_ORPH=/^\s*ا\s?ه(?:ـ)?(?:\s+[ء-ي]{1,6}){0,3}\s*\.?\s*$/,TX_TERM=/(?:[.؟?!؛:»”"\)\]﴾]|(?:^|\s)ا\s?ه(?:\s+[ء-ي]{1,6}){0,3}\.?)\s*$/,TX_NEW=/^\s*(?:§|\(|\[|[وف]?قوله|[وف]?قال\b)/;
function txN(x){var m=String(x).match(/[٠-٩0-9]+/);if(!m)return -1;var t=m[0].replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632});return parseInt(t,10)}
function txPrep(pg){
 var L=String(pg.t||'').split('\n').filter(function(x){return x.trim()&&!/^\s*[٠-٩0-9]{1,4}\s*[-–]?\s*$/.test(x)}),ft=null;
 if(!pg.f){for(var i=0;i<L.length;i++){var m=L[i].match(TX_FN);if(!m)continue;var n=txN(m[1]);
   var pre=L.slice(0,i).join(' '),okn=(n===1)||pre.indexOf('('+m[1]+')')>-1||pre.indexOf('( '+m[1]+' )')>-1||pre.indexOf('['+m[1]+']')>-1;if(!okn)continue;
   var rest=L.slice(i),mk=0,big=0;rest.forEach(function(x){if(TX_FN.test(x))mk++;if(x.length>700)big++});
   if(big===0&&mk*10>=rest.length*4){ft=rest;L=L.slice(0,i);break}}}
 var LC=L.map(txClean),qc=(LC.join(' ').match(/﴿/g)||[]).length,ql=LC.filter(function(x){return x.indexOf('﴿')>-1}).length;
 if(qc>=4&&ql>=L.length*.6){var T=[],cu='';L.forEach(function(l){if(l.charAt(0)==='§'||LYR.test(l)){if(cu)T.push(cu);cu='';T.push(l);return}cu=cu?cu+' '+l.trim():l.trim();if(cu.length>650){T.push(cu);cu=''}});if(cu)T.push(cu);return {l:T,f:ft?ft.join('\n'):null,tf:1}}
 var O=[];L.forEach(function(l){if(O.length&&TX_ORPH.test(l)&&O[O.length-1].charAt(0)!=='§')O[O.length-1]+=' '+l.trim();else O.push(l)});
 var n40=0,e40=0;O.forEach(function(l){if(l.length>=25&&l.charAt(0)!=='§'){n40++;if(TX_TERM.test(l))e40++}});
 var nq=0;O.forEach(function(l){nq+=(txClean(l).match(/﴿/g)||[]).length});
 if(nq<3&&n40>=3&&e40>=n40*.45){var J=[];O.forEach(function(l){var p=J.length?J[J.length-1]:null;
   if(p&&p.charAt(0)!=='§'&&l.charAt(0)!=='§'&&!LYR.test(p)&&!LYR.test(l)&&p.length>=45&&!TX_TERM.test(p)&&!TX_NEW.test(l)&&!/\s(\.{3}|…)\s/.test(p+' '+l)&&!txKw(l.trim()))J[J.length-1]=p.replace(/\s+$/,'')+' '+l.trim();else J.push(l)});O=J}
 return {l:O,f:ft?ft.join('\n'):null}}
/* tafsir bergaya Jalalain: ayat disisipi tafsir -> teks mengalir, ayat berwarna hijau di tempatnya (bukan kotak per potongan ayat) */
function txInl(l,hs){var re=/﴿([^﴾﴿]*)﴾/g,m,last=0,o='';while((m=re.exec(l))){o+=markAr(l.slice(last,m.index),hs)+'<span class="tq-ai">﴿'+markAr(m[1].trim(),hs)+'﴾</span>';last=re.lastIndex}return o+markAr(l.slice(last),hs)}
function txSp(s){return s.replace(/\s+([،؛؟!:])/g,'$1').replace(/\s+\.(?!\.)/g,'.').replace(/\(\s+/g,'(').replace(/\s+\)/g,')').replace(/«\s+/g,'«').replace(/\s+»/g,'»').replace(/\[\s+/g,'[').replace(/\s+\]/g,']')}
/* halaman fihris (judul + nomor halaman di ujung baris): tampil sebagai daftar isi dengan titik-titik penuntun */
var TCR=/^(.{2,90}?)[\s\u00a0]+([0-9٠-٩۰-۹]{1,4})$/;
function txTocPage(L){var n=0,m=0;(L||[]).forEach(function(l){l=txClean(String(l).replace(/^§/,''));if(!l)return;n++;if(l.length<100&&TCR.test(l)&&!/[.؟!﴿«]\s*[0-9٠-٩]*$/.test(l.replace(/[\s0-9٠-٩۰-۹]+$/,'')))m++});return (n>=5&&m/n>=.7)||(n>=2&&m===n)}
(function(){var st=document.createElement('style');st.textContent='.tcr{display:flex;align-items:baseline;gap:6px;margin:2px 0;line-height:1.95;padding-inline-start:10px}.tcr span{flex:0 1 auto;min-width:0}.tcr i{flex:1;min-width:14px;border-bottom:1.6px dotted currentColor;opacity:.35;transform:translateY(-5px)}.tcr b{flex:none;min-width:2.4em;text-align:left;font-weight:700;font-size:.88em;opacity:.85;font-family:inherit}.tcr.hb{font-weight:800;margin-top:14px;padding-inline-start:0}.tcr.tcs{padding-inline-start:26px;font-size:.94em}';document.head.appendChild(st)})();
/* MATAN / SYARAH / HASYIYAH dibedakan (12 Des): (1) baris "=== nama ===" membuka lapisan baru (mis. Salalim al-Fudhala di pinggir kitab): tampil
   di kotak berlatar lain bergaris samping + label; (2) matan nazham/prosa yang diapit kurung satu baris penuh tampil tebal berwarna di kotak sendiri
   (hanya kitab bertanda mtn:1 di indeks, agar kitab lain tidak berubah). Lapisan selalu mulai dari teks utama di tiap lembar. */
var LYR=/^\s*(?:={3}\s*(.*?)\s*={3}|الهامش\s*[:：]\s*(\S.{2,80}))\s*$/;
function txJoin(tt){var j=tt.join('\n');if(!/^\s*(?:={3}\s*\S.*\S\s*={3}|الهامش\s*[:：]\s*\S.{2,80})\s*$/m.test(j))return j;return tt.join('\n=== ===\n')}
function txMatan(l){var r=String(l).replace(/^\s+|\s+$/g,'').replace(/^\*+\s*/,'').replace(/\s*[*●]+$/,'').trim();if(/\)\s*[●*]\s*\(/.test(r))r='('+r.slice(1,-1).split(/\)\s*[●*]\s*\(/).join(' ● ')+')';
 if(r.length<14||r.length>420||r.charAt(0)!=='('||r.charAt(r.length-1)!==')')return null;
 var inner=r.slice(1,-1);if(/[()]/.test(inner.replace(/\([^()]*\)/g,'')))return null;
 if(/^\s*(?:[وف]?قوله|[وف]?قول|الإعراب|الاعراب|[٠-٩0-9]+\s*$)/.test(inner))return null;
 if((inner.match(/[ء-ي]+/g)||[]).length<3)return null;return inner}
(function(){var st=document.createElement('style');st.textContent='.tp .ttx .mtn{margin:.45em 0 .55em;padding:.35em .7em;border-radius:10px;background:rgba(122,74,12,.07);border:1px solid rgba(122,74,12,.22);color:#7A4A0C;font-weight:800;line-height:2;text-align:center}.tp .ttx .mtn .tv{margin:.05em 0}.tp .ttx .mtn .tv i{background:#7A4A0C}.tp .ttx .mtn p{margin:0;text-align:center}.tp .ttx .mti{color:#7A4A0C;font-weight:800}.rd.tx.night .tp .ttx .mti{color:#F1D49A}'
+'.tp .ttx .lyr{margin:0;padding:.05em .7em .05em .3em;background:rgba(60,70,140,.055);border-right:3px solid rgba(60,70,140,.45);font-size:.93em}.tp .ttx .lyr+.lyr{border-top:0}.tp .ttx .lyr-h{margin:.7em 0 .15em;padding:.2em .7em .2em .3em;background:rgba(60,70,140,.11);border-right:3px solid rgba(60,70,140,.75);font-weight:800;font-size:.8em;color:#3c468c;text-align:right}.tp .ttx .lyr-h span{display:inline-block;padding:0 .5em;border-radius:999px;background:rgba(60,70,140,.14)}.tp .ttx .lyr .mtn{font-size:.94em}'
+'.rd.tx.night .tp .ttx .mtn{background:rgba(230,180,90,.1);border-color:rgba(230,180,90,.3);color:#F1D49A}.rd.tx.night .tp .ttx .mtn .tv i{background:#F1D49A}.rd.tx.night .tp .ttx .lyr{background:rgba(140,155,235,.09);border-right-color:rgba(140,155,235,.5)}.rd.tx.night .tp .ttx .lyr-h{background:rgba(140,155,235,.16);border-right-color:rgba(140,155,235,.8);color:#C5CCF6}.rd.tx.night .tp .ttx .lyr-h span{background:rgba(140,155,235,.2)}';document.head.appendChild(st)})();
function txPage(pg,cx){
 if(pg.c)return txCover(pg,cx);
 var hs=cx.hi,hasToc=(cx.toc||[]).length>0,tocHere=(cx.toc||[]).filter(function(e){return e.i===cx.i}).map(function(e){return {n:txNz(e.t),t:e.t,u:0}});
 /* bait nazham = baris pendek dengan "..." di tengah. BUKAN bait: titik-titik di dalam tanda kurung (kutipan "قوله: (ويجمع ...) إلخ" pada hasyiyah/syarah) dan baris komentar yang diawali قوله */
function verse(l){if(!(/\s(\.{3}|…)\s/.test(l)&&l.length<170))return false;var a=l.split(/\s*(?:\.{3}|…)\s*/)[0],o=(a.match(/[(\[«]/g)||[]).length,c=(a.match(/[)\]»]/g)||[]).length;if(o>c)return false;if(/^[\s(]*[وف]?(قوله|قول|ومنه|وقول)/.test(l))return false;return true}
 var mtnOn=!!(cx.b&&cx.b.mtn),pp=txPrep(pg),tcm=txTocPage(pp.l),rowf=function(l){
  if(mtnOn){var mi=txMatan(l);if(mi){var hh=mi.split(/\s+(?:\*|\.{3}|…|●)\s+/).map(function(x){return txSp(txClean(x))}).filter(Boolean);
   if(hh.length===2&&hh[0].length<110&&hh[1].length<110)return '<div class="mtn"><div class="tv"><span>'+markAr(hh[0],hs)+'</span><i></i><span>'+markAr(hh[1],hs)+'</span></div></div>';
   if(hh.length)return '<div class="mtn"><p>'+markAr(hh.join(' '),hs)+'</p></div>'}}
  var sec=l.charAt(0)==='§';l=txClean(l);if(!l)return '';
  if(tcm){var tm=TCR.exec(l.replace(/^§/,''));if(tm)return '<div class="tcr'+(sec?' hb':'')+(/^[٠-٩0-9]{1,2}\s*[\.\-ـ]/.test(tm[1])?' tcs':'')+'"><span>'+markAr(tm[1],hs)+'</span><i></i><b>'+tm[2]+'</b></div>'}
  if(!sec)l=txSp(l);
  if(sec)return '<h4 class="th hb">'+markAr(l,hs)+'</h4>';
  var bb=(tocHere.length&&txToc(l,tocHere))||txBab(l)||txFasl(l);if(bb)return (bb[2]?'<p>'+markAr(bb[2],hs)+'</p>':'')+'<h4 class="th hb">'+markAr(bb[0],hs)+'</h4>'+(bb[1]?'<p>'+markAr(bb[1],hs)+'</p>':'');
  if(verse(l)){var h=l.split(/\s*(?:\.{3}|…)\s*/);return '<div class="tv"><span>'+markAr(h[0],hs)+'</span><i></i><span>'+markAr(h.slice(1).join(' '),hs)+'</span></div>'}
  if(pp.tf&&l.indexOf('﴿')>-1)return '<p>'+txInl(l,hs)+'</p>';
  var qb=txBlk(l,hs);if(qb)return qb;
  var ph='<p>'+lmWrap(markAr(l,hs),cx.b)+'</p>';if(mtnOn)ph=ph.replace(/^<p>\(([^()<>]{8,170})\)(?=\s|<)/,function(m,a){return /^\s*(?:[وف]?قوله|[وف]?قول|الإعراب|الاعراب)/.test(a)?m:'<p><span class="mti">('+a+')</span>'});return ph},lay='',body=pp.l.map(function(l){
  var lm=LYR.exec(l);if(lm){lay=(lm[1]||lm[2]||'').replace(/[~#|^_*§]+/g,' ').trim();return lay?'<div class="lyr-h"><span>الهامش · '+markAr(lay,hs)+'</span></div>':''}
  var h=rowf(l);return lay&&h?'<div class="lyr">'+h+'</div>':h}).join('');
 var ffn=pg.f||pp.f,fn=ffn?'<div class="tfn"><i></i>'+String(ffn).split('\n').filter(function(x){return x.trim()}).map(function(x){x=txClean(x);return x?'<p>'+markAr(x,hs)+'</p>':''}).join('')+'</div>':'';
 return '<div class="tpr"><span>'+esc(RF.hk()?(cx.b.ar||''):String(cx.b.ar||'').replace(HKRE,''))+'</span><span>'+esc(String(runHead(cx.toc||[],cx.i)).replace(/[~#|^_*§@%]+/g,' ').replace(RF.hk()?/$^/:HKRE,''))+'</span></div><div class="ttx">'+body+'</div>'+fn+'<div class="tpn">'+(pg.v>1?'الجزء '+arNum(pg.v)+' · ':'')+'‑ '+arNum(pg.p)+' ‑</div>'}
/* ---------- I'rab klik kata: ketuk satu kata di kitab teks -> kartu tarkib (i'rab + sharaf) hasil AI; tahan = blok teks seperti biasa; stabilo aktif = ketukan dimatikan ---------- */
var IRC={},IRCN=0,IRD={},IRDK=0,IRDN=0;
var IR_CL=/[^ء-غف-يً-ْٰٱ-ۓ]/g,IR_AR=/[ء-غف-يٱ-ۓ]/,IR_END=/[.؟?!؛;:۔]/;
function irabPasang(c){
 var st=c.st,rd=c.rd,rs=c.rs,btn=c.btn,on=false,sheet=null,idn=0,cur=null,down=null,tmo=0,lastTap=0,ptrs={};
 var IRMAX=3*3600*1000;   /* aktif otomatis mati bila ditinggal 3 jam: supaya geser kitab tidak memunculkan i'rab tanpa sengaja */
 function irTs(){try{return +localStorage.getItem('mt_irt')||0}catch(e){return 0}}
 function irSimpan(){try{if(on)localStorage.setItem('mt_irt',String(Date.now()))}catch(e){}}
 try{on=localStorage.getItem('mt_ir')==='1'&&Date.now()-irTs()<IRMAX;if(!on)localStorage.setItem('mt_ir','0')}catch(e){}
 function sync(){if(btn){btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on?'true':'false')}rd.classList.toggle('iron',on)}
 function hlHapus(){try{if(window.CSS&&CSS.highlights)CSS.highlights.delete('irk')}catch(e){}}
 function tutup(){idn++;clearTimeout(tmo);hlHapus();cur=null;if(sheet){try{sheet.remove()}catch(e){}sheet=null}}
 function setOn(v,diam){on=v;try{localStorage.setItem('mt_ir',v?'1':'0')}catch(e){}if(v)irSimpan();sync();if(!v)tutup();else if(!diam)c.toast('I’rab aktif. Ketuk satu kata untuk melihat kedudukannya. Tahan untuk memblok teks.')}
 if(btn)btn.onclick=function(){if(rd.classList.contains('hlon')){c.toast('Matikan stabilo dulu (tekan Selesai) untuk memakai i’rab.');return}setOn(!on)};
 sync();
 /* denyut: selama aplikasi terbuka, waktu terakhir dipakai diperbarui; kembali dari latar setelah >3 jam = i'rab dimatikan */
 var irHb=setInterval(function(){if(!rd.isConnected){clearInterval(irHb);document.removeEventListener('visibilitychange',irVis);return}if(on&&!document.hidden)irSimpan()},60000);
 function irVis(){if(!rd.isConnected){document.removeEventListener('visibilitychange',irVis);return}if(document.hidden){irSimpan();return}if(on&&Date.now()-irTs()>=IRMAX){setOn(false,true);c.toast('I’rab dimatikan karena lama tidak dipakai. Ketuk tombol i’rab untuk menyalakan lagi.')}else irSimpan()}
 document.addEventListener('visibilitychange',irVis);
 /* stabilo dinyalakan: kartu i'rab ditutup */
 ['rhl','hlfab'].forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener('click',function(){tutup()},true)});
 function caretDi(x,y){var r=null;if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);else if(document.caretPositionFromPoint){var p=document.caretPositionFromPoint(x,y);if(p){r=document.createRange();r.setStart(p.offsetNode,p.offset)}}
  return r&&r.startContainer&&r.startContainer.nodeType===3?{n:r.startContainer,o:r.startOffset}:null}
 function dekat(n,i,x,y){var r=document.createRange();try{r.setStart(n,i);r.setEnd(n,i+1)}catch(e){return false}var q=r.getClientRects();for(var k=0;k<q.length;k++){var b=q[k];if(x>=b.left-14&&x<=b.right+14&&y>=b.top-10&&y<=b.bottom+10)return true}return false}
 /* ketukan -> {slug,idx,blk,words:[huruf bersih],pos:[{s,e}],at} atau null */
 function acuan(x,y){
  var q=caretDi(x,y);if(!q)return null;var v=q.n.nodeValue||'',i=q.o;
  var h=null;if(i<v.length&&IR_AR.test(v.charAt(i))&&dekat(q.n,i,x,y))h=i;else if(i>0&&IR_AR.test(v.charAt(i-1))&&dekat(q.n,i-1,x,y))h=i-1;
  if(h===null)return null;
  var el=q.n.parentElement,ttx=el&&el.closest?el.closest('.rd.tx .ttx'):null;if(!ttx||ttx.closest('.trj-id'))return null;
  var tp=ttx.closest('.tp');if(!tp||tp.classList.contains('cv')||tp.classList.contains('trj-on'))return null;
  var tb=tp.querySelector('.trj-b'),k=tb&&tb.getAttribute('data-k')||'',ks=k.lastIndexOf('/');if(ks<1)return null;
  var blk=el.closest('p,h4,.tq-b,.tv>span')||ttx;if(!ttx.contains(blk))blk=ttx;
  var w=document.createTreeWalker(blk,NodeFilter.SHOW_TEXT,null),nd,ao=-1,acc=0;while((nd=w.nextNode())){if(nd===q.n){ao=acc+h;break}acc+=nd.nodeValue.length}
  if(ao<0)return null;
  var T=blk.textContent,re=/\S+/g,m,W=[],ket=-1;
  while((m=re.exec(T))){var raw=m[0],cl=raw.replace(IR_CL,'');
   if(!IR_AR.test(cl)){if(IR_END.test(raw)&&W.length)W[W.length-1].end=true;continue}
   var it={s:m.index,e:m.index+raw.length,cl:cl,end:IR_END.test(raw.charAt(raw.length-1)),br:/[\u060C,]/.test(raw.charAt(raw.length-1))};
   if(ao>=it.s&&ao<it.e)ket=W.length;W.push(it)}
  if(ket<0)return null;
  var a=ket,z=ket;while(a>0&&!W[a-1].end)a--;while(z<W.length-1&&!W[z].end)z++;
  var a0=a,z0=z,L=z-a+1;if(L>16){var p=a,q;while(p<=z0){q=Math.min(z0,p+15);if(q<z0){var c=-1,jj;for(jj=q;jj>=p+8;jj--)if(W[jj].br){c=jj;break}if(c<0)for(jj=q;jj>=p+8;jj--)if(/^[وفثأ]/.test(W[jj+1].cl)){c=jj;break}if(c>=0)q=c}if(ket>=p&&ket<=q){a=p;z=q;break}p=q+1}}
  var S=W.slice(a,z+1);
  return{slug:k.slice(0,ks),idx:parseInt(k.slice(ks+1),10),blk:blk,words:S.map(function(o){return o.cl}),pre:W.slice(Math.max(a0,a-14),a).map(function(o){return o.cl}),post:W.slice(z+1,Math.min(z0+1,z+7)).map(function(o){return o.cl}),pos:S.map(function(o){return{s:o.s,e:o.e}}),at:ket-a}}
 function rentang(blk,s,e){var w=document.createTreeWalker(blk,NodeFilter.SHOW_TEXT,null),nd,acc=0,r=document.createRange(),a=false;
  while((nd=w.nextNode())){var L=nd.nodeValue.length;if(!a&&s<acc+L){r.setStart(nd,s-acc);a=true}if(a&&e<=acc+L){r.setEnd(nd,e-acc);return r}acc+=L}return null}
 function sorot(seg,i){hlHapus();try{if(!(window.CSS&&CSS.highlights&&typeof Highlight!=='undefined'))return;var p=seg.pos[i],r=p&&rentang(seg.blk,p.s,p.e);if(r)CSS.highlights.set('irk',new Highlight(r))}catch(e){}}
 function lihat(seg,i){try{var p=seg.pos[i],r=p&&rentang(seg.blk,p.s,p.e);if(!r||!sheet)return;var b=r.getBoundingClientRect(),sh=sheet.getBoundingClientRect(),lim=sh.top-14;if(b.bottom>lim)rs.scrollTop+=b.bottom-lim+12;else if(b.top<70)rs.scrollTop-=70-b.top}catch(e){}}
 function bentuk(){
  if(sheet&&sheet.isConnected)return sheet;
  sheet=document.createElement('div');sheet.className='irs';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','I’rab dan sharaf kata');
  sheet.innerHTML='<i class="irs-grab"></i><div class="irs-h"><i></i><b>I\u2019rab &amp; sharaf</b><button type="button" class="irs-x" aria-label="Tutup">'+c.ic('x',18,2.4)+'</button></div><div class="irs-sen" dir="rtl"></div><div class="irs-d"></div><div class="irs-f">Analisis AI, bisa keliru. Cocokkan dengan gurumu.</div>';
  ['pointerdown','pointerup','touchstart','touchend','click','wheel'].forEach(function(ev){sheet.addEventListener(ev,function(e){e.stopPropagation()},{passive:true})});
  sheet.querySelector('.irs-x').addEventListener('click',function(){tutup()});
  sheet.querySelector('.irs-sen').addEventListener('click',function(e){var b=e.target.closest('.irc');if(!b||!cur)return;pilih(parseInt(b.getAttribute('data-i'),10))});
  sheet.querySelector('.irs-d').addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b&&cur)pilih(parseInt(b.getAttribute('data-i'),10));if(e.target.closest('.irs-ulangd')&&cur)muatDetail(cur.seg,cur.i);else if(e.target.closest('.irs-ulang')&&cur)muat(cur.seg)});
  rd.appendChild(sheet);return sheet}
 function strip(){var s=cur.seg,d=cur.data,H='',p=d&&d[cur.i]?d[cur.i].p:[];
  s.words.forEach(function(w,i){var x=d&&d[i];H+='<button type="button" class="irc'+(i===cur.i?' sel':'')+(p.indexOf(i+1)>-1?' rel':'')+'" data-i="'+i+'"><b dir="rtl">'+esc(x?x.h:w)+'</b>'+(x&&x.r&&x.r!=='-'?'<small dir="ltr">'+esc(x.r)+'</small>':'')+'</button>'});
  sheet.querySelector('.irs-sen').innerHTML=H}
 function sel_(l,v,lebar,rtl){return v&&v!=='-'?'<div class="irx'+(lebar?' lebar':'')+'"><span>'+l+'</span><b'+(rtl?' dir="rtl"':'')+'>'+esc(v)+'</b></div>':''}
 function rinci(){var d=sheet.querySelector('.irs-d'),s=cur.seg;
  if(cur.err){d.innerHTML='<div class="ird-e">'+esc(cur.err)+'</div><button type="button" class="irs-ulang">Coba lagi</button>';return}
  if(!cur.data){d.innerHTML='<div class="ird-top"><div class="ird-w" dir="rtl">'+esc(s.words[cur.i])+'</div></div><div class="ird-l"><i></i><i></i><i></i><span>Menganalisis i’rab…</span></div>';return}
  var x=cur.data[cur.i],q=cur.det,H='';
  var rr=(x.r&&x.r!=='-')?x.r:'Belum bisa dipastikan';
  H+='<div class="ird-top"><div class="ird-w" dir="rtl">'+esc(q?q.h:x.h)+'</div><div class="ird-p"><b>'+esc(rr)+'</b>'+(x.i?'<small>'+esc(x.i)+'</small>':'')+'</div></div>';
  if(q){
   H+='<div class="irg">'+sel_('Jenis kata',[q.kelas,q.jenis].filter(function(v){return v&&v!=='-'}).join(' · '))+sel_('Mu’rab / mabni',q.status)+sel_('Akar kata',q.akar,0,1)+sel_('Wazan',q.wazan,0,1)+sel_('Sifat kata',q.sifat,1)+sel_('Susunan (tarkib)',q.tarkib,1)+sel_('Alasan',q.alasan,1)+'</div>';
   if(q.bagian&&q.bagian.length){H+='<div class="irb-h">Bagian kata</div><div class="irbg" dir="rtl">'+q.bagian.map(function(b){return '<div class="irbp"><b class="irbt" dir="rtl">'+esc(b.t)+'</b><div dir="ltr">'+(b.r?'<strong>'+esc(b.r)+'</strong>':'')+(b.j?'<span>'+esc(b.j)+'</span>':'')+(b.s?'<span>'+esc(b.s)+'</span>':'')+'</div></div>'}).join('')+'</div>'}}
  else if(cur.derr)H+='<div class="ird-e">'+esc(cur.derr)+'</div><button type="button" class="irs-ulang irs-ulangd">Muat rincian lagi</button>';
  else H+='<div class="ird-l"><i></i><i></i><i></i><span>Memuat rincian kata…</span></div>';
  d.innerHTML=H}
 function pilih(i){if(!cur)return;cur.i=i;cur.det=null;cur.derr=null;strip();rinci();sorot(cur.seg,i);lihat(cur.seg,i);var sc=sheet.querySelector('.irs-sen .sel');if(sc&&sc.scrollIntoView)try{sc.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}muatDetail(cur.seg,i)}
 async function irPost(body,ms){var ctl=new AbortController(),tm=setTimeout(function(){try{ctl.abort()}catch(e){}},ms||100000);
  try{var tk=await token();if(!tk)throw new Error('Masuk atau buat akun dulu untuk melihat i’rab.');
   var r=await fetch('api/irab.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk},body:JSON.stringify(body),signal:ctl.signal});
   var j=null;try{j=await r.json()}catch(e){}
   if(!r.ok||!j)throw new Error(j&&j.error||'Layanan i’rab belum bisa dihubungi.');return j}
  catch(e){throw new Error(e&&e.name==='AbortError'?'Terlalu lama. Coba lagi.':(jarPutus(e)?PUTUS:(e&&e.message)||'Gagal memuat i’rab.'))}
  finally{clearTimeout(tm)}}
 async function muat(seg){
  var id=++idn,key=seg.words.join(' ');cur.err=null;
  if(IRC[key]){cur.data=IRC[key];strip();rinci();return}
  cur.data=null;strip();rinci();
  try{var j=await irPost({kitab:seg.slug,lembar:seg.idx,w:seg.words,pre:seg.pre,post:seg.post});
   if(id!==idn||!cur)return;if(!j.t||j.t.length!==seg.words.length)throw new Error(j.error||'Layanan i’rab belum bisa dihubungi.');
   if(IRCN++>200){IRC={};IRCN=0}IRC[key]=j.t;cur.data=j.t;strip();rinci()}
  catch(e){if(id!==idn||!cur)return;cur.err=e.message;strip();rinci()}}
 async function muatDetail(seg,i){
  var key=seg.words.join(' ')+'|'+i,id=++IRDN;cur.did=id;cur.derr=null;
  if(IRD[key]){cur.det=IRD[key];if(cur.data)rinci();return}
  try{var j=await irPost({kitab:seg.slug,lembar:seg.idx,w:seg.words,pre:seg.pre,post:seg.post,at:i});
   if(!j.d)throw new Error(j.error||'Rincian kata belum bisa dimuat.');
   if(IRDK++>300){IRD={};IRDK=0}IRD[key]=j.d;
   if(cur&&cur.did===id){cur.det=j.d;if(cur.data)rinci()}}
  catch(e){if(cur&&cur.did===id){cur.derr=e.message;if(cur.data)rinci()}}}
 function buka(seg){bentuk();cur={seg:seg,i:seg.at,data:null,err:null,det:null,derr:null,did:0};sorot(seg,seg.at);muat(seg);muatDetail(seg,seg.at);setTimeout(function(){lihat(seg,seg.at)},60)}
 /* ketukan satu jari: kata -> kartu; di luar kata -> perilaku biasa (bar atas muncul/hilang) */
 rs.addEventListener('pointerdown',function(e){ptrs[e.pointerId]=1;var n=Object.keys(ptrs).length;down=n>1?null:{x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId};if(n>1)clearTimeout(tmo)},true);
 rs.addEventListener('pointercancel',function(e){delete ptrs[e.pointerId];down=null},true);
 rs.addEventListener('pointerup',function(e){delete ptrs[e.pointerId];var d=down;down=null;
  if(!d||d.id!==e.pointerId||!on||rd.classList.contains('hlon'))return;
  if(Date.now()-d.t>450||Math.abs(e.clientX-d.x)>10||Math.abs(e.clientY-d.y)>10)return;
  if(e.target.closest&&e.target.closest('button,a,.pt-bar,.trj-b,.hrk-b,.tpil-b,.irs'))return;
  var sel=window.getSelection&&window.getSelection();if(sel&&!sel.isCollapsed)return;
  var seg=acuan(e.clientX,e.clientY);if(!seg)return;
  st.irSkip=Date.now();var t=Date.now(),prev=lastTap;lastTap=t;
  if(t-prev<330){clearTimeout(tmo);return}                 /* ketuk dua kali = zoom, bukan i'rab */
  clearTimeout(tmo);tmo=setTimeout(function(){var s2=window.getSelection&&window.getSelection();if(s2&&!s2.isCollapsed)return;if(rd.classList.contains('hlon')||!on)return;buka(seg)},335)},true);
 window.addEventListener('hashchange',tutup);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sheet)tutup()});
 st.irTutup=tutup}
/* ---------- harakat buatan AI untuk lembar yang teks aslinya polos ---------- */
var HRK={},HRKRUN={},HRKGAGAL={};
function hrkPolos(t){var h=(String(t||'').match(/[ء-غف-ي]/g)||[]).length,v=(String(t||'').match(/[ً-ْ]/g)||[]).length;return h>15&&v*100/h<40}
function hrkDaftar(){try{return JSON.parse(localStorage.getItem('mt_hrk')||'[]')}catch(e){return []}}
function hrkCatat(k){var L=hrkDaftar().filter(function(x){return x!==k});L.push(k);try{localStorage.setItem('mt_hrk',JSON.stringify(L.slice(-600)))}catch(e){}}
/* lembar yang sudah diberi harakat ditampilkan memakai teks berharakat */
function hrkTeks(pg,k){if(!RF.hk()||!HRK[k])return pg;var c={},n;for(n in pg)c[n]=pg[n];c.t=HRK[k];return c}
/* tombol harakat per lembar: semua kitab teks (termasuk hasil OCR) bisa diberi harakat, dan harakat bisa dihapus lagi */
function hrkMode(v){try{localStorage.setItem('mt_hk',v)}catch(_){}if(window.__rfChg)window.__rfChg();else route()}
function hrkHapus(k){delete HRK[k];try{localStorage.setItem('mt_hrk',JSON.stringify(hrkDaftar().filter(function(x){return x!==k})))}catch(_){}}
function hrkPasang(el,pg,slug,idx,isiUlang){var k=slug+'/'+idx,bar=el.querySelector('.pt-bar');if(!bar)return;
 var t=String(pg.t||''),h=(t.match(/[ء-غف-ي]/g)||[]).length;if(h<=15)return;var asli=(t.match(/[ً-ْ]/g)||[]).length*100/h>=15;
 function tb(html,fn){var b=document.createElement('button');b.type='button';b.className='hrk-b';b.innerHTML=html;['click','touchend','pointerup','dblclick'].forEach(function(ev){b.addEventListener(ev,function(e){e.stopPropagation();if(ev==='click')fn()})});bar.appendChild(b);return b}
 if(!RF.hk()){if(asli||HRK[k]||hrkDaftar().indexOf(k)>-1)tb('Tampilkan harakat',function(){hrkMode('1')});else if(hrkPolos(t))tb('Beri harakat',function(){hrkMode('1');hrkAmbil(slug,idx,isiUlang)});return}
 if(HRK[k]){var c=document.createElement('div');c.className='hrk-c';c.textContent=slug.indexOf('ocr-')===0?'Teks OCR + harakat buatan AI · periksa dengan kitab asli':'Harakat buatan AI · samakan dengan gurumu';if(bar.parentNode===el)el.insertBefore(c,bar);else el.appendChild(c);tb('Hapus harakat',function(){hrkHapus(k);isiUlang()});return}
 if(!hrkPolos(t)){tb('Tanpa harakat',function(){hrkMode('0')});return}
 var x=document.createElement('button');x.type='button';x.className='hrk-b';x.setAttribute('data-hk',k);x.disabled=!!HRKRUN[k];x.innerHTML=HRKRUN[k]?'<i></i>Memberi harakat…':'Beri harakat';
 ['click','touchend','pointerup','dblclick'].forEach(function(ev){x.addEventListener(ev,function(e){e.stopPropagation();if(ev==='click')hrkAmbil(slug,idx,isiUlang)})});bar.appendChild(x);
 if(!HRKRUN[k]&&!HRKGAGAL[k]&&hrkDaftar().indexOf(k)>-1)setTimeout(function(){if(x.isConnected)hrkAmbil(slug,idx,isiUlang,true)},60)}
async function hrkAmbil(slug,idx,isiUlang,diam){var k=slug+'/'+idx;if(HRKRUN[k]||HRK[k])return;HRKRUN[k]=1;delete HRKGAGAL[k];isiUlang();
 var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},110000);
 try{var tk=await token();
  var r=await fetch('api/harakat.php',{method:'POST',headers:mtHdr(tk),body:JSON.stringify({kitab:slug,lembar:idx,hingga:RNG[slug+'/'+idx]}),signal:ctl.signal});
  var teks=await r.text(),L=teks.split('\n').filter(function(x){return x.trim()}),j=null;try{j=JSON.parse(L[L.length-1])}catch(e){}
  if(j&&j.habis){popAlat(j.habis,String(j.error).replace('terjemah halaman','terjemah dan harakat halaman'));throw new Error('HABIS')}
  if(!r.ok||!j||!j.teks)throw new Error(j&&j.error||'Sambungan ke server terputus. Coba tekan lagi sebentar lagi.');
  HRK[k]=j.teks;hrkCatat(k);if(!diam)alatKabar('trj',j.alat)}
 catch(e){HRKGAGAL[k]=1;if(!diam&&!(e&&e.message==='HABIS'))toast(e&&e.name==='AbortError'?'Terlalu lama. Coba lagi.':jarPutus(e)?PUTUS:(e&&e.message)||'Gagal memberi harakat.')}
 clearTimeout(tm);delete HRKRUN[k];isiUlang()}
function tpMuat(i){return '<div class="tpm" role="status" dir="ltr"><i></i><b>Memuat halaman…</b><span>Lembar '+i+' sedang diambil, mohon tunggu</span></div>'}
var RF={hk:function(){return localStorage.getItem('mt_hk')!=='0'},fs:function(){var v=parseFloat(localStorage.getItem('mt_fs'));return v>=0.7&&v<=1.8?v:1},ff:function(){var v=localStorage.getItem('mt_ff');return v==='amiri'||v==='sch'?v:'naskh'}};
function rfApply(rd){rd.classList.remove('ff-amiri','ff-sch');var f=RF.ff();if(f!=='naskh')rd.classList.add('ff-'+f)}
/* panel pengaturan baca (ukuran huruf, jenis huruf, mode malam): dipakai di pembaca (lembar) dan di menu Profil > Preferensi */
function rfPanel(host,onchg,night){var FF=[['naskh','Naskh','\'Noto Naskh Arabic\',Amiri,serif'],['amiri','Amiri','Amiri,serif'],['sch','Scheherazade','\'Scheherazade New\',Amiri,serif']];
 function save(k,v){try{localStorage.setItem(k,v)}catch(_){}if(onchg)onchg()}
 function draw(){var fs=RF.fs(),ff=RF.ff(),n=localStorage.getItem('mt_night')==='1',fam=FF.filter(function(x){return x[0]===ff})[0][2];
  host.innerHTML='<div class="rfp"><div class="rfv" style="font-family:'+fam+';font-size:'+Math.round(22*fs)+'px">'+(RF.hk()?'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ<br>الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ':'بسم الله الرحمن الرحيم<br>الحمد لله رب العالمين')+'</div>'+
   '<div class="rfl">Ukuran huruf</div><div class="rfr"><button class="rfb" data-d="-1" aria-label="Kecilkan">A−</button><input type="range" min="70" max="180" step="10" value="'+Math.round(fs*100)+'" aria-label="Ukuran huruf"><button class="rfb" data-d="1" aria-label="Besarkan">A+</button><b>'+Math.round(fs*100)+'%</b></div>'+
   '<div class="rfl">Harakat</div><div class="rfh"><button data-h="1" class="'+(RF.hk()?'on':'')+'">Dengan harakat<i>بَ</i></button><button data-h="0" class="'+(RF.hk()?'':'on')+'">Tanpa harakat<i>ب</i></button></div><p class="hrk-n">Banyak kitab teks aslinya polos. Pilih <b>Dengan harakat</b>, lalu tekan <b>Beri harakat</b> di bawah halaman (memakai jatah terjemah).</p>'+
   '<div class="rfl">Jenis huruf</div><div class="rff">'+FF.map(function(x){return '<button data-f="'+x[0]+'" class="'+(x[0]===ff?'on':'')+'" style="font-family:'+x[2]+'"><span>'+x[1]+'</span><i>نص</i></button>'}).join('')+'</div>'+
   (night?'<div class="rfn"><span>Mode malam</span><button class="tgl '+(n?'on':'')+'" id="rfnt" aria-label="Mode malam"><i></i></button></div>':'')+
   '<button class="rfz" id="rfz">Kembalikan ke bawaan</button></div>';
  var rg=host.querySelector('input[type=range]');rg.oninput=function(){save('mt_fs',String(+rg.value/100));draw()};
  [].forEach.call(host.querySelectorAll('[data-d]'),function(b){b.onclick=function(){var v=Math.max(70,Math.min(180,Math.round(RF.fs()*100)+10*(+b.dataset.d)));save('mt_fs',String(v/100));draw()}});
  [].forEach.call(host.querySelectorAll('[data-f]'),function(b){b.onclick=function(){save('mt_ff',b.dataset.f);draw()}});
  [].forEach.call(host.querySelectorAll('[data-h]'),function(b){b.onclick=function(){save('mt_hk',b.dataset.h);draw()}});
  var nt=host.querySelector('#rfnt');if(nt)nt.onclick=function(){save('mt_night',localStorage.getItem('mt_night')==='1'?'0':'1');draw()};
  host.querySelector('#rfz').onclick=function(){try{localStorage.removeItem('mt_fs');localStorage.removeItem('mt_ff');localStorage.removeItem('mt_hk')}catch(_){}if(onchg)onchg();draw()}}
 draw()}
function rfSheet(onchg){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg sheet"><b>Pengaturan baca</b><p>Ukuran dan jenis huruf berlaku di semua kitab teks.</p><div id="rfh"></div><div class="dr" style="margin-top:12px"><button class="btn" id="rfx">Selesai</button></div></div>';document.body.appendChild(o);rfPanel(o.querySelector('#rfh'),onchg,true);o.onclick=function(e){if(e.target===o)o.remove()};o.querySelector('#rfx').onclick=function(){o.remove()}}
function rmSheet(onchg){var st=RD,o=document.createElement('div');o.className='ov';
 o.innerHTML='<div class="dlg sheet"><b>Menu baca</b><div class="rmg"><button id="mq">'+ic('search',19)+'<span>Cari ibarat</span></button><button id="mt">'+ic('menu',19)+'<span>Daftar isi</span></button>'+(st&&st.bm?'<button id="mb">'+ic('bookmark',19)+'<span>Penanda'+(st.bm.daftar().length?' ('+st.bm.daftar().length+')':'')+'</span></button>':'')+'</div><div class="rfl">Zoom halaman</div><div class="rfr"><button class="rfb" id="mz0" aria-label="Perkecil">−</button><b id="mzv" style="flex:1;text-align:center;font-size:13px;color:#12418F"></b><button class="rfb" id="mz1" aria-label="Perbesar">+</button></div><div id="rfh" style="margin-top:6px"></div><div class="dr" style="margin-top:12px"><button class="btn" id="rfx">Selesai</button></div></div>';document.body.appendChild(o);
 function zv(){o.querySelector('#mzv').textContent=Math.round((st&&st.zoom||1)*100)+'%'}zv();
 o.querySelector('#mz0').onclick=function(){document.querySelector('#rzo').click();zv()};o.querySelector('#mz1').onclick=function(){document.querySelector('#rzi').click();zv()};
 o.querySelector('#mq').onclick=function(){o.remove();document.querySelector('#rsr').click()};var mbb=o.querySelector('#mb');if(mbb)mbb.onclick=function(){o.remove();bmLista(st)};o.querySelector('#mt').onclick=function(){o.remove();document.querySelector('#ttoc').click()};
 rfPanel(o.querySelector('#rfh'),onchg,true);o.onclick=function(e){if(e.target===o)o.remove()};o.querySelector('#rfx').onclick=function(){o.remove()}}
/* tampilan menunggu saat kitab dibuka: hilang sendiri begitu lembar pertama atau pesan galat muncul */
var MUAT=['Membuka kitab','Menyiapkan daftar isi','Menyusun lembar','Merapikan teks Arab','Hampir selesai'];
function muatKitab(rd,b,st){var el=document.createElement('div');el.className='muat';el.setAttribute('role','status');
 el.innerHTML='<div class="mkart"><div class="mbuku" aria-hidden="true"><i class="ki"></i><i class="ka"></i><i class="lb l1"></i><i class="lb l2"></i><i class="lb l3"></i></div>'+(b.ar?'<div class="mar" dir="rtl">'+esc(b.ar)+'</div>':'')+'<div class="mjd">'+esc(b.title)+'</div><div class="mbar"><i></i></div><div class="mtip">'+MUAT[0]+'</div><div class="mlama" hidden>Kitab ini besar, atau sambungan sedang lambat. Masih kami ambil.</div><button type="button" class="mulang" hidden>Muat ulang</button></div>';
 rd.classList.add('memuat');rd.appendChild(el);try{hideBoot()}catch(e){}
 var t0=Date.now(),bar=el.querySelector('.mbar i'),tip=el.querySelector('.mtip'),k=0,selesai=false;
 el.querySelector('.mulang').onclick=function(){location.reload()};
 function tutup(){if(selesai)return;selesai=true;clearInterval(iv);bar.style.width='100%';el.classList.add('pergi');rd.classList.remove('memuat');setTimeout(function(){el.remove()},380)}
 var iv=setInterval(function(){if(st.dead||!rd.isConnected){clearInterval(iv);return}
  if(rd.querySelector('#rpg .ok')||rd.querySelector('.tfail')||(rd.querySelector('#rpg')&&rd.querySelector('#rpg').textContent.trim())){tutup();return}
  var dt=(Date.now()-t0)/1000;bar.style.width=Math.round(93*(1-Math.exp(-dt/6)))+'%';var n=Math.min(MUAT.length-1,Math.floor(dt/2.2));if(n!==k){k=n;tip.textContent=MUAT[k]}
  if(dt>11)el.querySelector('.mlama').hidden=false;if(dt>24)el.querySelector('.mulang').hidden=false},180)}
async function vTeks(slug,p0,hl){var d=null,b=null,luring=false;
 if(!(navigator.onLine===false&&OFFL[slug])){try{d=await load();b=bookBy('teks-'+slug)}catch(e){if(!OFFL[slug])throw e}}
 if((!b||!b.txt)&&OFFL[slug]){try{var rc=await offGet('buku',slug);if(rc&&rc.b){b=rc.b;luring=true}}catch(e){}}
 if(!b||!b.txt){location.hash='#/katalog';return}
 if(!luring&&!boleh(b)){await akses(true);if(!boleh(b)){if(!S){gate('Masuk atau buat akun gratis dulu untuk membuka kitab ini.');return}layarKunci(b);return}}
 if(!S&&!luring){var gkT=PGEN;if(!(await tamuPilih(b)))return;if(gkT!==PGEN)return}
 setTab(null);pushRecent(b.id);logAct('read',null);mtLihat(b);var night=localStorage.getItem('mt_night')==='1';
 app.style.padding='0';document.documentElement.classList.add('rd-open');
 app.innerHTML='<div class="rd tx'+(night?' night':'')+'" id="rd"><div class="rtop" id="rtop"><a class="ib" href="#/kitab/'+encodeURIComponent(b.id)+'" id="tback" aria-label="Tutup">'+ic('arrow-left',20,2.4)+'</a><div class="rt"><b>'+esc(b.title)+'</b><small id="tsub">Memuat…</small></div><button class="ib" id="rir" aria-label="I\u2019rab: ketuk kata untuk melihat kedudukannya" aria-pressed="false"><span class="irb-t">إعراب</span></button><button class="ib" id="rhl" aria-label="Stabilo">'+ic('highlighter',19)+'</button><button class="ib" id="rsr" aria-label="Cari ibarat">'+ic('search',19)+'</button><button class="ib" id="rfs" aria-label="Ukuran &amp; jenis huruf">'+ic('type',19)+'</button><button class="ib" id="rmn" aria-label="Menu baca">'+ic('menu',19)+'</button><span class="rhid"><button class="ib" id="rnight" aria-label="Mode malam">'+ic('moon',19)+'</button><button class="ib" id="rzo" aria-label="Perkecil">'+ic('minus',19)+'</button><button class="ib" id="rzi" aria-label="Perbesar">'+ic('plus',19)+'</button><button class="ib" id="ttoc" aria-label="Daftar isi">'+ic('menu',19)+'</button></span></div>'+
 '<div class="rscroll" id="rs"><div class="tpages" id="rpg"></div></div><div class="rscrub" id="rsc"><b id="rsbub"></b><i id="rsth"></i></div><button class="rpill" id="rpill">…</button><div class="rbar"><i id="rbar"></i></div><form class="rsq" id="rsq" hidden><div class="rsr1"><input class="in" id="rsqi" dir="auto" enterkeyhint="search" autocomplete="off" placeholder="Ketik ibarat (huruf Arab)"><button type="button" class="ib" id="rsup" aria-label="Sebelumnya">'+ic('chevron-up',20,2.6)+'</button><button type="button" class="ib" id="rsdn" aria-label="Berikutnya">'+ic('chevron-down',20,2.6)+'</button><button type="button" class="ib" id="rsx" aria-label="Tutup pencarian">'+ic('x',20,2.6)+'</button></div><div class="rsmd" id="rsmd"><button type="button" data-md="ib" class="on">Cari ibarat</button><button type="button" data-md="ai">✨ Tanya AI</button></div><div class="rsr2" id="rsst">Cari ibarat di dalam kitab ini, tanpa AI.</div><div class="rsai" id="rsai" hidden></div></form></div>';
 var rd=$('#rd'),rs=$('#rs'),rpg=$('#rpg'),rtop=$('#rtop'),pill=$('#rpill'),rbar=$('#rbar');
 var st={b:{id:null},acc:0,t0:Date.now(),dead:false,zoom:1,cur:1,nodes:{}};RD=st;muatKitab(rd,b,st);
 var meta;try{meta=await txAmbil(slug,'meta',14000,2)}catch(e){if(!st.dead&&e&&e.status===402){layarKunci(b);return}if(!st.dead&&e&&e.status===401){gate();return}if(!st.dead)rs.innerHTML='<div class="tfail"><b>Kitab belum bisa dimuat</b><p>Periksa sambungan internet Anda, lalu coba lagi.</p><button class="btn" onclick="location.reload()">Coba lagi</button></div>';return}
 if(st.dead)return;var NL=meta.n,CH=meta.ch,toc=meta.toc||[],TOP=66,GAP=10,pw=300,ph=424,rw=316,cph=424,ex=0;
 /* halaman sumber (Turath/Syamilah): lembar berurutan yang nomor halamannya sama digabung jadi satu halaman bila meta.g ada */
 var G=(meta.g&&meta.g.length>1&&meta.g[0]===0)?meta.g:null,N=G?G.length:NL;
 PTMAP=G?function(l){return gA(dOf(l+1))}:null;
 function gA(i){return G?G[i-1]:i-1}
 function gB(i){return G?(i<N?G[i]:NL):i}
 function dOf(l){if(!G)return l;var lo=0,hi=G.length-1,x=l-1;while(lo<hi){var m=(lo+hi+1)>>1;if(G[m]<=x)lo=m;else hi=m-1}return lo+1}
 function gConv(arr){if(!G)return arr;var out=[],lp=0,cn=0;arr.forEach(function(h){var d=dOf(h.p);if(d!==lp){lp=d;cn=0}out.push({p:d,o:cn++})});return out}
 if(G&&toc.length)toc=toc.map(function(e){var o={},k;for(k in e)o[k]=e[k];o.i=dOf(e.i+1)-1;return o});
 hlTeks({st:st,rd:rd,rs:rs,judul:b.title,key:'mt_hlt|'+slug+(G?'|g':''),toast:toast,ic:ic,btn:$('#rhl')});
 bmPasang({st:st,key:'mt_bmt|'+slug,judul:b.title,toast:toast,nOf:function(i){return gA(i)+1},iOf:function(n){return dOf(n)},pergi:function(i){scrollToPage(i)},snip:function(i){var el=st.nodes[i],t=el&&el.querySelector('.ttx');return t?t.textContent.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/\s+/g,' ').trim().slice(0,60):''},semua:function(){return Object.keys(st.nodes).map(function(k){return [st.nodes[k],+k]})}});
 penPasang({st:st,rd:rd,rs:rs,pageEl:function(i){return st.nodes[i]},sel:'.tp',idx:function(el){return parseInt(el.dataset.pg,10)||0},key:'mt_pnt|'+slug+(G?'|g':''),teks:true,toast:toast,ic:ic});
 irabPasang({st:st,rd:rd,rs:rs,toast:toast,ic:ic,btn:$('#rir')});
 $('#tsub').textContent=N+(G?' halaman':' lembar');
 var hset=null,hpage=0;if(hl){hset={};hl.split(' ').forEach(function(w){if(w)hset[w]=1});var hp0=parseInt(p0,10)||0;hpage=hp0?dOf(hp0):0;$('#tback').setAttribute('href','#/tanya')}
 /* tinggi kartu mengikuti isi: RR[i] = tinggi/lebar hasil ukur, EST = perkiraan untuk yang belum diukur; posisi = jumlah tinggi sebelumnya */
 var RR=new Float32Array(N+1),HH=new Float64Array(N+1),PS=new Float64Array(N+1),MAXR=(G&&meta.k?meta.k:1.414),EST=MAXR,NUK=0,ESTSET=false,RFT=0,RPEND=false;
 function hitung(){PS[0]=0;for(var i=1;i<=N;i++){HH[i]=i===1?cph:Math.round(pw*(RR[i]||EST));PS[i]=PS[i-1]+HH[i]+GAP}}
 function top_(i){return TOP+PS[i-1]}
 function hgt(i){return HH[i]||ph}
 function idx0(Y){var y=Y-TOP,lo=0,hi=N;while(lo<hi){var m=(lo+hi+1)>>1;if(PS[m]<=y)lo=m;else hi=m-1}return Math.min(lo,N-1)}
 function ukur(el,i){if(i===1||el.classList.contains('cv')||!el.classList.contains('ok'))return;var h0=el.style.height,fs0=el.style.fontSize;el.style.fontSize='';el.style.height='auto';var bar=el.querySelector('.pt-bar,.trj-b'),nat=el.offsetHeight+(bar&&getComputedStyle(bar).position==='absolute'?bar.offsetHeight+Math.round(pw*.035):0);el.style.height=h0;el.style.fontSize=fs0;
  var r=Math.max(0.42,Math.min(MAXR,nat/pw));if(RR[i]&&Math.abs(RR[i]-r)*pw<3)return;if(!RR[i])NUK++;RR[i]=r;
  if(!ESTSET&&NUK>=6){var a=[];for(var k=2;k<=N;k++)if(RR[k])a.push(RR[k]);a.sort(function(p,q){return p-q});EST=a[a.length>>1];ESTSET=true}
  if(!RPEND){RPEND=true;requestAnimationFrame(alir)}}
 function alir(){RPEND=false;if(st.dead)return;var y=rs.scrollTop<4?0:rs.clientHeight*0.35,x=rs.clientWidth/2,j=y?jangkar(x,y):null;hitung();rpg.style.height=(TOP+PS[N]+80)+'px';Object.keys(st.nodes).forEach(function(k){var el=st.nodes[k];place(el,+k);fit(el,1)});if(j){var t=top_(j.i)+j.fy*hgt(j.i)-y;if(Math.abs(rs.scrollTop-t)>1)rs.scrollTop=t}var c=curPage();if(c!==st.cur)setCur(c);sync()}
 function layout(){var cw=rs.clientWidth,base=Math.min(cw-16,640);pw=Math.round(base*st.zoom);ph=Math.round(pw*MAXR);cph=Math.round(pw*1.414);ex=0;hitung();rw=Math.max(cw,pw+16);rpg.style.setProperty('--pw',pw+'px');rpg.style.fontSize=Math.max(8,pw*0.0295*RF.fs())+'px';rpg.style.width=rw+'px';rpg.style.height=(TOP+PS[N]+80)+'px';rs.style.overflowX=st.zoom>1.01?'auto':'hidden';rs.style.touchAction=st.zoom>1.01?'pan-x pan-y':'pan-y';Object.keys(st.nodes).forEach(function(k){var el=st.nodes[k];place(el,+k);fit(el)})}
 function place(el,i){el.style.top=top_(i)+'px';el.style.left=Math.round((rw-pw)/2)+'px';el.style.height=hgt(i)+'px'}
 /* lembar selalu setinggi A4: bila isinya sedikit lewat, huruf lembar itu dikecilkan sedikit */
 function fit(el,sdh){if(!el.classList.contains('ok')||el.classList.contains('cv'))return;if(!sdh)ukur(el,+el.dataset.pg);el.style.fontSize='';el.classList.remove('over');if(el.scrollHeight<=el.clientHeight+1)return;if(el.classList.contains('trj-on')){el.classList.add('over');return}if(Math.abs(RF.fs()-1)>0.01){el.classList.add('over');return}var base=parseFloat(rpg.style.fontSize),s=0.95;while(s>=(el.classList.contains('trj-on')?0.9:0.7)){el.style.fontSize=(base*s)+'px';if(el.scrollHeight<=el.clientHeight+1)return;s-=0.05}el.classList.add('over')}
 function fill(el,i){var a=gA(i),nb=gB(i)-a,pg=null,tt=[],ff=[];for(var li=a;li<a+nb;li++){var arr=txCached(slug,Math.floor(li/CH));if(!arr)return false;var q=arr[li%CH];if(!q)return false;if(!pg)pg=q;if(nb>1){tt.push(q.t||'');if(q.f)ff.push(q.f)}}if(nb>1&&!pg.c){pg={v:pg.v,p:pg.p,t:txJoin(tt)};if(ff.length)pg.f=ff.join('\n')}el.classList.toggle('cv',!!pg.c);el.style.setProperty('--cc',b.color);el.innerHTML=txPage(pg.c?pg:hrkTeks(pg,slug+'/'+a),{b:b,toc:toc,i:i-1,hi:i===hpage?hset:null});if(!pg.c){if(nb>1)RNG[slug+'/'+a]=a+nb;else delete RNG[slug+'/'+a];trjTombol(el,slug,a,fit,function(n){scrollToPage(dOf(n))},b.title);hrkPasang(el,pg,slug,a,function(){var x=st.nodes[i];if(x&&x.isConnected){x.classList.remove('ok');fill(x,i)}})}el.classList.add('ok');if(!pg.c&&st.sre)sHi(el,i);if(!pg.c&&AQ.hits.length)aiHi(el,i);if(!pg.c&&st.hlApply)st.hlApply(el,i);if(!pg.c&&st.pnApply)st.pnApply(el,i);if(!pg.c&&st.bmApply)st.bmApply(el,i);fit(el);return true}
 var needT=null;
 function fetchNeeded(){var seen={};Object.keys(st.nodes).forEach(function(k){var i=+k,el=st.nodes[k];if(el.classList.contains('ok'))return;for(var c=Math.floor(gA(i)/CH);c<=Math.floor((gB(i)-1)/CH);c++){if(seen[c])continue;seen[c]=1;(function(c,k,i){txChunk(slug,c).then(function(){if(st.dead)return;Object.keys(st.nodes).forEach(function(j){var e=st.nodes[j];if(!e.classList.contains('ok'))fill(e,+j)})}).catch(function(){var e=st.nodes[k];if(e&&!e.classList.contains('ok')){e.innerHTML='<button class="rn err">Gagal memuat. Ketuk untuk mengulang.</button>';e.firstChild.onclick=function(){e.innerHTML='<span class="rn">'+i+'</span>';fetchNeeded()}}})})(c,k,i)}});
  var c=Math.floor(gA(st.cur)/CH);[c+1,c+2,c-1].forEach(function(x){if(x>=0&&x*CH<NL)txChunk(slug,x).catch(function(){})})}
 function sync(){var lo=Math.max(1,idx0(rs.scrollTop+TOP)+1-2),hi=Math.min(N,idx0(rs.scrollTop+rs.clientHeight)+1+3);
  Object.keys(st.nodes).forEach(function(k){if(+k<lo||+k>hi){st.nodes[k].remove();delete st.nodes[k]}});
  var miss=false;for(var i=lo;i<=hi;i++){if(st.nodes[i])continue;var el=document.createElement('div');el.className='tp';el.dataset.pg=i;el.innerHTML=tpMuat(i);place(el,i);rpg.appendChild(el);st.nodes[i]=el;if(!fill(el,i))miss=true}
  clearTimeout(needT);needT=setTimeout(fetchNeeded,miss&&drag?160:0)}
 function curPage(){return Math.max(1,Math.min(N,idx0(rs.scrollTop+rs.clientHeight*0.35)+1))}
 function setCur(c){st.cur=c;pill.textContent=c+' / '+N;rbar.style.width=(c/N*100)+'%'}
 function scrollToPage(n){rs.scrollTop=n<=1?0:top_(n)-52;setCur(n);sync()}
 function bars(h){rtop.classList.toggle('hide',!!h)}
 function jangkar(x,y){var X=rs.scrollLeft+x,Y=rs.scrollTop+y,i=Math.max(1,Math.min(N,idx0(Y)+1));return{i:i,fx:(X-(rw-pw)/2)/pw,fy:(Y-top_(i))/hgt(i)}}
 function taruh(j,x,y){rs.scrollTop=top_(j.i)+j.fy*hgt(j.i)-y;rs.scrollLeft=Math.max(0,(rw-pw)/2+j.fx*pw-x)}
 function setZoom(z,j,x,y){z=Math.max(1,Math.min(3,z));if(Math.abs(z-st.zoom)<0.01)return;if(x==null){x=rs.clientWidth/2;y=rs.clientHeight/2;j=jangkar(x,y)}st.zoom=z;layout();taruh(j,x,y);setCur(curPage());sync()}
 $('#rzi').onclick=function(){setZoom(st.zoom+0.25)};$('#rzo').onclick=function(){setZoom(st.zoom-0.25)};
 $('#rnight').onclick=function(){night=!night;rd.classList.toggle('night',night);localStorage.setItem('mt_night',night?'1':'0')};
 rfApply(rd);var rfChg=function(){RR=new Float32Array(N+1);NUK=0;ESTSET=false;EST=MAXR;night=localStorage.getItem('mt_night')==='1';rd.classList.toggle('night',night);rfApply(rd);Object.keys(st.nodes).forEach(function(k){st.nodes[k].classList.remove('ok');fill(st.nodes[k],+k)});layout()};
 window.__rfChg=rfChg;$('#rfs').onclick=function(){rfSheet(rfChg)};$('#rmn').onclick=function(){rmSheet(rfChg)};
 var drag=false,GC=gulirCepat($('#rsc'),$('#rsth'),$('#rsbub'),rs,{halaman:function(){return curPage()},jumlah:function(){return N},mulai:function(){bars(1)},pindah:function(){drag=true},usai:function(){drag=false;fetchNeeded()}});
 function thumbPos(){GC.posisi()}
 function showSc(){GC.muncul()}
 var tick=false,saveT=null,lastY=0;
 function save(){var lp=gA(st.cur)+1;try{localStorage.setItem('mt_tx3|'+b.id,String(lp))}catch(e){}saveLast(b,'','teks',lp,NL)}
 ['touchstart','wheel','pointerdown'].forEach(function(ev){rs.addEventListener(ev,trjCepat,{passive:true})});
 rs.addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;if(st.dead)return;var y=rs.scrollTop;thumbPos();showSc();if(y>lastY+8&&y>80)bars(1);else if(y<lastY-8)bars(0);lastY=y;var c=curPage();if(c!==st.cur)setCur(c);sync();clearTimeout(saveT);saveT=setTimeout(save,700)})},{passive:true});
 cubitPasang(rs,{maks:3,bisu:function(){return (st.hl&&st.hl.pen)||(st.pn&&st.pn.on)},zoom:function(){return st.zoom},jangkar:jangkar,terapkan:setZoom,ketuk:function(){if(st.irSkip&&Date.now()-st.irSkip<900)return;bars(rtop.classList.contains('hide')?0:1)},
  pratinjau:function(p,t){Object.keys(st.nodes).forEach(function(k){var el=st.nodes[k];el.style.transformOrigin=(p.X-parseFloat(el.style.left))+'px '+(p.Y-parseFloat(el.style.top))+'px';el.style.transform=t})}});
 var lebar=rs.clientWidth,onResize=function(){if(st.dead){window.removeEventListener('resize',onResize);return}if(Math.abs(rs.clientWidth-lebar)<2)return;lebar=rs.clientWidth;var x=lebar/2,y=rs.clientHeight*0.35,j=jangkar(x,y);layout();taruh(j,x,y);sync()};window.addEventListener('resize',onResize);
 function goAsk(){var q=document.createElement('div');q.className='ov';q.innerHTML='<div class="dlg"><b>Pergi ke lembar</b><p>Masukkan nomor 1 sampai '+N+'.</p><input class="in" id="gpi" type="number" min="1" max="'+N+'" inputmode="numeric" placeholder="'+st.cur+'"><div class="dr" style="margin-top:14px"><button class="btn g" id="gpx">Batal</button><button class="btn" id="gpg">Buka</button></div></div>';document.body.appendChild(q);var inp=$('#gpi',q);setTimeout(function(){inp.focus()},50);$('#gpx',q).onclick=function(){q.remove()};function go(){var v=parseInt(inp.value,10);if(v>=1&&v<=N){q.remove();scrollToPage(v)}else toast('Nomor tidak valid')}$('#gpg',q).onclick=go;inp.onkeydown=function(e){if(e.key==='Enter')go()}}
 pill.onclick=goAsk;
 $('#ttoc').onclick=function(){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg tocd"><b>Daftar isi</b><p>'+(toc.length?toc.length+' bab dan fasl':'Kitab ini belum punya daftar bab.')+'</p>'+(toc.length>12?'<input class="in" id="tocq" placeholder="Cari bab (huruf Arab)" dir="rtl" style="height:44px;margin-bottom:8px">':'')+'<div class="toc" id="tocl"></div><div class="dr" style="margin-top:12px"><button class="btn g" id="gp">Pergi ke lembar…</button><button class="btn g" id="tx">Tutup</button></div></div>';document.body.appendChild(o);o.onclick=function(e){if(e.target===o)o.remove()};$('#tx',o).onclick=function(){o.remove()};$('#gp',o).onclick=function(){o.remove();goAsk()};
  function list(f,lim){var key=f.replace(ARDIAC,'').replace(/[أإآ]/g,'ا');var all=toc.map(function(t,k){return[t,k]}).filter(function(x){return !key||x[0].t.replace(ARDIAC,'').replace(/[أإآ]/g,'ا').indexOf(key)>-1});lim=lim||150;var it=all.slice(0,lim),tl=$('#tocl',o),y0=tl.scrollTop;tl.innerHTML=it.map(function(x){return '<button data-k="'+x[1]+'" dir="rtl"><span>'+esc(x[0].t)+'</span><i>'+(x[0].i+1)+'</i></button>'}).join('')+(all.length>it.length?'<button type="button" id="tocmore" style="justify-content:center;text-align:center;font-weight:700;color:#2457B8">Tampilkan '+Math.min(150,all.length-it.length)+' lagi ('+(all.length-it.length)+' tersisa)</button>':'');tl.scrollTop=y0;o.querySelectorAll('[data-k]').forEach(function(x){x.onclick=function(){o.remove();scrollToPage(toc[+x.dataset.k].i+1)}});var mr=$('#tocmore',o);if(mr)mr.onclick=function(){list(f,it.length+150)}}
  list('');var tq=$('#tocq',o);if(tq)tq.oninput=function(){list(tq.value.trim())}};

 /* ---- cari ibarat di dalam kitab ini (tanpa AI): frasa persis, harakat & bentuk alif/ya/ta marbuthah diabaikan ---- */
 var SQ={hits:[],cur:-1,busy:0,fail:0};
 var DIA='[\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]*';
 function sRe(q){var t=String(q).replace(ARDIAC,'').replace(/\s+/g,' ').trim();if(t.length<2)return null;
  var P=t.split('').map(function(c){if(c===' ')return '\\s+';if('اأإآٱ'.indexOf(c)>-1)return '[اأإآٱ]'+DIA;if('يى'.indexOf(c)>-1)return '[يى]'+DIA;if('هة'.indexOf(c)>-1)return '[هة]'+DIA;if('وؤ'.indexOf(c)>-1)return '[وؤ]'+DIA;return c.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+DIA});
  return new RegExp(P.join('').replace(/(\\s\+)\[\\u0610[^\]]*\]\*/g,'$1'),'i')}
 function sHi(el,i){var re=st.sre;if(!re)return;var h=SQ.hits[SQ.cur],want=h&&h.p===i?h.o:-1,k=0,w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),L=[],n;
  while((n=w.nextNode())){var pe=n.parentNode;if(pe&&pe.closest&&pe.closest('.tpn,.tpr'))continue;L.push(n)}
  L.forEach(function(t){var x=t.nodeValue,g=new RegExp(re.source,'gi'),m,last=0,fr=null;
   while((m=g.exec(x))){if(!m[0].length){g.lastIndex++;continue}fr=fr||document.createDocumentFragment();fr.appendChild(document.createTextNode(x.slice(last,m.index)));var mk=document.createElement('mark');mk.className='sr'+(k===want?' cur':'');mk.textContent=m[0];fr.appendChild(mk);k++;last=m.index+m[0].length}
   if(fr){fr.appendChild(document.createTextNode(x.slice(last)));t.parentNode.replaceChild(fr,t)}})}
 function sRefill(){Object.keys(st.nodes).forEach(function(k){var e=st.nodes[k];e.classList.remove('ok');fill(e,+k)})}
 function sStat(){var el=$('#rsst');if(!el)return;if(AQ.q){aiStat(el);return}var h=SQ.hits;if(SQ.busy>0&&SQ.prog!=null&&SQ.prog<100){el.textContent=(h.length?h.length+' ibarat ditemukan · ':'')+'mencari… '+SQ.prog+'%';return}
  var gl=SQ.fail?' · '+SQ.fail+' bagian gagal dimuat, coba cari lagi':'';if(!SQ.q)el.textContent=MDP==='ai'?'Tulis pertanyaan, mis. “ada pembahasan wakaf?”. AI menyorot bagian kitab yang membahasnya (memakai ½ jatah Tanya AI).':'Cari ibarat persis di kitab ini, tanpa AI.';else if(!h.length){if(SQ.saran){el.innerHTML='Mungkin Anda salah ketik. Maksud Anda:<button type="button" class="rsgs" dir="rtl">'+esc(SQ.saran)+'</button>';var sg=el.querySelector('.rsgs');sg.onclick=function(){var i=$('#rsqi');i.value=SQ.saran;$('#rsq').requestSubmit()}}else el.textContent='Ibarat tidak ditemukan di kitab ini. Periksa ejaannya, atau coba potongan yang lebih pendek.'+gl}else if(SQ.cur<0)el.textContent=h.length+' ibarat ditemukan'+gl;else el.textContent=(SQ.cur+1)+' dari '+h.length+' ibarat · lembar '+h[SQ.cur].p+gl}
 function sGo(k){var h=SQ.hits;if(!h.length)return;SQ.cur=(k+h.length)%h.length;sRefill();var p=h[SQ.cur].p;scrollToPage(p);sStat();
  setTimeout(function(){var m=rpg.querySelector('mark.sr.cur');if(m){try{m.scrollIntoView({block:'center'})}catch(e){}}},90)}
 function sScan(arr,c,re){var out=[];arr.forEach(function(pg,k){if(pg.c)return;var i=c*CH+k+1,lines=String(pg.t||'').split('\n').concat(String(pg.f||'').split('\n')),o=0;
   lines.forEach(function(l){if(!l.trim())return;var g=new RegExp(re.source,'gi'),m;while((m=g.exec(l))){if(!m[0].length){g.lastIndex++;continue}out.push({p:i,o:o++})}})});return out}
 async function sCari(q){var re=sRe(q);if(!re){toast('Ketik minimal 2 huruf Arab');return}
  var id=++SQ.busy;SQ.q=q;SQ.hits=[];SQ.saran='';SQ.cur=-1;SQ.prog=0;SQ.fail=0;st.sre=re;sRefill();sStat();
  var r=null;try{var tk=await token();var rs=await fetch('api/carikitab.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk||''},body:JSON.stringify({s:slug,q:q})});if(rs.ok)r=await rs.json()}catch(e){}
  if(SQ.busy!==id||st.dead)return;
  if(!r||!r.tersedia)return sCariLokal(q);
  var all=[];(r.hits||[]).forEach(function(h){for(var o=0;o<h[1];o++)all.push({p:h[0],o:o})});all.sort(function(x,y){return x.p-y.p});all=gConv(all);SQ.hits=all.slice(0,3000);SQ.saran=all.length?'':String(r.saran||'');SQ.prog=100;
  if(r.potong)toast('Kata terlalu umum: hanya sebagian hasil ditampilkan');
  if(!SQ.hits.length){sRefill();sStat();return}
  var cur=st.cur,k=0;for(var x=0;x<SQ.hits.length;x++){if(SQ.hits[x].p>=cur){k=x;break}}sGo(k)}
 async function sCariLokal(q){var re=sRe(q);if(!re){toast('Ketik minimal 2 huruf Arab');return}
  var id=++SQ.busy;SQ.q=q;SQ.hits=[];SQ.cur=-1;SQ.prog=0;SQ.fail=0;st.sre=re;sRefill();sStat();
  var nc=Math.ceil(NL/CH),res=[],B=3;
  for(var c0=0;c0<nc;c0+=B){if(SQ.busy!==id||st.dead)return;
   var bt=[];for(var c=c0;c<Math.min(nc,c0+B);c++)bt.push(c);
   await Promise.all(bt.map(function(c){return(txCached(slug,c)?Promise.resolve(txCached(slug,c)):txChunk(slug,c)).then(function(a){res[c]=sScan(a,c,re)}).catch(function(){res[c]=[];SQ.fail++})}));
   if(SQ.busy!==id||st.dead)return;
   var all=[];for(var j=0;j<res.length;j++)if(res[j])all=all.concat(res[j]);all=gConv(all);SQ.hits=all.slice(0,3000);SQ.prog=Math.min(100,Math.round((c0+B)/nc*100));sStat()}
  if(SQ.busy!==id||st.dead)return;SQ.prog=100;
  if(!SQ.hits.length){sRefill();sStat();return}
  var cur=st.cur,k=0;for(var x=0;x<SQ.hits.length;x++){if(SQ.hits[x].p>=cur){k=x;break}}sGo(k)}

 /* ---- cari dengan AI: huruf Latin -> AI mencari pembahasan di kitab ini (api/caritema.php) ---- */
 var MDP='ib',MDX=false;
 function mdSet(m,fokus){MDP=m;var r=$('#rsmd');if(r)r.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.md===m)});var i=$('#rsqi');if(i)i.placeholder=m==='ai'?'Tanya, mis. ada pembahasan wakaf?':'Ketik ibarat (huruf Arab)';if(!AQ.q&&!SQ.q)sStat();if(fokus&&i)setTimeout(function(){i.focus()},30)}
 var AQ={hits:[],cur:-1,busy:0,q:'',id:'',tr:null,buka:true,topik:'',err:'',up:'',jalan:false,trJalan:false};
 function aiCss(){if(document.getElementById('aicss'))return;var c=document.createElement('style');c.id='aicss';c.textContent=
  '.rsai{margin:8px 2px 2px;max-height:min(48vh,440px);overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}'+
  '.rai-hd{display:flex;align-items:center;gap:8px;font-size:13px;color:#C9D8F5;padding:2px 4px 7px}.rai-hd b{color:#fff}'+
  '.rai-tg{margin-left:auto;flex:none;padding:6px 11px;border:1px solid rgba(255,255,255,.25);border-radius:99px;background:transparent;color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer}'+
  '.rai-tr{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;margin:0 0 8px;padding:10px;border:0;border-radius:12px;background:#2F6FE4;color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer}.rai-tr[disabled]{opacity:.7}'+
  '.rai-i{display:flex;gap:9px;width:100%;text-align:left;padding:10px;margin:0 0 6px;border:1px solid rgba(255,255,255,.13);border-radius:13px;background:rgba(255,255,255,.06);color:#fff;font:inherit;cursor:pointer}'+
  '.rai-i.on{border-color:#5CC97A;background:rgba(31,157,76,.22)}'+
  '.rai-n{flex:none;width:22px;height:22px;margin-top:1px;border-radius:50%;background:#7EE29A;color:#0B1B3A;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}'+
  '.rai-b{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.rai-b small{font-size:11px;color:#9FB3D9;font-weight:700}.rai-b b{font-size:13.5px;line-height:1.4;font-weight:700}'+
  '.rai-a{font-family:"Noto Naskh Arabic",Amiri,serif;font-size:16px;line-height:1.85;text-align:right;color:#FFE9B0}'+
  '.rai-t{font-size:13px;line-height:1.55;color:#DCE8FF;border-top:1px dashed rgba(255,255,255,.2);padding-top:5px}'+
  '.rai-ld{display:flex;gap:10px;align-items:center;padding:12px 6px;font-size:13px;color:#C9D8F5}.rai-sp{flex:none;width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(255,255,255,.25);border-top-color:#7EE29A;animation:raisp .8s linear infinite}@keyframes raisp{to{transform:rotate(360deg)}}'+
  '.rai-er{padding:8px 6px;font-size:13px;line-height:1.5;color:#FFD9C2}.rai-er a{display:inline-block;margin-top:7px;padding:8px 13px;border-radius:11px;background:#E0A21A;color:#2B1B00;font-weight:800;text-decoration:none}'+
  '.rai-mini{padding:2px 4px 4px;font-size:13px;line-height:1.5;color:#E6EEFF}.rai-mini .rai-t{margin-top:4px}'+
  'mark.sr.ai{background:#C8F7D2;color:#0B1B3A;box-shadow:0 0 0 1px #6FD08A}mark.sr.ai.cur{background:#86E3A0;box-shadow:0 0 0 2px #1F9D4C}'+
  '.rai-cat{margin:0 2px 8px;padding:9px 11px;border-radius:11px;background:rgba(224,162,26,.18);border:1px solid rgba(224,162,26,.45);color:#FFE3A6;font-size:13px;line-height:1.5;font-weight:700}'+
  '.rsmd{display:flex;gap:6px;margin:7px 2px 0}.rsmd button{flex:1;height:36px;border:1px solid rgba(255,255,255,.22);border-radius:11px;background:transparent;color:#C9D8F5;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer}.rsmd button.on{background:#fff;color:#0B1B3A;border-color:#fff}.rsmd button[data-md=ai].on{background:#7EE29A;border-color:#7EE29A;color:#0B1B3A}'+
  '.night mark.sr.ai{background:#1F6B3A;color:#fff;box-shadow:none}.night mark.sr.ai.cur{background:#2E9E57;color:#fff;box-shadow:0 0 0 2px #9BF0B6}';
  document.head.appendChild(c)}
 function aiMode(v){var la=(v.match(/[A-Za-z]/g)||[]).length,ar=(v.match(/[؀-ۿ]/g)||[]).length;return la>=3&&la>ar}
 function aiKata(s){var R=new RegExp(ARWORD.source,'g'),o=[],m;s=String(s||'');while((m=R.exec(s)))o.push({a:m.index,z:m.index+m[0].length,k:arKey(m[0])});return o}
 function aiHi(el,i){var mine=[];AQ.hits.forEach(function(h,k){if(h.p===i)mine.push(k)});if(!mine.length)return;
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),T=[],n;
  while((n=w.nextNode())){var pe=n.parentNode;if(pe&&pe.closest&&pe.closest('.tpn,.tpr,button,.trj-b'))continue;aiKata(n.nodeValue).forEach(function(t){t.n=n;T.push(t)})}
  if(!T.length)return;var R=[];
  mine.forEach(function(k){var Q=aiKata(AQ.hits[k].k).map(function(x){return x.k});if(Q.length<2)return;
   var best=0,bi=-1,prev=new Array(Q.length+1).fill(0);
   for(var a=1;a<=T.length;a++){var cur=new Array(Q.length+1).fill(0);for(var b=1;b<=Q.length;b++){if(T[a-1].k===Q[b-1]){cur[b]=prev[b-1]+1;if(cur[b]>best){best=cur[b];bi=a}}}prev=cur}
   if(best<Math.min(3,Q.length))return;for(var t=bi-best;t<bi;t++)R.push({t:t,c:k===AQ.cur})});
  if(!R.length)return;var per=new Map();
  R.sort(function(x,y){return x.t-y.t});
  R.forEach(function(r){var tk=T[r.t],L=per.get(tk.n);if(!L){L=[];per.set(tk.n,L)}var last=L[L.length-1];if(last&&last.ti===r.t-1&&T[last.ti].n===tk.n){last.z=tk.z;last.ti=r.t;last.c=last.c||r.c}else L.push({a:tk.a,z:tk.z,ti:r.t,c:r.c})});
  per.forEach(function(L,node){var x=node.nodeValue,fr=document.createDocumentFragment(),pos=0;
   L.forEach(function(g){if(g.a<pos)return;fr.appendChild(document.createTextNode(x.slice(pos,g.a)));var mk=document.createElement('mark');mk.className='sr ai'+(g.c?' cur':'');mk.textContent=x.slice(g.a,g.z);fr.appendChild(mk);pos=g.z});
   fr.appendChild(document.createTextNode(x.slice(pos)));if(node.parentNode)node.parentNode.replaceChild(fr,node)})}
 function aiStat(el){var n=AQ.hits.length;if(AQ.jalan)el.textContent='Pencarian AI · memakai ½ jatah Tanya AI';else if(!n)el.textContent='Pencarian AI';else el.textContent='Pencarian AI · '+(AQ.cur>=0?(AQ.cur+1)+' dari '+n+' bagian · lembar '+AQ.hits[AQ.cur].p:n+' bagian')}
 function aiRender(){var p=$('#rsai');if(!p)return;aiCss();if(!AQ.q){p.hidden=true;p.innerHTML='';return}p.hidden=false;var h='',n=AQ.hits.length,tr=AQ.tr;
  if(AQ.jalan)h='<div class="rai-ld"><i class="rai-sp"></i><span>AI sedang mencari pembahasan <b>'+esc(AQ.q)+'</b> di kitab ini… biasanya 5–15 detik.</span></div>';
  else if(AQ.err)h='<div class="rai-er">'+esc(AQ.err)+(AQ.up==='pro'?'<br><a href="#/pro">Buka Mujadid Pro</a>':(AQ.up==='masuk'?'<br><a href="#/profil" id="raimasuk">Masuk</a>':''))+'</div>';
  else{h=(AQ.tepat===false?'<div class="rai-cat">'+esc(AQ.cat||('Tidak ada pembahasan khusus'+(AQ.topik?' tentang '+AQ.topik:'')+' di kitab ini. Berikut yang paling dekat.'))+'</div>':'')+'<div class="rai-hd"><span><b>'+n+' bagian</b>'+(AQ.tepat===false?' yang paling dekat':(AQ.topik?' tentang '+esc(AQ.topik):''))+'</span><button type="button" class="rai-tg">'+(AQ.buka?'Sembunyikan':'Lihat daftar')+'</button></div>';
   if(AQ.buka){h+='<button type="button" class="rai-tr"'+(tr||AQ.trJalan?' disabled':'')+'>'+(tr?'Terjemahan ditampilkan di bawah tiap bagian':(AQ.trJalan?'<i class="rai-sp"></i> Menerjemahkan semua…':'Terjemahkan semua'))+'</button>';
    AQ.hits.forEach(function(x,k){h+='<button type="button" class="rai-i'+(k===AQ.cur?' on':'')+'" data-k="'+k+'"><span class="rai-n">'+(k+1)+'</span><span class="rai-b"><small>Lembar '+x.p+'</small><b>'+esc(x.ket||'')+'</b><span class="rai-a" dir="rtl">'+esc(x.k)+'</span>'+(tr&&tr[k]?'<span class="rai-t">'+esc(tr[k])+'</span>':'')+'</span></button>'})}
   else if(AQ.cur>=0){var c=AQ.hits[AQ.cur];h+='<div class="rai-mini"><b>'+(AQ.cur+1)+'.</b> '+esc(c.ket||'')+(tr&&tr[AQ.cur]?'<div class="rai-t">'+esc(tr[AQ.cur])+'</div>':'')+'</div>'}}
  p.innerHTML=h;var mk=$('#raimasuk');if(mk)mk.onclick=function(e){e.preventDefault();gate('Masuk dulu untuk memakai pencarian AI.')}}
 function aiClear(){AQ.busy++;AQ.q='';AQ.hits=[];AQ.cur=-1;AQ.id='';AQ.tr=null;AQ.err='';AQ.up='';AQ.jalan=false;AQ.trJalan=false;aiRender()}
 function aiGo(k){var n=AQ.hits.length;if(!n)return;AQ.cur=(k+n)%n;sRefill();scrollToPage(AQ.hits[AQ.cur].p);aiRender();sStat();
  setTimeout(function(){var m=rpg.querySelector('mark.ai.cur');if(m){var r=m.getBoundingClientRect(),b=rs.getBoundingClientRect(),q=$('#rsq'),qb=q&&!q.hidden?q.getBoundingClientRect().bottom:b.top;var want=qb+Math.max(30,(b.bottom-qb)*0.25);rs.scrollTop+=r.top-want}},120)}
 async function aiCari(q){aiCss();var id=++AQ.busy;SQ.busy++;SQ.hits=[];SQ.cur=-1;SQ.q='';st.sre=null;
  AQ.q=q;AQ.hits=[];AQ.cur=-1;AQ.id='';AQ.tr=null;AQ.err='';AQ.up='';AQ.buka=true;AQ.topik='';
  if(!S){AQ.err='Masuk dulu untuk memakai pencarian AI. Cari ibarat Arab tetap bisa tanpa masuk.';AQ.up='masuk';sRefill();aiRender();sStat();return}
  AQ.jalan=true;sRefill();aiRender();sStat();
  var r=null,err='',up='';
  for(var ul=0;ul<2&&!r;ul++){try{var tk=await token();var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},100000);
    var res=await fetch('api/caritema.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk||''},body:JSON.stringify({s:slug,q:q}),signal:ctl.signal});clearTimeout(tm);
    var j=await res.json().catch(function(){return null});
    if(res.ok&&j){r=j;break}
    err=(j&&j.error)||(res.status>=500?'Server sedang padat. Coba lagi sebentar.':'Pencarian AI gagal ('+res.status+').');up=(j&&(j.upgrade||j.kunci))||'';
    if(res.status!==502&&res.status!==503&&res.status!==508)break}
   catch(e){err='Koneksi terputus atau terlalu lama. Coba lagi.'}
   if(AQ.busy!==id||st.dead)return}
  if(AQ.busy!==id||st.dead)return;AQ.jalan=false;
  if(!r){AQ.err=err;AQ.up=up==='pro'||up==='masuk'?up:'';aiRender();sStat();return}
  if(r.tolak){AQ.err=r.tolak;aiRender();sStat();return}
  AQ.id=r.id||'';AQ.topik=r.topik||'';AQ.tr=r.terjemah||null;AQ.tepat=r.tepat!==false;AQ.cat=r.catatan||'';
  AQ.hits=(r.hasil||[]).map(function(h){return{l:h.l,p:dOf(h.l),k:h.k,ket:h.ket}});
  if(!AQ.hits.length){AQ.err='Belum ditemukan pembahasan '+(AQ.topik?'tentang '+AQ.topik+' ':'')+'di kitab ini. Coba kata lain, atau cari ibaratnya dengan huruf Arab.';aiRender();sStat();return}
  AQ.buka=true;aiGo(0)}
 async function aiTerjemah(){if(AQ.tr||!AQ.id||AQ.trJalan)return;AQ.trJalan=true;aiRender();var id=AQ.busy;
  try{var tk=await token();var res=await fetch('api/caritema.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk||''},body:JSON.stringify({s:slug,aksi:'terjemah',id:AQ.id})});
   var j=await res.json().catch(function(){return null});if(AQ.busy!==id)return;if(res.ok&&j&&j.terjemah)AQ.tr=j.terjemah;else toast((j&&j.error)||'Terjemahan gagal. Coba lagi.')}
  catch(e){toast('Koneksi terputus. Coba lagi.')}
  if(AQ.busy!==id)return;AQ.trJalan=false;aiRender()}
 var rsq=$('#rsq'),rsqi=$('#rsqi');
 aiCss();$('#rsmd').addEventListener('click',function(e){var b=e.target.closest('button');if(b){MDX=true;mdSet(b.dataset.md,true)}});
 rsqi.addEventListener('input',function(){if(MDX)return;var v=rsqi.value;if(aiMode(v)){if(MDP!=='ai')mdSet('ai')}else if(/[؀-ۿ]/.test(v)&&!/[A-Za-z]/.test(v)){if(MDP!=='ib')mdSet('ib')}});
 $('#rsai').addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;if(t.classList.contains('rai-tg')){AQ.buka=!AQ.buka;aiRender();return}if(t.classList.contains('rai-tr')){aiTerjemah();return}if(t.dataset.k!=null){AQ.buka=false;aiGo(+t.dataset.k)}});
 $('#rsr').onclick=function(){rsq.hidden=false;setTimeout(function(){rsqi.focus();rsqi.select()},40)};
 $('#rsx').onclick=function(){rsq.hidden=true;aiClear();MDX=false;SQ.busy++;SQ.hits=[];SQ.cur=-1;SQ.q='';st.sre=null;rsqi.value='';sRefill();sStat()};
 rsq.onsubmit=function(e){e.preventDefault();var v=rsqi.value.trim();if(!v)return;try{rsqi.blur()}catch(x){}if(MDP==='ai'||aiMode(v)){if(MDP!=='ai')mdSet('ai');if(AQ.q===v&&!AQ.jalan&&AQ.hits.length){aiGo(AQ.cur+1);return}if(AQ.q===v&&AQ.jalan)return;aiCari(v);return}if(AQ.q)aiClear();if(SQ.q===v&&SQ.hits.length&&SQ.prog===100){sGo(SQ.cur+1);return}sCari(v)};
 $('#rsdn').onclick=function(){if(AQ.hits.length){aiGo(AQ.cur+1);return}if(SQ.hits.length)sGo(SQ.cur+1);else rsq.requestSubmit?rsq.requestSubmit():rsq.onsubmit({preventDefault:function(){}})};
 $('#rsup').onclick=function(){if(AQ.hits.length){aiGo(AQ.cur-1);return}if(SQ.hits.length)sGo(SQ.cur-1)};
 var saved=parseInt(localStorage.getItem('mt_tx3|'+b.id),10)||1,start=Math.max(1,Math.min(N,dOf(Math.max(1,Math.min(NL,parseInt(p0,10)||saved)))));
 layout();try{await txChunk(slug,Math.floor(gA(start)/CH))}catch(e){}if(st.dead)return;scrollToPage(start);save();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(!st.dead)Object.keys(st.nodes).forEach(function(k){fit(st.nodes[k])})});
 setTimeout(function(){if(!st.dead)bars(1)},2500)}
/* ---------- terjemah per lembar: isi lembar itu sendiri berubah menjadi bahasa Indonesia (tombol yang sama mengembalikan teks Arab) ---------- */
var TRJ={},TRJON={},TRJRUN={},TRJS={},TRJF={},TRJK={},TRJCSS=0;
function trjCss(){if(TRJCSS)return;TRJCSS=1;var s=document.createElement('style');s.textContent='.trj-b{position:absolute;left:3%;bottom:1.2%;z-index:4;display:flex;align-items:center;gap:6px;border:1px solid #C9D9F8;background:#EEF4FF;color:#2457B8;border-radius:99px;padding:5px 11px;font:700 11px/1.2 "Plus Jakarta Sans",system-ui,sans-serif;direction:ltr;cursor:pointer}'+
 '.trj-b.on{background:#2457B8;border-color:#2457B8;color:#fff}.trj-b i{width:11px;height:11px;border-radius:50%;border:2px solid rgba(36,87,184,.25);border-top-color:#2457B8;animation:trjs .8s linear infinite}@keyframes trjs{to{transform:rotate(360deg)}}'+
 '.tp .ttx.trj-id{direction:ltr;text-align:justify;line-height:1.62;font-family:Georgia,"Times New Roman",serif;font-weight:400;-webkit-hyphens:auto;hyphens:auto}.tp .ttx.trj-id p{margin:0 0 .45em}.tp .ttx.trj-id .th{font-family:Georgia,"Times New Roman",serif;line-height:1.4;font-weight:700}'+
 '.tp .ttx.trj-id .trj-ket{margin-top:.7em;text-align:center;font:italic 400 .72em/1.4 Georgia,serif;color:#8A8F9C}.rd.tx.night .tp .ttx.trj-id .trj-ket{color:#7C84A0}'+
 '.tp.trj-on.over{overflow-y:auto!important;-webkit-overflow-scrolling:touch}.tp.trj-on.over .trj-b{position:sticky;bottom:-1px;left:auto;align-self:stretch;flex:none;justify-content:center;margin-top:8px;border-radius:9px;padding:8px;box-shadow:0 0 0 7px #fff,0 -10px 14px 6px #fff,0 22px 0 8px #fff,0 40px 0 8px #fff}.rd.tx.night .tp.trj-on.over .trj-b{box-shadow:none}'+
 '.tp .ttx.trj-id{line-height:1.72}.tp .ttx.trj-id p{margin:0 0 .85em}.tp .ttx.trj-id b{font-weight:700;color:#0B1B3A}.tp .ttx.trj-id .th{margin:1em 0 .55em;color:#173F8C;font-size:1.08em;text-align:left}'+
 '.tp .ttx.trj-id ul,.tp .ttx.trj-id ol{margin:0 0 .85em;padding-inline-start:1.45em;text-align:left}.tp .ttx.trj-id li{margin:0 0 .4em}.tp .ttx.trj-id li::marker{color:#2457B8;font-weight:700}'+
 '.tp .ttx.trj-id p.kot,.tp .ttx.trj-id blockquote{margin:0 0 .85em;padding:.65em .8em;border-inline-start:3px solid #2457B8;border-radius:.5em;background:#EEF4FF;text-align:left}.tp .ttx.trj-id p.ar{direction:rtl;text-align:right;font-family:Amiri,serif;font-size:1.2em;line-height:1.9}'+
 '.tp .ttx.trj-id .trj-tunggu{display:flex;align-items:center;justify-content:center;gap:7px;margin:2.5em 0;font:700 13px/1 "Plus Jakarta Sans",system-ui,sans-serif;color:#2457B8}.trj-tunggu i{width:8px;height:8px;border-radius:50%;background:#2457B8;animation:trjd 1s ease-in-out infinite}.trj-tunggu i:nth-child(2){animation-delay:.15s}.trj-tunggu i:nth-child(3){animation-delay:.3s}.trj-tunggu span{margin-left:5px}@keyframes trjd{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}'+
 '.tp .ttx.trj-id.ketik>:nth-last-child(2):after{content:"";display:inline-block;width:.5em;height:1em;margin-left:3px;vertical-align:-.12em;background:#2457B8;border-radius:2px;animation:trjc .8s steps(1) infinite}@keyframes trjc{50%{opacity:0}}'+
 '.rd.tx.night .tp .ttx.trj-id b{color:#fff}.rd.tx.night .tp .ttx.trj-id .th{color:#A9C4FF}.rd.tx.night .tp .ttx.trj-id p.kot,.rd.tx.night .tp .ttx.trj-id blockquote{background:rgba(120,160,255,.14);border-color:#7FA6FF}'+
 '.pt-bar>.trj-q,.trj-q{flex:0 0 34px!important;width:34px;height:34px;min-width:34px;border-radius:50%!important;padding:0!important;border:1px solid #C9D9F8;background:#fff;color:#2457B8;font:800 16px/1 "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(36,87,184,.18)}.trj-q[hidden]{display:none!important}';document.head.appendChild(s)}
function trjHtml(s,ket){return richHtml(s)+'<div class="trj-ket">'+(ket||'Terjemahan otomatis AI, bisa keliru. Rujuk teks Arabnya.')+'</div>'}
function trjPasang(el){var x=el.querySelector('.trj-b');if(!x)return;var k=x.getAttribute('data-k'),ttx=el.querySelector('.ttx'),fn=el.querySelector('.tfn');if(!ttx)return;
 var isi=TRJ[k]||TRJS[k],tunggu=!isi&&!!TRJRUN[k],on=!!(TRJON[k]&&(isi||tunggu)),ket=TRJ[k]?'':(TRJF[k]?'Lanjutannya gagal. Tekan Teks Arab, lalu Terjemahkan lagi.':'Sedang diterjemahkan…'),tanda=on?(tunggu?'tunggu':ket+'|'+isi):'';
 if(on&&(!ttx.classList.contains('trj-id')||el.__trj!==tanda)){if(!ttx.classList.contains('trj-id'))el.__arab=ttx.innerHTML;el.__trj=tanda;ttx.innerHTML=tunggu?'<div class="trj-tunggu"><i></i><i></i><i></i><span>Menerjemahkan…</span></div>':trjHtml(isi,ket);ttx.classList.toggle('ketik',!tunggu&&!TRJ[k]&&!TRJF[k]);ttx.classList.add('trj-id');ttx.setAttribute('lang','id');el.classList.add('trj-on');if(fn)fn.style.display='none'}
 else if(!on&&ttx.classList.contains('trj-id')){ttx.innerHTML=el.__arab;ttx.classList.remove('trj-id');ttx.classList.remove('ketik');ttx.removeAttribute('lang');el.classList.remove('trj-on');el.scrollTop=0;if(fn)fn.style.display=''}
 x.disabled=false;x.classList.toggle('on',on);var q=el.querySelector('.trj-q');if(q)q.hidden=!(on&&TRJ[k]);x.innerHTML=on?'Teks Arab':(TRJRUN[k]?'<i></i>Lihat terjemahan':'Terjemahkan')}
function trjSegarkan(el,fit){var st=el.scrollTop;trjPasang(el);if(fit)fit(el);if(st&&el.classList.contains('over')&&el.scrollTop!==st)el.scrollTop=st}
function trjCepat(){for(var k in TRJK){var K=TRJK[k];if(K&&K.cepat)K.cepat()}}
function trjKlik(k,slug,idx,fit){
 function lembar(){var x=document.querySelector('.trj-b[data-k="'+k+'"]');return x?x.closest('.tp'):null}
 function ulang(){var el=lembar();if(el)trjSegarkan(el,fit)}
 if(TRJON[k]){TRJON[k]=0;if(TRJF[k]){delete TRJF[k];delete TRJS[k]}ulang();return}
 if(TRJ[k]||TRJS[k]){TRJON[k]=1;ulang();return}
 if(TRJRUN[k]){TRJON[k]=1;ulang();return}
 TRJRUN[k]=1;TRJON[k]=1;ulang();trjAmbil(k,slug,idx,ulang)}
/* jawaban datang per potongan (satu baris JSON per potongan): yang sudah jadi langsung tampil, berurutan dari awal */
var TRJC={};function jarPutus(e){return !!e&&e.name!=='AbortError'&&(e.name==='TypeError'&&/load failed|fetch|network|jaringan/i.test(e.message)||/Sambungan terputus/.test(e.message)||e.name==='SyntaxError')}
var PUTUS='Sambungan ke server terputus. Coba tekan lagi sebentar lagi.';
async function trjAmbil(k,slug,idx,ulang){
 var t0=Date.now(),ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},70000),bag=[],n=0,beres=false;
 /* tulisan diketik bertahap mengikuti yang sudah datang; bila hasilnya datang sekaligus (jaringan cepat/simpanan) langsung tampil semua */
 var K=TRJK[k]={full:'',pos:(TRJS[k]||'').length,t:null,selesai:false};
 function henti(){if(K.t){clearInterval(K.t);K.t=null}}
 function maju(){var s=K.full.length-K.pos;
  if(s>0){var p=Math.min(K.full.length,K.pos+Math.max(2,Math.ceil(s/(K.selesai&&!K.lambat?12:24)))),sp=K.full.indexOf(' ',p);if(sp>-1&&sp-p<14)p=sp;K.pos=p;TRJS[k]=K.full.slice(0,p)}
  if(K.pos>=K.full.length){henti();if(K.selesai){TRJ[k]=K.full;delete TRJS[k];delete TRJK[k];delete TRJRUN[k]}}
  ulang()}
 function jalan(){if(!K.t)K.t=setInterval(maju,50)}
 K.cepat=function(){if(K.pos<K.full.length){K.pos=K.full.length;TRJS[k]=K.full}maju()};
 function susun(){var h='',i=0;for(;bag[i];i++)h+=(i?(bag[i].sambung&&!/^\s*(?:[-•§#]|\d{1,3}[.)]\s)/.test(bag[i].teks)?' ':'\n'):'')+bag[i].teks;return {h:h,i:i}}
 function terima(o){
  if(o.error)throw new Error(o.error);
  if(o.n){n=o.n;return}
  if(o.selesai){alatKabar('trj',o.alat);var x=susun();if(!n||x.i<n)throw new Error('Terjemahan tidak lengkap. Coba lagi.');beres=true;K.full=x.h;if(!K.pos){henti();TRJ[k]=x.h;delete TRJS[k];delete TRJK[k];ulang()}else{K.selesai=true;jalan()}return}
  if(typeof o.i==='number'&&o.teks){bag[o.i]=o;var y=susun();if(y.i&&y.h!==K.full){K.full=y.h;jalan()}}}
 try{var tk=await token();
  var r=await fetch('api/terjemah.php',{method:'POST',headers:mtHdr(tk),body:JSON.stringify({kitab:slug,lembar:idx,hingga:RNG[slug+'/'+idx],alir:1}),signal:ctl.signal});
  if(r.ok&&/ndjson/.test(r.headers.get('content-type')||'')){
   var sisa='',baris=function(t){sisa+=t;var p=sisa.split('\n');sisa=p.pop();p.forEach(function(l){if(l.trim())terima(JSON.parse(l))})};
   if(r.body&&r.body.getReader){var rd=r.body.getReader(),dk=new TextDecoder();for(;;){var c=await rd.read();if(c.done)break;baris(dk.decode(c.value,{stream:true}))}baris(dk.decode()+'\n')}
   else baris((await r.text())+'\n');
   if(!beres)throw new Error('Sambungan terputus. Coba lagi.')}
  else{var j=null;try{j=await r.json()}catch(e){}if(j&&j.habis){popAlat(j.habis,j.error);throw new Error('HABIS')}if(!r.ok||!j||!j.teks)throw new Error(j&&j.error||'Layanan terjemah belum bisa dihubungi.');if(j.simpanan){var tg=1700+Math.random()*1300-(Date.now()-t0);if(tg>0)await new Promise(function(z){setTimeout(z,tg)});TRJON[k]=1;K.lambat=1;K.full=j.teks;K.pos=0;K.selesai=true;alatKabar('trj',j.alat);jalan()}else{TRJ[k]=j.teks;TRJON[k]=1;alatKabar('trj',j.alat)}}
 }catch(e){if(jarPutus(e)&&(TRJC[k]=(TRJC[k]||0)+1)<=4){clearTimeout(tm);henti();if(TRJC[k]===1)toast('Sambungan terputus, mencoba lagi otomatis…');setTimeout(function(){trjAmbil(k,slug,idx,ulang)},1500*TRJC[k]);return}if(!(e&&e.message==='HABIS'))toast(jarPutus(e)?PUTUS:e&&e.name==='AbortError'?'Terjemah terlalu lama. Coba lagi.':(e&&e.message)||'Gagal menerjemahkan.');henti();K.selesai=false;if(TRJS[k])TRJF[k]=1}
 clearTimeout(tm);delete TRJC[k];if(!(K.selesai&&TRJK[k]===K)){henti();delete TRJK[k];delete TRJRUN[k]}ulang()}
/* ---------- laporkan terjemahan: AI memeriksa sendiri (teks Arab + kitab lain), memperbaiki bila memang keliru ---------- */
async function trjLaporPost(slug,idx,cek){var tk=await token();if(!tk)throw new Error('Silakan masuk dulu.');var r=await fetch('api/terjemah.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk},body:JSON.stringify(cek?{kitab:slug,lembar:idx,cek:1}:{kitab:slug,lembar:idx,lapor:1})}),j=null;try{j=await r.json()}catch(e){}if(!r.ok||!j)throw new Error(j&&j.error||'Server belum bisa dihubungi.');return j}
function trjLapor(k,slug,idx,ulang){var lama=document.querySelector('.trj-lap');if(lama)lama.remove();var mati=false;
 var v=document.createElement('div');v.className='trj-lap';v.setAttribute('data-noi','');v.style.cssText='position:fixed;inset:0;z-index:310;background:rgba(11,27,58,.45);display:flex;align-items:flex-end;justify-content:center;direction:ltr;text-align:left;font-family:"Plus Jakarta Sans",system-ui,sans-serif';
 v.innerHTML='<div style="background:#fff;color:#0B1B3A;width:100%;max-width:460px;border-radius:20px 20px 0 0;padding:20px 18px calc(env(safe-area-inset-bottom,0px) + 18px);box-shadow:0 -10px 40px rgba(0,0,0,.25)"><b style="font-size:16px;display:block">Terjemahan kurang pas?</b>'+
  '<p style="margin:8px 0 0;font-size:13px;line-height:1.65;color:#41506E">Terjemahan ini dibuat AI dan dipakai bersama semua pembaca. Kalau ada yang keliru, laporkan saja. AI akan memeriksa ulang dengan membandingkan teks Arab dan kitab lain. Bila memang salah, AI memperbaikinya dan terjemahan baru langsung tampil untuk semua pembaca. Bila ternyata sudah benar, terjemahan tidak diubah. Anda tidak perlu menjelaskan apa-apa.</p>'+
  '<div class="lp-s" style="margin-top:12px;font-size:13px;font-weight:700;color:#2457B8;display:none;align-items:center;gap:8px"></div>'+
  '<div style="display:flex;gap:8px;margin-top:14px"><button type="button" class="lp-k" style="flex:1;border:0;border-radius:12px;height:42px;font:800 14px \'Plus Jakarta Sans\',system-ui,sans-serif;color:#fff;background:#2457B8;cursor:pointer">Laporkan terjemahan</button><button type="button" class="lp-x" style="border:0;border-radius:12px;height:42px;padding:0 16px;font:800 14px \'Plus Jakarta Sans\',system-ui,sans-serif;color:#0B1B3A;background:#EEF2FA;cursor:pointer">Tutup</button></div></div>';
 var S=v.querySelector('.lp-s'),K=v.querySelector('.lp-k');
 function tutup(){mati=true;v.remove()}
 function tampil(t,putar){S.style.display='flex';S.innerHTML=(putar?'<i style="width:13px;height:13px;border-radius:50%;border:2px solid rgba(36,87,184,.25);border-top-color:#2457B8;animation:trjs .8s linear infinite;flex:none"></i>':'')+'<span></span>';S.lastChild.textContent=t}
 v.onclick=function(e){if(e.target===v)tutup()};v.querySelector('.lp-x').onclick=tutup;
 function akhir(j){if(mati)return;tampil(j.pesan||'Selesai.',false);K.style.display='none';
  if(j.status==='diperbaiki'){delete TRJ[k];delete TRJS[k];TRJON[k]=1;TRJRUN[k]=1;ulang();trjAmbil(k,slug,idx,ulang);setTimeout(tutup,2600)}}
 K.onclick=async function(){K.disabled=true;K.style.opacity='.55';tampil('AI sedang memeriksa terjemahan ini… biasanya 30 sampai 90 detik.',true);
  try{var j=await trjLaporPost(slug,idx,false);
   for(var c=0;j.status==='periksa'&&!mati&&c<45;c++){await new Promise(function(z){setTimeout(z,4000)});j=await trjLaporPost(slug,idx,true)}
   if(j.status==='periksa'){if(!mati){tampil('Pemeriksaan masih berjalan. Buka lagi lembar ini beberapa menit lagi.',false);K.style.display='none'}return}
   akhir(j)}
  catch(e){if(mati)return;tampil((e&&e.message)||'Gagal mengirim laporan.',false);K.disabled=false;K.style.opacity=''}};
 document.body.appendChild(v)}
function trjTombol(el,slug,idx,fit,ke,judul){trjCss();ptCss();var k=slug+'/'+idx,x=document.createElement('button');x.type='button';x.className='trj-b';x.setAttribute('data-k',k);x.setAttribute('aria-label','Terjemahkan lembar '+(idx+1)+' ke bahasa Indonesia, atau kembali ke teks Arab');
 ['click','touchend','pointerup','dblclick'].forEach(function(ev){x.addEventListener(ev,function(e){e.stopPropagation();if(ev==='click')trjKlik(k,slug,idx,fit)})});var bar=document.createElement('div');bar.className='pt-bar';bar.setAttribute('data-k',k);bar.appendChild(x);
 if(PETA_ON&&slug.indexOf('ocr-')!==0){var y=document.createElement('button');y.type='button';y.className='pt-b';y.textContent='✦ Petakan pasal';
  ['click','touchend','pointerup','dblclick'].forEach(function(ev){y.addEventListener(ev,function(e){e.stopPropagation();if(ev==='click')ptBuka(k,slug,idx,judul||'',ke)})});bar.appendChild(y)}
 var q=document.createElement('button');q.type='button';q.className='trj-q';q.hidden=true;q.textContent='?';q.setAttribute('aria-label','Terjemahan kurang pas? Laporkan');q.title='Laporkan terjemahan';
 ['click','touchend','pointerup','dblclick'].forEach(function(ev){q.addEventListener(ev,function(e){e.stopPropagation();if(ev==='click')trjLapor(k,slug,idx,function(){var l=document.querySelector('.trj-b[data-k="'+k+'"]'),p=l?l.closest('.tp'):null;if(p)trjSegarkan(p,fit)})})});bar.appendChild(q);
 el.appendChild(bar);trjPasang(el)}
/* ---------- petakan pasal: AI mengisi data, aplikasi yang menggambar (5 model, dipilih acak) ---------- */
var PETA_ON=false;
var PT={},PTRUN={},PTCSS=0,PTW=['#7C5CFC','#2F80ED','#0FA3A3','#27A862','#E08A00','#E0527A','#C0562F','#4D63D6'],PTM=['Pohon','Alur','Cabang','Mozaik','Malam'];
function ptCss(){if(PTCSS)return;PTCSS=1;var s=document.createElement('style');s.textContent=
'.pt-bar{position:absolute;left:3%;right:3%;bottom:1.2%;z-index:4;display:flex;gap:8px;direction:ltr}.pt-bar{justify-content:center}.pt-bar>button{flex:0 1 240px;min-width:0;height:34px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:11px;font:800 12px/1 "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer;white-space:nowrap}'+
'.pt-bar>button{box-sizing:border-box;padding:0 8px;margin:0}.pt-bar .trj-b{position:static}.pt-b{border:1px solid transparent;color:#fff;background:linear-gradient(135deg,#7C5CFC,#2F80ED);box-shadow:0 5px 14px rgba(85,96,232,.3)}.pt-b i{width:11px;height:11px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;animation:trjs .8s linear infinite}'+
'.tp.ok:not(.cv){padding-bottom:52px!important}.tp.over:not(.cv){padding-bottom:14px!important}.tp.over .pt-bar,.tp.trj-on.over .pt-bar{position:static;left:auto;right:auto;bottom:auto;align-self:stretch;flex:none;margin:14px 0 0;box-shadow:none;background:transparent}.tp.over .pt-bar .trj-b,.tp.trj-on.over .pt-bar .trj-b{position:static;box-shadow:none;margin:0}'+
'.tp .pt-kilat{background:#FFE88A!important;color:#111!important;border-radius:6px;transition:background .6s}'+
'.ptv{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;direction:ltr;text-align:left;background:#F5F7FD;color:#0B1B3A;font-family:"Plus Jakarta Sans",system-ui,sans-serif}'+
'.ptv header{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 10px;background:#fff;border-bottom:1px solid #E6ECF7}.ptv header div{flex:1;min-width:0}.ptv header small{display:block;font-size:11px;font-weight:600;color:#7A869F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ptv header b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.ptv header button,.ptv .pta button{border:0;cursor:pointer;font:800 13px "Plus Jakarta Sans",system-ui,sans-serif;border-radius:11px;background:#EEF2FA;color:#0B1B3A;height:36px;min-width:36px;padding:0 11px}.ptv .ptg{background:linear-gradient(135deg,#7C5CFC,#2F80ED)!important;color:#fff!important}'+
'.ptv .pts{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;cursor:grab;background:radial-gradient(#D3DCEE 1px,transparent 1px) 0 0/18px 18px}.ptv .ptp{width:100%;max-width:640px;margin:0 auto;padding:18px 14px 90px}'+
'.ptv .pta{position:absolute;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);display:flex;gap:6px}.ptv .pta button{background:#fff;box-shadow:0 4px 14px rgba(11,27,58,.18)}'+
'.ptr{margin:0 auto;max-width:330px;text-align:center;color:#fff;background:linear-gradient(135deg,#1D3A77,#2F6BD8);padding:13px 20px;border-radius:20px;box-shadow:0 12px 26px rgba(36,87,184,.28)}.ptr b{display:block;font-size:17px;line-height:1.3}.ptr span{display:block;font:16px/1.7 "Geeza Pro","Amiri",serif;opacity:.9}'+
'.ptk{margin:10px auto 0;max-width:420px;text-align:center;font-size:12.5px;line-height:1.55;color:#5A6885}'+
'.ptn{position:relative;background:#fff;border:1.5px solid transparent;border-radius:16px;padding:11px 12px;box-shadow:0 4px 14px rgba(29,58,119,.09);cursor:pointer;min-width:0;overflow-wrap:break-word}.ptn.on{border-color:var(--c)}'+
'.ptn .no{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:10px;background:var(--c);color:#fff;font-weight:800;font-size:13px}.ptn h4{margin:0;font-size:14px;line-height:1.35}.ptn .ar{display:block;direction:rtl;font:15px/1.8 "Geeza Pro","Amiri",serif;color:var(--c)}.ptn p{margin:3px 0 0;font-size:12px;line-height:1.5;color:#5A6885}'+
'.ptn ul{display:none;margin:8px 0 0;padding:0 0 0 16px;font-size:12px;line-height:1.55}.ptn li{margin-top:2px}.ptn li::marker{color:var(--c)}.ptn .q{display:none;direction:rtl;text-align:right;margin-top:8px;padding:6px 10px;border-radius:10px;background:#F2F5FC;font:15px/1.95 "Geeza Pro","Amiri",serif;color:#0B1B3A}.ptn .lh,.ptn .tq{display:none;margin-top:7px;font-size:11.5px;font-weight:800;color:var(--c)}'+
'.ptn.on ul,.ptn.on .q{display:block}.ptn.on .lh{display:inline-block}.ptn.on .tq{display:block;color:#9A6A00}.ptn .bk{display:block;margin-top:6px;font-size:11px;font-weight:700;color:#9AA5BD}.ptn.on .bk{display:none}'+
/* 1 pohon */
'.m0 .ptl{margin-top:16px;padding-left:20px}.m0 .ptn{display:flex;gap:10px;margin-top:10px}.m0 .ptn>.bd{flex:1;min-width:0}.m0 .ptn::before{content:"";position:absolute;left:-13px;top:-12px;bottom:-1px;border-left:2px solid #B9C7E2}.m0 .ptn:last-child::before{bottom:auto;height:38px}.m0 .ptn::after{content:"";position:absolute;left:-13px;top:26px;width:12px;border-top:2px solid #B9C7E2}'+
/* 2 alur */
'.m1 .ptn{margin:30px auto 0;max-width:420px;text-align:center;border-top:5px solid var(--c);padding-top:19px}.m1 .ptn .no{position:absolute;left:50%;top:-18px;margin-left:-16px;width:32px;height:32px;border-radius:50%;border:3px solid #F5F7FD}.m1 .ptn::before{content:"";position:absolute;left:50%;top:-32px;height:12px;border-left:2px dashed #9FB0D4}.m1 .ptn ul,.m1 .ptn .q{text-align:left}.m1 .ptn .q{text-align:right}'+
/* 3 cabang kiri-kanan */
'.m2 .ptr{border-radius:999px;position:relative;z-index:1}.m2 .ptl{position:relative;padding-top:14px}.m2 .ptl::before{content:"";position:absolute;left:50%;top:0;bottom:20px;margin-left:-1px;border-left:3px solid #C3CFEA}.m2 .ptn{width:calc(50% - 15px);margin-top:10px;border-radius:18px;background:linear-gradient(180deg,#fff,#fff) padding-box}.m2 .ptn:nth-child(even){margin-left:calc(50% + 15px)}.m2 .ptn::after{content:"";position:absolute;top:24px;width:15px;border-top:3px solid var(--c);right:-16px}.m2 .ptn:nth-child(even)::after{right:auto;left:-16px}.m2 .ptn.on{width:100%;margin-left:0;z-index:1}.m2 .ptn.on::after{display:none}.m2 .ptn h4{font-size:13px;margin-top:6px}'+
/* 4 mozaik */
'.m3 .ptr{max-width:none;border-radius:24px;background:linear-gradient(135deg,#7C5CFC,#E0527A);padding:20px}.m3 .ptl{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;grid-auto-flow:dense}.m3 .ptn{background:var(--c);color:#fff;border-radius:20px;padding:13px}.m3 .ptn .no{background:rgba(255,255,255,.25)}.m3 .ptn h4{margin-top:9px}.m3 .ptn .ar,.m3 .ptn p,.m3 .ptn .bk,.m3 .ptn .lh,.m3 .ptn .tq{color:#fff!important}.m3 .ptn li::marker{color:#fff}.m3 .ptn.on{grid-column:1/-1;border-color:#fff}'+
/* 5 malam */
'.ptv.m4{background:#0B1022;color:#EAF0FF}.m4 header{background:#121933;border-color:#232C4F}.m4 header button{background:#222B4D;color:#EAF0FF}.ptv.m4 .pts{background:radial-gradient(#242E55 1px,transparent 1px) 0 0/18px 18px}.m4 .ptr{background:linear-gradient(135deg,#202A52,#33207A);border:1px solid #5B49C9;box-shadow:0 0 34px rgba(124,92,252,.4)}.m4 .ptk{color:#A9B4D6}.m4 .ptl{margin-top:16px;padding-left:34px}.m4 .ptn{margin-top:12px;background:#151D3B;box-shadow:inset 3px 0 0 var(--c),0 6px 20px rgba(0,0,0,.3)}.m4 .ptn p{color:#A9B4D6}.m4 .ptn .q{background:#0E1530;color:#EAF0FF}.m4 .ptn .no{position:absolute;left:-36px;top:10px;border-radius:50%;box-shadow:0 0 14px var(--c)}.m4 .ptn::before{content:"";position:absolute;left:-23px;top:38px;bottom:-24px;border-left:2px solid #2F3A66}.m4 .ptn:last-child::before{display:none}.m4 .pta button{background:#222B4D;color:#EAF0FF}'+
'.ptw{margin:auto;padding:30px;text-align:center;max-width:320px}.ptw .o{display:flex;justify-content:center;gap:9px;margin-bottom:18px}.ptw .o i{width:15px;height:15px;border-radius:6px;animation:ptl 1s ease-in-out infinite}@keyframes ptl{50%{transform:translateY(-12px) rotate(45deg)}}.ptw b{display:block;font-size:16px}.ptw span{display:block;margin-top:6px;font-size:12.5px;line-height:1.6;color:#6B7794}';
document.head.appendChild(s)}
function ptIsi(p){return '<div class="ptr"><b>'+esc(p.judul)+'</b>'+(p.ar?'<span dir="rtl">'+esc(p.ar)+'</span>':'')+'</div>'+(p.ringkas?'<div class="ptk">'+esc(p.ringkas)+'</div>':'')+'<div class="ptl">'+p.cabang.map(function(c,i){
 return '<div class="ptn" style="--c:'+PTW[i%PTW.length]+'" tabindex="0"><span class="no">'+(i+1)+'</span><div class="bd"><h4>'+esc(c.judul)+'</h4>'+(c.ar?'<span class="ar">'+esc(c.ar)+'</span>':'')+(c.isi?'<p>'+esc(c.isi)+'</p>':'')+(c.anak&&c.anak.length?'<ul>'+c.anak.map(function(a){return '<li>'+esc(a)+'</li>'}).join('')+'</ul>':'')+(c.kutip?'<div class="q">«'+esc(c.kutip)+'»</div><span class="lh" data-i="'+i+'">Lihat di teks ›</span>':'<span class="tq">Tanpa kutipan, periksa teks aslinya.</span>')+'<span class="bk">Ketuk untuk rincian</span></div></div>'}).join('')+'</div><div class="ptk">Peta dibuat otomatis oleh AI dan bisa keliru. Rujuk teks Arabnya.</div>'}
var RNG={},PTMAP=null;
function ptLompat(c,ke,slug){var n=function(t){return String(t||'').replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[^ء-ي]/g,'')},q=n(c.kutip),l=c.l,coba=0;if(typeof l!=='number')return;ke(l+1);
 (function cari(){var x=document.querySelector('.pt-bar[data-k="'+slug+'/'+(PTMAP?PTMAP(l):l)+'"]');if(!x){if(++coba<20)setTimeout(cari,250);return}var el=x.parentNode,P=[].slice.call(el.querySelectorAll('.ttx p,.ttx h4,.ttx .tv')),t=null;
  for(var m=Math.min(q.length,30);m>=8&&!t;m-=7){P.forEach(function(p){if(!t&&n(p.textContent).indexOf(q.slice(0,m))>-1)t=p})}
  if(!t)P.forEach(function(p){var s=n(p.textContent);if(!t&&s.length>12&&q.indexOf(s.slice(-12))>-1)t=p});
  if(t){t.classList.add('pt-kilat');t.scrollIntoView({block:'center'});setTimeout(function(){t.classList.remove('pt-kilat')},3500)}})()}
function ptBuka(k,slug,idx,judul,ke){ptCss();var lama=document.querySelector('.ptv');if(lama)lama.remove();
 var m=parseInt(localStorage.getItem('mt_peta'),10),z=1,v=document.createElement('div');m=isNaN(m)?Math.floor(Math.random()*PTM.length):(m+1+Math.floor(Math.random()*(PTM.length-1)))%PTM.length;
 v.setAttribute('data-noi','');v.innerHTML='<header><button type="button" class="ptx" aria-label="Tutup peta">‹</button><div><small></small><b>Peta pasal</b></div><button type="button" class="ptg" hidden>✦ Ganti model</button></header><div class="pts"></div><div class="pta" hidden><button type="button" data-z="-1" aria-label="Perkecil">−</button><button type="button" data-z="1" aria-label="Perbesar">+</button></div>';
 var S=v.querySelector('.pts'),G=v.querySelector('.ptg'),A=v.querySelector('.pta'),mati=false,ctl=null;v.querySelector('small').textContent=judul+' · lembar '+(idx+1);
 function gaya(){v.className='ptv m'+m;localStorage.setItem('mt_peta',m)}
 function gambar(){var p=PT[k];gaya();v.querySelector('header b').textContent=p.judul;S.innerHTML='<div class="ptp">'+ptIsi(p)+'</div>';S.firstChild.style.zoom=z;G.hidden=A.hidden=false;S.scrollTop=0}
 function tutup(){mati=true;v.remove();removeEventListener('hashchange',tutup)}
 addEventListener('hashchange',tutup);
 v.querySelector('.ptx').onclick=tutup;G.onclick=function(){m=(m+1)%PTM.length;gambar();toast('Model '+PTM[m])};
 A.onclick=function(e){var b=e.target.closest('button');if(!b)return;z=Math.max(.7,Math.min(1.8,z+0.15*b.getAttribute('data-z')));S.firstChild.style.zoom=z};
 var geser=null,gerak=0;S.onpointerdown=function(e){gerak=0;if(e.pointerType==='mouse'){geser=[e.clientX+S.scrollLeft,e.clientY+S.scrollTop,e.clientX,e.clientY]}};S.onpointermove=function(e){if(!geser||!e.buttons)return;if(Math.abs(e.clientX-geser[2])+Math.abs(e.clientY-geser[3])>6)gerak=1;if(gerak){S.scrollLeft=geser[0]-e.clientX;S.scrollTop=geser[1]-e.clientY}};
 S.onclick=function(e){var u=e.target.closest('.ptu');if(u){muat();return}if(gerak)return;var l=e.target.closest('.lh');if(l){var c=PT[k].cabang[+l.getAttribute('data-i')];tutup();ptLompat(c,ke,slug);return}var n=e.target.closest('.ptn');if(n)n.classList.toggle('on')};
 document.body.appendChild(v);
 function tunggu(){v.className='ptv';G.hidden=A.hidden=true;S.innerHTML='<div class="ptw"><div class="o">'+PTW.slice(0,4).map(function(c,i){return '<i style="background:'+c+';animation-delay:'+(i*.13)+'s"></i>'}).join('')+'</div><b>Memetakan pasal ini…</b><span>Biasanya 10 sampai 40 detik. Peta yang sudah jadi langsung terbuka untuk berikutnya.</span></div>'}
 async function muat(){tunggu();
  try{if(!PTRUN[k])PTRUN[k]=ptAmbil(slug,idx).then(function(p){PT[k]=p;delete PTRUN[k];return p},function(e){delete PTRUN[k];throw e});await PTRUN[k];if(!mati)gambar()}
  catch(e){if(mati)return;if(e&&e.habis){tutup();popAlat(e.habis,e.message);return}S.innerHTML='<div class="ptw"><b>Peta belum jadi</b><span></span><button type="button" class="ptu" style="margin-top:16px;border:0;border-radius:12px;padding:12px 22px;font-weight:800;color:#fff;background:#2457B8;cursor:pointer">Coba lagi</button></div>';S.querySelector('span').textContent=e&&e.name==='AbortError'?'AI terlalu lama menjawab.':(e&&e.message)||'Layanan belum bisa dihubungi.'}}
 if(PT[k])gambar();else muat()}
async function ptAmbil(slug,idx){for(var c=1;;c++){try{return await ptSekali(slug,idx)}catch(e){if(!jarPutus(e))throw e;if(c>=4)throw new Error(PUTUS);await new Promise(function(r){setTimeout(r,1500*c)})}}}
async function ptSekali(slug,idx){var tk=await token();if(!tk)throw new Error('Silakan masuk dulu untuk memetakan pasal.');
 var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},130000);
 try{var r=await fetch('api/peta.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk},body:JSON.stringify({kitab:slug,lembar:idx,hingga:RNG[slug+'/'+idx]}),signal:ctl.signal});
  var t=await r.text(),o=null;t.split('\n').forEach(function(l){if(!l.trim())return;try{var j=JSON.parse(l);if(j.peta||j.error)o=j}catch(e){}});
  if(!o&&r.ok)throw new Error('Sambungan terputus');if(o&&o.habis){var h=new Error(o.error);h.habis=o.habis;throw h}if(!o||!o.peta)throw new Error(o&&o.error||'Layanan peta belum bisa dihubungi.');alatKabar('peta',o.alat);return o.peta}finally{clearTimeout(tm)}}
/* ---------- pencarian kitab yang peka: ejaan latin apa pun, tanda petik diabaikan, salah ketik ringan ditoleransi ---------- */
var CRC=typeof WeakMap==='function'?new WeakMap():null,CRUM={kitab:1,kitap:1,kitob:1,sarah:1,sarh:1,syarah:1,syarh:1,hasiah:1,hasiyah:1,hasiyat:1,matan:1,matn:1,al:1};
function crBersih(s){return String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[’‘'`´ʿʾ′"“”^~*]/g,'')}
function crKata(s){return kn(crBersih(s).replace(/dl/g,'d').replace(/tj/g,'c'))}
function crBentuk(t){var o={},L=[];function add(x){if(x&&x.length>1&&!o[x]){o[x]=1;L.push(x)}}add(t);
 [t,t.replace(/([aiu])k(?=[^aiu])/g,'$1')].forEach(function(x){var v=[x],y=x.replace(/^(al|as|at|an|ar|ad)(?=[a-z]{4,})/,'');if(y!==x)v.push(y);
  v.forEach(function(z){add(z);var w=z.replace(/(ul|il|al|ut|it|un|in)$/,'');if(w!==z&&w.length>=4)add(w)})});return L}
function crRangka(f){var s=f.replace(/[aiu]/g,'');if(s.length>2)s=s.replace(/[ht]$/,'');return s.replace(/(.)\1+/g,'$1')}
function crJarak(a,b,m){if(Math.abs(a.length-b.length)>m)return false;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;
 for(i=1;i<=a.length;i++){var d=p[0],min=p[0]=i;for(j=1;j<=b.length;j++){var t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=t;if(p[j]<min)min=p[j]}if(min>m)return false}return p[b.length]<=m}
function crSatu(Q,D){var best=0;for(var i=0;i<Q.length;i++){var q=Q[i],sq=crRangka(q),st=q.replace(/[ht]$/,'');for(var j=0;j<D.length;j++){var d=D[j];if(d===q)return 100;var v=0;
   if(st.length>=3&&d.indexOf(st)===0)v=85;else if(q.length>=4&&d.indexOf(q)>0)v=68;
   if(v<65&&sq.length>=2){var sd=crRangka(d);if(sq===sd&&(q[0]===d[0]||q.length>3))v=65;else if(v<50&&sq.length>=3&&sd.indexOf(sq)===0)v=50;else if(v<30&&sq.length>=4&&q[0]===d[0]&&crJarak(sq,sd,1))v=30}
   if(v<45&&q.length>=4&&crJarak(q,d,q.length>=8?2:1))v=45;
   if(v>best)best=v}}return best}
function crArab(s){return String(s||'').replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')}
function crData(x,f){var c=CRC&&CRC.get(x);if(c)return c;var p=f(x),J=crKata(p[0]),A=crKata(p[1]),F=crKata(p[3]||'');
 c={t:J.map(crBentuk),a:A.map(crBentuk),f:F.map(crBentuk),rj:crRangka(J.join('').replace(/k(?=[^aiu])/g,'')).replace(/l/g,''),ar:crArab(p[2]),teks:crBersih(p[0]+' '+p[1])+' '+String(p[2]||'')};if(CRC)CRC.set(x,c);return c}
/* f(item) -> [judul latin, pengarang latin, teks arab, fan]. Hasil diurutkan dari yang paling mirip. */
function crCari(list,q,f){q=String(q||'').trim();if(!q)return list.slice();
 if(/[؀-ۿ]/.test(q)){var W=crArab(q).split(/\s+/).filter(Boolean).map(function(w){return w.replace(/^ال(?=..)/,'')});return list.filter(function(x){var c=crData(x,f);return W.every(function(w){return c.ar.indexOf(w)>-1})})}
 var T=crKata(q),kecil=crBersih(q);if(!T.length)return list.filter(function(x){return crData(x,f).teks.indexOf(kecil)>-1});
 var Q=T.map(crBentuk),qj=crRangka(T.join('').replace(/k(?=[^aiu])/g,'')).replace(/l/g,''),R=[];
 list.forEach(function(x,n){var c=crData(x,f),jml=0,hit=0,gagal=false;
  Q.forEach(function(Qk,i){if(gagal)return;var v=0;c.t.forEach(function(D){var s=crSatu(Qk,D);if(s>v)v=s});if(v<100){c.a.forEach(function(D){var s=crSatu(Qk,D)*.7;if(s>v)v=s});c.f.forEach(function(D){var s=crSatu(Qk,D)*.45;if(s>v)v=s})}
   if(v>=28){jml+=v;hit++}else if(!(CRUM[T[i]]&&T.length>1))gagal=true});
  var s=!gagal&&hit?jml/hit:0;
  if(qj.length>=4&&c.rj.indexOf(qj)>-1)s=Math.max(s,c.rj===qj?96:62);
  if(c.teks.indexOf(kecil)>-1)s=Math.max(s,98);
  if(s){var judul=c.t.length;R.push([s-Math.min(judul,20)*.15,n,x])}});
 R.sort(function(a,b){return b[0]-a[0]||a[1]-b[1]});
 if(R.length&&R[0][0]>=80)R=R.filter(function(r){return r[0]>=42});
 return R.map(function(r){return r[2]})}
function crKitab(list,q){return crCari(list,q,function(b){return [b.title,autName(b),b.ar,b.fan]})}
function crPengarang(list,q){return crCari(list,q,function(a){return [a.name,'',a.arabic_name,'']})}
/* ---------- jatah terjemah & petakan; sesudah habis memotong saldo (1 saldo = beberapa halaman) ---------- */
var ALATB={trj_free:10,trj_pro:100,peta_free:3,peta_pro:50};
function perSaldo(){return ALATB.trj_per_saldo||2}
try{rpc('turats_alat_batas').then(function(x){if(x)ALATB=x}).catch(function(){})}catch(e){}
function angka(v){return String(Math.round((v||0)*100)/100).replace('.',',')}
function sisaPecah(a){return a.pecahan!=null?a.pecahan:a.setengah?0.5:0}
function sld(a){return angka((a.saldo||0)+sisaPecah(a))}
function alatKabar(j,x){if(x&&x.cara==='tamu'){if(!x.ulang)toast('Jatah mencoba tamu: sisa '+x.sisa+' dari '+x.batas+(x.sisa<1?'. Buat akun gratis untuk lanjut.':''));return}if(!x||x.ulang||!x.info||x.info.admin)return;if(j==='trj'||x.info.unlim){AKunci();return}var i=x.info,n='petakan';
 if(x.cara==='jatah')toast('Sisa jatah '+n+': '+i[j+'_sisa']+' dari '+i[j+'_batas']);else if(x.cara==='saldo')toast('Saldo terpakai 0,5 · sisa '+angka(i.saldo));AKunci()}
function AKunci(){AK.t=0}
/* tamu (belum punya akun): header perangkat menggantikan token; server memberi jatah mencoba terjemah & harakat */
function mtHdr(tk){var h={'Content-Type':'application/json'};if(tk)h['X-MT-Token']=tk;else h['X-Dev']=devId();return h}
function popAlat(h,pesan){if(document.querySelector('.ov.habis'))return;var t=h==='tamu',s=h==='saldo',o=document.createElement('div');o.className='ov habis';o.style.zIndex=400;o.setAttribute('dir','ltr');
 o.innerHTML='<div class="dlg hbk"><span class="hbi">'+ic(t?'log-in':s?'sparkles':'crown',30,2.2)+'</span><b>'+(t?'Jatah mencoba sudah habis':s?(/hari ini/.test(pesan||'')?'Jatah terjemah hari ini habis':'Jatah paket sudah habis'):'Jatah gratis sudah habis')+'</b><p></p>'+(t?'<button type="button" class="btn w" data-masuk>'+ic('log-in',19)+'Masuk / Buat akun gratis</button>':'<a class="btn w" href="'+(s?'#/pro?isi=1':'#/pro')+'">'+ic(s?'sparkles':'crown',19)+(s?'Isi saldo':'Lihat Mujadid Pro')+'</a>')+'<button type="button" class="linkb" data-x>Nanti saja</button></div>';
 o.querySelector('p').textContent=pesan||'';document.body.appendChild(o);o.onclick=function(e){if(e.target===o||e.target.closest('a,[data-x],[data-masuk]')){var m=e.target.closest('[data-masuk]');o.remove();if(m)gate('Buat akun gratis (atau masuk) untuk lanjut menerjemah dan memberi harakat.')}}}
/* tamu membuka kitab gratis: tawarkan masuk/buat akun atau coba dulu (sekali per kitab per sesi) */
function tamuPilih(b){return new Promise(function(res){var k='mt_tp';try{var tp=+localStorage.getItem(k)||0;if(tp&&Date.now()-tp<864e5){res(true);return}}catch(e){}try{if(sessionStorage.getItem(k)){res(true);return}}catch(e){}   /* 14 Des: tawaran masuk hanya SEKALI per 24 jam per perangkat (dulu tiap kitab) */
 var o=document.createElement('div');o.className='ov tamu';o.style.zIndex=400;o.setAttribute('dir','ltr');
 o.innerHTML='<div class="dlg hbk"><span class="hbi">'+ic('book-open',30,2.2)+'</span><b>'+esc(b.title)+'</b><p>Kitab ini gratis. Mau masuk atau buat akun dulu, atau coba baca saja?<br><small>Sebagai tamu Anda tetap bisa membaca, mencoba <strong>terjemah 3 kali</strong> dan <strong>beri harakat 3 kali</strong>. Dengan akun gratis, riwayat dan jatah harian ikut tersimpan.</small></p><button type="button" class="btn w" data-m>'+ic('log-in',19)+'Masuk / Buat akun</button><button type="button" class="btn g w" data-c style="margin-top:10px">'+ic('book-open',19)+'Coba kitab dulu</button><button type="button" class="linkb" data-k>Kembali</button></div>';
 document.body.appendChild(o);
 o.querySelector('[data-m]').onclick=function(){o.remove();res(false);gate('Masuk atau buat akun gratis untuk membuka kitab dan menyimpan jatah Anda.')};
 o.querySelector('[data-c]').onclick=function(){try{sessionStorage.setItem(k,'1')}catch(e){}try{localStorage.setItem(k,String(Date.now()))}catch(e){}o.remove();res(true)};
 o.querySelector('[data-k]').onclick=function(){o.remove();res(false);if(history.length>1)history.back();else location.hash='#/kitab/'+encodeURIComponent(b.id)}})}
function alatKartu(){var e=$('#alatk');if(!e)return;rpc('turats_alat_saya').then(function(i){if(!e.isConnected||!i)return;
 e.innerHTML=i.admin?'':i.unlim?'<div><span>Terjemah, harakat & petakan</span><span>Tanpa batas</span></div>':'<div><span>Terjemah halaman'+(i.trj_harian?' hari ini':'')+'</span><span>sisa '+i.trj_sisa+' dari '+i.trj_batas+'</span></div>'+(i.trj_harian?'<div><span>Jatah terjemah</span><span>diisi ulang tiap hari 00.00 WIB</span></div>':'')+(!i.pro&&i.hrk_batas!=null?'<div><span>Beri harakat hari ini</span><span>sisa '+i.hrk_sisa+' dari '+i.hrk_batas+'</span></div>':'')+(i.pro?'<div><span>Sesudah jatah habis</span><span>1 saldo = '+perSaldo()+' halaman</span></div>':'')}).catch(function(){})}
/* ---------- Tanya AI ---------- */
var AIURL='api/tanya.php',AIMAP=null,AISHARD={};
/* Pemanasan: sesudah aplikasi lama ditinggal, sambungan ke server sering sudah mati dan token kedaluwarsa, sehingga pertanyaan pertama menggantung.
   Sebelum bertanya (dan saat aplikasi dibuka kembali) kita segarkan token dan "menyapa" server Tanya AI & pencarian supaya sambungan baru siap. Gagal diam-diam. */
var HANGAT=0,HANGATP=null,TERAKHIR_AKTIF=Date.now();
function aiHangat(paksa){if(HANGATP)return HANGATP;if(!paksa&&Date.now()-HANGAT<40000)return Promise.resolve();
 var tp=function(u){var c=new AbortController(),t=setTimeout(function(){c.abort()},6000);return fetch(u,{method:'GET',cache:'no-store',signal:c.signal}).catch(function(){}).then(function(){clearTimeout(t)})};
 HANGATP=Promise.all([token().catch(function(){}),tp(AIURL),tp('api/cari.php')]).then(function(){HANGAT=Date.now()},function(){}).then(function(){HANGATP=null});return HANGATP}
document.addEventListener('visibilitychange',function(){if(document.hidden){TERAKHIR_AKTIF=Date.now();return}if(S&&Date.now()-TERAKHIR_AKTIF>45000){HANGAT=0;aiHangat(true)}});
window.addEventListener('pageshow',function(e){if(e.persisted&&S){HANGAT=0;aiHangat(true)}});window.addEventListener('online',function(){if(S){HANGAT=0;aiHangat(true)}});
function aiMap(){if(!AIMAP)AIMAP=jsonT(TXDIR+'/idx/map.json',12000,3).catch(function(e){AIMAP=null;throw e});return AIMAP}
function shardOf(w,n){var h=2166136261;for(var i=0;i<w.length;i++){h=(h^w.charCodeAt(i))>>>0;h=Math.imul(h,16777619)>>>0}return h%n}
function aiShard(i){if(!AISHARD[i])AISHARD[i]=jsonT(TXDIR+'/idx/'+i+'.json',14000,3).catch(function(e){delete AISHARD[i];throw e});return AISHARD[i]}
function docOf(map,id){for(var i=map.docs.length-1;i>=0;i--)if(id>=map.docs[i].from)return{slug:map.docs[i].id,page:id-map.docs[i].from+1};return null}
var SALAFI=/عثيمين|(?:ابن|بن) باز(?![ء-ي])|الألباني|ألباني|الفوزان|ابن جبرين|محمد بن عبد ?الوهاب|الوادعي/;
function manhajOk(t){return !SALAFI.test(String(t||'').replace(/[ً-ْٰـ]/g,''))}
/* kueri = [["لمس","المرأة","الوضوء"], ...] : tiap kelompok = satu cara pengungkapan */
function aiRem(p,J){if(!J)return p;return new Promise(function(res,rej){if(J.stop)return rej(new Error('STOP'));var f=function(){rej(new Error('STOP'))};J.sig.addEventListener('abort',f);p.then(function(v){J.sig.removeEventListener('abort',f);res(v)},function(e){J.sig.removeEventListener('abort',f);rej(e)})})}
async function aiCari(kueri,J,sc){
 var tk=await token();if(!tk)throw new Error('SESI');
 var semua=[];kueri.forEach(function(g){g.forEach(function(w){if(semua.indexOf(w)<0)semua.push(w)})});
 if(J)J.indeks(0,semua.length||1,semua);
 async function minta(){var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},45000),lepas=function(){ctl.abort()};if(J)J.sig.addEventListener('abort',lepas);
  try{var r=await fetch('api/cari.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk},body:JSON.stringify({kueri:kueri,slugs:sc&&sc.slugs&&sc.slugs.length?sc.slugs:undefined,fan:sc&&sc.fan?sc.fan:undefined}),signal:ctl.signal});var j=null;try{j=await r.json()}catch(e){}
   if(!r.ok||!j){var er=new Error(j&&j.error||'Pencarian belum bisa dihubungi.');er.status=r.status;throw er}return j}
  finally{clearTimeout(tm);if(J)J.sig.removeEventListener('abort',lepas)}}
 var h;try{h=await minta()}catch(e){if(J&&J.stop)throw new Error('STOP');if(e&&e.status&&e.status<500)throw e;try{h=await minta()}catch(e2){if(J&&J.stop)throw new Error('STOP');if(e2&&e2.status)throw e2;throw new Error('JARINGAN')}}
 if(J){J.indeks(semua.length||1,semua.length||1);var D2=h.dibaca||[];for(var i=0;i<D2.length;i++){if(J.stop)throw new Error('STOP');var c=D2[i];J.lembar(i+1,D2.length,c.slug,{t:c.teks,p:c.hal,v:c.jz});if(i<8)await new Promise(function(r){setTimeout(r,90)})}}
 return{hits:h.hits||[],words:h.words||[]}}
async function aiApi(body,J){var bh=localStorage.getItem('mt_lang');if(bh==='en'||bh==='ar')body.bahasa=bh;var tk=await token();if(!tk)throw new Error('SESI');if(J&&J.stop)throw new Error('STOP');var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},90000);if(J)J.sig.addEventListener('abort',function(){ctl.abort()});var r,j=null,t0=Date.now();try{for(var ul=0;;ul++){try{r=await fetch(AIURL,{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk},body:JSON.stringify(body),signal:ctl.signal})}catch(fe){if(ul>=2||ctl.signal.aborted||(J&&J.stop)||Date.now()-t0>8000)throw fe;await new Promise(function(z){setTimeout(z,2000*(ul+1))});continue}j=null;try{j=await r.json()}catch(e){}if(r.status>=500&&!(j&&j.error)&&ul<2&&!(J&&J.stop)){await new Promise(function(z){setTimeout(z,2000*(ul+1))});continue}break}}finally{clearTimeout(tm)}if(!r.ok||!j){var er=new Error(j&&j.error||(r.status>=500?'Server sedang padat. Coba lagi sebentar.':'Layanan Tanya AI belum bisa dihubungi.'));er.status=r.status;er.upgrade=(j&&j.upgrade)||'';throw er}return j}
var AIJOB=null,TRCSS=0;
function ayatCss(){if(document.getElementById('ayatcss'))return;var st=document.createElement('style');st.id='ayatcss';st.textContent='.ayatc{margin:0 0 10px;padding:12px 14px;border-radius:16px;border:1px solid #BFE3CC;background:linear-gradient(180deg,#F2FBF5,#E8F6EE);box-shadow:0 1px 0 #fff inset}.ayatc .at{display:flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;color:#1F7A4A;letter-spacing:.02em}.ayatc .aa{margin:8px 0 6px;direction:rtl;text-align:center;font-family:"Amiri","Scheherazade New","Traditional Arabic",serif;font-size:25px;line-height:2.05;color:#14452B}.ayatc .ai{font-size:13px;line-height:1.55;color:#2F5D44;text-align:center}.ayatc .ar2{margin-top:6px;text-align:center;font-size:11.5px;font-weight:800;color:#1F7A4A}.ruang button.kejut{animation:kejut 1.1s ease 2;box-shadow:0 0 0 0 rgba(36,87,184,.55)}@keyframes kejut{0%{transform:scale(1);box-shadow:0 0 0 0 rgba(36,87,184,.55)}40%{transform:scale(1.14);box-shadow:0 0 0 8px rgba(36,87,184,0)}100%{transform:scale(1);box-shadow:0 0 0 0 rgba(36,87,184,0)}}';document.head.appendChild(st)}
function ayatHtml(a){ayatCss();return '<div class="ayatc rise"><div class="at">'+ic('book-open',14,2.4)+'AYAT YANG ANDA MAKSUD · dicocokkan dengan mushaf</div><div class="aa">'+esc(a.ar||'')+'</div><div class="ai">'+esc(a.id||'')+'</div><div class="ar2">'+esc(a.ref||'')+'</div></div>'}
function alihRuang(kode){ayatCss();var rw=document.getElementById('ruang');if(!rw)return;Array.prototype.forEach.call(rw.querySelectorAll('button[data-r]'),function(y){var on=y.getAttribute('data-r')===kode;y.classList.toggle('on',on);if(on){y.classList.remove('kejut');void y.offsetWidth;y.classList.add('kejut');try{y.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}catch(e){}}});var ki=rw.querySelector('.k1chip');if(ki)ki.classList.remove('on')}
function trCss(){if(TRCSS)return;TRCSS=1;var s=document.createElement('style');s.textContent='.jj{background:#fff;border:1px solid #E1E8F4;border-radius:6px 20px 20px 20px;box-shadow:0 8px 20px rgba(36,87,184,.07);padding:12px 14px;color:#0B1B3A;max-width:100%}'+
 '.jj-h{display:flex;align-items:center;gap:9px;font-weight:800;font-size:13.5px}.jj-h .sp{flex:1}.jj-w{font:700 12px/1 ui-monospace,Menlo,monospace;color:#2457B8;background:#EEF4FF;border-radius:99px;padding:5px 9px}'+
 '.jj-l{margin:10px 0 0;padding:0;list-style:none;border-left:2px solid #E1E8F4;margin-left:6px}.jj-l li{position:relative;padding:3px 0 7px 16px;font-size:12.5px;color:#566580;line-height:1.5}'+
 '.jj-l li:before{content:"";position:absolute;left:-6px;top:8px;width:10px;height:10px;border-radius:50%;background:#2457B8;box-shadow:0 0 0 3px #fff}.jj-l li.run:before{background:#F4B949;animation:jjd 1s infinite}@keyframes jjd{50%{box-shadow:0 0 0 6px rgba(244,185,73,.25)}}'+
 '.jj-l b{color:#0B1B3A;font-weight:700}.jj-l time{float:right;font:600 11px ui-monospace,Menlo,monospace;color:#9AA7C0;margin-left:8px}'+
 '.jj-t{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}.jj-t span{background:#F2F6FD;border:1px solid #DCE6F8;border-radius:99px;padding:2px 10px;font-size:13px;color:#12418F;font-family:Amiri,"Scheherazade New","Geeza Pro",serif}'+
 '.jj-s{margin-top:8px;display:flex;flex-direction:column;gap:6px}.jj-k{border:1px solid #E1E8F4;background:linear-gradient(180deg,#fff,#F8FAFF);border-radius:13px;padding:7px 10px}.jj-k em{display:inline-block;font-style:normal;font-weight:800;font-size:11px;color:#2457B8;background:#EAF1FF;border-radius:99px;padding:2px 9px}.jj-k small{font-size:11px;color:#8794AF;margin-left:6px}.jj-k p{margin:4px 0 0!important;direction:rtl;font-family:Amiri,"Scheherazade New","Geeza Pro",serif;font-size:13.5px;line-height:1.75;color:#273354;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.jj-bar{height:4px;border-radius:99px;background:#E8EEF8;overflow:hidden;margin-top:6px}.jj-bar i{display:block;height:100%;background:linear-gradient(90deg,#2457B8,#5FB4FF);transition:width .35s}'+
 'details.jj summary{cursor:pointer;font-size:12.5px;font-weight:800;color:#2457B8;list-style:none}details.jj summary::-webkit-details-marker{display:none}details.jj summary:after{content:" ▾"}details.jj[open] summary:after{content:" ▴"}details.jj{margin-bottom:8px;border-radius:16px}'+
 '.jj-an{margin:12px 0 4px;padding:12px 10px 10px;border-radius:16px;background:linear-gradient(180deg,#F5F8FF,#EEF4FF);border:1px solid #DCE6F8;position:relative;overflow:hidden}.jj-aw{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:4px 2px}.jj-aw span{display:inline-block;padding:5px 11px;border-radius:99px;background:#fff;border:1px solid #CFDCF5;color:#12418F;font-weight:700;font-size:13px;animation:jjw 3.6s cubic-bezier(.45,0,.2,1) infinite;animation-delay:var(--d);will-change:transform}@keyframes jjw{0%{transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(.82);opacity:.35;background:#EAF1FF}30%,62%{transform:none;opacity:1;background:#fff}74%{transform:none;opacity:1;background:#FFF3CF;border-color:#F4C55A}100%{transform:translate(calc(var(--x)*-1),calc(var(--y)*-1)) rotate(calc(var(--r)*-1)) scale(.82);opacity:.35;background:#EAF1FF}}.jj-aw .jj-sc{position:absolute;top:0;bottom:0;width:46px;left:-50px;background:linear-gradient(90deg,transparent,rgba(95,180,255,.38),transparent);animation:jjsc 2.4s linear infinite;pointer-events:none}@keyframes jjsc{to{left:calc(100% + 10px)}}.jj-ac{margin-top:8px;text-align:center;font-size:12.5px;font-weight:700;color:#566580}.jj-t span.jj-new{animation:jjf .55s cubic-bezier(.2,.9,.3,1.2) both}@keyframes jjf{from{opacity:0;transform:translateY(12px) scale(.5)}}@media (prefers-reduced-motion:reduce){.jj-aw span,.jj-aw .jj-sc,.jj-t span.jj-new{animation:none}}'+
 '#askb.stop{background:linear-gradient(135deg,#F05B4E,#B42318);animation:jjs 1.6s infinite}@keyframes jjs{50%{box-shadow:0 0 0 6px rgba(240,91,78,.2)}}#askb.stop i{display:block;width:14px;height:14px;border-radius:3px;background:#fff}';document.head.appendChild(s)}
function mmss(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
function jjLangkah(x,run){var h='<li class="'+(run?'run':'')+'"><time>'+mmss(x.d)+'</time><b>'+esc(x.j)+'</b>'+(x.k?' '+esc(x.k):'');
 if(x.tag&&x.tag.length){h+='<div class="jj-t" dir="rtl">'+x.tag.map(function(w,i){return '<span'+(x.anim?'':' class="jj-new" style="animation-delay:'+(i*.07).toFixed(2)+'s"')+'>'+esc(w)+'</span>'}).join('')+'</div>';x.anim=1}
 if(x.bar!=null&&run)h+='<div class="jj-bar"><i style="width:'+x.bar+'%"></i></div>';
 return h+'</li>'}
var JJC=['Memecah pertanyaan menjadi kata…','Mengenali istilah ilmu yang dimaksud…','Menentukan bidang kitab yang tepat…','Menyusun kata kunci Arab…'];
function jjAnalisa(q){var W=String(q||'').replace(/[?؟!.,;:()"“”]/g,' ').split(/\s+/).filter(Boolean).slice(0,14);if(!W.length)return '';
 return '<div class="jj-an"><div class="jj-aw">'+W.map(function(w,i){var h=0;for(var k=0;k<w.length;k++)h=(h*31+w.charCodeAt(k)+i*7)%997;var x=(h%7-3)*14,y=((h>>3)%7-3)*9,r=((h>>5)%9-4)*6,d=((h%10)*.23).toFixed(2);return '<span style="--x:'+x+'px;--y:'+y+'px;--r:'+r+'deg;--d:'+d+'s">'+esc(w)+'</span>'}).join('')+'<i class="jj-sc"></i></div><div class="jj-ac" id="jjc">'+JJC[0]+'</div></div>'}
function jjHidup(m){var J=AIJOB;if(!J||J.m!==m)return '';trCss();var L=m.jejak||[];
 return '<div class="jj" id="jj"><div class="jj-h"><span class="dots"><i></i><i></i><i></i></span><span>'+esc(m.step||'')+'</span><span class="sp"></span><span class="jj-w" id="jjw">'+mmss((Date.now()-J.t0)/1000)+'</span></div>'+(J.q&&/^Memahami/.test(m.step||'')?jjAnalisa(J.q):'')+'<ul class="jj-l">'+L.map(function(x,i){return jjLangkah(x,i===L.length-1)}).join('')+'</ul>'+
 (J.baca.length?'<div class="jj-s">'+J.baca.slice(-3).reverse().map(function(c){return '<div class="jj-k"><em>'+esc(c.kitab)+'</em><small>'+esc(c.hal)+'</small><p>'+esc(c.teks)+'</p></div>'}).join('')+'</div>':'')+'</div>'}
function jjRingkas(m){if(!m.ringkas)return '';trCss();return '<details class="jj"><summary>'+esc(m.ringkas)+'</summary><ul class="jj-l">'+(m.jejak||[]).map(function(x){return jjLangkah(x,false)}).join('')+'</ul></details>'}
function aiHitHtml(h,words,n){var b=bookBy('teks-'+h.slug);if(!b)return '';var set={};words.forEach(function(w){set[w]=1});var kk=!!h.kunci||!boleh(b),hal=(h.jz>1?'Juz '+h.jz+' · ':'')+'Hlm '+h.hal;
 if(kk)return '<a class="hit hk rise" style="animation-delay:'+(n*.06)+'s" href="#/pro"><span class="hc">'+cover(b,66)+'</span><span class="hm"><span class="ht"><em>'+(n+1)+'</em><b>'+esc(b.title)+'</b><i class="hkb">'+ic('lock',10,2.8)+'Pro</i></span><small>'+hal+'</small><span class="hkw"><span class="har" dir="rtl" aria-hidden="true">'+esc(h.teks||'الحمد لله رب العالمين والصلاة والسلام على سيدنا محمد وعلى آله وصحبه أجمعين')+'</span><span class="hkv"><i>'+ic('lock',18,2.4)+'</i><b>Ibarat ini ada di kitab Pro</b><small>Buka dengan Pro untuk membacanya</small></span></span><span class="hgo">Buka dengan Pro '+ic('chevron-right',13,2.6)+'</span></span></a>';
 return '<a class="hit rise" style="animation-delay:'+(n*.06)+'s" href="#/teks/'+h.slug+'?p='+h.page+'&h='+encodeURIComponent(words.join(' '))+'"><span class="hc">'+cover(b,66)+'</span><span class="hm"><span class="ht"><em>'+(n+1)+'</em><b>'+esc(b.title)+'</b></span><small>'+hal+'</small><span class="har" dir="rtl">'+markAr(h.teks,set)+'</span><span class="hgo">Buka di kitab '+ic('chevron-right',13,2.6)+'</span></span></a>'}
function ibUrut(a){return a.filter(function(x){return !x.kunci}).concat(a.filter(function(x){return x.kunci}))}
/* teks AI -> tampilan rapi (dipakai jawaban Tanya AI dan terjemahan). Masukan di-escape dulu; hanya tanda dasar yang diubah */
function hekCss(){if(document.getElementById('hekcss'))return;var st=document.createElement('style');st.id='hekcss';st.textContent='.hek{margin:0 0 12px;padding:13px 15px 14px;border-radius:16px;background:linear-gradient(135deg,#0E2A66,#2457B8);color:#fff;font-weight:800;font-size:16.5px;line-height:1.6;box-shadow:0 8px 20px rgba(36,87,184,.22)}.hek .hek-t{display:block;font-size:10.5px;font-weight:800;letter-spacing:.09em;color:#F6D27A;margin-bottom:5px}.hek b{color:#fff}.hek .ref{background:rgba(255,255,255,.26);color:#fff}.dt{margin:12px 0 4px;text-align:center}.dt .dtb{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 20px;border-radius:99px;border:1.5px solid #2457B8;background:#fff;color:#2457B8;font:800 14px/1 inherit;font-family:inherit;cursor:pointer}.dt .dtb:active{background:#EEF4FF}.dt .dtb.busy{opacity:.65;pointer-events:none}.dt small,.dt .dtn{display:block;margin:7px 8px 0;font-size:12px;line-height:1.5;color:#566580}';document.head.appendChild(st)}
var KOTAK=/^\*\*\s*(kesimpulan|intinya|faedah|tanbih|peringatan|catatan|cabang masalah|pelengkap|masalah|conclusion|summary|note|الخلاصة|فائدة|تنبيه)/i;
function richHtml(src,inl){var out=[],jenis='';
 function tutup(){if(jenis){out.push('</'+jenis+'>');jenis=''}}
 function isi(x){x=esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*\*/g,'').replace(/(^|[\s(])\*([^*\s](?:[^*]*[^*\s])?)\*(?=[\s).,;:!?\[]|$)/g,'$1<i>$2</i>');return inl?inl(x):x}
 function butir(t,x,v){if(jenis!==t){tutup();out.push('<'+t+'>');jenis=t}out.push('<li'+(v?' value="'+v+'"':'')+'>'+isi(x)+'</li>')}
 String(src).split(/\n/).forEach(function(l){l=l.trim();var m;
  if(!l||/^(-{3,}|_{3,})$/.test(l)){if(!l)return;tutup();return}
  if(m=l.match(/^(?:#{1,6}|§)\s*(.*)$/)){tutup();out.push('<h4 class="th">'+isi(m[1].replace(/\*\*/g,''))+'</h4>');return}
  if(m=l.match(/^(?:[-•]|\*(?!\*))\s+(.*)$/)){butir('ul',m[1]);return}
  if(m=l.match(/^(\d{1,3})[.)]\s+(.*)$/)){butir('ol',m[2],m[1]);return}
  tutup();
  if(m=l.match(/^>>\s*(.*)$/)){hekCss();out.push('<div class="hek"><span class="hek-t">JAWABAN</span>'+isi(m[1])+'</div>');return}
   if(m=l.match(/^>\s*(.*)$/)){out.push('<blockquote>'+isi(m[1])+'</blockquote>');return}
  if(/[\u0600-\u06FF]/.test(l)&&!/[A-Za-z]/.test(l)){out.push('<p class="ar" dir="rtl">'+isi(l)+'</p>');return}
  out.push('<p'+(KOTAK.test(l)?' class="kot"':'')+'>'+isi(l)+'</p>')});
 tutup();return out.join('')}
function aiAnsHtml(t){return richHtml(t,function(x){return x.replace(/\[(\d{1,2})\]/g,'<sup class="ref" data-ref="$1">$1</sup>')})}
/* ---------- Tanya AI: jawaban katalog (tanpa AI), riwayat obrolan ---------- */
ICONS.history=['M3 12a9 9 0 1 0 3-6.7L3 8','M3 3v5h5','M12 7v5l4 2'];

/* nama latin diseragamkan: "Al-Ghozali", "Imam Ghazali", "al-Ghazāli" -> "gazali" */
function kn(s){return String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[’'`ʿʾ‘]/g,'').replace(/\b(al|an|as|ar|at|ad|az|asy|ash|adz|ats|ul)-/g,' ').replace(/\b(al|an|asy)\b/g,' ').replace(/[^a-z0-9]+/g,' ').trim().split(' ').map(function(t){
 return t.replace(/gh/g,'g').replace(/kh/g,'k').replace(/d[zh]/g,'d').replace(/t[hs]/g,'t').replace(/s[yh]/g,'s').replace(/zh/g,'z').replace(/q/g,'k').replace(/f?ph/g,'f').replace(/oe/g,'u').replace(/o/g,'a').replace(/e/g,'i').replace(/(.)\1+/g,'$1').replace(/iy$|y$/,'i')}).filter(Boolean)}
function knSet(words){var o={};kn(words).forEach(function(w){o[w]=1});return o}
/* kata yang terlalu umum untuk mengenali seorang pengarang */
var AUSTOP=knSet('imam syekh syaikh sheikh kiai kyai kh habib sayyid sayyidina hafizh al-hafizh ustadz buya teungku tengku bin ibn ibnu abu abi abul muhammad ahmad abdullah abdul abdur abdurrahman ali umar hasan husain ibrahim yahya ismail salim mustafa kitab dan tim penyusun penyempurnaan tafsir kementerian agama ri nadzam al-qadhi qadhi syamsuddin badruddin jamaluddin tajuddin zainuddin syarafuddin burhanuddin syihabuddin hajar');
var JDSTOP=knSet('kitab matan matn syarah syarh hasyiyah al an fi li wa ala min ilm ilmu fathul tafsir sahih shahih mukhtashar risalah nadzam');
function auGroups(d){var m={};d.books.forEach(function(b){var a=d.authors[b.aid];if(!a)return;var g=m[a.id]||(m[a.id]={a:a,books:[],keys:knSet(a.name)});g.books.push(b)});return Object.keys(m).map(function(k){return m[k]})}
function cariPengarang(d,q){var w=kn(q),best=0,out=[];auGroups(d).forEach(function(g){var n=0;w.forEach(function(t){if(g.keys[t]&&!AUSTOP[t]&&t.length>2)n++});if(!n)return;
  /* Ibnu Hajar: "hajar" sendirian cukup bila didahului ibnu */
  if(n>best){best=n;out=[g]}else if(n===best)out.push(g)});
 if(!out.length&&/ibn?u? hajar/i.test(q))out=auGroups(d).filter(function(g){return /ibnu hajar/i.test(g.a.name)});
 return out.sort(function(a,b){return b.books.length-a.books.length})}
function cariJudul(d,q){var s=kn(q).join('');var res=[];d.books.forEach(function(b){var t=kn(b.title),penuh=t.join(''),dua=t.slice(0,2).join(''),skor=0;
  if(penuh.length>=5&&s.indexOf(penuh)>-1)skor=penuh.length+100;else if(t.length>2&&dua.length>=9&&s.indexOf(dua)>-1)skor=dua.length;else{var khas=t.filter(function(x){return !JDSTOP[x]&&x.length>=5});if(khas.length===1&&t.length<=3&&s.indexOf(khas[0])>-1)skor=khas[0].length-1}
  if(skor)res.push({b:b,s:skor})});if(!res.length)return [];res.sort(function(a,b){return b.s-a.s});var top=res[0].s;return res.filter(function(r){return r.s>=top-2}).slice(0,8).map(function(r){return r.b})}
function cariFan(d,q){var w=' '+kn(q).join(' ')+' ';var alias={fikih:/fi[kq]/i,fiqih:/fi[kq]/i,fiqh:/fi[kq]/i,hadis:/had[iy]/i,hadits:/had[iy]/i};var low=q.toLowerCase();
 return Object.keys(d.fans).filter(function(f){if(!d.fans[f])return false;if(w.indexOf(' '+kn(f).join(' ')+' ')>-1)return true;return Object.keys(alias).some(function(k){return low.indexOf(k)>-1&&alias[k].test(f)})})}
function daftarJudul(bs){return bs.map(function(b,i){return (i+1)+'. '+b.title+(b.txt?' (teks digital)':'')}).join('\n')}
var CATATAN='Ini hanya kitab yang tersedia di Mujadid Turats, bukan seluruh karya beliau.';
/* pertanyaan tentang isi aplikasi dijawab langsung dari data: pasti, cepat, dan tidak memotong jatah */
function aiKatalog(q,d){var s=q.toLowerCase().replace(/[?!.]/g,' ');
 if(/\b(hukum|syarat|rukun|batal|membatalkan|sah|wajib|sunn?ah|haram|makruh|boleh|bolehkah|cara|niat|dalil|menurut|pendapat|jelaskan|terangkan|uraikan|bagaimana|kenapa|mengapa|maksud|artinya|makna|i.?rab|tafsir|hadis|hadits|isi bab|pembahasan)\b/.test(s))return null;
 var tanyaDaftar=/\b(berapa|daftar|sebutkan|list|tampilkan|apa saja|apa aja)\b[\w\s'’-]{0,24}\b(kitab\w*|karya\w*|karangan\w*|buku)|\b(kitab\w*|karya\w*|karangan\w*)\b[\w\s'’-]{0,6}\b(apa saja|apa aja|apa|berapa)\b|\bkitab-?kitab\b|\b(ada|punya|tersedia)\w*\b[\w\s'’-]{0,16}\b(kitab\w*|karya\w*|karangan\w*)|\b(karya|karangan)(nya)?\s+(imam|syekh|syaikh|habib|sayyid|kh|ibnu|al|an|as)\b|\bkitabnya\b|\bkaryanya\b/.test(s);
 var tanyaPenulis=/\b(pengarang|penulis|penyusun|mushannif|muallif|karya siapa|karangan siapa)\b|\bsiapa\b[\w\s]{0,14}\b(menulis|mengarang|menyusun)\b/.test(s);
 var tanyaSiapa=/^\s*(siapa(kah)?|biografi|riwayat hidup|profil)\b/.test(s);
 var au=cariPengarang(d,q),jd=cariJudul(d,q);
 if(tanyaPenulis&&jd.length){return{jawab:jd.map(function(b){return '**'+b.title+'** karya '+(autName(b)||'(pengarang belum dicatat)')+'.'}).join('\n'),cards:jd.map(function(b){return b.id})}}
 if(tanyaDaftar&&au.length){var cards=[];var j=au.map(function(g){g.books.forEach(function(b){cards.push(b.id)});return 'Di Mujadid Turats ada **'+g.books.length+' kitab** karya '+g.a.name+':\n'+daftarJudul(g.books)}).join('\n');
  return{jawab:j+'\n'+(au.length>1?'Ada '+au.length+' pengarang yang namanya cocok. ':'')+CATATAN,cards:cards,au:au.length===1?au[0].a.id:null}}
 if(tanyaSiapa&&au.length===1&&!jd.length){var g=au[0],bio=g.a.biography;if(bio&&!/^Pengarang kitab /.test(bio))return{jawab:'**'+g.a.name+'**\n'+bio+'\nKaryanya di Mujadid Turats: '+g.books.length+' kitab.',cards:g.books.map(function(b){return b.id}),au:g.a.id};return null}
 var fn=cariFan(d,q);
 if(tanyaDaftar&&fn.length&&!jd.length&&!/\b(imam|syekh|syaikh|habib|karya|karangan)\b/.test(s)){var bs=d.books.filter(function(b){return fn.indexOf(b.fan)>-1});return{jawab:'Ada **'+bs.length+' kitab** untuk fan '+fn.join(', ')+' di Mujadid Turats'+(bs.length>15?'. Sebagian di antaranya:':':')+'\n'+daftarJudul(bs.slice(0,15)),cards:bs.slice(0,15).map(function(b){return b.id}),fan:fn[0]}}
 if(/\bberapa\b[\w\s]{0,20}\b(kitab|pengarang)\b/.test(s)&&!au.length&&!jd.length&&/\b(aplikasi|di sini|disini|semua|total|jumlah|mujadid|tersedia)\b|^\s*(ada )?berapa (jumlah )?(kitab|pengarang)\s*$/.test(s)){var tx=d.books.filter(function(b){return b.txt}).length;return{jawab:'Saat ini ada **'+d.books.length+' kitab** ('+tx+' teks digital dan '+(d.books.length-tx)+' PDF/katalog) dari **'+auGroups(d).length+' pengarang**.',cards:[]}}
 if(tanyaDaftar&&jd.length&&/\b(ada|punya|tersedia)/.test(s))return{jawab:'Ada. Berikut yang cocok di Mujadid Turats:\n'+jd.map(function(b){return '**'+b.title+'** karya '+autName(b)+(b.txt?', teks digital':'')}).join('\n'),cards:jd.map(function(b){return b.id})};
 return null}
/* data katalog yang relevan, untuk dijawab AI bila polanya tidak dikenali di atas */
function katalogData(d,q,cari){var teks=q+' '+(cari||[]).join(' '),au=cariPengarang(d,teks).slice(0,4),jd=cariJudul(d,teks),fn=cariFan(d,teks),blok=[],ids=[];
 au.forEach(function(g){blok.push('Pengarang: '+g.a.name+(g.a.arabic_name?' ('+g.a.arabic_name+')':'')+'. Jumlah kitabnya di aplikasi: '+g.books.length+'. '+(g.a.biography||'')+' Judul: '+g.books.map(function(b){return b.title+' [fan '+b.fan+']'}).join('; '));g.books.forEach(function(b){ids.push(b.id)})});
 jd.slice(0,6).forEach(function(b){blok.push('Kitab: '+b.title+(b.ar?' ('+b.ar+')':'')+'. Pengarang: '+autName(b)+'. Fan: '+b.fan+(b.mz?'. Mazhab: '+b.mz:'')+(b.vol>1?'. Jilid: '+b.vol:'')+(b.pages?'. Halaman: '+b.pages:'')+(b.rel?'. Hubungan karya: '+b.rel:'')+'. '+(b.desc||''));ids.push(b.id)});
 fn.slice(0,3).forEach(function(f){var bs=d.books.filter(function(b){return b.fan===f});blok.push('Fan '+f+': '+bs.length+' kitab. '+bs.slice(0,30).map(function(b){return b.title+' ('+autName(b)+')'}).join('; '))});
 var gs=auGroups(d).sort(function(a,b){return b.books.length-a.books.length});
 blok.push('Ringkasan aplikasi: '+d.books.length+' kitab, '+gs.length+' pengarang. Jumlah per fan: '+Object.keys(d.fans).filter(function(f){return d.fans[f]}).map(function(f){return f+' '+d.fans[f]}).join(', ')+'.');
 if(!au.length&&!jd.length)blok.push('Pengarang dan jumlah kitabnya: '+gs.map(function(g){return g.a.name+' '+g.books.length}).join('; '));
 return{nukilan:blok.slice(0,5).map(function(t,i){return{n:i+1,kitab:'DATA KATALOG',hal:'',teks:t.slice(0,1300)}}),cards:ids.filter(function(x,i){return ids.indexOf(x)===i}).slice(0,12)}}

/* ---------- obrolan ---------- */
var CHAT=null,AIBUSY=false,AIINFO=null;
function newId(){var a=new Uint8Array(12);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(x){return (x%36).toString(36)}).join('')}
function chatBaru(){return{id:newId(),title:'',msgs:[]}}
function chatKeep(){try{sessionStorage.setItem('mt_chat2',JSON.stringify(Object.assign({u:(S&&S.user&&S.user.id)||''},CHAT)))}catch(e){}}
function chatRestore(){try{var c=JSON.parse(sessionStorage.getItem('mt_chat2')||'null');if(c&&c.msgs&&c.u===((S&&S.user&&S.user.id)||''))return{id:c.id,title:c.title,msgs:c.msgs}}catch(e){}return null}
/* simpan ke akun; obrolan panjang diringankan supaya tetap di bawah batas */
function chatSave(c){if(!c.msgs.length)return Promise.resolve();var ms=c.msgs.slice(-40).map(function(m){var o=Object.assign({},m);delete o.step;if(o.hits)o.hits=o.hits.slice(0,8).map(function(h){var x=Object.assign({},h);delete x.panjang;return x});return o});
 var besar=function(){return new Blob([JSON.stringify(ms)]).size>200000};for(var i=0;i<ms.length&&besar();i++){if(ms[i].hits){ms[i]=Object.assign({},ms[i]);delete ms[i].hits}}while(ms.length>2&&besar())ms.shift();
 return rpc('turats_chat_save',{p_id:c.id,p_title:c.title,p_messages:ms}).catch(function(){})}
function cardsHtml(m){var bs=(m.cards||[]).map(bookBy).filter(Boolean);if(!bs.length&&!m.au)return '';return '<div class="kcards">'+bs.slice(0,20).map(function(b){return '<a href="#/kitab/'+encodeURIComponent(b.id)+'">'+cover(b,74)+'<b>'+esc(b.title)+'</b></a>'}).join('')+'</div>'+(m.au?'<a class="kall" href="#/pengarang/'+encodeURIComponent(m.au)+'">Buka halaman pengarang '+ic('chevron-right',13,2.6)+'</a>':'')+(m.fan?'<a class="kall" href="#/katalog?fan='+encodeURIComponent(m.fan)+'">Semua kitab fan '+esc(m.fan)+' '+ic('chevron-right',13,2.6)+'</a>':'')}
function dtHtml(m,mi){if(!m.kueri||m.kat||m.step)return '';hekCss();
  if(m.dtBusy)return '<div class="dt"><button type="button" class="dtb busy"><span class="dots"><i></i><i></i><i></i></span>Mencari dalil tambahan…</button></div>';
  var habis=m.dtMax&&(m.dtn||0)>=m.dtMax;
  return '<div class="dt">'+(habis?'<small>Penelusuran sudah diperluas sejauh mungkin untuk pertanyaan ini.</small>':'<button type="button" class="dtb" data-dt="'+mi+'">'+ic('search',16,2.4)+'Cari dalil tambahan</button><small>Menelusuri lagi dengan kata kunci lebih luas. Nukilan baru ditambahkan di bawah daftar ini.</small>')+(m.dtNol?'<span class="dtn">Belum ada nukilan baru yang cocok kali ini.</span>':'')+'</div>'}
function aiMsgHtml(m,mi){if(m.r==='u')return '<div class="msg-u rise">'+esc(m.t)+'</div>';
 var h='<div class="msg-a" data-m="'+mi+'">';
 if(m.step)h+=jjHidup(m)||'<div class="bub think"><span class="dots"><i></i><i></i><i></i></span><span>'+esc(m.step)+'</span></div>';
 else h+=jjRingkas(m);
 if(m.ayat)h+=ayatHtml(m.ayat);
 if(m.jawab)h+='<div class="bub rise">'+aiAnsHtml(m.jawab)+'<div class="acts"><button type="button" data-aksi="salin">'+ic('copy',14,2.2)+'Salin</button><button type="button" data-aksi="wa">Bagikan ke WhatsApp</button></div><div class="bnote">'+(m.kat?(m.free?'Dihitung langsung dari katalog aplikasi. Tidak memotong jatah.':'Disusun AI dari data katalog aplikasi.'):'Disusun AI dari nukilan di bawah. Periksa teks aslinya, dan tanyakan kepada ustadz untuk keputusan hukum.')+'</div></div>';
 h+=cardsHtml(m);
 if(m.err)h+='<div class="bub err rise">'+esc(m.err)+(m.upg?'<br><a class="upg" href="#/pro">'+(m.upg==='isi'?'Isi saldo Tanya AI':'Lihat Mujadid Pro')+'</a>':'')+'</div>';
 if(m.hits&&m.hits.length)h+='<div class="hits"><div class="hh">'+ic('book-open',15)+m.hits.length+' nukilan dari '+Object.keys(m.hits.reduce(function(a,x){a[x.slug]=1;return a},{})).length+' kitab</div>'+m.hits.map(function(x,n){return aiHitHtml(x,m.words||[],n)}).join('')+'</div>'+dtHtml(m,mi);
 return h+'</div>'}
function sisaHtml(){var i=AIINFO;if(!i||!i.ai)return '<span>&nbsp;</span>';var a=i.ai,t=['<b>'+a.free_left+'</b> dari '+a.free_daily+' pertanyaan hari ini'];if(!i.pro&&a.free_expired)t=['Masa coba Tanya AI gratis sudah berakhir'];
 if(i.pro&&a.unlim_until)t=['Tanya AI <b>tanpa batas</b> sampai '+tgl(a.unlim_until)];
 else if(i.pro){if(a.saldo>0||sisaPecah(a))t.push('saldo <b>'+sld(a)+'</b>')}
 return '<span>'+t.join(' · ')+'</span><a href="'+(i.pro?'#/pro?isi=1':'#/pro')+'">'+ic(i.pro?'sparkles':'crown',15,2.4)+(i.pro?(a.unlim_until?'Perpanjang':'Isi saldo'):'Lihat Pro')+'</a>'}
function jatahHabis(){var i=AIINFO;if(!i||!i.ai||i.admin)return false;var a=i.ai;if(a.unlim_until)return false;return a.free_left<=0&&!(i.pro&&a.saldo>0)}
function habisIsi(){var p=AIINFO&&AIINFO.pro,fx=!p&&AIINFO&&AIINFO.ai&&AIINFO.ai.free_expired;return '<span class="hbi">'+ic(p?'sparkles':'crown',30,2.2)+'</span><b>'+(p?'Jatah dan saldo Tanya AI habis':(fx?'Masa coba Tanya AI gratis berakhir':'Jatah Tanya AI hari ini habis'))+'</b><p>'+(p?'Isi saldo untuk bertanya lagi sekarang, atau tunggu jatah harian besok.':(fx?'Tanya AI gratis hanya untuk '+((AIINFO.ai&&AIINFO.ai.free_days)||7)+' hari pertama sejak akun dibuat. Buka Mujadid Pro untuk terus bertanya.':'Buka Mujadid Pro untuk jatah lebih banyak, atau coba lagi besok.'))+'</p><a class="btn w" href="'+(p?'#/pro?isi=1':'#/pro')+'">'+ic(p?'sparkles':'crown',19)+(p?'Isi saldo Tanya AI':'Lihat Mujadid Pro')+'</a>'}
function popHabis(){if(document.querySelector('.ov.habis'))return;var o=document.createElement('div');o.className='ov habis';o.innerHTML='<div class="dlg hbk">'+habisIsi()+'<button type="button" class="linkb" data-x>Nanti saja</button></div>';document.body.appendChild(o);o.onclick=function(e){if(e.target===o||e.target.closest('a,[data-x]'))o.remove()}}
var DITAWARI=false;function habisKartu(){var e=$('#habis');if(!e)return;var h=jatahHabis();if(h&&!DITAWARI&&!AIBUSY){DITAWARI=true;popHabis()}e.innerHTML=h?'<div class="hbk card rise">'+habisIsi()+'</div>':''}
function sisaMuat(){rpc('turats_my_pro').then(function(me){AIINFO=me;var e=$('#sisa');if(e)e.innerHTML=sisaHtml();habisKartu()}).catch(function(){})}
function hariGrup(s){var d=new Date(s),n=new Date(),a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),sel=Math.ceil((a-d)/864e5);return sel<=0?'Hari ini':sel<=1?'Kemarin':sel<=7?'7 hari terakhir':'Lebih lama'}
function drawerOpen(){var o=document.createElement('div');o.className='ov side';o.innerHTML='<aside class="drw" role="dialog" aria-label="Riwayat obrolan"><div class="dh"><b>Riwayat obrolan</b><button type="button" class="sb" data-x aria-label="Tutup">'+ic('plus',18,2.6).replace('<svg','<svg style="transform:rotate(45deg)"')+'</button></div><button type="button" class="btn w" data-new>'+ic('plus',17,2.6)+'Obrolan baru</button><div class="dl"><div class="skel" style="height:52px"></div></div><p class="dn">Obrolan terhapus otomatis setelah 1 bulan tidak dipakai.</p></aside>';
 document.body.appendChild(o);var tutup=function(){o.remove()};
 o.onclick=function(e){if(e.target===o)tutup()};$('[data-x]',o).onclick=tutup;
 $('[data-new]',o).onclick=function(){if(AIBUSY){toast('Tunggu jawaban selesai');return}tutup();CHAT=chatBaru();chatKeep();if(location.hash==='#/tanya')route();else location.hash='#/tanya'};
 var isi=function(){rpc('turats_chat_list').then(function(L){var el=$('.dl',o);if(!el)return;if(!L.length){el.innerHTML='<div class="dkosong">Belum ada obrolan tersimpan.</div>';return}var last='';
   el.innerHTML=L.map(function(c){var g=hariGrup(c.updated_at),h='';if(g!==last){h='<div class="dg2">'+g+'</div>';last=g}return h+'<div class="di'+(CHAT&&CHAT.id===c.id?' on':'')+'"><button type="button" data-c="'+esc(c.id)+'">'+esc(c.title)+'</button><button type="button" class="dx" data-h="'+esc(c.id)+'" aria-label="Hapus obrolan">'+ic('trash-2',15)+'</button></div>'}).join('')+'<button type="button" class="linkb red" data-all>Hapus semua riwayat</button>';
   el.querySelectorAll('[data-c]').forEach(function(b){b.onclick=async function(){if(AIBUSY){toast('Tunggu jawaban selesai');return}try{var c=await rpc('turats_chat_get',{p_id:b.dataset.c});if(!c){toast('Obrolan sudah tidak ada');return isi()}CHAT={id:c.id,title:c.title,msgs:c.messages};chatKeep();tutup();if(location.hash==='#/tanya')route();else location.hash='#/tanya'}catch(e){toast(errMsg(e))}}});
   var hapus=async function(id){try{await rpc('turats_chat_delete',{p_id:id});if(CHAT&&(id==='*'||CHAT.id===id)){CHAT=chatBaru();chatKeep();tutup();route();return}isi()}catch(e){toast(errMsg(e))}};
   el.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){if(b.classList.contains('yakin')){hapus(b.dataset.h)}else{b.classList.add('yakin');b.textContent='Hapus?';setTimeout(function(){if(b.isConnected){b.classList.remove('yakin');b.innerHTML=ic('trash-2',15)}},3000)}}});
   var all=$('[data-all]',el);all.onclick=function(){if(all.dataset.y){hapus('*')}else{all.dataset.y=1;all.textContent='Ketuk sekali lagi untuk menghapus semuanya'}}}).catch(function(){var el=$('.dl',o);if(el)el.innerHTML='<div class="dkosong">Riwayat belum bisa dimuat.</div>'})};
 isi()}

/* ---------- Tanya satu kitab: pilih satu kitab teks, pertanyaan hanya ditelusuri di kitab itu ---------- */
var AIKITAB=(function(){try{var v=JSON.parse(localStorage.getItem('mt_k1')||'null');return v&&v.slug?v:null}catch(e){return null}})();
var K1SEG=null;
function k1Css(){if(document.getElementById('k1css'))return;var st=document.createElement('style');st.id='k1css';st.textContent=
 '.ruang button.k1chip{display:inline-flex;align-items:center;gap:6px;max-width:200px}.ruang button.k1chip b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}.ruang button.k1chip .ic{display:flex;flex:none;align-self:auto;font-size:inherit;font-weight:inherit;color:inherit}'+
 '.k1ov{position:fixed;inset:0;z-index:500;background:rgba(11,27,58,.46);display:flex;align-items:flex-end;justify-content:center;animation:k1f .18s}'+
 '.k1sh{width:min(560px,100%);max-height:86vh;display:flex;flex-direction:column;background:#fff;border-radius:26px 26px 0 0;padding:10px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -18px 50px rgba(11,27,58,.3);animation:k1u .26s cubic-bezier(.2,.8,.2,1)}'+
 '.k1g{width:42px;height:5px;border-radius:9px;background:#D4DDEE;margin:0 auto 12px}.k1sh h3{margin:0;font-size:19px;color:#0B1B3A}.k1sh p{margin:4px 0 12px;font-size:13px;color:#566580;line-height:1.45}'+
 '.k1q{display:flex;align-items:center;gap:9px;height:48px;padding:0 14px;border-radius:16px;border:1.5px solid #CFDCF5;background:#F5F8FE;color:#2457B8}.k1q:focus-within{border-color:#2F6BD6;background:#fff}.k1q input{flex:1;min-width:0;border:0;outline:0;background:transparent;font:600 16px/1.2 inherit;font-family:inherit;color:#0B1B3A}'+
 '.k1l{overflow-y:auto;margin:12px -4px 0;padding:0 4px;-webkit-overflow-scrolling:touch;min-height:120px}.k1h{font-size:11.5px;font-weight:800;color:#566580;letter-spacing:.05em;text-transform:uppercase;margin:4px 4px 8px}'+
 '.k1r{display:flex;width:100%;align-items:center;gap:12px;text-align:left;padding:9px 10px;margin:0 0 7px;border:1px solid #E1E8F4;border-radius:16px;background:linear-gradient(180deg,#fff,#F8FAFF);color:#0B1B3A;font-family:inherit;cursor:pointer}.k1r:active{background:#EEF4FF}'+
 '.k1t{flex:none;width:42px;height:58px;border-radius:3px 8px 8px 3px;display:flex;align-items:center;justify-content:center;text-align:center;padding:3px;box-shadow:0 6px 12px rgba(11,27,58,.25),inset 0 0 0 1px rgba(255,255,255,.08)}'+
 '.k1t i{font-style:normal;font-family:Amiri,"Scheherazade New","Geeza Pro",serif;font-size:11px;line-height:1.3;color:#F6D27A;overflow:hidden;max-height:50px}'+
 '.k1m{flex:1;min-width:0}.k1m b{display:block;font-size:14.5px;line-height:1.3}.k1m small{display:block;margin-top:2px;font-size:12px;color:#566580;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.k1c{flex:none;color:#9AA7C0;display:flex}'+
 '.k1e{padding:22px 10px;text-align:center;color:#566580;font-size:13.5px;line-height:1.55}'+
 '@keyframes k1u{from{transform:translateY(46px);opacity:.3}}@keyframes k1f{from{opacity:0}}'+
 '.ask{flex-wrap:wrap}#k1bar{order:-1;flex:0 0 100%;min-width:0}#k1bar:empty{display:none}'+
 '.k1b{display:flex;align-items:center;gap:9px;margin:0 0 6px -9px;padding:6px 7px 6px 6px;border-radius:19px 19px 12px 12px;background:linear-gradient(135deg,#EAF1FF,#F7FAFF);border:1px solid #CFDCF5;width:calc(100% + 2px);box-sizing:border-box}'+
 '.ask .k1b .k1bi{flex:none;width:32px;height:32px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#2F6BD6,#0E2A66);color:#fff}'+
 '.ask .k1b .k1bt{flex:1;min-width:0;width:auto;height:auto;border-radius:0;background:none;border:0;padding:0;display:block;text-align:left;color:#0B1B3A;font-family:inherit}.k1bt small{display:block;font-size:10.5px;font-weight:800;color:#566580;letter-spacing:.04em;text-transform:uppercase}.k1bt b{display:block;font-size:13.5px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '.ask .k1b .k1bx{flex:none;width:28px;height:28px;border-radius:50%;background:#fff;border:1px solid #D4E0F5;color:#566580;display:flex;align-items:center;justify-content:center;padding:0}';
 document.head.appendChild(st)}
function k1Simpan(){try{if(AIKITAB)localStorage.setItem('mt_k1',JSON.stringify(AIKITAB));else localStorage.removeItem('mt_k1')}catch(e){}}
function k1Set(b){if(b){AIKITAB={slug:b.txt.slug,title:String(b.title).replace(OCRX,' ').trim()};try{var r=JSON.parse(localStorage.getItem('mt_k1r')||'[]').filter(function(x){return x!==AIKITAB.slug});r.unshift(AIKITAB.slug);localStorage.setItem('mt_k1r',JSON.stringify(r.slice(0,6)))}catch(e){}}else AIKITAB=null;k1Simpan();if(K1SEG)K1SEG()}
function k1Bar(){var e=document.getElementById('k1bar');if(!e)return;var c=document.getElementById('chat');if(c)c.style.paddingBottom=AIKITAB?'142px':'';
 if(!AIKITAB){e.innerHTML='';return}
 e.innerHTML='<div class="k1b rise"><span class="k1bi">'+ic('book-open',17,2.2)+'</span><button type="button" class="k1bt" data-ubah aria-label="Ganti kitab"><small>Bertanya hanya di kitab</small><b>'+esc(AIKITAB.title)+'</b></button><button type="button" class="k1bx" data-lepas aria-label="Lepas kitab">'+ic('x',15,2.6)+'</button></div>';
 e.querySelector('[data-ubah]').onclick=k1Buka;
 e.querySelector('[data-lepas]').onclick=function(){if(AIBUSY){toast('Tunggu jawaban selesai');return}k1Set(null)}}
function k1Buka(){if(AIBUSY){toast('Tunggu jawaban selesai, atau ketuk tombol stop');return}k1Css();if(document.querySelector('.k1ov'))return;
 var L=(D&&D.books?D.books:[]).filter(function(b){return b.txt&&b.txt.slug}),o=document.createElement('div');o.className='k1ov';o.setAttribute('dir','ltr');
 o.innerHTML='<div class="k1sh" role="dialog" aria-label="Pilih kitab"><div class="k1g"></div><h3>Tanya satu kitab</h3><p>Pilih kitabnya, lalu pertanyaanmu hanya ditelusuri di kitab itu. Tersedia '+L.length+' kitab teks.</p><div class="k1q">'+ic('search',18,2.2)+'<input type="search" id="k1i" placeholder="Cari judul atau pengarang, mis. Fathul Qarib" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></div><div class="k1l" id="k1l"></div></div>';
 document.body.appendChild(o);var inp=o.querySelector('#k1i'),lst=o.querySelector('#k1l'),tm=0,cur=[];
 function tutup(){o.remove();document.removeEventListener('keydown',esk)}
 function esk(e){if(e.key==='Escape')tutup()}document.addEventListener('keydown',esk);
 o.onclick=function(e){if(e.target===o)tutup()};
 function baris(b,n){var c1=/^#[0-9a-f]{6}$/i.test(b.color)?b.color:'#7b3927',ar=String(b.ar||b.title).replace(OCRX,' ').trim().split(/\s+/).slice(0,3).join(' ');
  return '<button type="button" class="k1r" data-n="'+n+'"><span class="k1t" style="background:linear-gradient(160deg,'+mix(c1,'#ffffff',.05)+','+c1+' 55%,'+mix(c1,'#000000',.55)+')"><i>'+esc(ar)+'</i></span><span class="k1m"><b>'+esc(String(b.title).replace(OCRX,' ').trim())+'</b><small>'+esc([autName(b),b.fan].filter(Boolean).join(' · '))+'</small></span><span class="k1c">'+ic('chevron-right',18,2.4)+'</span></button>'}
 function gambar(q){q=String(q||'').trim();var h='';
  if(!q){try{cur=JSON.parse(localStorage.getItem('mt_k1r')||'[]').map(function(s){return bookBy('teks-'+s)}).filter(Boolean)}catch(e){cur=[]}
   h=cur.length?'<div class="k1h">Terakhir dipakai</div>'+cur.map(baris).join(''):'<div class="k1e">Ketik judul kitab atau nama pengarang di atas.<br>Contoh: <b>Fathul Qarib</b>, <b>Ihya</b>, <b>Alfiyah</b>, atau tulisan Arabnya.</div>'}
  else{cur=crKitab(L,q).slice(0,30);h=cur.length?'<div class="k1h">'+cur.length+(cur.length>=30?'+':'')+' kitab ditemukan</div>'+cur.map(baris).join(''):'<div class="k1e">Tidak ada kitab teks dengan nama itu.<br>Hanya kitab yang teksnya sudah ada di aplikasi yang bisa ditanya satu per satu. Coba ejaan lain.</div>'}
  lst.innerHTML=h;lst.scrollTop=0}
 lst.onclick=function(e){var b=e.target.closest&&e.target.closest('.k1r');if(!b)return;var bk=cur[+b.dataset.n];if(!bk)return;k1Set(bk);tutup();toast('Bertanya hanya di '+AIKITAB.title);var q=document.getElementById('askq');if(q)setTimeout(function(){try{q.focus()}catch(e){}},60)};
 inp.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){gambar(inp.value)},110)};
 gambar('');setTimeout(function(){try{inp.focus()}catch(e){}},120)}
var RUANG_DAFTAR=[['','Otomatis'],['fikih','Fikih'],['nahwu','Nahwu & Sharaf'],['tafsir','Tafsir'],['hadis','Hadis'],['tasawuf','Tasawuf'],['akidah','Akidah'],['sirah','Sirah'],['akhlak','Akhlak']];
var AIRUANG=(function(){try{var v=localStorage.getItem('mt_ruang')||'';return RUANG_DAFTAR.some(function(x){return x[0]===v})?v:''}catch(e){return ''}})();
function ruangNama(){for(var i=0;i<RUANG_DAFTAR.length;i++)if(RUANG_DAFTAR[i][0]===AIRUANG)return RUANG_DAFTAR[i][1];return 'Otomatis'}
function ruangHtml(){return '<div class="ruang" id="ruang"><span>Ruang:</span>'+RUANG_DAFTAR.map(function(x){return '<button type="button" data-r="'+x[0]+'" class="'+(x[0]===AIRUANG&&!AIKITAB?'on':'')+'">'+x[1]+'</button>'+(x[0]===''?'<button type="button" data-k="1" class="k1chip'+(AIKITAB?' on':'')+'">'+ic('book-open',14,2.4)+'<b>'+(AIKITAB?esc(AIKITAB.title):'Satu kitab')+'</b></button>':'')}).join('')+'</div>'}
function ruangCss(){if(document.getElementById('ruangcss'))return;var st=document.createElement('style');st.id='ruangcss';st.textContent='.ruang{display:flex;gap:6px;overflow-x:auto;margin:0 0 10px;padding:2px 2px 6px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.ruang::-webkit-scrollbar{display:none}.ruang span{flex:none;align-self:center;font-size:11.5px;font-weight:800;color:#566580}.ruang button{flex:none;height:32px;padding:0 13px;border-radius:99px;border:1px solid #D4E0F5;background:#fff;color:#2457B8;font-size:12.5px;font-weight:800}.ruang button.on{background:linear-gradient(135deg,#2F6BD6,#0E2A66);border-color:transparent;color:#fff}';document.head.appendChild(st)}
async function vTanya(){if(!S){gate();return}aiHangat();var d=await load();setTab('tanya');app.style.padding='';
 if(!(AIBUSY&&CHAT)){CHAT=CHAT||chatRestore()||chatBaru();CHAT.msgs.forEach(function(m){if(m.step){delete m.step;if(!m.jawab&&!m.err)m.err='Pertanyaan ini terhenti. Silakan tanyakan lagi.'}})}
 var ntx=d.books.filter(function(b){return b.txt}).length;
 var SUG=['Apa saja yang membatalkan wudhu?','Jelaskan i’rab fa’il dalam Alfiyah','Apa tafsir ayat Kursi menurut al-Jalalain?','Ada berapa kitab karya Imam al-Ghazali?'];
 app.innerHTML=topbar()+'<div class="cbar"><button type="button" id="hist">'+ic('history',16,2.4)+'Riwayat</button><button type="button" id="clr">'+ic('plus',15,2.6)+'Obrolan baru</button></div><div class="sisa" id="sisa">'+sisaHtml()+'</div>'+ruangHtml()+'<div id="chat"></div><div id="habis"></div><form class="ask" id="askf"><div id="k1bar"></div><textarea id="askq" rows="1" maxlength="400" placeholder="Tulis pertanyaan Anda…" aria-label="Pertanyaan"></textarea><button id="askb" aria-label="Kirim">'+ic('arrow-left',20,2.6).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button></form>';
 var box=$('#chat'),inp=$('#askq');sisaMuat();
 $('#hist').onclick=drawerOpen;
 $('#clr').onclick=function(){if(AIBUSY){toast('Tunggu jawaban selesai');return}CHAT=chatBaru();chatKeep();draw()};
 function draw(scroll){if(!box.isConnected)return;var chat=CHAT.msgs;if(!chat.length){box.innerHTML='<section class="aihero rise"><span class="aiem">'+brandMark(64)+'</span><h1>Tanya AI</h1><p>Tanya apa saja dari kitab turats: fikih, nahwu, tafsir, hadis, tasawuf, akidah. Sebut nama kitabnya, mis. “jelaskan bab wudhu di Fathul Qarib”, dan pencarian dibatasi di kitab itu. Atau ketuk <b>Satu kitab</b> di atas untuk memilih kitabnya langsung. Jawaban disertai nukilan dari '+ntx+' kitab teks yang bisa langsung dibuka.</p></section><div class="sugs">'+SUG.map(function(s){return '<button type="button" class="sug">'+ic('chevron-right',14,2.6)+esc(s)+'</button>'}).join('')+'</div>';box.querySelectorAll('.sug').forEach(function(x){x.onclick=function(){ask(x.textContent)}});return}
  box.innerHTML=chat.map(aiMsgHtml).join('');
  box.querySelectorAll('.acts [data-aksi]').forEach(function(bt){bt.onclick=function(){var wrap=bt.closest('.msg-a'),mi=+wrap.dataset.m,mm=CHAT.msgs[mi],qu=''; for(var z=mi-1;z>=0;z--){if(CHAT.msgs[z].r==='u'){qu=CHAT.msgs[z].t;break}}
   var tx=(qu?'Pertanyaan: '+qu+'\n\n':'')+String(mm&&mm.jawab||'').replace(/\[\d{1,2}\]/g,'').replace(/^>>\s*/gm,'').replace(/\*\*/g,'*').replace(/^###\s*/gm,'').replace(/[ \t]+\n/g,'\n').trim()+'\n\n— Mujadid Turats · kitab.solusisantri.com';
   if(bt.dataset.aksi==='salin')copyText(tx);else window.open('https://wa.me/?text='+encodeURIComponent(tx),'_blank','noopener')}});
  box.querySelectorAll('.ref').forEach(function(r){r.onclick=function(){var wrap=r.closest('.msg-a'),c=wrap.querySelectorAll('.hit')[+r.dataset.ref-1];if(c){c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.add('flash');setTimeout(function(){c.classList.remove('flash')},1600)}}});
  box.querySelectorAll('[data-dt]').forEach(function(b){b.onclick=function(){dalilTambah(+b.dataset.dt)}});if(scroll==='bottom')app.scrollTop=app.scrollHeight;else if(scroll==='ans'){var l=box.querySelectorAll('.msg-u');if(l.length)app.scrollTop=l[l.length-1].offsetTop-70}}
 async function dalilTambah(mi){var c=CHAT,m=c.msgs[mi];if(!m||m.dtBusy||AIBUSY||!m.kueri)return;m.dtBusy=true;draw();var baru=[],lama=(m.hits||[]).length,gagal=false;
   try{var kw=[];m.kueri.forEach(function(g){g.forEach(function(w){if(kw.indexOf(w)<0)kw.push(w)})});
    var sc=m.sc,tetap=!!(sc&&sc.slugs&&sc.slugs.length),lg=[];for(var z=0;z<kw.length&&lg.length<8;z++)lg.push([kw[z],kw[(z+1)%kw.length]]);
    var pl=[];if(!tetap&&sc&&sc.fan)pl.push([m.kueri,null]);if(lg.length)pl.push([lg,sc||null]);if(!tetap&&lg.length)pl.push([lg,null]);m.dtMax=pl.length;
    var ada={};(m.hits||[]).forEach(function(h){ada[h.slug+'|'+h.page]=1});
    for(var i=m.dtn||0;i<pl.length&&!baru.length;i++){m.dtn=i+1;var r=await aiCari(pl[i][0],null,pl[i][1]);(r.hits||[]).forEach(function(h){var k=h.slug+'|'+h.page;if(!ada[k]&&baru.length<8&&bookBy('teks-'+h.slug)){ada[k]=1;var o=Object.assign({},h);delete o.v;delete o.panjang;baru.push(o)}})}
    if(baru.length){m.hits=(m.hits||[]).concat(ibUrut(baru));(m.words||[]).length||(m.words=[])}}
   catch(e){gagal=true;if(m.dtn)m.dtn--;toast(e&&e.status&&e.message?e.message:'Pencarian tambahan belum berhasil. Coba lagi.')}
   m.dtBusy=false;m.dtNol=!gagal&&!baru.length;draw();chatSave(c);
   if(baru.length){setTimeout(function(){var hs=box.querySelectorAll('.hits .hit'),h=hs[lama];if(h){h.scrollIntoView({behavior:'smooth',block:'center'});h.classList.add('flash');setTimeout(function(){h.classList.remove('flash')},1800)}},120);toast(baru.length+' nukilan tambahan ditemukan')}}
function tombol(){var x=document.getElementById('askb');if(!x)return;trCss();if(!x.__asli)x.__asli=x.innerHTML;var s=!!(AIBUSY&&AIJOB);x.classList.toggle('stop',s);x.setAttribute('aria-label',s?'Hentikan':'Kirim');x.type=s?'button':'submit';x.innerHTML=s?'<i></i>':x.__asli;x.onclick=s?function(e){e.preventDefault();e.stopPropagation();if(AIJOB)AIJOB.henti()}:null}
 function konAmbil(c){var o=[],ms=(c&&c.msgs)||[];for(var i=ms.length-1;i>=1&&o.length<2;i--){var a=ms[i],u=ms[i-1];if(a&&a.r==='a'&&!a.kat&&typeof a.jawab==='string'&&a.jawab&&u&&u.r==='u')o.unshift({q:String(u.t||'').slice(0,220),a:a.jawab.replace(/[*#>`_]/g,'').replace(/\[\d+\]/g,'').replace(/\s+/g,' ').trim().slice(0,500)})}return o}
 async function ask(q){q=String(q||'').trim();if(q.length<5){toast('Tulis pertanyaan yang lebih lengkap');return}if(AIBUSY){toast('Tunggu jawaban selesai, atau ketuk tombol stop');return}
  try{if(K1SEG)K1SEG()}catch(e0){}var c=CHAT,kon=konAmbil(c);AIBUSY=true;var m={r:'a',step:'Memahami pertanyaan…',jejak:[]};if(!c.title)c.title=q.slice(0,90);c.msgs.push({r:'u',t:q},m);inp.value='';inp.style.height='';
  var ctl=new AbortController(),J={m:m,t0:Date.now(),sig:ctl.signal,stop:false,baca:[],tunda:0,q:q};AIJOB=J;
  var redraw=function(sc){var live=$('#chat');if(live&&CHAT===c){box=live;draw(sc)}tombol()};
  function gambar(){if(J.tunda||J.selesai)return;J.tunda=setTimeout(function(){J.tunda=0;if(J.selesai||CHAT!==c)return;var el=document.getElementById('jj');if(!el)return;var dekat=app.scrollHeight-app.scrollTop-app.clientHeight<160;el.outerHTML=jjHidup(m);if(dekat)app.scrollTop=app.scrollHeight},180)}
  function det(){return (Date.now()-J.t0)/1000}
  function langkah(judul,ket,tag){var x={j:judul,k:ket||'',d:det()};if(tag)x.tag=tag;m.jejak.push(x);gambar();return x}
  var jam=setInterval(function(){var w=document.getElementById('jjw');if(w)w.textContent=mmss(det());var cc=document.getElementById('jjc');if(cc)cc.textContent=JJC[Math.floor(det()/2.2)%JJC.length]},500);
  J.henti=function(){if(J.stop)return;J.stop=true;ctl.abort()};
  var xIdx=null,xBaca=null,kitabDibaca={},nBaca=0,ntx2=ntx;
  J.indeks=function(n,tot,words){if(!xIdx){xIdx=langkah('Menelusuri indeks '+ntx2+' kitab','',(words||[]).slice(0,14))}xIdx.k=n+'/'+tot+' kata';xIdx.bar=Math.round(n/Math.max(tot,1)*100);gambar()};
  J.lembar=function(n,tot,slug,pg){var b=bookBy('teks-'+slug),nama=b?b.title:slug;if(!xBaca)xBaca=langkah('Membaca lembar kandidat','');nBaca=n;kitabDibaca[nama]=1;xBaca.k=n+'/'+tot+' · sedang: '+nama;xBaca.bar=Math.round(n/Math.max(tot,1)*100);m.step='Membaca '+nama+'…';J.baca.push({kitab:nama,hal:(pg.v>1?'juz '+pg.v+' · ':'')+'hlm '+pg.p,teks:String(pg.t||'').replace(/§/g,'').replace(/\s+/g,' ').slice(0,150)});if(J.baca.length>6)J.baca.shift();gambar()};
  draw('bottom');tombol();
  try{var kt=aiKatalog(q,d);if(kt){m.kat=1;m.free=1;m.jawab=kt.jawab;m.cards=kt.cards;m.au=kt.au;m.fan=kt.fan;return}
   if(Date.now()-HANGAT>40000){try{aiHangat()}catch(eh){}}   /* di belakang layar: tidak lagi menahan pertanyaan */
   langkah('Memahami pertanyaan');m.step='Memahami pertanyaan…';
   var arabOnly=/^[؀-ۿ\s؟?]+$/.test(q),kueri,tiket=null;
   if(arabOnly){kueri=[q.replace(/[؟?]/g,'').split(/\s+/)]}else{var k=await aiApi({langkah:'kunci',tanya:q,ruang:AIKITAB?'':AIRUANG,satu:AIKITAB?AIKITAB.slug:undefined,konteks:kon.length?kon:undefined},J);kueri=k.kueri||[];tiket=k.tiket;if(k.tolak){m.err=k.tolak;return}
    if(k.mandiri&&kon.length)langkah('Dipahami sebagai',k.mandiri);
    if(k.ayat){m.ayat=k.ayat;langkah('Ayat dikenali dan dicocokkan dengan mushaf',k.ayat.ref)}
    if(k.beralih==='tafsir'){alihRuang('tafsir');langkah('Pertanyaan Anda termasuk fan Tafsir','Penelusuran dialihkan ke kitab-kitab tafsir')}
    if(k.jenis==='katalog'){m.step='Memeriksa katalog…';langkah('Memeriksa katalog');var kd=katalogData(d,q,k.cari),ja=await aiApi({langkah:'jawab',tiket:tiket,tanya:q,nukilan:kd.nukilan},J);m.kat=1;m.jawab=ja.jawab;m.cards=kd.cards;return}
    var kw=[];kueri.forEach(function(g){g.forEach(function(w){if(kw.indexOf(w)<0)kw.push(w)})});if(kw.length)langkah('Kata kunci Arab disiapkan','',kw.slice(0,14))}
   if(!k&&AIKITAB)k={slugs:[AIKITAB.slug],kitab:[AIKITAB.title]};
   var sc=null;if(AIKITAB&&(!k||!k.slugs||!k.slugs.length)){sc={slugs:[AIKITAB.slug]};langkah('Dibatasi pada satu kitab',AIKITAB.title)}else if(k&&k.slugs&&k.slugs.length){sc={slugs:k.slugs};langkah(AIKITAB?'Dibatasi pada satu kitab':'Dibatasi pada kitab yang Anda sebut',(k.kitab||[]).join(', '))}else if(k&&k.fan){sc={fan:k.fan};langkah('Fokus ke bidang yang ditanyakan','',[])}
   m.step=(sc&&sc.slugs?'Menelusuri '+(k.kitab||[]).join(', '):'Menelusuri '+ntx+' kitab')+'…';gambar();
   var r=await aiCari(kueri,J,sc);
   if(sc&&sc.fan&&!r.hits.length){langkah('Bidang itu belum menemukan, memperluas ke semua kitab');r=await aiCari(kueri,J)}if(!r.hits.length&&kw&&kw.length>=3&&!(sc&&sc.slugs)){langkah('Belum ada yang pas, mencoba kata kunci yang lebih longgar');var lg=[];for(var z=0;z<kw.length&&lg.length<8;z++)lg.push([kw[z],kw[(z+1)%kw.length]]);r=await aiCari(lg,J,sc&&sc.fan?sc:null);if(!r.hits.length&&sc&&sc.fan)r=await aiCari(lg,J)}
   r.hits=ibUrut(r.hits);m.kueri=kueri;m.sc=sc||null;m.dtn=0;m.hits=r.hits.map(function(h){var o=Object.assign({},h);delete o.v;return o});m.words=r.words;
   var nk=Object.keys(kitabDibaca);if(xBaca){xBaca.k=nBaca+' lembar dari '+nk.length+' kitab';xBaca.tag=null;delete xBaca.bar}
   if(!r.hits.length&&tiket&&!(sc&&sc.slugs)&&/Nahwu/.test((k&&k.fan)||'')){langkah('Tidak ada nukilan kitab, dianalisis dengan kaidah nahwu');m.step='Menyusun analisis nahwu…';redraw('ans');var jn=await aiApi({langkah:'jawab',tiket:tiket,tanya:q,nukilan:[]},J);m.jawab=jn.jawab;return}
   if(!r.hits.length){m.err=sc&&sc.slugs?'Belum ada nukilan yang cocok di '+(k.kitab||[]).join(', ')+'. Coba ungkapkan dengan kata lain, atau '+(AIKITAB?'lepas pilihan kitab di atas kolom pertanyaan':'tanyakan tanpa menyebut kitab')+' agar ditelusuri di semua kitab. Saya tidak menjawab tanpa sumber.':'Belum ada nukilan yang cocok di '+ntx+' kitab teks. Coba ungkapkan dengan kata lain. Saya tidak menjawab tanpa sumber.';return}
   var kh=[];r.hits.forEach(function(h){var b=bookBy('teks-'+h.slug),n2=b?b.title:h.slug;if(kh.indexOf(n2)<0)kh.push(n2)});langkah(r.hits.length+' nukilan cocok',kh.slice(0,4).join(', ')+(kh.length>4?' …':''));
   if(!tiket)return;
   var buka=r.hits.filter(function(h){return !h.kunci});
   if(!buka.length){var kb=null;try{kb=await aiApi({langkah:'kembali',tiket:tiket,tanya:q},J)}catch(e0){}m.err='Ibarat yang cocok untuk pertanyaan ini ada di kitab Pro, jadi akun gratis belum bisa mendapat jawabannya.'+(kb&&kb.kembali?' Jatah Tanya AI Anda dikembalikan.':'');m.upg='pro';return}
   m.step='Menyusun jawaban dari nukilan…';langkah('Menyusun jawaban dari nukilan');redraw('ans');
   var jw=await aiApi({langkah:'jawab',tiket:tiket,tanya:q,konteks:kon.length?kon:undefined,mandiri:(k&&k.mandiri)||undefined,nukilan:buka.slice(0,6).map(function(h,i){var b=bookBy('teks-'+h.slug);return{n:i+1,kitab:b?b.title:h.slug,hal:(h.jz>1?'juz '+h.jz+' ':'')+'hlm '+h.hal,teks:h.panjang.slice(0,900)}})},J);
   m.jawab=jw.jawab}
  catch(e){var ada=m.hits&&m.hits.length?' Nukilan yang ditemukan tetap bisa dibuka di bawah.':'';m.upg=!J.stop&&e&&e.upgrade||undefined;if(m.upg)setTimeout(popHabis,350);
   m.err=J.stop?'Dihentikan.'+ada:e&&e.message==='SESI'?'Sesi masuk habis. Silakan masuk lagi.':e&&e.message==='JARINGAN'?'Jaringan terlalu lambat untuk memuat kitab. Periksa internet, lalu coba lagi.':(e&&e.status?e.message:'Layanan Tanya AI belum bisa dihubungi. Periksa internet, lalu coba lagi.')+ada}
  finally{J.selesai=true;clearInterval(jam);clearTimeout(J.tunda);var nk2=Object.keys(kitabDibaca).length;if((m.jejak||[]).length)m.ringkas=(J.stop?'Dihentikan setelah ':'Selesai dalam ')+mmss(det())+(nBaca?' · '+nBaca+' lembar dari '+nk2+' kitab dibaca':'');(m.jejak||[]).forEach(function(x){delete x.bar});delete m.step;(m.hits||[]).forEach(function(h){delete h.panjang});AIBUSY=false;AIJOB=null;if(CHAT===c)chatKeep();redraw('ans');chatSave(c);sisaMuat()}}
 $('#askf').onsubmit=function(e){e.preventDefault();ask(inp.value);try{inp.blur()}catch(x){}};   /* tutup keyboard saat kirim: di iPhone keyboard menutupi kartu proses/jawaban */
 ruangCss();k1Css();(function(){var rw=document.getElementById('ruang');if(AIKITAB&&!bookBy('teks-'+AIKITAB.slug)){AIKITAB=null;k1Simpan()}
  function ph(){inp.placeholder=AIKITAB?'Tanya seputar '+AIKITAB.title+'…':AIRUANG?'Tanya seputar '+ruangNama()+'…':'Tulis pertanyaan Anda…'}
  function seg(){if(rw){Array.prototype.forEach.call(rw.querySelectorAll('button'),function(y){if(y.hasAttribute('data-k')){y.classList.toggle('on',!!AIKITAB);var bb=y.querySelector('b');if(bb)bb.textContent=AIKITAB?AIKITAB.title:'Satu kitab'}else y.classList.toggle('on',!AIKITAB&&(y.getAttribute('data-r')||'')===AIRUANG)})}k1Bar();ph()}
  K1SEG=seg;seg();
  if(rw)rw.onclick=function(e){if(e.target.closest&&e.target.closest('button[data-k]')){k1Buka();return}var b=e.target.closest&&e.target.closest('button[data-r]');if(!b)return;AIRUANG=b.getAttribute('data-r')||'';try{localStorage.setItem('mt_ruang',AIRUANG)}catch(x){}if(AIKITAB){AIKITAB=null;k1Simpan()}seg()}})();
 inp.oninput=function(){inp.style.height='auto';inp.style.height=Math.min(110,inp.scrollHeight)+'px'};
 inp.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask(inp.value)}};
 draw('ans');tombol()}
async function vKoleksi(){var d=await load();setTab('profil');var fav=lget('mt_fav').map(bookBy).filter(Boolean),rec=lget('mt_rec').map(bookBy).filter(Boolean);
 app.innerHTML=topbar('#/profil')+'<h1 style="margin-top:0">Koleksi saya</h1><div class="sh" style="margin-top:14px"><h2>Tersimpan</h2></div>'+(fav.length?gridBooks(fav):empty('bookmark','Belum ada kitab tersimpan','Ketuk Simpan di halaman kitab untuk menaruhnya di sini.<br><a class="btn" style="margin-top:14px" href="#/katalog">'+ic('library',18)+'Jelajahi katalog</a>'))+
 (rec.length?'<div class="sh"><h2>Terakhir dibaca</h2></div>'+gridBooks(rec):'')}
async function vPengarang(id){var d=await load();var a=d.authors[id];setTab('katalog');if(!a){app.innerHTML=topbar('#/katalog')+empty('info','Pengarang tidak ditemukan','');return}
 var bs=d.books.filter(function(b){return b.aid===id}),fs={};bs.forEach(function(b){fs[b.fan]=1});
 app.innerHTML=topbar('#/katalog')+'<div class="dhero rise"><span class="av em">'+syekh(92)+'</span><h1>'+esc(a.name)+'</h1>'+(a.arabic_name?'<div class="ar">'+esc(a.arabic_name)+'</div>':'')+'<div class="tags"><span class="tag">'+bs.length+' kitab</span><span class="tag">'+Object.keys(fs).length+' fan</span></div></div>'+(a.biography?'<div class="card"><h3>Tentang pengarang</h3><p>'+esc(a.biography)+'</p></div>':'')+'<div class="sh"><h2>Karya di Mujadid Turats</h2></div>'+gridBooks(bs)+(bs.length?'':empty('book-open','Belum ada kitab','Karya pengarang ini belum ditambahkan.'))}
var authMode='masuk',afterLogin=null,gateMsg=null;
function gate(m){afterLogin=location.hash;gateMsg=m||'Masuk atau buat akun dulu untuk membuka kitab.';authMode='masuk';location.hash='#/profil'}
function mtLihat(b){try{if(!b||!b.id)return;var m={},now=Date.now();try{m=JSON.parse(localStorage.getItem('mt_lh')||'{}')}catch(e){}if(m[b.id]&&now-m[b.id]<18e5)return;m[b.id]=now;for(var k in m)if(now-m[k]>18e5)delete m[k];try{localStorage.setItem('mt_lh',JSON.stringify(m))}catch(e){}api('/rest/v1/rpc/turats_lihat',{method:'POST',json:{p_book:String(b.id),p_title:String(b.title||'').slice(0,160)}}).catch(function(){api('/rest/v1/rpc/increment_turats_book_view',{method:'POST',json:{book_id:b.id}}).catch(function(){})})}catch(e){}}
function logAct(t,id,meta){if(S)api('/rest/v1/rpc/log_turats_activity',{method:'POST',json:{p_event_type:t,p_book_id:id||null,p_metadata:meta||{}}}).catch(function(){})}
async function dl(b,url){if(!url){toast('Berkas belum tersedia');return}try{var ok=await api('/rest/v1/rpc/claim_turats_book_download',{method:'POST',json:{p_book_id:b.id}});if(!ok){var pi=null;try{pi=await rpc('turats_pay_info')}catch(e2){}if(await ask2('Khusus Pro','Akun gratis bisa mengunduh dari kitab gratis saja. Mujadid Pro membuka semua kitab selamanya.','Lihat Pro'))location.hash='#/pro';return}}catch(e){toast(/AUTH_REQUIRED/.test(String(e.message))?'Masuk dulu untuk mengunduh':errMsg(e));return}if(url.indexOf(WORKER+'/pdfs/')===0){var tkd=await token();if(!tkd){toast('Masuk dulu untuk mengunduh');location.hash='#/profil';return}var sbd=await sbCek(url);if(sbd){url=sbd.u+'?download='+encodeURIComponent(sbd.u.split('/').pop())}else url=(await wCek())?lewatSini(url,true)+'&t='+encodeURIComponent(tkd):url+(url.indexOf('?')<0?'?':'&')+'t='+encodeURIComponent(tkd)}var a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.download='';document.body.appendChild(a);a.click();a.remove();toast('Unduhan dimulai')}
function dayLab(s){var n=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];var x=new Date(s+'T00:00:00');return n[x.getDay()]}
function actHtml(x){var days=(x.days||[]),t=x.totals||{},last=days.slice(-14),mx=1,useMin=last.some(function(k){return k.minutes>0});last.forEach(function(k){var v=useMin?k.minutes:k.reads;if(v>mx)mx=v});
 var streak=0;for(var i=days.length-1;i>=0;i--){var on=days[i].reads>0||days[i].minutes>0;if(on)streak++;else if(i===days.length-1)continue;else break}
 var sum14=last.reduce(function(a,k){return a+k.minutes},0);var lim=t.download_limit||0,dn=t.downloads||0;
 return '<div class="card" style="margin-top:16px"><h3>Aktivitas baca</h3><div class="chart">'+last.map(function(k){var v=useMin?k.minutes:k.reads,h=v>0?Math.max(8,Math.round(v/mx*100)):4;return '<div class="cb" title="'+esc(k.d)+': '+k.minutes+' menit, '+k.reads+' kali buka"><i class="'+(v>0?'on':'')+'" style="height:'+h+'%"></i><span>'+dayLab(k.d)+'</span></div>'}).join('')+'</div><p class="csub">'+(useMin?'Menit membaca per hari, 14 hari terakhir ('+Math.round(sum14)+' menit).':'Jumlah kitab dibuka per hari, 14 hari terakhir.')+'</p>'+
 '<div class="dg" style="margin-top:12px"><div><b>'+(t.books_read||0)+'</b><span>Kitab dibaca</span></div><div><b>'+(t.minutes||0)+'</b><span>Menit membaca</span></div><div><b>'+streak+'</b><span>Hari beruntun</span></div></div></div>'+
 '<div class="card"><h3>Kuota unduh</h3><p>'+dn+' dari '+lim+' kitab terpakai'+(lim>dn?' · sisa '+(lim-dn):' · kuota habis')+'</p><span class="bar" style="--fg:'+(lim>dn?'#2457B8':'#C0392B')+';margin-top:10px"><i style="width:'+(lim?Math.min(100,Math.round(dn/lim*100)):100)+'%"></i></span></div>'}
ICONS.globe=['M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20','M2 12h20','M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20'];ICONS.activity=['M22 12h-4l-3 9L9 3l-3 9H2'];
var BHS={id:'Bahasa Indonesia',ar:'العربية',en:'English'};
function bahasaKini(){var l=localStorage.getItem('mt_lang');return BHS[l]?l:'id'}
function pmi(href,icn,t,sub){return '<a class="mi" href="'+href+'"><i>'+ic(icn,22)+'</i><b>'+t+(sub||'')+'</b>'+ic('chevron-right',20)+'</a>'}
function pgrup(t,isi){return '<div class="pgt">'+t+'</div><div class="menu pgm">'+isi+'</div>'}
function namaSaya(){var u=(S&&S.user)||{},m=u.user_metadata||{};return m.display_name||m.full_name||m.name||(u.email||'').split('@')[0]||'Pembaca'}
function kepala(j){return '<div class="top"><a class="ib" href="#/profil" aria-label="Kembali">'+ic('arrow-left',20,2.4)+'</a><h2 style="flex:1;margin-left:12px;font-size:21px">'+j+'</h2></div>'}
function vBahasa(){var k=bahasaKini();app.innerHTML=kepala('Bahasa / Language')+'<p class="hint" style="margin:2px 2px 12px">Bahasa antarmuka aplikasi. Isi kitab tetap dalam bahasa aslinya.</p><div class="bhsl">'+['id','ar','en'].map(function(c){return '<button type="button" class="bhs'+(c===k?' on':'')+'" data-l="'+c+'" data-noi><span class="bk2">'+c.toUpperCase()+'</span><b>'+BHS[c]+'</b><i>'+(c===k?ic('check',18,3):'')+'</i></button>'}).join('')+'</div>';
 app.querySelectorAll('[data-l]').forEach(function(x){x.onclick=function(){if(x.dataset.l===bahasaKini())return;localStorage.setItem('mt_lang',x.dataset.l);location.hash='#/profil';location.reload()}})}
function vAkun(){var u=S.user||{},name=namaSaya();app.innerHTML=kepala('Ubah nama')+'<form class="card" id="fnm"><label class="f" style="margin-top:0"><span>NAMA TAMPILAN</span><input class="in" id="sn" value="'+esc(name)+'" maxlength="40"></label><button class="btn w" style="margin-top:14px" id="snb">Simpan nama</button></form>';
 $('#fnm').onsubmit=async function(e){e.preventDefault();var v=$('#sn').value.trim();if(!v){toast('Nama tidak boleh kosong');return}var b=$('#snb');b.disabled=true;try{var r=await api('/auth/v1/user',{method:'PUT',json:{data:{display_name:v}}});if(r&&r.id){S.user=r;saveS(S)}api('/rest/v1/turats_profiles',{method:'POST',json:{user_id:u.id,display_name:v,updated_at:new Date().toISOString()},prefer:'resolution=merge-duplicates,return=minimal'}).catch(function(){});toast('Nama disimpan');location.hash='#/profil'}catch(er){toast(errMsg(er));b.disabled=false}}}
function vSandi(){var u=S.user||{},am=u.app_metadata||{},pr=am.providers||[am.provider||'email'],pakaiEmail=pr.indexOf('email')>-1;
 function f(id,t,ac){return '<label class="f"><span>'+t+'</span><input class="in" id="'+id+'" type="password" autocomplete="'+ac+'" placeholder="Minimal 6 karakter"></label>'}
 app.innerHTML=kepala('Ubah kata sandi')+'<form class="card" id="fsd" novalidate>'+(pakaiEmail?f('s0','KATA SANDI LAMA','current-password'):'<p class="hint" style="margin:0 0 4px">Akun Anda masuk lewat Google. Isi kata sandi baru bila ingin bisa masuk juga dengan email.</p>')+f('s1','KATA SANDI BARU','new-password')+f('s2','ULANGI KATA SANDI BARU','new-password')+'<div id="sdm"></div><button class="btn w" style="margin-top:14px" id="spb">Ganti kata sandi</button></form>';
 function pesan(k,t){$('#sdm').innerHTML='<div class="msg '+k+'">'+esc(t)+'</div>'}
 $('#fsd').onsubmit=async function(e){e.preventDefault();var lama=pakaiEmail?$('#s0').value:'',a=$('#s1').value,c=$('#s2').value;if(a.length<6){pesan('e','Kata sandi minimal 6 karakter');return}if(a!==c){pesan('e','Ulangan kata sandi tidak sama');return}var b=$('#spb');b.disabled=true;
  try{if(pakaiEmail){try{var j=await api('/auth/v1/token?grant_type=password',{method:'POST',json:{email:u.email,password:lama}});setSess(j)}catch(er){if(er.status===400){pesan('e','Kata sandi lama salah');b.disabled=false;return}throw er}}await api('/auth/v1/user',{method:'PUT',json:{password:a}});toast('Kata sandi diganti');location.hash='#/profil'}catch(er){pesan('e',errMsg(er));b.disabled=false}}}
function vTampilan(){app.innerHTML=kepala('Tampilan baca')+'<div class="card"><div class="pref"><div><b>Mode malam di pembaca</b><small>Halaman PDF dibuka gelap</small></div><button class="tgl '+(localStorage.getItem('mt_night')==='1'?'on':'')+'" id="tn" aria-label="Mode malam"><i></i></button></div>'+
 '<div class="pref"><div><b>Tampilan katalog</b><small>Jumlah kolom bawaan</small></div><span class="dens"><button data-pc="2" class="'+(cols()===2?'on':'')+'">'+ic('layout-grid',16)+'</button><button data-pc="3" class="'+(cols()===3?'on':'')+'">'+ic('menu',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button></span></div>'+
 '<div class="pref" style="display:block"><div><b>Tampilan teks kitab</b><small>Ukuran huruf & jenis huruf saat membaca kitab teks</small></div><div id="rfhost" style="margin-top:10px"></div></div>'+
 '<div class="pref"><div><b>Hapus riwayat baca</b><small>Menghapus "Lanjutkan membaca" di perangkat ini</small></div><button class="btn r" id="hr" style="height:40px;padding:0 14px">Hapus</button></div></div>';
 $('#tn').onclick=function(){var on=localStorage.getItem('mt_night')!=='1';localStorage.setItem('mt_night',on?'1':'0');this.classList.toggle('on',on)};
 rfPanel($('#rfhost'),function(){var t=$('#tn');if(t)t.classList.toggle('on',localStorage.getItem('mt_night')==='1')});
 app.querySelectorAll('[data-pc]').forEach(function(x){x.onclick=function(){localStorage.setItem('mt_cols',x.dataset.pc);app.querySelectorAll('[data-pc]').forEach(function(y){y.classList.toggle('on',y===x)})}});
 $('#hr').onclick=function(){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg"><b>Hapus riwayat baca?</b><p>Daftar terakhir dibaca dan halaman terakhir tiap kitab di perangkat ini akan dihapus. Grafik aktivitas di akun tidak berubah.</p><div class="dr"><button class="btn g" id="no">Batal</button><button class="btn r" id="ya">Hapus</button></div></div>';document.body.appendChild(o);$('#no',o).onclick=function(){o.remove()};$('#ya',o).onclick=function(){Object.keys(localStorage).forEach(function(k){if(k==='mt_rec'||k==='mt_last'||k.indexOf('mt_pg|')===0)localStorage.removeItem(k)});o.remove();toast('Riwayat dihapus')}}}
function vAktivitas(){app.innerHTML=kepala('Aktivitas baca')+'<div id="act"><div class="skel" style="height:170px"></div></div>';api('/rest/v1/rpc/get_my_turats_activity',{method:'POST',json:{p_days:30}}).then(function(x){var a=$('#act');if(a)a.innerHTML=actHtml(x)}).catch(function(){var a=$('#act');if(a)a.innerHTML=''})}

/* ===== Ringkasan kitab: kumpulan teks yang disorot (stabilo), dibaca langsung dari data stabilo di perangkat ===== */
function rgData(){var out=[];try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!k||k.indexOf('mt_hl')!==0)continue;var m=k.split('|'),teks=m[0]==='mt_hlt';if(!teks&&m[0]!=='mt_hl')continue;
  var o=null;try{o=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}if(!o||!o.p)continue;var n=0,pg=0;for(var q in o.p){var L=o.p[q]||[];if(L.length){n+=L.length;pg++}}if(!n)continue;
  var id=teks?'teks-'+m[1]:m[1],b=null;try{b=bookBy(id)}catch(e){}
  out.push({key:k,teks:teks,slug:teks?m[1]:'',id:id,judul:(b&&b.title)||o.j||m[1],n:n,pg:pg,o:o})}}catch(e){}
 out.forEach(function(x){var u=+x.o.u||0;if(!u)for(var q in x.o.p)(x.o.p[q]||[]).forEach(function(s){if(+s[5]>u)u=+s[5]});x.u=u});
 out.sort(function(a,b){return (b.u-a.u)||a.judul.localeCompare(b.judul)});return out}
function rgRingkas(){var a=rgData(),n=0;a.forEach(function(x){n+=x.n});return{k:a.length,n:n}}
function rgCopy(s){try{return navigator.clipboard.writeText(s)}catch(e){return Promise.reject(e)}}
function rgCov(x,w){var b=null;try{b=bookBy(x.id)}catch(e){}return b?'<span class="rgcv">'+cover(b,w)+'</span>':'<span class="rgcv rgnc" style="width:'+w+'px;height:'+Math.round(w*1.45)+'px">'+ic('book-open',22)+'</span>'}
async function vRingkasan(){await load();setTab('profil');var q=parseQ().k||'',all=rgData();
 if(!q){app.innerHTML=ringKepala('Ringkasan kitab','#/profil')+'<p class="rgd">Kalimat yang kamu stabilo di pembaca kitab terkumpul di sini otomatis, per kitab.</p>'+(all.length?'<div class="rgl">'+all.map(function(x){return '<a class="rgr" href="#/profil/ringkasan?k='+encodeURIComponent(x.key)+'">'+rgCov(x,52)+'<span class="rgt"><b>'+esc(x.judul)+'</b><small>'+x.n+' sorotan &middot; '+x.pg+' lembar'+(x.teks?'':' &middot; PDF')+'</small></span>'+ic('chevron-right',20)+'</a>'}).join('')+'</div>':empty('highlighter','Belum ada ringkasan','Buka kitab teks, ketuk ikon stabilo, lalu sorot kalimat penting. Hasilnya muncul di sini.'));return}
 var x=all.filter(function(z){return z.key===q})[0];if(!x){location.hash='#/profil/ringkasan';return}
 function pages(){return Object.keys(x.o.p).map(Number).filter(function(i){return (x.o.p[i]||[]).length}).sort(function(a,b){return a-b})}
 function link(i){return x.teks?'#/teks/'+encodeURIComponent(x.slug)+'?p='+i:'#/baca/'+encodeURIComponent(x.id)+'?p='+i}
 function draw(){var h=ringKepala('Ringkasan kitab','#/profil/ringkasan')+'<div class="rgh">'+rgCov(x,78)+'<div class="rgt"><b>'+esc(x.judul)+'</b><small>'+x.n+' sorotan &middot; '+x.pg+' lembar</small></div></div>'
   +'<div class="rga">'+(x.teks?'<button type="button" class="btn" id="rgcp">'+ic('copy',18)+'<span>Salin</span></button>':'')+'<a class="btn g" href="'+(x.teks?'#/teks/'+encodeURIComponent(x.slug):'#/baca/'+encodeURIComponent(x.id))+'">'+ic('book-open',18)+'<span>Buka kitab</span></a></div>';
  if(!x.teks)h+='<p class="rgd">Kitab PDF: sorotan berupa tanda pada halaman, jadi yang bisa ditampilkan hanya nomor lembarnya.</p>';
  pages().forEach(function(i){h+='<section class="rgs"><a class="rgp" href="'+link(i)+'"><span>Lembar '+i+'</span>'+ic('chevron-right',16)+'</a>';
   x.o.p[i].forEach(function(s,j){h+='<div class="rgq">'+(x.teks?(s[4]?'<p dir="rtl" lang="ar">'+esc(s[4])+'</p>':'<p class="rgn">Teks belum tersalin. Buka lembar ini sekali, otomatis tersimpan.</p>'):'<p class="rgn">Sorotan pada lembar ini</p>')+'<button type="button" class="rgx" data-i="'+i+'" data-j="'+j+'" aria-label="Hapus sorotan">'+ic('x',15,2.4)+'</button></div>'});h+='</section>'});
  app.innerHTML=h;
  var cp=$('#rgcp');if(cp)cp.onclick=function(){var t=x.judul+'\n\n';pages().forEach(function(i){var L=x.o.p[i].filter(function(s){return s[4]});if(!L.length)return;t+='[Lembar '+i+']\n'+L.map(function(s){return s[4]}).join('\n')+'\n\n'});rgCopy(t.trim()).then(function(){toast('Ringkasan tersalin')}).catch(function(){toast('Tidak bisa menyalin di sini')})};
  [].forEach.call(app.querySelectorAll('.rgx'),function(b){b.onclick=function(){var i=+b.dataset.i,j=+b.dataset.j,L=x.o.p[i];if(!L)return;L.splice(j,1);if(!L.length)delete x.o.p[i];
   x.n=0;x.pg=0;for(var k in x.o.p){x.n+=x.o.p[k].length;x.pg++}
   try{if(x.n)localStorage.setItem(x.key,JSON.stringify(x.o));else{localStorage.removeItem(x.key);location.hash='#/profil/ringkasan';return}}catch(e){toast('Gagal menyimpan')}draw()}})}
 draw()}
function ringKepala(j,back){return '<div class="top"><a class="ib" href="'+back+'" aria-label="Kembali">'+ic('arrow-left',20,2.4)+'</a><h2 style="flex:1;margin-left:12px;font-size:21px">'+j+'</h2></div>'}
ICONS['flag']=['M4 22V4','M4 4h12l-2 4 2 4H4'];
async function vProfil(sub){setTab('profil');if(sub==='bahasa'){vBahasa();return}if(!S){if(parseQ().lupa){authMode='lupa'}else if(parseQ().daftar&&!parseQ().code){authMode='daftar'}var gm=gateMsg;gateMsg=null;drawAuth(gm?['o',gm]:undefined);return}
 if(sub==='akun'){vAkun();return}if(sub==='sandi'){vSandi();return}if(sub==='tampilan'){vTampilan();return}if(sub==='aktivitas'){vAktivitas();return}if(sub==='ringkasan'){vRingkasan();return}
 var u=S.user||{},name=namaSaya(),g=PGEN,adm=await isAdmin();if(g!==PGEN)return;
 app.innerHTML=topbar()+unduhKartu()+'<div class="pcard rise"><div class="phead"><span class="pav" data-noi>'+esc(name.slice(0,2).toUpperCase())+'</span><div data-noi><h1>'+esc(name)+'</h1><small>'+esc(u.email||'')+'</small></div>'+(adm?'<em>Admin</em>':'')+'</div><div id="procard"></div></div>'+
 pgrup('Akun',pmi('#/profil/akun','user','Ubah nama')+pmi('#/profil/sandi','lock','Ubah kata sandi'))+
 pgrup('Aplikasi',pmi('#/profil/bahasa','globe','Bahasa / Language','<small data-noi>'+BHS[bahasaKini()]+'</small>')+pmi('#/profil/tampilan','type','Tampilan baca','<small>Mode malam, ukuran huruf, kolom</small>')+apkBaris())+
 pgrup('Bantuan',pmi('#/bantuan','chat','Bantuan','<small>Tanya cara memakai aplikasi</small>')+pmi('/lapor/','flag','Laporkan kesalahan','<small>Teks kitab salah, aplikasi error, akun</small>')+(adm?pmi('#/admin/asisten','sparkles','Asisten AI admin','<small>Tanya data, ubah pengaturan dengan perintah</small>'):''))+
 pgrup('Pustaka',pmi('#/koleksi','bookmark','Koleksi saya','<small>'+lget('mt_fav').length+' tersimpan</small>')+pmi('#/offline','download','Kitab offline','<small>'+(Object.keys(OFFL).length?Object.keys(OFFL).length+' kitab di perangkat':'Baca tanpa internet')+'</small>')+pmi('#/profil/aktivitas','activity','Aktivitas baca')+(function(){var r=rgRingkas();return pmi('#/profil/ringkasan','highlighter','Ringkasan kitab','<small>'+(r.n?r.n+' sorotan dari '+r.k+' kitab':'Teks yang kamu stabilo terkumpul di sini')+'</small>')})()+pmi('#/ajukan','book-open','Ajukan kitab')+(AK.pro?'<a class="mi" href="'+WAG+'" target="_blank" rel="noopener"><i class="wagi">'+WAIC+'</i><b>Grup WhatsApp Pro</b>'+ic('chevron-right',20)+'</a>':'')+(adm?pmi('#/admin','library','Panel admin'):''))+
 '<div class="menu pgm" style="margin-top:18px"><button class="mi out" id="lo"><i>'+ic('log-out',22)+'</i><b>Keluar</b></button></div>'+CREDIT;
 proCard();
 $('#lo').onclick=function(){saveS(null);ADM=null;toast('Anda sudah keluar');vProfil()}}

var CREDIT='';
var GOOGLE=null;
function googleAda(){if(GOOGLE===null)GOOGLE=fetch(SB_URL+'/auth/v1/settings',{headers:{apikey:SB_KEY}}).then(function(r){return r.ok?r.json():null}).then(function(j){return !!(j&&j.external&&j.external.google)}).catch(function(){GOOGLE=null;return false});return GOOGLE}
function b64url(buf){return btoa(String.fromCharCode.apply(null,new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
var DI_APK=/MujadidApp\//.test(navigator.userAgent);
function alamatApp(){return location.origin+location.pathname.replace(/index\.html$/,'')}
function acakAlnum(n){var h='abcdefghijklmnopqrstuvwxyz0123456789',a=new Uint8Array(n),o='';crypto.getRandomValues(a);for(var i=0;i<n;i++)o+=h[a[i]%36];return o}
async function sha256hex(t){var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')}
async function masukGoogle(){var v=b64url(crypto.getRandomValues(new Uint8Array(48))),c=b64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
 var p={v:v,t:Date.now(),after:afterLogin||''},red=alamatApp();
 /* APK: Google dibuka di peramban HP dan kembali ke aplikasi lewat jembatan server (aplikasi menunggu & mengambil kode sendiri),
    tidak lagi bergantung pada tautan intent:// yang banyak peramban tidak menjalankan */
 if(DI_APK){try{var sid=acakAlnum(32),rh=acakAlnum(32),h=await sha256hex(rh);var r=await fetch('api/gbridge.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({aksi:'mulai',sid:sid,h:h})});if(r.ok){p.sid=sid;p.rh=rh;red=alamatApp()+'balik.html?sid='+sid}}catch(e){}}
 localStorage.setItem('mt_pkce',JSON.stringify(p));
 location.href=SB_URL+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(red)+'&code_challenge='+c+'&code_challenge_method=s256';
 if(p.sid){gbBanner(true);gbMulaiCek()}}
/* kembali dari Google: ?code=... ditukar menjadi sesi; hanya diterima bila peramban ini sendiri yang memulai */
async function kembaliGoogle(){var q=new URLSearchParams(location.search),code=q.get('code'),gagal=q.get('error_description')||q.get('error');
 if(q.get('gb')&&!code){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}gbCek();return}
 if(!code&&!gagal)return;
 var p=null;try{p=JSON.parse(localStorage.getItem('mt_pkce')||'null')}catch(e){}localStorage.removeItem('mt_pkce');
 if(!p&&!DI_APK&&/Android/.test(navigator.userAgent)){location.replace('balik.html'+location.search);return new Promise(function(){})}
 try{history.replaceState(null,'',location.pathname+'#/profil')}catch(e){}
 if(!p||Date.now()-p.t>15*60000){return}
 if(gagal){gateMsg='Masuk dengan Google dibatalkan atau gagal. Coba lagi.';return}
 try{var r=await fetch(SB_URL+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({auth_code:code,code_verifier:p.v})});var j=await r.json();if(!r.ok||!j.access_token)throw new Error('tukar');
  setSess(j);ADM=null;afterLogin=p.after||null;var baru=j.user&&j.user.created_at&&Date.now()-new Date(j.user.created_at)<3*60000;await sesudahMasuk(baru,true)}
 catch(e){gateMsg='Masuk dengan Google belum berhasil. Coba lagi.'}}
/* ---- jembatan masuk Google (APK): tunggu halaman balik.html menitipkan kode di server, ambil, lalu tukar menjadi sesi ---- */
var GBJALAN=false,GBT=null;
function gbBaca(){try{var p=JSON.parse(localStorage.getItem('mt_pkce')||'null');return p&&p.sid&&p.rh&&Date.now()-p.t<15*60000?p:null}catch(e){return null}}
function gbBanner(on){var e=document.getElementById('gbbar');if(!on){if(e)e.remove();return}if(e||!document.body)return;
 e=document.createElement('div');e.id='gbbar';e.setAttribute('data-noi','');e.style.cssText='position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 10px);z-index:450;background:#0B1B3A;color:#fff;border-radius:16px;padding:12px 14px;display:flex;gap:10px;align-items:center;font:600 13px/1.45 system-ui,sans-serif;box-shadow:0 12px 30px rgba(11,27,58,.35)';
 e.innerHTML='<span style="flex:1">Menunggu masuk Google selesai di peramban. Setelah selesai, kembali ke sini: Anda otomatis masuk.</span><button type="button" style="background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:10px;padding:8px 12px;font:700 13px system-ui,sans-serif">Batal</button>';
 e.querySelector('button').onclick=function(){try{localStorage.removeItem('mt_pkce')}catch(x){}gbBanner(false)};document.body.appendChild(e)}
function gbMulaiCek(){if(GBT)return;GBT=setInterval(function(){if(!gbBaca()){clearInterval(GBT);GBT=null;gbBanner(false);return}if(!document.hidden)gbCek()},2500)}
async function gbCek(){var p=gbBaca();if(!p){gbBanner(false);return}if(GBJALAN)return;GBJALAN=true;var j=null;
 try{var r=await fetch('api/gbridge.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({aksi:'ambil',sid:p.sid,r:p.rh})});
  if(r.status===404||r.status===403){try{localStorage.removeItem('mt_pkce')}catch(e){}gbBanner(false);GBJALAN=false;return}
  try{j=await r.json()}catch(e){}}catch(e){GBJALAN=false;return}
 try{
  if(j&&j.gagal){localStorage.removeItem('mt_pkce');gbBanner(false);toast('Masuk dengan Google dibatalkan atau gagal. Coba lagi.');return}
  if(j&&j.code){localStorage.removeItem('mt_pkce');gbBanner(false);
   try{var tr=await fetch(SB_URL+'/auth/v1/token?grant_type=pkce',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({auth_code:j.code,code_verifier:p.v})});var x=await tr.json();if(!tr.ok||!x.access_token)throw new Error('tukar');
    setSess(x);ADM=null;afterLogin=p.after||null;var baru=x.user&&x.user.created_at&&Date.now()-new Date(x.user.created_at)<3*60000;toast('Berhasil masuk');await sesudahMasuk(baru,true)}
   catch(e){toast('Masuk dengan Google belum berhasil. Coba lagi.')}}
 }finally{GBJALAN=false}}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&gbBaca())gbCek()});window.addEventListener('focus',function(){if(gbBaca())gbCek()});window.addEventListener('pageshow',function(){if(gbBaca())gbCek()});
setTimeout(function(){if(gbBaca()){gbBanner(true);gbMulaiCek();gbCek()}},900);
/* akun baru diarahkan langsung ke halaman berlangganan (bila penjualan dibuka) */
async function sesudahMasuk(baru,diam){logAct('login');var tujuan=afterLogin;afterLogin=null;
 if(tujuan==='#/pro'){try{var r=await Promise.all([rpc('turats_pay_info'),rpc('turats_my_pro')]);if(r[0].open&&!r[1].pro){LANJUT='#/';location.hash=baru?'#/pro?baru=1':'#/pro';return}}catch(e){}location.hash='#/pro';return}
 if(tujuan&&tujuan.indexOf('#/profil')!==0){location.hash=tujuan;return}
 if(location.hash===''||location.hash==='#/'){route()}else location.hash='#/'}
/* kembali dari tautan konfirmasi email: langsung masuk, lalu ke beranda */
function siapKelola(){if(!KELOLA||!S||S.user)return Promise.resolve();return token().then(function(t){return fetch(SB_URL+'/auth/v1/user',{headers:{apikey:SB_KEY,Authorization:'Bearer '+t}})}).then(function(r){return r.json()}).then(function(u){if(u&&u.id&&S){S.user=u;saveS(S)}})}
async function kembaliEmail(){var h=location.hash.replace(/^#/,'');if(h.indexOf('access_token=')<0)return;var q=new URLSearchParams(h),at=q.get('access_token'),rt=q.get('refresh_token');try{history.replaceState(null,'',location.pathname+'#/')}catch(e){}if(!at||!rt)return;
 try{var r=await fetch(SB_URL+'/auth/v1/user',{headers:{apikey:SB_KEY,Authorization:'Bearer '+at}});var u=await r.json();if(!r.ok||!u.id)return;setSess({access_token:at,refresh_token:rt,expires_in:+q.get('expires_in')||3600,user:u});ADM=null;logAct('login');toast('Akun Anda sudah aktif')}catch(e){}}
var LANJUT='#/';var AUTHKEEP={n:'',e:''};
var POLOS=' autocapitalize="none" autocorrect="off" spellcheck="false"';
function emailKeliru(em){var m=em.toLowerCase().match(/@(gmail\.con|gmail\.co|gmail\.cm|gmail\.comm|gmail\.id|gmai\.com|gmial\.com|gamil\.com|gnail\.com|gmil\.com|yahoo\.con)$/);return m?em.slice(0,em.length-m[1].length)+(m[1].indexOf('yahoo')===0?'yahoo.com':'gmail.com'):''}
function mintaMasuk(em,pw){return api('/auth/v1/token?grant_type=password',{method:'POST',json:{email:em,password:pw}})}
function devId(){try{var d=localStorage.getItem('mt_dev');if(!d||!/^[a-z0-9]{16,64}$/.test(d)){d='';var h='abcdefghijklmnopqrstuvwxyz0123456789',a=new Uint8Array(24);(window.crypto||window.msCrypto).getRandomValues(a);for(var i=0;i<24;i++)d+=h[a[i]%36];localStorage.setItem('mt_dev',d)}return d}catch(e){return ''}}
async function gerbangDaftar(aksi){var hd={'Content-Type':'application/json'},d=devId();if(d)hd['X-Dev']=d;var r;try{r=await fetch('api/daftar.php',{method:'POST',headers:hd,body:JSON.stringify({aksi:aksi})})}catch(e){return}
 if(r.status===429){var j=null;try{j=await r.json()}catch(e){}var er=new Error(j&&j.error||'Pendaftaran dibatasi. Coba lagi besok.');er.status=429;throw er}}
async function mintaDaftar(em,pw,nm){var baru=arguments.length>2;if(baru)await gerbangDaftar('izin');var j=await api('/auth/v1/signup',{method:'POST',json:{email:em,password:pw,data:nm?{display_name:nm,ref:prKode()}:{}}});if(baru&&j&&(j.access_token||(j.user&&j.user.id)))gerbangDaftar('selesai').catch(function(){});return j}
/* ---------- lupa kata sandi ---------- */
var LP={tahap:1,email:'',tiket:''};
async function lpMinta(o){var c=new AbortController(),t=setTimeout(function(){c.abort()},45000);
 try{var r=await fetch('api/lupa.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o),signal:c.signal}),j=null;try{j=await r.json()}catch(e){}
  if(!r.ok||!j){var er=new Error(j&&j.error||'Layanan belum bisa dihubungi. Coba lagi.');er.ulang=j&&j.ulang;throw er}return j}
 catch(e){if(e.name==='AbortError'||e.name==='TypeError')throw new Error('Sambungan ke server terputus. Coba lagi.');throw e}finally{clearTimeout(t)}}
function drawLupa(msg){var h=LP.tahap,f=function(lab,attr){return '<label class="f"><span>'+lab+'</span><input class="in" '+attr+'></label>'};
 app.innerHTML=topbar()+'<section class="hd rise"><div class="eb">LUPA KATA SANDI · LANGKAH '+h+' DARI 3</div><h1>'+['Masukkan email akun','Cek email Anda','Buat kata sandi baru'][h-1]+'</h1><p class="sub">'+[
  'Kami kirim kode 6 angka ke email itu.','Kalau email <b data-noi>'+esc(LP.email)+'</b> terdaftar, kodenya sudah dikirim. Periksa juga folder Spam.','Kode benar. Tulis kata sandi yang baru.'][h-1]+'</p></section><form id="lpf" class="card" style="margin-top:16px" novalidate>'+
  (h===1?f('EMAIL','type="email" name="email" autocomplete="email" placeholder="nama@email.com" value="'+esc(LP.email||AUTHKEEP.e)+'"'):h===2?f('KODE 6 ANGKA','name="kode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" style="text-align:center;font-size:24px;letter-spacing:.4em"'):f('KATA SANDI BARU','type="password" name="a" autocomplete="new-password" placeholder="Minimal 6 karakter"')+f('ULANGI KATA SANDI','type="password" name="b" autocomplete="new-password" placeholder="Ketik sekali lagi"')+'<label class="lps"><input type="checkbox" id="lps"><span>Tampilkan kata sandi</span></label>')+
  (msg?'<div class="msg '+msg[0]+'">'+esc(msg[1])+'</div>':'')+'<button class="btn w" style="margin-top:16px" id="lpb">'+['Kirim kode','Verifikasi kode','Simpan dan masuk'][h-1]+'</button>'+(h===2?'<button type="button" class="linkb" id="lpu" style="display:block;margin:12px auto 0">Kirim ulang kode</button>':'')+'</form><button type="button" class="linkb" id="lpk" style="display:block;margin:16px auto">Kembali ke halaman masuk</button>'+CREDIT;
 var F=$('#lpf'),B=$('#lpb');
 $('#lpk').onclick=function(){LP={tahap:1,email:'',tiket:''};authMode='masuk';if(location.hash!=='#/profil')location.hash='#/profil';else drawAuth()};
 if($('#lps'))$('#lps').onchange=function(){F.a.type=F.b.type=this.checked?'text':'password'};
 if($('#lpu'))$('#lpu').onclick=function(){var x=this;x.disabled=true;lpMinta({aksi:'minta',email:LP.email}).then(function(){drawLupa(['o','Kode baru dikirim.'])},function(e){drawLupa(['e',e.message])})};
 if(h===2)F.kode.oninput=function(){this.value=this.value.replace(/\D/g,'').slice(0,6)};
 F.onsubmit=async function(e){e.preventDefault();var v;
  if(h===1){v=F.email.value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v))return drawLupa(['e','Isi email yang benar.']);LP.email=AUTHKEEP.e=v}
  if(h===2&&F.kode.value.length!==6)return drawLupa(['e','Isi 6 angka kode dari email.']);
  if(h===3){if(F.a.value.length<6)return drawLupa(['e','Kata sandi minimal 6 karakter.']);if(F.a.value!==F.b.value)return drawLupa(['e','Ulangan kata sandi tidak sama.'])}
  var kode=h===2?F.kode.value:'',pw=h===3?F.a.value:'';B.disabled=true;B.textContent='Mohon tunggu…';
  try{if(h===1){await lpMinta({aksi:'minta',email:LP.email});LP.tahap=2;drawLupa()}
   else if(h===2){var j=await lpMinta({aksi:'cek',email:LP.email,kode:kode});LP.tiket=j.tiket;LP.tahap=3;drawLupa()}
   else{await lpMinta({aksi:'sandi',email:LP.email,tiket:LP.tiket,sandi:pw});
    try{var s2=await api('/auth/v1/token?grant_type=password',{method:'POST',json:{email:LP.email,password:pw}});LP={tahap:1,email:'',tiket:''};authMode='masuk';setSess(s2);ADM=null;toast('Kata sandi baru tersimpan');await sesudahMasuk(false)}
    catch(er){LP={tahap:1,email:'',tiket:''};authMode='masuk';drawAuth(['o','Kata sandi baru tersimpan. Silakan masuk.'])}}}
  catch(er){if(er.ulang)LP.tahap=1;drawLupa(['e',er.message])}}}
/* ---------- ajakan unduh aplikasi (hanya di peramban) ---------- */
ICONS.download=['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4','M7 10l5 5 5-5','M12 15V3'];
var LANDING='https://solusisantri.com/mujadid.html';try{var pk=JSON.parse(localStorage.getItem('mt_ref')||'null');if(pk&&pk.r)LANDING+='?ref='+encodeURIComponent(pk.r)}catch(e){}
function diPeramban(){return !/MujadidApp\//.test(navigator.userAgent)&&!navigator.standalone&&!(window.matchMedia&&matchMedia('(display-mode: standalone),(display-mode: fullscreen),(display-mode: minimal-ui)').matches)}
function diIos(){return /iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&'ontouchend' in document)}
var APKURL='https://solusisantri.com/unduh/MujadidTurats.apk';
function apkBaris(){return DI_APK?'':pmi(APKURL,'download','Unduh aplikasi Android','<small>File APK untuk HP Android</small>')}
/* ---- grup WhatsApp anggota Pro ---- */
var WAG='https://chat.whatsapp.com/Hgt6NkHkCniLXVT084nGFF?s=cl&p=i&iam=2',WAGT=false;
var WAIC='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.9c-.3-.4.200-.4.700-1.400.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200c0 1.300.9 2.600 1.100 2.7.1.200 1.800 2.800 4.500 3.900 1.700.7 2.300.8 3.200.6.5-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3z"/></svg>';
function wagKunci(){return 'mt_wag_'+((S&&S.user&&S.user.id)||'')}
function wagPerlu(){if(!S||!S.user||!AK.pro||KELOLA)return false;if((S.user.user_metadata||{}).mt_wag)return false;try{var v=localStorage.getItem(wagKunci());if(v==='selesai'||v===new Date().toDateString())return false}catch(e){return false}return true}
function wagSelesai(){try{localStorage.setItem(wagKunci(),'selesai')}catch(e){}var u=S&&S.user;if(!u)return;u.user_metadata=Object.assign({},u.user_metadata,{mt_wag:1});api('/auth/v1/user',{method:'PUT',json:{data:{mt_wag:1}}}).catch(function(){})}
function wagNanti(){try{localStorage.setItem(wagKunci(),new Date().toDateString())}catch(e){}}
function popGrup(g,a){if(WAGT||!wagPerlu()||a==='baca'||a==='teks'||a==='pro'||a==='admin')return;
 setTimeout(function(){if(g!==PGEN||WAGT||!wagPerlu()||document.querySelector('.ov')||document.hidden)return;WAGT=true;var o=document.createElement('div');o.className='ov wag';
  function baris(i,t,k){return '<li><i>'+ic(i,19)+'</i><span><b>'+t+'</b><small>'+k+'</small></span></li>'}
  o.innerHTML='<div class="wagd" role="dialog" aria-modal="true" aria-label="Grup WhatsApp Pro"><div class="wagh"><button type="button" class="wagx" data-w="nanti" aria-label="Tutup">&#10005;</button><span class="wagl"><img src="img/grup-pro.jpg" alt="Mujadid Turats Pro" width="108" height="108"></span><em>KHUSUS ANGGOTA PRO</em><h3>Gabung Grup Mujadid Turats</h3></div><ul>'+
   baris('book-open','Kitab baru & informasi','Kabar penambahan kitab dan pembaruan')+baris('info','Lapor kendala','Sampaikan masalah langsung ke admin')+baris('plus','Ajukan kitab','Usulkan kitab yang Anda butuhkan')+
   '</ul><div class="waga"><a class="wagb" href="'+WAG+'" target="_blank" rel="noopener" data-w="gabung">'+WAIC+'<span>Gabung grup WhatsApp</span></a><button type="button" class="wagn" data-w="nanti">Nanti saja</button><button type="button" class="wagj" data-w="tutup">Jangan tampilkan lagi</button></div></div>';
  document.body.appendChild(o);o.onclick=function(e){var x=e.target.closest('[data-w]');if(!x&&e.target!==o)return;var w=x?x.dataset.w:'nanti';if(w==='nanti')wagNanti();else wagSelesai();setTimeout(function(){o.remove()},x&&x.tagName==='A'?80:0)}},1800)}

/* pop-up: kitab yang pernah diajukan sudah selesai (status tersedia); sekali per pengajuan per akun */
var AJT=false,AJC=0;
function ajKunci(){return 'mt_ajok_'+((S&&S.user&&S.user.id)||'')}
function ajLihat(){try{return JSON.parse(localStorage.getItem(ajKunci())||'[]')}catch(e){return []}}
function ajTandai(L){try{var o=ajLihat();L.forEach(function(i){if(o.indexOf(i)<0)o.push(i)});localStorage.setItem(ajKunci(),JSON.stringify(o.slice(-300)))}catch(e){}}
async function popAju(g,a){
 if(AJT||!S||!S.user||KELOLA||a==='baca'||a==='teks'||a==='pro'||a==='admin'||Date.now()-AJC<120000)return;AJC=Date.now();
 var L=null;try{L=await rpc('turats_request_mine')}catch(e){return}
 if(!L||!L.length)return;var lihat=ajLihat();L=L.filter(function(x){return x.status==='tersedia'&&lihat.indexOf(String(x.id))<0}).slice(0,5);if(!L.length)return;
 var d=null;try{d=await load()}catch(e){d=null}
 setTimeout(function(){if(g!==PGEN||AJT||document.querySelector('.ov')||document.hidden)return;AJT=true;
  var rows=L.map(function(x){var b=null;try{b=d&&crKitab(d.books,x.title)[0]}catch(e){}
   var h=b?'#/kitab/'+encodeURIComponent(b.id):'#/katalog?tab=kitab&q='+encodeURIComponent(x.title);
   return '<a class="ajd-r" href="'+h+'" data-i="'+x.id+'"><i>'+ic('book-open',20)+'</i><span><b>'+esc(b?b.title:x.title)+'</b><small>'+esc(b?autName(b):(x.author||'Kitab yang Anda ajukan'))+'</small></span>'+ic('chevron-right',18)+'</a>'}).join('');
  var o=document.createElement('div');o.className='ov wag';
  o.innerHTML='<div class="wagd ajd" role="dialog" aria-modal="true" aria-label="Kitab yang Anda ajukan sudah selesai"><div class="ajd-h"><span class="ajd-c">'+ic('check',30,2.8)+'</span><b>Pengajuan kitab Anda sudah selesai</b><p>'+(L.length>1?'Kitab-kitab yang Anda ajukan sekarang sudah tersedia dan bisa dibaca.':'Kitab yang Anda ajukan sekarang sudah tersedia dan bisa dibaca.')+'</p></div><div class="ajd-l">'+rows+'</div><div class="waga"><button type="button" class="wagn" data-w="tutup">Nanti saja</button></div></div>';
  document.body.appendChild(o);
  o.onclick=function(e){var x=e.target.closest('[data-w],[data-i]');if(!x&&e.target!==o)return;ajTandai(L.map(function(r){return String(r.id)}));setTimeout(function(){o.remove()},x&&x.tagName==='A'?60:0)};
  addEventListener('hashchange',function(){o.remove()},{once:true})},1500)}
var WNT=false;
function wnTgl(id){var m=/^(\d{4})-(\d\d)-(\d\d)/.exec(id||'');if(!m)return '';var B=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];return (+m[3])+' '+B[+m[2]-1]+' '+m[1]}
async function popWn(g,a){if(WNT||!S||!S.user||a==='baca'||a==='teks'||a==='pro'||a==='admin')return;WNT=true;var j=null;
 try{var r=await fetch('whatsnew.json?v='+BUILD,{cache:'no-store'});if(!r.ok)return;j=await r.json()}catch(e){return}
 var L=(j&&j.hari)||[];if(!L.length)return;var seen='';try{seen=localStorage.getItem('mt_wn')||''}catch(e){}var force=parseQ().wn==='1',top=L[0].id;
 if(!seen&&!force){var cr=S.user.created_at;if(cr&&Date.now()-new Date(cr)<864e5){try{localStorage.setItem('mt_wn',top)}catch(e){}return}}
 var baru=L.filter(function(x){return force||String(x.id)>seen}).slice(0,3);if(!baru.length)return;
 setTimeout(function(){if(g!==PGEN||document.querySelector('.ov')||document.hidden){WNT=false;return}
  var items=[];baru.forEach(function(x){(x.items||[]).forEach(function(i){items.push(i)})});items=items.slice(0,6);if(!items.length)return;
  var rows=items.map(function(i){var h=/^#\//.test(i.href||'')?i.href:'',inner='<i>'+ic(/^[a-z0-9-]+$/.test(i.ic||'')&&ICONS[i.ic]?i.ic:'sparkles',20)+'</i><span class="wnt"><b>'+esc(i.t)+'</b>'+(i.d?'<small>'+esc(i.d)+'</small>':'')+(i.cara?'<em class="wnc">'+ic('map-pin',13)+' '+esc(i.cara)+'</em>':'')+'</span>'+(h?ic('chevron-right',18):'');
   return h?'<a class="wnr" href="'+esc(h)+'" data-w="ok">'+inner+'</a>':'<div class="wnr">'+inner+'</div>'}).join('');
  var o=document.createElement('div');o.className='ov wag';
  o.innerHTML='<div class="wagd wnd" role="dialog" aria-modal="true" aria-label="Pembaruan Mujadid"><div class="wagh"><button type="button" class="wagx" aria-label="Tutup" data-w="tutup">&#10005;</button><span class="wnic">'+ic('sparkles',34,2.2)+'</span><em>BARU &middot; '+esc(wnTgl(baru[0].id))+'</em><b class="wnj">'+esc(baru[0].judul||'Yang baru di Mujadid')+'</b></div><div class="wnl">'+rows+'</div><div class="waga"><button type="button" class="wagn wnok" data-w="tutup">Mengerti</button></div></div>';
  document.body.appendChild(o);
  function tandai(){try{localStorage.setItem('mt_wn',top)}catch(e){}}
  o.onclick=function(e){var x=e.target.closest('[data-w]');if(!x&&e.target!==o)return;tandai();setTimeout(function(){o.remove()},x&&x.tagName==='A'?60:0)};
  addEventListener('hashchange',function(){if(o.isConnected){tandai();o.remove()}},{once:true})},900)}
function popApk(g){var ios=diIos();if(DI_APK||(!ios&&!/Android/.test(navigator.userAgent))||(ios&&!diPeramban()))return;try{var tt=+localStorage.getItem('mt_apk_nanti')||0;if(localStorage.getItem('mt_apk_tutup')||Date.now()-tt<3*864e5)return}catch(e){return}
 setTimeout(function(){if(g!==PGEN||document.querySelector('.ov'))return;var o=document.createElement('div');o.className='ov apk';
  o.innerHTML='<div class="dlg apkd" role="dialog" aria-modal="true" aria-label="Unduh aplikasi Mujadid"><button type="button" class="apkx" aria-label="Tutup" data-x="nanti">&#10005;</button><span class="apki">'+ic('download',30,2.4)+'</span><b>'+(ios?'Pasang aplikasi di iPhone':'Unduh aplikasi Mujadid')+'</b><p>'+(ios?'Lebih praktis dibuka dari layar utama. Pasang gratis lewat Safari, tanpa App Store.':'Lebih praktis dibuka dari layar HP. Aplikasi Android, gratis.')+'</p>'+(ios?'<button type="button" class="btn w" data-x="ios">'+ic('download',20)+'Lihat caranya</button>':'<a class="btn w" href="'+APKURL+'" data-x="tutup">'+ic('download',20)+'Unduh aplikasi</a>')+'<button type="button" class="linkb" data-x="tutup">Jangan tampilkan lagi</button><small>Bisa dipasang kapan saja dari menu Profil.</small></div>';
  document.body.appendChild(o);o.onclick=function(e){var x=e.target.closest('[data-x]');if(!x&&e.target!==o)return;var w=x?x.dataset.x:'nanti';try{if(w==='tutup')localStorage.setItem('mt_apk_tutup','1');else localStorage.setItem('mt_apk_nanti',String(Date.now()))}catch(er){}setTimeout(function(){o.remove();if(w==='ios')iosCara()},x&&x.tagName==='A'?60:0)};
  addEventListener('hashchange',function(){o.remove()},{once:true})},1200)}
function unduhKartu(){var i=diIos();if(DI_APK||(i&&!diPeramban()))return '';return '<a class="undk rise" href="'+(i?LANDING:APKURL)+'"'+(i?' data-ios':'')+'><i>'+ic('download',24,2.4)+'</i><span class="tx"><b>'+(i?'Pasang aplikasi di iPhone':'Unduh aplikasi Mujadid')+'</b><small>'+(i?'Ketuk untuk melihat caranya':'Aplikasi Android, gratis. Ketuk untuk mengunduh')+'</small></span>'+ic('chevron-right',20)+'</a>'}
/* ===== Bantuan (pengunjung/pengguna) dan Asisten admin: disisipkan ke app.src.js oleh patch56.py ===== */
var BTMSG=[],BTBUSY=false,BTINFO=null;
var BTFAQ=[
 ['Unduh dan pasang',[
  ['Bagaimana cara unduh aplikasi Android (APK)?','1. Buka tautan **'+'solusisantri.com/unduh/MujadidTurats.apk** di HP Android (atau ketuk tombol **Unduh aplikasi** di aplikasi web).\n2. Setelah selesai, buka berkas yang diunduh.\n3. Bila diminta, izinkan **pemasangan dari sumber ini**, lalu ketuk **Pasang**.\n4. Buka Mujadid Turats dan masuk dengan akun Anda.'],
  ['Bagaimana cara pasang di iPhone?','1. Buka **kitab.solusisantri.com** di **Safari** (bukan dari dalam Instagram atau WhatsApp).\n2. Ketuk tombol **Bagikan** (kotak dengan panah ke atas).\n3. Pilih **Tambahkan ke Layar Utama**, lalu ketuk **Tambah**.\n\nIkonnya muncul di layar utama seperti aplikasi biasa.'],
  ['Aplikasinya gratis atau berbayar?','Mendaftar dan memakai Mujadid Turats **gratis**: {kitab_gratis} kitab terbuka, Tanya AI {ai_gratis}, dan sebagian fitur terbatas. Untuk membuka **semua kitab** dan fitur penuh ada paket **Pro** sekali bayar, berlaku seumur hidup ({harga}).']]],
 ['Akun dan masuk',[
  ['Bagaimana cara daftar akun?','1. Buka menu **Profil**.\n2. Ketuk **Buat akun**, isi nama, email, dan kata sandi (atau masuk dengan **Google**).\n3. Langsung bisa dipakai, tanpa konfirmasi email.\n\nSatu HP hanya bisa membuat satu akun baru per hari.'],
  ['Saya lupa kata sandi, bagaimana?','1. Di layar masuk ketuk **Lupa kata sandi**.\n2. Masukkan email akun Anda.\n3. Buka email, ketuk tautan atur ulang, lalu buat kata sandi baru.\n\nBila email tidak masuk, cek folder **Spam**.'],
  ['Kenapa saya tidak bisa daftar lagi hari ini?','Demi keamanan, **satu HP hanya bisa membuat satu akun baru per hari**. Silakan masuk dengan akun yang sudah ada, atau coba daftar lagi besok. Bila Anda merasa ini keliru, hubungi admin lewat WhatsApp.']]],
 ['Tanya AI',[
  ['Berapa jatah Tanya AI saya?','Akun **Gratis**: {ai_gratis}.\nAkun **Pro**: {ai_pro} per hari. Bila jatah harian habis, Anda bisa **isi saldo** (menu Tanya AI, tombol **Isi saldo**) dan jatah harian diisi ulang besok.'],
  ['Bagaimana agar Tanya AI mencari di satu kitab saja?','Sebut nama kitabnya di dalam pertanyaan, misalnya:\n- “Jelaskan bab wudhu di **Fathul Qarib**”\n- “Apa i’rab fa’il dalam **Alfiyah**?”\n\nPencarian otomatis dibatasi di kitab itu. Tanpa menyebut kitab, AI menelusuri semua kitab sesuai bidang pertanyaan (fikih, nahwu, tafsir, hadis, tasawuf, dan lain-lain).'],
  ['Jatah habis, bagaimana?','Jatah diisi ulang setiap hari. Bila perlu bertanya lagi sekarang, buka **Tanya AI** lalu ketuk **Isi saldo**, atau upgrade ke **Pro** untuk jatah harian yang lebih besar.']]],
 ['Pro dan pembayaran',[
  ['Apa bedanya akun Gratis dan Pro?','**Gratis:** {kitab_gratis} kitab terbuka, Tanya AI {ai_gratis}, terjemah halaman {trj_gratis} lembar.\n**Pro (sekali bayar, seumur hidup):** semua kitab terbuka, Tanya AI {ai_pro} per hari, terjemah halaman {trj_pro} lembar per hari (diisi ulang tiap pukul 00.00 WIB), beri harakat AI, petakan pasal, dan unduh PDF serta makna.'],
  ['Berapa harga Pro dan bagaimana cara beli?','Harga Pro saat ini: **{harga}**, sekali bayar untuk selamanya.\n\n1. Buka **Profil → Mujadid Pro**.\n2. Isi nama dan nomor WhatsApp.\n3. Bayar lewat **QRIS** atau **Virtual Account**.\n4. Setelah lunas, akun otomatis menjadi Pro. Tidak perlu kirim bukti bayar.'],
  ['Sudah bayar tapi belum jadi Pro?','Pembayaran biasanya aktif otomatis dalam hitungan menit. Tutup lalu buka lagi aplikasinya dan cek menu **Profil**. Bila masih belum aktif, hubungi admin lewat WhatsApp dengan menyebut email akun dan jam pembayaran.']]],
 ['Membaca dan fitur',[
  ['Bagaimana memberi harakat dan menerjemah halaman?','Di halaman kitab teks:\n- **Beri harakat:** ketuk tombol **Beri harakat** di bagian bawah lembar yang polos. Hasilnya buatan AI, samakan dengan guru.\n- **Terjemah:** ketuk **Terjemah** pada lembar yang ingin diterjemahkan.\n\nKeduanya punya jatah harian/paket; akun Pro mendapat jatah lebih besar.'],
  ['Bagaimana mengunduh PDF makna?','Buka halaman kitab yang punya **makna Pegon**, lalu ketuk **Unduh**. Anda harus **masuk akun** dulu. Akun gratis hanya bisa mengunduh kitab yang bertanda gratis; **Pro** bisa mengunduh semuanya.'],
  ['Kitab yang saya cari belum ada','Anda bisa mengajukannya: buka **Profil → Ajukan kitab**, isi judul dan pengarang. Kami tinjau satu per satu.']]]
];
function btFill(t){var i=BTINFO||{},fb=function(v,d){return v==null||v===''?d:v};
 var gr=i.ai_free_daily!=null?(i.ai_free_daily+' kali sehari'+(i.ai_free_days>0?' selama '+i.ai_free_days+' hari pertama':'')):'dengan jatah kecil per hari';
 var h=i.price?(i.now_price&&i.now_price<i.price?rp(i.now_price)+' (diskon dari '+rp(i.price)+')':rp(i.price)):'lihat di halaman Pro';
 return String(t).replace(/\{kitab_gratis\}/g,fb((i.free_books||[]).length||'',15)).replace(/\{ai_gratis\}/g,gr).replace(/\{ai_pro\}/g,fb(i.ai_pro_daily,5)+' kali').replace(/\{trj_gratis\}/g,fb(i.trj_free,10)).replace(/\{trj_pro\}/g,fb(i.trj_pro,100)).replace(/\{harga\}/g,h)}
function btHtml(){var h='';
 BTMSG.forEach(function(m,mi){
  if(m.r==='u'){h+='<div class="msg-u rise">'+esc(m.t)+'</div>';return}
  h+='<div class="msg-a" data-m="'+mi+'">'+(m.wait?'<div class="bub think"><span class="dots"><i></i><i></i><i></i></span><span>Mencari jawaban…</span></div>':'<div class="bub rise">'+richHtml(m.t,function(x){return x})+'</div>');
  if(m.wa&&BTINFO&&BTINFO.wa)h+='<a class="btwa rise" target="_blank" rel="noopener" href="'+waLink(BTINFO.wa,'Assalamualaikum admin, saya butuh bantuan Mujadid Turats: '+(m.q||''))+'">'+WAIC+'<span><b>Hubungi admin lewat WhatsApp</b><small>Pertanyaan Anda ikut terkirim</small></span>'+ic('chevron-right',18)+'</a>';
  h+='</div>'});
 return h}
function btFaqHtml(){return BTFAQ.map(function(g,gi){return '<div class="btg"><div class="btt">'+g[0]+'</div>'+g[1].map(function(f,fi){return '<button type="button" class="sug" data-f="'+gi+'.'+fi+'">'+ic('chevron-right',14,2.6)+esc(f[0])+'</button>'}).join('')+'</div>'}).join('')}
async function vBantuan(){setTab('profil');app.style.padding='';
 app.innerHTML=topbar(S?'#/profil':'#/')+'<div id="btbox"></div><form class="ask" id="btf"><textarea id="btq" rows="1" maxlength="300" placeholder="Tanya cara memakai aplikasi…" aria-label="Pertanyaan bantuan"></textarea><button id="btb" aria-label="Kirim">'+ic('arrow-left',20,2.6).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button></form>';
 var box=$('#btbox'),inp=$('#btq'),g=PGEN;
 if(!BTINFO){if(AK.info)BTINFO=AK.info;else rpc('turats_pay_info').then(function(i){if(i){BTINFO=AK.info=AK.info||i;if(alive(g))draw()}}).catch(function(){})}
 function riw(){return BTMSG.filter(function(m){return !m.wait}).slice(-6).map(function(m){return{r:m.r,t:m.t}})}
 function draw(sc){if(!box.isConnected)return;
  if(!BTMSG.length)box.innerHTML='<section class="aihero rise"><span class="aiem">'+brandMark(64)+'</span><h1>Bantuan</h1><p>Pilih pertanyaan umum di bawah, atau ketik sendiri. Asisten menjawab sesuai fitur Mujadid Turats yang berlaku saat ini.</p></section>'+btFaqHtml();
  else box.innerHTML=btHtml()+(BTBUSY?'':'<button type="button" class="btall" id="btall">'+ic('chevron-right',14,2.6)+'Lihat semua pertanyaan umum</button>');
  box.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){var p=b.dataset.f.split('.'),f=BTFAQ[+p[0]][1][+p[1]];faq(f[0],f[1])}});
  var al=$('#btall');if(al)al.onclick=function(){BTMSG=[];draw()};
  if(sc)app.scrollTop=app.scrollHeight}
 function faq(q,a){if(BTBUSY)return;BTMSG.push({r:'u',t:q});var m={r:'a',wait:1};BTMSG.push(m);BTBUSY=true;draw('b');setTimeout(function(){delete m.wait;m.t=btFill(a);BTBUSY=false;draw('b')},520)}
 async function tanya(q){q=String(q||'').trim();if(q.length<3){toast('Tulis pertanyaan yang lebih lengkap');return}if(BTBUSY)return;
  var hist=riw();BTMSG.push({r:'u',t:q});var m={r:'a',wait:1,q:q};BTMSG.push(m);BTBUSY=true;inp.value='';inp.style.height='';draw('b');
  try{var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},40000),hd={'Content-Type':'application/json'};
   var r;try{r=await fetch('api/bantuan.php',{method:'POST',headers:hd,body:JSON.stringify({tanya:q,riwayat:hist}),signal:ctl.signal})}finally{clearTimeout(tm)}
   var j=null;try{j=await r.json()}catch(e){}
   delete m.wait;if(r.ok&&j&&j.jawab){m.t=j.jawab;m.wa=!!j.wa}else{m.t=(j&&j.error)||'Maaf, bantuan sedang tidak bisa dihubungi. Coba lagi sebentar lagi.';m.wa=true}}
  catch(e){delete m.wait;m.t='Sambungan lambat atau terputus. Coba lagi, atau hubungi admin lewat WhatsApp.';m.wa=true}
  BTBUSY=false;if(alive(g))draw('b')}
 $('#btf').onsubmit=function(e){e.preventDefault();tanya(inp.value)};
 inp.oninput=function(){inp.style.height='auto';inp.style.height=Math.min(110,inp.scrollHeight)+'px'};
 inp.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();tanya(inp.value)}};
 draw()}
/* tombol mengambang Bantuan (pengunjung/pengguna) dan Asisten (admin) */
function fabBantuan(a,b){var el=document.getElementById('hfab');
 var mau=null;if(a==='admin'&&b!=='asisten'&&b!=='lama'&&b!=='baru'&&b!=='ubah')mau=['#/admin/asisten','sparkles','Asisten AI'];else if(a===''||a==='profil'||a==='katalog'||a==='fan'||a==='pro')mau=['#/bantuan','chat','Bantuan'];
 if(!mau){if(el)el.remove();return}
 if(!el){el=document.createElement('a');el.id='hfab';document.body.appendChild(el)}
 el.className='hfab'+(mau[1]==='sparkles'?' adm':'');el.href=mau[0];el.innerHTML=ic(mau[1],18,2.4)+'<span>'+mau[2]+'</span>'}

/* ---------- Asisten admin ---------- */
var ASMSG=[],ASBUSY=false,ASPEND=null;
function asRp(n){return rp(Number(n)||0)}
async function asCari(email){var r=await rpc('turats_admin_users',{p_q:email,p_filter:'',p_page:1});var u=(r.rows||[]).filter(function(x){return String(x.email).toLowerCase()===email})[0];return u||null}
async function asJalankan(p){var a=p.args||{},x=p.aksi,T=[];
 if(x==='ringkasan'){var o=await rpc('turats_admin_overview'),d=(o.days||[]).slice(-1)[0]||{};
  return '**Ringkasan hari ini**\n- Pendapatan hari ini: **'+asRp(o.income_today)+'** dari '+(d.paid||0)+' pesanan lunas\n- Pendaftar baru hari ini: **'+(d.users||0)+'**\n- Pendapatan 30 hari: **'+asRp(o.income_30d)+'** · total semua: '+asRp(o.income_all)+' ('+o.paid_all+' pesanan)\n- Pesanan perlu dicek: **'+o.need_check+'**\n- Akun Pro aktif: **'+o.pro_active+'**\n- Tanya AI hari ini: **'+o.ai_today+'** · 30 hari: '+o.ai_30d+' · saldo beredar: '+o.ai_outstanding}
 if(x==='hari_ini'){var h=await rpc('turats_admin_hari_ini'),pp=Object.keys(h.per_platform||{}).map(function(k){return k+' '+h.per_platform[k]}).join(', ');
  return '**Aktivitas hari ini ('+h.hari+')**\n- Perangkat yang membuka aplikasi: **'+h.perangkat+'**'+(pp?' ('+pp+')':'')+', dibuka '+h.dibuka+' kali\n- Pengguna baru: **'+h.pengguna_baru+'** · login: '+h.login+'\n- Aktivitas baca: **'+h.baca+'** · unduh: '+h.unduh+'\n- Tanya AI: **'+h.tanya_ai+'** · as’ilah tercatat: '+h.asilah+'\n- Pesanan lunas: **'+h.pesanan_lunas+'** ('+asRp(h.pendapatan)+') · menunggu bayar: '+h.pesanan_menunggu}
 if(x==='pelanggan'){var r=await rpc('turats_admin_users',{p_q:a.q||'',p_filter:a.filter||'',p_page:1}),c=r.counts||{};
  var t='**Pelanggan** — semua '+c.all+', Pro '+c.pro+', Gratis '+c.free+', pernah isi saldo '+c.saldo+', diblokir '+c.blocked+'\n';
  if(a.q||a.filter)t+='Cocok dengan pencarian: **'+r.total+'**\n';
  (r.rows||[]).slice(0,8).forEach(function(u){t+='- '+(u.name?u.name+' · ':'')+u.email+' — '+(u.blocked?'DIBLOKIR':u.pro?'Pro':'Gratis')+(u.saldo_beli>0?' · isi saldo '+u.saldo_beli+' (sisa '+u.ai+')':'')+(u.ai_today?' · AI hari ini '+u.ai_today:'')+'\n'});
  if(r.total>8)t+='…dan '+(r.total-8)+' lainnya (lihat menu Pelanggan).';return t}
 if(x==='pesanan'){var o2=await rpc('turats_admin_orders',{p_status:a.status||'',p_q:a.q||'',p_page:1}),rows=o2.rows||o2.orders||[];
  var t2='**Pesanan'+(a.status?' ('+a.status+')':'')+'** — '+(o2.total!=null?o2.total:rows.length)+' data\n';
  rows.slice(0,8).forEach(function(o){t2+='- '+(o.name||'')+' · '+(o.email||'')+' — '+asRp(o.amount)+' · '+(ORDST[o.status]?ORDST[o.status][0]:o.status)+(o.created_at?' · '+tgl(o.created_at,true):'')+'\n'});return t2}
 if(x==='asilah'){var q2=await rpc('turats_admin_asilah',{p_q:a.q||'',p_filter:a.filter||'',p_page:1}),t3='**As’ilah** — '+q2.total+' cocok (hari ini dan sebelumnya)\n';
  (q2.rows||[]).slice(0,8).forEach(function(s2){t3+='- “'+s2.q+'” — '+(s2.email||'')+' · '+tgl(s2.at,true)+(s2.ket?' · '+s2.ket:'')+'\n'});return t3}
 if(x==='pengaturan'){var s=await rpc('turats_admin_settings'),ab=null;try{ab=await rpc('turats_admin_alat')}catch(e){}
  return '**Aturan dan harga saat ini**\n- Harga Pro: **'+asRp(s.price)+'**'+(s.disc_until?' (diskon aktif: '+asRp(s.now_price)+', sisa '+leftTxt(s.disc_until)+')':'')+'\n- Tanya AI gratis: **'+s.ai_free_daily+'**/hari'+(s.ai_free_days?' selama '+s.ai_free_days+' hari pertama':'')+' · Pro: **'+s.ai_pro_daily+'**/hari · batas semua akun gratis: '+s.ai_free_global+'\n- Baca kitab Pro: **'+s.baca_harian+'** potongan/akun/hari\n- Harakat: **'+s.hrk_akun+'**/akun · '+s.hrk_global+' semua akun/hari\n- Daftar baru per jaringan: **'+s.daftar_ip+'**/hari'+(ab?'\n- Terjemah: gratis '+ab.trj_free+', Pro '+ab.trj_pro+'/hari':'')+'\n- Kitab gratis: '+(s.free_books||[]).length}
 if(x==='promotor'){var d2=p.data||{},hi=d2.hari_ini||{},pp2=Object.keys(hi.per_promotor||{}),t4='**Promotor hari ini**\n- Transaksi berkomisi: **'+(hi.transaksi||0)+'** · komisi: **'+asRp(hi.komisi)+'** · omzet: '+asRp(hi.omzet)+'\n';
  pp2.forEach(function(n){var v=hi.per_promotor[n];t4+='- '+n+': '+v.n+' transaksi, komisi '+asRp(v.komisi)+'\n'});
  t4+='Total semua waktu: '+((d2.semua||{}).transaksi||0)+' transaksi, komisi '+asRp((d2.semua||{}).komisi)+' · promotor aktif: '+(d2.promotor_aktif||0);return t4}
 /* aksi yang mengubah data */
 if(x==='diskon'){var res=await rpc('turats_admin_discount',{p_price:p.hargaFinal,p_minutes:a.menit});return 'Diskon **dimulai**: harga Pro jadi **'+asRp(p.hargaFinal)+'** selama '+(a.menit>=60?Math.round(a.menit/60)+' jam':a.menit+' menit')+'.'}
 if(x==='diskon_stop'){await rpc('turats_admin_discount',{p_price:0});return 'Diskon **dihentikan**. Harga kembali normal.'}
 if(x==='pro'){await rpc('turats_admin_siapkan',{p_email:p.user.email});await rpc('turats_admin_set_pro',{p_user:p.user.id,p_on:!!a.on});return (a.on?'Akun **'+p.user.email+'** sekarang **Pro**.':'Pro akun **'+p.user.email+'** **dicabut**.')}
 if(x==='blokir'){await rpc('turats_admin_siapkan',{p_email:p.user.email});await rpc('turats_admin_block',{p_user:p.user.id,p_on:!!a.on});return (a.on?'Akun **'+p.user.email+'** **dinonaktifkan** (diblokir).':'Blokir akun **'+p.user.email+'** **dibuka**.')}
 if(x==='saldo'){await rpc('turats_admin_siapkan',{p_email:p.user.email});await rpc('turats_admin_ai',{p_user:p.user.id,p_q:a.n,p_days:365});return 'Saldo Tanya AI **+'+a.n+'** untuk **'+p.user.email+'** (berlaku 1 tahun).'}
 if(x==='atur'){var s3=await rpc('turats_admin_save',{p:a});return 'Aturan **tersimpan**: '+Object.keys(a).map(function(k){return k+' = '+a[k]}).join(', ')+'.'}
 return 'Aksi belum dikenal.'}
/* siapkan aksi yang mengubah data: periksa akun/harga dan susun kalimat konfirmasi */
async function asSiapkan(p){var a=p.args||{},x=p.aksi;
 if(x==='diskon'){var s=await rpc('turats_admin_settings');if(!s.price)throw new Error('Harga Pro belum diisi, jadi diskon tidak bisa dimulai.');
  var hf=a.harga!=null?a.harga:Math.round(s.price*(100-a.persen)/100/1000)*1000;if(hf<1000||hf>=s.price)throw new Error('Harga diskon '+asRp(hf)+' harus di bawah harga normal '+asRp(s.price)+'.');p.hargaFinal=hf;
  return 'Mulai diskon: harga Pro **'+asRp(s.price)+' → '+asRp(hf)+'** selama **'+(a.menit>=60?Math.round(a.menit/60)+' jam':a.menit+' menit')+'**.'}
 if(x==='diskon_stop')return 'Hentikan diskon yang sedang berjalan?';
 if(x==='atur'){var s2=await rpc('turats_admin_settings');return 'Ubah aturan:\n'+Object.keys(a).map(function(k){return '- '+k+': '+(s2[k]!=null?s2[k]:'-')+' → **'+a[k]+'**'}).join('\n')}
 var u=await asCari(a.email);if(!u)throw new Error('Akun '+a.email+' tidak ditemukan.');if(u.admin)throw new Error('Akun admin tidak bisa diubah dari asisten.');p.user=u;
 if(x==='pro')return (a.on?'Jadikan **Pro**':'Cabut **Pro**')+' untuk '+(u.name?u.name+' · ':'')+'**'+u.email+'** (sekarang: '+(u.pro?'Pro':'Gratis')+')?';
 if(x==='blokir')return (a.on?'**Nonaktifkan (blokir)**':'**Buka blokir**')+' akun '+(u.name?u.name+' · ':'')+'**'+u.email+'** (sekarang: '+(u.blocked?'diblokir':'aktif')+')?';
 if(x==='saldo')return 'Tambah **'+a.n+' pertanyaan** saldo Tanya AI untuk '+(u.name?u.name+' · ':'')+'**'+u.email+'** (saldo sekarang '+u.ai+')?';
 return 'Jalankan aksi ini?'}
function asHtml(){var h='';ASMSG.forEach(function(m,mi){
  if(m.r==='u'){h+='<div class="msg-u rise">'+esc(m.t)+'</div>';return}
  h+='<div class="msg-a" data-m="'+mi+'">'+(m.wait?'<div class="bub think"><span class="dots"><i></i><i></i><i></i></span><span>'+esc(m.wait)+'</span></div>':'<div class="bub rise'+(m.err?' err':'')+'">'+(m.err?esc(m.t):richHtml(m.t,function(x){return x}))+'</div>');
  if(m.konfirm)h+='<div class="askonf rise"><button type="button" class="btn" data-ok="'+mi+'">Jalankan</button><button type="button" class="btn g" data-no="'+mi+'">Batal</button></div>';
  h+='</div>'});return h}
async function vAsisten(){if(!(await guard()))return;var g=PGEN;adNav('asisten');
 var SUGA=['Berapa pendapatan hari ini?','Aktivitas hari ini','Siapa saja yang sudah isi saldo?','Pendapatan promotor hari ini','Tampilkan aturan dan harga sekarang','Diskon 85 ribu selama 24 jam'];
 app.innerHTML=adHead('Asisten AI')+'<div id="asbox"></div><form class="ask" id="asf"><textarea id="asq" rows="1" maxlength="400" placeholder="Perintah atau pertanyaan untuk asisten…" aria-label="Perintah"></textarea><button id="asb" aria-label="Kirim">'+ic('arrow-left',20,2.6).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button></form>';
 var box=$('#asbox'),inp=$('#asq');
 function draw(sc){if(!box.isConnected)return;
  if(!ASMSG.length)box.innerHTML='<section class="aihero rise"><span class="aiem">'+brandMark(64)+'</span><h1>Asisten AI</h1><p>Tanya data atau perintahkan perubahan dengan bahasa biasa. Perubahan selalu meminta konfirmasi dulu.</p></section><div class="sugs">'+SUGA.map(function(s){return '<button type="button" class="sug">'+ic('chevron-right',14,2.6)+esc(s)+'</button>'}).join('')+'</div>';
  else box.innerHTML=asHtml()+'<button type="button" class="btall" id="asclr">'+ic('plus',14,2.6)+'Percakapan baru</button>';
  box.querySelectorAll('.sug').forEach(function(b){b.onclick=function(){kirim(b.textContent)}});
  box.querySelectorAll('[data-ok]').forEach(function(b){b.onclick=function(){setuju(+b.dataset.ok)}});box.querySelectorAll('[data-no]').forEach(function(b){b.onclick=function(){batal(+b.dataset.no)}});
  var c=$('#asclr');if(c)c.onclick=function(){if(ASBUSY)return;ASMSG=[];draw()};
  if(sc)app.scrollTop=app.scrollHeight}
 async function setuju(mi){if(ASBUSY)return;var m=ASMSG[mi];if(!m||!m.konfirm)return;var p=m.plan;m.konfirm=false;var w={r:'a',wait:'Menjalankan…'};ASMSG.push(w);ASBUSY=true;draw('b');
  try{var t=await asJalankan(p);delete w.wait;w.t=t}catch(e){delete w.wait;w.err=1;w.t='Gagal: '+adGalat(e)}ASBUSY=false;if(alive(g))draw('b')}
 function batal(mi){var m=ASMSG[mi];if(!m)return;m.konfirm=false;ASMSG.push({r:'a',t:'Dibatalkan. Tidak ada yang diubah.'});draw('b')}
 async function kirim(q){q=String(q||'').trim();if(q.length<2||ASBUSY)return;
  var hist=ASMSG.filter(function(m){return !m.wait&&!m.konfirm}).slice(-6).map(function(m){return{r:m.r,t:m.t}});
  ASMSG.forEach(function(m){m.konfirm=false});ASMSG.push({r:'u',t:q});var w={r:'a',wait:'Memahami perintah…'};ASMSG.push(w);ASBUSY=true;inp.value='';inp.style.height='';draw('b');
  try{var tk=await token();if(!tk)throw new Error('Sesi masuk habis.');var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},45000),r;
   try{r=await fetch('api/asisten.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk},body:JSON.stringify({tanya:q,riwayat:hist}),signal:ctl.signal})}finally{clearTimeout(tm)}
   var j=null;try{j=await r.json()}catch(e){}if(!r.ok||!j)throw new Error(j&&j.error||'Asisten belum bisa dihubungi.');
   if(j.aksi==='-'){delete w.wait;w.t=j.jawab||'Belum bisa.'}
   else if(!j.ubah){w.wait='Mengambil data…';draw('b');var t=await asJalankan(j);delete w.wait;w.t=t}
   else{var ket=await asSiapkan(j);delete w.wait;w.t=ket;w.konfirm=true;w.plan=j}}
  catch(e){delete w.wait;w.err=1;w.t=e&&e.name==='AbortError'?'Terlalu lama. Coba lagi.':adGalat(e)}
  ASBUSY=false;if(alive(g))draw('b')}
 $('#asf').onsubmit=function(e){e.preventDefault();kirim(inp.value)};
 inp.oninput=function(){inp.style.height='auto';inp.style.height=Math.min(110,inp.scrollHeight)+'px'};
 inp.onkeydown=function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();kirim(inp.value)}};
 draw()}

function iosCara(){var o=document.createElement('div');o.className='ov';
 o.innerHTML='<div class="dlg undd"><b>Pasang di iPhone</b><ol><li>Buka <span data-noi>kitab.solusisantri.com</span> di <u>Safari</u> (bukan dari dalam Instagram atau WhatsApp).</li><li>Ketuk tombol <u>Bagikan</u> (kotak dengan panah ke atas).</li><li>Pilih <u>Tambahkan ke Layar Utama</u>, lalu <u>Tambah</u>.</li></ol><a class="btn w" href="'+LANDING+'">Buka halaman Mujadid</a><button type="button" class="linkb" data-x>Tutup</button></div>';
 document.body.appendChild(o);o.onclick=function(ev){if(ev.target===o||ev.target.closest('[data-x]'))o.remove()}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.undk[data-ios]');if(!a)return;e.preventDefault();iosCara()});
/* ---------- program promotor: link ?ref=KODE ---------- */
function prSimpan(r){try{localStorage.setItem('mt_ref',JSON.stringify({r:r,t:Date.now()}))}catch(e){}}
function prKode(){try{var o=JSON.parse(localStorage.getItem('mt_ref')||'null');return o&&Date.now()-o.t<30*864e5?o.r:''}catch(e){return ''}}
function prKirim(o,tk){var h={'Content-Type':'application/json'};if(tk)h['X-MT-Token']=tk;return fetch('api/promo.php',{method:'POST',headers:h,body:JSON.stringify(o)}).then(function(r){return r.json()})}
(function prAmbil(){try{var m=(location.search+'&'+(location.hash.split('?')[1]||'')).match(/[?&]ref=([A-Za-z0-9]{3,20})(?=&|#|$)/);if(!m)return;var r=m[1].toUpperCase();if(!prKode())prSimpan(r);prKirim({aksi:'klik',ref:r}).catch(function(){})}catch(e){}})();
var PRJ=0;function prIkat(){if(PRJ)return;PRJ=1;setTimeout(async function(){try{if(!S||!S.user)return;var k='mt_ikat|'+S.user.id+'|'+prKode();if(localStorage.getItem(k))return;var tk=await token();if(!tk)return;var j=await prKirim({aksi:'ikat',ref:prKode()},tk);if(j&&(j.ok||j.sebab))localStorage.setItem(k,'1')}catch(e){}finally{PRJ=0}},600)}
setTimeout(prIkat,2500);
function drawAuth(msg){if(authMode==='lupa')return drawLupa(msg);var m=authMode==='masuk';app.innerHTML=topbar()+'<section class="hd rise"><div class="eb">AKUN PEMBACA</div><h1>'+(m?'Selamat datang kembali':'Buat akun gratis')+'</h1><p class="sub">'+(m?'Masuk untuk membuka kitab dan memakai Tanya AI.':'Gratis: '+gratisInfo().n+' kitab pesantren, terjemah halaman, serta '+gratisAiTxt()+'.')+'</p></section><div class="seg" style="margin-top:16px"><button data-m="masuk" class="'+(m?'on':'')+'">Masuk</button><button data-m="daftar" class="'+(m?'':'on')+'">Buat akun</button></div>'+
 '<div id="gwrap" hidden><button type="button" class="btn g w gbtn" id="gbtn"><svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'+(m?'Masuk':'Daftar')+' dengan Google</button><div class="orline"><span>atau pakai email</span></div></div><form id="af" novalidate>'+(m?'':'<label class="f"><span>NAMA</span><input class="in" name="name" autocomplete="name" placeholder="Nama Anda" value="'+esc(AUTHKEEP.n)+'"></label>')+'<label class="f"><span>EMAIL</span><input class="in" type="email" name="email" autocomplete="email"'+POLOS+' placeholder="nama@email.com" value="'+esc(AUTHKEEP.e)+'"></label><label class="f"><span>KATA SANDI</span><input class="in" type="password" name="pw" autocomplete="'+(m?'current-password':'new-password')+'"'+POLOS+' placeholder="Minimal 6 karakter"></label>'+(m?'':'<label class="f"><span>ULANGI KATA SANDI</span><input class="in" type="password" name="pw2" autocomplete="new-password"'+POLOS+' placeholder="Ketik sekali lagi"></label>')+(m?'':'<label class="f"><span>KODE PROMOTOR (BOLEH KOSONG)</span><input class="in" name="kp" maxlength="20" autocapitalize="characters" placeholder="Isi bila ada" value="'+esc(prKode())+'"></label>')+'<label class="lps"><input type="checkbox" id="lps"><span>Tampilkan kata sandi</span></label>'+(m?'<button type="button" class="linkb" id="lpm" style="margin-top:10px">Lupa kata sandi?</button>':'')+(msg?'<div class="msg '+msg[0]+'">'+esc(msg[1])+'</div>'+(msg[2]?'<button type="button" class="btn g w" style="margin-top:10px" id="kul">Kirim ulang email konfirmasi</button>':''):'')+'<button class="btn w" style="margin-top:18px" id="sb">'+ic(m?'log-in':'user-plus',20)+(m?'Masuk':'Daftar sekarang')+'</button></form>'+'<div class="menu" style="margin-top:18px">'+pmi('#/profil/bahasa','globe','Bahasa / Language','<small data-noi>'+BHS[bahasaKini()]+'</small>')+apkBaris()+'<a class="mi" href="#/koleksi"><i>'+ic('bookmark',22)+'</i><b>Koleksi saya</b>'+ic('chevron-right',20)+'</a></div>'+CREDIT;
 app.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){authMode=b.dataset.m;drawAuth()}});
 googleAda().then(function(a){var w=$('#gwrap');if(a&&w){w.hidden=false;$('#gbtn').onclick=masukGoogle}});
 if($('#lpm'))$('#lpm').onclick=function(){AUTHKEEP.e=$('#af').email.value.trim();LP={tahap:1,email:'',tiket:''};authMode='lupa';drawAuth()};
 $('#lps').onchange=function(){var F=$('#af'),t=this.checked?'text':'password';F.pw.type=t;if(F.pw2)F.pw2.type=t};
 if($('#kul'))$('#kul').onclick=function(){kirimUlang(this)};
 $('#af').onsubmit=async function(e){e.preventDefault();var f=e.target,em=f.email.value.trim(),pw=f.pw.value,nm=(f.name&&f.name.value.trim())||'';
  var salah=function(t){var x=f.querySelector('.msg');if(!x){x=document.createElement('div');f.insertBefore(x,$('#sb'))}x.className='msg e';x.textContent=t;x.scrollIntoView({block:'center'})};
  if(!em||pw.length<6)return salah('Isi email dan kata sandi (minimal 6 karakter).');
  if(!m){if(!nm)return salah('Isi nama Anda.');if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em))return salah('Alamat email tidak valid. Periksa penulisannya.');var bt=emailKeliru(em);if(bt)return salah('Email salah ketik. Maksud Anda '+bt+'?');if(pw!==f.pw2.value)return salah('Ulangan kata sandi tidak sama.')}
  var kp=f.kp?f.kp.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase():'';if(!m&&kp.length>=3)prSimpan(kp);var btn=$('#sb');btn.disabled=true;AUTHKEEP={n:nm,e:em};
  var masuk=async function(j,baru){setSess(j);ADM=null;authMode='masuk';toast(baru?'Akun dibuat':'Berhasil masuk');await sesudahMasuk(baru)};
  try{if(m){var j;try{j=await mintaMasuk(em,pw)}catch(er){if(!/not confirmed/i.test(String(er&&er.message)))throw er;j=await mintaDaftar(em,pw);if(!j||!j.access_token)throw er}await masuk(j,false)}
  else{var j2;try{j2=await mintaDaftar(em,pw,nm)}catch(er){if(!/already.{0,10}registered/i.test(String(er&&er.message)))throw er;var jl;try{jl=await mintaMasuk(em,pw)}catch(er2){if(!/Invalid login|not confirmed/i.test(String(er2&&er2.message)))throw er2;authMode='masuk';return drawAuth(['e','Email ini sudah terdaftar dengan kata sandi lain. Tekan Lupa kata sandi, atau Masuk dengan Google.'])}return await masuk(jl,false)}
   if(!j2||!j2.access_token){authMode='masuk';return drawAuth(['o','Akun dibuat. Silakan masuk.'])}
   var u=j2.user||{};setSess(j2);
   try{await mintaMasuk(em,pw)}catch(er3){if(/Invalid login/i.test(String(er3&&er3.message))){try{await api('/auth/v1/user',{method:'PUT',json:{password:pw}})}catch(e3){}}}
   try{await api('/rest/v1/turats_profiles',{method:'POST',json:{user_id:u.id,display_name:nm,updated_at:new Date().toISOString()},prefer:'resolution=merge-duplicates,return=minimal'})}catch(e2){}
   ADM=null;toast('Akun dibuat');await sesudahMasuk(true)}}
  catch(er){var em2=String(er&&er.message||'');drawAuth(['e',/Invalid login/i.test(em2)?'Email atau kata sandi salah. Huruf besar dan kecil harus sama. Tekan Lupa kata sandi untuk membuat yang baru, atau Masuk dengan Google bila dulu daftar lewat Google.':errMsg(er)])}}}
async function kirimUlang(b){if(!AUTHKEEP.e)return;b.disabled=true;try{await api('/auth/v1/resend?redirect_to='+encodeURIComponent(location.origin+'/'),{method:'POST',json:{type:'signup',email:AUTHKEEP.e}});b.textContent='Terkirim. Periksa email dan folder Spam.'}catch(e){b.disabled=false;toast(errMsg(e))}}
/* ---------- admin ---------- */
async function guard(){if(!S){location.hash='#/profil';return false}if(!(await isAdmin())){setTab('profil');app.innerHTML=topbar('#/profil')+empty('lock','Khusus admin','Akun Anda belum terdaftar sebagai admin.');return false}return true}
var adQ='';
/* ---------- Mujadid Pro (pembeli) ---------- */
ICONS.crown=['M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z'];
ICONS.users=['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2','M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z','M22 21v-2a4 4 0 0 0-3-3.87','M16 3.13a4 4 0 0 1 0 7.75'];
ICONS.receipt=['M4 2v20l2-1.5L8 22l2-1.5L12 22l2-1.5L16 22l2-1.5L20 22V2l-2 1.5L16 2l-2 1.5L12 2l-2 1.5L8 2 6 3.5 4 2z','M8 8h8','M8 12h8','M8 16h5'];
ICONS.key=['M7.5 21a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z','M11.4 11.6L21 2','M15.5 7.5l3 3L22 7l-3-3'];
ICONS.sliders=['M4 21v-7','M4 10V3','M12 21v-9','M12 8V3','M20 21v-5','M20 12V3','M1 14h6','M9 8h6','M17 16h6'];
ICONS.copy=['M9 9h11v11H9z','M5 15H4V4h11v1'];
var PAYURL='api/bayar.php';
function rp(n){return 'Rp'+String(Math.round(Number(n)||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function rpc(fn,args){return api('/rest/v1/rpc/'+fn,{method:'POST',json:args||{}})}
function tgl(s,jam){if(!s)return '';var d=new Date(s);if(isNaN(d))return '';var B=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];return d.getDate()+' '+B[d.getMonth()]+' '+d.getFullYear()+(jam?', '+('0'+d.getHours()).slice(-2)+'.'+('0'+d.getMinutes()).slice(-2):'')}
var PAYERR={BOOK_OFF:'Pembelian kitab satuan belum dibuka.',ALREADY_OWNED:'Kitab ini sudah terbuka di akunmu.',BOOK_INVALID:'Kitab tidak dikenal.',PAY_CLOSED:'Pembelian Pro belum dibuka.',ALREADY_PRO:'Akunmu sudah Pro: semua kitab sudah terbuka.',NAME_INVALID:'Isi nama lengkap (minimal 3 huruf).',EMAIL_INVALID:'Isi email yang benar.',WA_INVALID:'Nomor WhatsApp belum benar. Pilih kode negara, lalu isi nomornya.',TOO_MANY_ORDERS:'Terlalu banyak pesanan. Coba lagi satu jam lagi.',ORDER_NOT_FOUND:'Pesanan tidak ditemukan.',
 ADMIN_REQUIRED:'Khusus admin.',PRICE_INVALID:'Harga: isi 0 (tutup) atau minimal Rp1.000.',PACKS_INVALID:'Paket: harga minimal Rp1.000, jumlah pertanyaan dan masa berlaku (1 sampai 3650 hari) harus diisi. Maksimal 6 paket.',PRO_FIRST:'Isi saldo hanya untuk akun Pro.',PACK_GONE:'Paket ini sudah tidak tersedia.',LIMIT_INVALID:'Angka jatah di luar batas.',QRIS_INVALID:'Gambar QRIS harus PNG atau JPG dan tidak terlalu besar.',BANKS_INVALID:'Lengkapi nama bank, nomor rekening (6 sampai 20 angka), dan atas nama. Maksimal 6 rekening.',PRICE_NOT_SET:'Atur harga Pro dulu.',DISC_INVALID:'Harga diskon minimal Rp1.000 dan harus di bawah harga normal.',DURATION_INVALID:'Lama diskon: minimal 1 menit, maksimal 60 hari.',ALREADY_VERIFIED:'Pesanan ini sudah lunas.',CANNOT_REJECT:'Pesanan yang sudah lunas tidak bisa ditolak.',USER_GONE:'Akun pembeli sudah dihapus.',IS_ADMIN:'Akun admin tidak bisa diblokir atau dihapus.',USER_NOT_FOUND:'Akun tidak ditemukan.'};
function payMsg(e){var m=String(e&&e.message||e);for(var k in PAYERR)if(m.indexOf(k)>-1)return PAYERR[k];return errMsg(e)}
function copyText(t){var done=function(){toast('Disalin')};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,function(){toast('Tidak bisa menyalin')});else toast('Tidak bisa menyalin')}
/* gambar dari galeri -> JPEG kecil (di bawah maxLen karakter) */
function shrinkImg(file,maxSide,maxLen,keepPng){return new Promise(function(res,rej){if(!file||!/^image\//.test(file.type)){rej(new Error('Pilih berkas gambar.'));return}
 var rd=new FileReader();rd.onerror=function(){rej(new Error('Gambar tidak terbaca.'))};rd.onload=function(){var src=rd.result;if(keepPng&&/^data:image\/(png|jpeg|webp);/.test(src)&&src.length<=maxLen){res(src);return}
  var im=new Image();im.onerror=function(){rej(new Error('Format gambar tidak didukung. Pakai tangkapan layar JPG atau PNG.'))};im.onload=function(){var side=maxSide,q=.86;for(var i=0;i<8;i++){var k=Math.min(1,side/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);var out=c.toDataURL('image/jpeg',q);if(out.length<=maxLen){res(out);return}side=Math.round(side*.82);q=Math.max(.6,q-.05)}rej(new Error('Gambar terlalu besar.'))};im.src=src};rd.readAsDataURL(file)})}
function ask2(title,text,yes,danger,extra){return new Promise(function(res){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="dlg" role="alertdialog"><b>'+esc(title)+'</b><p>'+esc(text)+'</p>'+(extra||'')+'<div class="dr"><button class="btn g" data-no>Batal</button><button class="btn '+(danger?'r':'')+'" data-ya>'+esc(yes)+'</button></div></div>';document.body.appendChild(o);
 $('[data-no]',o).onclick=function(){o.remove();res(null)};$('[data-ya]',o).onclick=function(){var i=$('.in',o),v=i?i.value:true;o.remove();res(v)}})}
var PGEN=0;   /* nomor halaman aktif: pewaktu halaman lama berhenti sendiri */
function alive(g){return g===PGEN}
function every(ms,g,fn){var t=setInterval(function(){if(!alive(g)){clearInterval(t);return}fn()},ms)}
function leftTxt(until){var s=Math.max(0,Math.floor((new Date(until)-Date.now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;if(h>=48)return Math.floor(h/24)+' hari lagi';return (h?h+':':'')+('0'+m).slice(-2)+':'+('0'+x).slice(-2)}
function masaTxt(n){return n%365===0?(n/365)+' tahun':n%30===0&&n<365?(n/30)+' bulan':n+' hari'}
function itemBook(o){var b=null;try{b=D&&bookBy(o.book_id)}catch(e){}return b?b.title:(o.book_id||'kitab')}
function itemHead(o){
 if(o.kind==='ai'&&(o.unlim||!o.q))return '<div class="item unl rise" style="display:block;margin:12px 0 16px;padding:18px 18px 16px;border-radius:20px;background:linear-gradient(135deg,#1E4FD0,#2F6BEA);color:#fff;box-shadow:0 10px 26px rgba(30,79,208,.28);text-align:left"><span style="display:block;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.8">Paket Tanya AI</span><b style="display:block;margin-top:6px;font-size:23px;line-height:1.25;font-weight:800;letter-spacing:-.01em;color:#fff">Kuota pertanyaan tanpa batas</b><b style="display:inline-block;margin-top:10px;padding:6px 14px;border-radius:999px;background:#F4C55A;color:#3B2A00;font-size:16px;font-weight:800">selama '+masaTxt(o.days)+'</b></div>';
 if(o.kind==='ai')return '<div class="item unl rise" style="display:block;margin:12px 0 16px;padding:18px;border-radius:20px;background:linear-gradient(135deg,#1E4FD0,#2F6BEA);color:#fff;text-align:left"><span style="display:block;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;opacity:.8">Paket Tanya AI</span><b style="display:block;margin-top:6px;font-size:23px;line-height:1.25;font-weight:800;color:#fff">'+o.q+' pertanyaan</b></div>';
 return '<div class="item">'+esc(itemTxt(o))+'</div>'}
function itemTxt(o){if(o.kind==='book')return 'Kitab satuan · '+itemBook(o)+' (infak mesin OCR)';return o.kind==='ai'?(o.unlim||!o.q?'Kuota pertanyaan tanpa batas selama '+masaTxt(o.days):'Isi saldo '+o.q+' pertanyaan'):'Mujadid Pro selamanya'}

async function vPro(){setTab('profil');if(!S){var dari=parseQ().daftar;afterLogin='#/pro';gateMsg=dari?'Buat akun dulu, lalu langsung lanjut ke pembayaran. Sudah punya akun? Pilih Masuk.':'Masuk atau buat akun dulu untuk berlangganan.';authMode=dari?'daftar':'masuk';location.hash='#/profil';return}
 var g=PGEN,info,me;await sinkronBM();var r=await Promise.all([rpc('turats_pay_info'),rpc('turats_my_pro')]);info=r[0];me=r[1];if(!alive(g))return;AIINFO=me;AK.info=info;AK.pro=!!me.pro;
 var o=me.order;
 if(o&&(o.status==='awaiting'||o.status==='checking'))return payScreen(info,me,o,g);
 offerScreen(info,me,g);alatKartu();
 if(parseQ().baru&&!me.pro&&info.open){var hh=$('.prohero');if(hh)hh.insertAdjacentHTML('beforebegin','<div class="msg o">Akunmu sudah dibuat. Satu langkah lagi: aktifkan Mujadid Pro.</div>');app.insertAdjacentHTML('beforeend','<a class="linkb lanjut" href="'+esc(LANJUT)+'">Nanti saja, lihat-lihat dulu</a>')}}

/* samakan QRIS, rekening, dan paket dengan Bahtsul Masail sebelum ditampilkan (ditunggu paling lama 4 detik) */
function sinkronBM(){return new Promise(function(res){var t=setTimeout(res,4000);fetch('api/sinkron.php',{cache:'no-store'}).then(function(){clearTimeout(t);res()},function(){clearTimeout(t);res()})})}
function benefitHtml(info){var cek=ic('check',16,3),gr=(info.free_books||[]).length||15,n=D?D.books.length:0,R=[['Kitab yang bisa dibuka',gr+' kitab',n?'Semua '+n:'Semua'],['Tanya AI per hari',info.ai_free_daily+(info.ai_free_daily>0&&info.ai_free_days>0?' · '+info.ai_free_days+' hari pertama':''),info.ai_pro_daily],['Terjemah halaman'+(satuanOn()?' per hari':''),(satuanOn()&&AK.info.trj_free!=null?AK.info.trj_free:ALATB.trj_free),ALATB.trj_pro+(satuanOn()?'':'/hari')],['Unduh PDF &amp; makna','kitab gratis','Semua']].concat(satuanOn()?[['Beri harakat per hari',AK.info.hrk_free||3,ALATB.trj_pro]]:[]);
 return '<div class="card cmp"><div class="cr h"><span></span><b>Gratis</b><b class="p">Pro</b></div>'+R.map(function(x){return '<div class="cr"><span>'+x[0]+'</span><b>'+x[1]+'</b><b class="p">'+x[2]+'</b></div>'}).join('')+'</div>'}
function packsHtml(info){return (info.packs||[]).map(function(p){return '<button type="button" class="pk" data-pk="'+esc(p.id)+'"><span><b>'+(p.name?esc(p.name)+' · ':'')+(p.unlim?'Tanpa batas':p.q+' pertanyaan')+'</b><small>Berlaku '+masaTxt(p.days)+'</small></span><strong>'+rp(p.price)+'</strong></button>'}).join('')}
function waLink(wa,text){return 'https://wa.me/'+wa+'?text='+encodeURIComponent(text)}

/* nomor HP dari berbagai negara: Indonesia dikirim apa adanya, lainnya dirakit +kode negara */
var NEGARA=[['+62','ID +62','Indonesia'],['+60','MY +60','Malaysia'],['+65','SG +65','Singapura'],['+673','BN +673','Brunei'],['+966','SA +966','Arab Saudi'],['+20','EG +20','Mesir'],['+967','YE +967','Yaman'],['','Lainnya','Lainnya']];
function hpKode(){var c=localStorage.getItem('mt_cc');return c==null?'+62':c}
function hpRakit(cc,v){v=String(v||'').trim();if(!v)return '';if(v.charAt(0)==='+')return v;if(cc==='+62')return v;var d=v.replace(/\D/g,'');return cc?cc+d.replace(/^0+/,''):'+'+d}
function hpTersimpan(){var v=localStorage.getItem('mt_wa');return v?hpRakit(hpKode(),v):''}
function hpHtml(attr,waJual){var c=hpKode();return '<div class="hpn" dir="ltr"><select class="in hpc" aria-label="Kode negara" data-noi>'+NEGARA.map(function(x){return '<option value="'+x[0]+'" title="'+x[2]+'"'+(x[0]===c?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select><input class="in" '+attr+' type="tel" inputmode="tel" maxlength="20" placeholder="'+(c==='+62'?'0812xxxxxxxx':c?'Nomor tanpa kode negara':'+kode negara dan nomor')+'" value="'+esc(localStorage.getItem('mt_wa')||'')+'"></div><div class="hpl"'+(c==='+62'?' hidden':'')+'>Dari luar Indonesia: saat membayar pilih QRIS, lalu pindai dengan aplikasi bank atau e-wallet yang mendukung QR lintas negara (misalnya DuitNow).'+(waJual?' <a href="'+waLink(waJual,'Assalamualaikum, saya dari luar Indonesia dan ingin membeli Mujadid Pro.')+'" target="_blank" rel="noopener">Hubungi penjual bila tidak bisa</a>':'')+'</div>'}
document.addEventListener('change',function(e){var s=e.target;if(!s.classList||!s.classList.contains('hpc'))return;var w=s.parentNode,i=w.querySelector('input'),h=w.nextElementSibling;i.placeholder=s.value==='+62'?'0812xxxxxxxx':s.value?'Nomor tanpa kode negara':'+kode negara dan nomor';if(h&&h.classList.contains('hpl'))h.hidden=s.value==='+62'});
function offerScreen(info,me,g){var disc=info.now_price<info.price,rej=me.order&&me.order.status==='rejected'?me.order:null;
 var u=S.user||{},um=u.user_metadata||{},nm=um.display_name||um.full_name||um.name||'';var ai=me.ai;
 var em0=(S.user&&S.user.email)||'';
 var isian='<label class="f"><span>NAMA LENGKAP</span><input class="in" name="nm" autocomplete="name" maxlength="60" value="'+esc(nm)+'"></label><label class="f"><span>EMAIL</span><input class="in" name="em" type="email" inputmode="email" autocomplete="email" maxlength="120" value="'+esc(localStorage.getItem('mt_em')||em0)+'"></label><div class="f"><span>NOMOR HP / WHATSAPP</span>'+hpHtml('name="wa" autocomplete="tel-national"',info.wa)+'</div><div id="be"></div>';
 app.innerHTML=topbar('#/profil')+(me.pro?'<section class="prohero rise"><span class="pi">'+ic('crown',30,2.2)+'</span><h1>Mujadid Pro</h1><p>Akunmu <b>Pro selamanya</b>. Semua kitab terbuka.</p></section>':'')+
 (rej?'<div class="msg e">Pesanan '+esc(rej.id)+' ditolak'+(rej.note?': '+esc(rej.note):'.')+(info.wa?' <a href="'+waLink(info.wa,'Assalamualaikum, pesanan '+rej.id+' saya ditolak. Mohon dicek.')+'" target="_blank" rel="noopener"><u>Hubungi penjual</u></a>':'')+'</div>':'')+
 (me.pro?'<div class="card saldo rise"><span>TANYA AI'+(ai.unlim_until?'':' HARI INI')+'</span>'+(ai.unlim_until?'<b>Tanpa batas</b><small>sampai '+tgl(ai.unlim_until)+'</small>':'<b>'+ai.free_left+'</b><small>dari '+ai.free_daily+' pertanyaan harian</small>')+'<div class="lots"><div><span>Saldo tambahan</span><span>'+(ai.unlim_until?'Tanpa batas s.d. '+tgl(ai.unlim_until):sld(ai)+' saldo'+(ai.saldo&&ai.saldo_until?' · s.d. '+tgl(ai.saldo_until):''))+'</span></div><div id="alatk" style="display:contents"></div></div><p class="hint">Jatah harian kembali penuh tiap hari. Saldo dipakai setelah jatah harian habis.'+(ai.daily?' Paling banyak '+ai.daily+' pertanyaan per hari.':'')+'</p></div>'+
   (info.packs.length?'<form class="card" id="tf" novalidate><h3>Isi saldo</h3><p>Satu saldo untuk satu pertanyaan Tanya AI, atau '+perSaldo()+' halaman terjemah di luar jatah. Isi ulang memperpanjang masa berlaku seluruh saldo.</p><div class="akn" data-noi>'+ic('user',16)+'<span>'+esc(nm||em0)+'<small>'+esc(em0)+'</small></span></div><div class="pks pks2">'+packsHtml(info)+'</div><div class="setuju" style="display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;padding:11px 13px;border-radius:14px;background:rgba(36,87,184,.06);border:1px solid rgba(36,87,184,.18);font-size:12.5px;line-height:1.55;text-align:left"><span style="flex:none;width:20px;height:20px;border-radius:50%;background:#2457B8;color:#fff;display:grid;place-items:center;font-size:11px;font-weight:800;margin-top:1px">✓</span><span style="opacity:.85">Dengan melanjutkan pembayaran, Anda menyetujui paket yang dipilih. Versi gratis sudah tersedia untuk dicoba lebih dulu, jadi silakan berlangganan bila Anda sudah merasa cocok.</span></div><div id="te"></div></form>':'<div class="msg o">Isi saldo belum dibuka.</div>')
  :(info.open?'<div class="card pbuy rise"><div class="pt"><div><span class="pl">MUJADID PRO</span>'+(disc?'<s>'+rp(info.price)+'</s> ':'')+'<div class="pv">'+rp(info.now_price)+'<small> sekali bayar, selamanya</small></div></div><span class="pi2">'+ic('crown',24,2.2)+'</span></div>'+(disc?'<div class="cd">Diskon berakhir <b id="cd">'+leftTxt(info.disc_until)+'</b></div>':'')+
   '<div class="chips"><span>'+ic('check',13,3)+'Semua kitab</span><span>'+ic('check',13,3)+'Tanya AI '+info.ai_pro_daily+'/hari</span><span>'+ic('check',13,3)+'Unduh PDF</span></div>'+
   '<form id="bf" novalidate>'+isian+'<div class="setuju" style="display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;padding:11px 13px;border-radius:14px;background:rgba(36,87,184,.06);border:1px solid rgba(36,87,184,.18);font-size:12.5px;line-height:1.55;text-align:left"><span style="flex:none;width:20px;height:20px;border-radius:50%;background:#2457B8;color:#fff;display:grid;place-items:center;font-size:11px;font-weight:800;margin-top:1px">✓</span><span style="opacity:.85">Dengan melanjutkan pembayaran, Anda menyetujui paket yang dipilih. Versi gratis sudah tersedia untuk dicoba lebih dulu, jadi silakan berlangganan bila Anda sudah merasa cocok.</span></div><button class="btn w" style="margin-top:12px" id="bb">'+ic('crown',19)+'Bayar '+rp(info.now_price)+'</button></form></div>'+benefitHtml(info)+'<p class="pnote">Pembayaran QRIS atau Virtual Account, aktif otomatis setelah lunas.</p>':empty('info','Pembelian Pro belum dibuka','Kitab gratis tetap bisa dibaca seperti biasa.')));
 if(disc&&!me.pro)every(1000,g,function(){var c=$('#cd');if(c){c.textContent=leftTxt(info.disc_until);if(new Date(info.disc_until)<=Date.now())route()}});
 var sibuk=false;
 async function saldo(pack,btn){if(sibuk)return;sibuk=true;btn.disabled=true;var hp=$('#thp'),cc=hp?$('#te .hpc').value:null,wa=hp?hpRakit(cc,hp.value):hpTersimpan();
  try{var o=await rpc('turats_order_create',{p_name:nm,p_wa:wa,p_pack:pack,p_email:em0});if(hp){localStorage.setItem('mt_cc',cc);localStorage.setItem('mt_wa',hp.value)}if(alive(g)){payScreen(info,me,o,g);app.scrollTop=0}}
  catch(er){sibuk=false;btn.disabled=false;var te=$('#te'),m=String(er&&er.message||'');if(/WA_INVALID|NAME_INVALID/.test(m)){if(!hp){te.innerHTML='<div class="msg o">Satu hal lagi: isi nomor HP untuk bukti pembayaran, cukup sekali.</div><div class="f"><span>NOMOR HP / WHATSAPP</span>'+hpHtml('id="thp" autocomplete="tel-national"',info.wa)+'</div><button type="button" class="btn w" style="margin-top:12px" id="tlj">Lanjut bayar</button>';$('#tlj').onclick=function(){saldo(pack,this)}}else te.insertAdjacentHTML('afterbegin','<div class="msg e">Periksa nomor HP Anda.</div>')}else te.innerHTML='<div class="msg e">'+esc(payMsg(er))+'</div>';te.scrollIntoView({block:'center'})}}
 async function pesan(f,pack,btn){if(sibuk)return;sibuk=true;btn.disabled=true;try{var cc=f.querySelector('.hpc').value;var o=await rpc('turats_order_create',{p_name:f.nm.value,p_wa:hpRakit(cc,f.wa.value),p_pack:pack,p_email:f.em.value});localStorage.setItem('mt_cc',cc);localStorage.setItem('mt_wa',f.wa.value);localStorage.setItem('mt_em',f.em.value);if(alive(g)){payScreen(info,me,o,g);app.scrollTop=0}}catch(er){sibuk=false;btn.disabled=false;var be=$('#be');be.innerHTML='<div class="msg e">'+esc(payMsg(er))+'</div>';be.scrollIntoView({block:'center'})}}
 var f=$('#bf');if(f)f.onsubmit=function(e){e.preventDefault();pesan(f,null,$('#bb'))};
 var tf=$('#tf');if(tf){tf.onsubmit=function(e){e.preventDefault()};tf.querySelectorAll('[data-pk]').forEach(function(b){b.onclick=function(){var h=$('#thp');if(h){$('#te').innerHTML=''}saldo(b.dataset.pk,b)}});if(parseQ().isi)setTimeout(function(){tf.scrollIntoView({block:'start'})},60)}}

var KPURL='api/kasera.php',KPQ=null,KPLOGO={qris:'qris',va_bri:'bri',va_bni:'bni',va_mandiri:'mandiri',va_permata:'permata',va_cimb:'cimb',va_danamon:'danamon',va_maybank:'maybank'};
function qrLib(){if(window.qrcode)return Promise.resolve();if(KPQ)return KPQ;KPQ=new Promise(function(ok,no){var sc=document.createElement('script');sc.src='qr.js?v=1';sc.onload=function(){ok()};sc.onerror=function(){no(new Error('qr'))};document.head.appendChild(sc)});KPQ.catch(function(){KPQ=null});return KPQ}
function qrSvg(t,px){var q=qrcode(0,'M');q.addData(t);q.make();var n=q.getModuleCount(),m=2,d='';for(var r=0;r<n;r++)for(var c=0;c<n;c++)if(q.isDark(r,c))d+='M'+(c+m)+' '+(r+m)+'h1v1h-1z';
 return '<svg xmlns="http://www.w3.org/2000/svg" '+(px?'width="'+px+'" height="'+px+'" ':'')+'viewBox="0 0 '+(n+2*m)+' '+(n+2*m)+'" shape-rendering="crispEdges" role="img" aria-label="Kode QRIS pembayaran"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'}
/* simpan QRIS: iPhone -> lembar Bagikan (Simpan Gambar ke Foto); Android peramban -> unduh; dalam aplikasi (APK) -> layar penuh agar bisa ditahan/di-screenshot */
function qrOverlay(url,petunjuk){var o=document.createElement('div');o.className='qro';o.innerHTML='<div class="qrb"><img alt="QRIS pembayaran" src="'+url+'"><p>'+petunjuk+'</p><button type="button" class="btn w">Tutup</button></div>';o.onclick=function(e){if(e.target===o||e.target.tagName==='BUTTON')o.remove()};document.body.appendChild(o)}
function qrSimpan(k,oid,btn){var lbl=btn.dataset.l||(btn.dataset.l=btn.textContent),ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document),app=typeof DI_APK!=='undefined'&&DI_APK;
 function ok(t){btn.textContent=t;btn.classList.add('ok');clearTimeout(btn._t);btn._t=setTimeout(function(){btn.textContent=lbl;btn.classList.remove('ok')},2400)}
 var img=new Image();img.onload=function(){var W=720,P=44,c=document.createElement('canvas');c.width=W;c.height=W+120;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;x.drawImage(img,P,P,W-2*P,W-2*P);
   x.textAlign='center';x.fillStyle='#111';x.font='700 34px -apple-system,Segoe UI,Roboto,sans-serif';x.fillText('QRIS · '+rp(k.gross),W/2,W+34);x.fillStyle='#555';x.font='500 24px -apple-system,Segoe UI,Roboto,sans-serif';x.fillText('Mujadid Turats · '+oid,W/2,W+76);
   var du=c.toDataURL('image/png');
   c.toBlob(function(bl){if(!bl){ok('Gagal menyimpan');return}var nama='qris-mujadid-'+oid+'.png',file=null;try{file=new File([bl],nama,{type:'image/png'})}catch(e){}
    if(ios&&file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:'QRIS Mujadid Turats'}).then(function(){ok('Tersimpan ✓')},function(e){if(!e||e.name!=='AbortError')qrOverlay(du,'Tahan gambar ini lalu pilih <b>Simpan ke Foto</b>.')});return}
    if(ios){qrOverlay(du,'Tahan gambar ini lalu pilih <b>Simpan ke Foto</b>.');return}
    if(app){qrOverlay(du,'Tahan gambar untuk menyimpan, atau ambil <b>tangkapan layar</b>.');return}
    var u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=nama;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500);ok('Tersimpan di Unduhan ✓')},'image/png')};
 img.onerror=function(){ok('Gagal menyimpan')};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(qrSvg(k.qr,600))}
function payScreen(info,me,o,g){
 var busy=false,sel=null,note='',up=false;
 var waBtn=function(){return info.wa?'<a class="btn g w" style="margin-top:10px" target="_blank" rel="noopener" href="'+waLink(info.wa,'Assalamualaikum, saya butuh bantuan untuk pesanan '+itemTxt(o)+'. Kode pesanan '+o.id+', nominal '+rp(o.amount)+', via '+(o.via_name||'Kasera')+'.')+'">Butuh bantuan? Chat penjual lewat WhatsApp</a>':''};
 if(o.status==='checking'){app.innerHTML=topbar('#/profil')+'<section class="prohero rise wait"><span class="pi">'+ic('clock',30,2.2)+'</span><h1>Sedang diperiksa</h1><p>Pembayaranmu sedang dicocokkan admin. '+(o.kind==='ai'?'Saldo bertambah':o.kind==='book'?'Kitab terbuka':'Pro aktif')+' setelah dikonfirmasi.</p></section><div class="card"><div class="kv"><span>Pesanan</span><b>'+esc(itemTxt(o))+'</b></div><div class="kv"><span>Kode pesanan</span><b>'+esc(o.id)+'</b></div><div class="kv"><span>Nominal</span><b>'+rp(o.amount)+'</b></div><div class="kv"><span>Cara bayar</span><b>'+esc(o.via_name||'-')+'</b></div></div>'+waBtn();
  every(15000,g,async function(){try{var m=await rpc('turats_my_pro');if(!alive(g))return;var x=m.order;if(!x||x.id!==o.id){if(o.kind==='ai'?(m.ai.saldo>me.ai.saldo||m.ai.unlim_until!==me.ai.unlim_until):o.kind==='book'?((m.books||[]).indexOf(o.book_id)>-1):(m.pro&&!me.pro))return done(m);return}if(x.status!==o.status&&x.status!=='expired'){PGEN++;route()}}catch(e){}});return}
 function lv(){var k=o.kp;return !!(k&&k.st==='pending'&&k.exp>Date.now())}
 async function kpa1(aksi,extra,ms){var tk=await token();var ac=window.AbortController?new AbortController():null,tm=ac?setTimeout(function(){ac.abort()},ms||15000):0;try{var rs=await fetch(KPURL,{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk||''},body:JSON.stringify(Object.assign({aksi:aksi,pesanan:o.id},extra||{})),signal:ac?ac.signal:undefined});var j=null;try{j=await rs.json()}catch(e){}
  if(!rs.ok||!j){var er=new Error(j&&j.error||'Server sedang sibuk. Mencoba lagi…');er.status=rs.status;throw er}return j}catch(e){if(e&&e.name==='AbortError'){var e2=new Error('Server lambat menjawab.');e2.status=0;throw e2}throw e}finally{if(tm)clearTimeout(tm)}}
 async function kpa(aksi,extra){if(aksi!=='metode'&&aksi!=='status'&&aksi!=='bank')return kpa1(aksi,extra);var n=0;for(;;){try{return await kpa1(aksi,extra,aksi==='metode'?12000:15000)}catch(e){var st=e&&e.status;var ulang=(st===0||st>=500||st===429||(e&&e.name==='TypeError'));if(!ulang||++n>(aksi==='metode'?5:aksi==='bank'?3:1))throw e;await new Promise(function(r){setTimeout(r,Math.min(6000,1200*n*n))})}}}
 function done(m){PGEN++;ADM=null;aksesLupa();AIINFO=m;app.innerHTML=topbar('#/profil')+'<section class="prohero rise ok"><span class="pi">'+ic('check',32,3)+'</span><h1>Alhamdulillah, '+(o.kind==='ai'?'saldo bertambah':o.kind==='book'?'kitab terbuka':'Pro aktif')+'</h1><p>'+(o.kind==='book'?'Kitab <b>'+esc(itemBook(o))+'</b> sudah terbuka <b>selamanya</b> di akunmu. Terima kasih atas infaknya untuk mesin OCR.':o.kind==='ai'?(m.ai.unlim_until?'Tanya AI tanpa batas saldo sampai <b>'+tgl(m.ai.unlim_until)+'</b>.':'Saldo Tanya AI sekarang <b>'+m.ai.saldo+' pertanyaan</b>.'):'Semua kitab sudah terbuka <b>selamanya</b>. Tanya AI <b>'+m.ai.free_daily+' pertanyaan setiap hari</b>.')+'</p></section><div class="card"><div class="kv"><span>Pembayaran</span><b>'+esc(itemTxt(o))+'</b></div><div class="kv"><span>Bukti dikirim ke</span><b>'+esc((S&&S.user&&S.user.email)||'emailmu')+'</b></div></div><a class="btn w" style="margin-top:18px" href="'+(o.kind==='book'?'#/kitab/'+encodeURIComponent(o.book_id):'#/katalog')+'">'+(o.kind==='book'?'Buka kitabnya':'Buka katalog kitab')+'</a><a class="btn g w" style="margin-top:10px" href="#/tanya">Coba Tanya AI</a>'+(DI_APK?'':'<a class="btn g w" style="margin-top:10px" href="https://solusisantri.com/unduh/MujadidTurats.apk">Unduh aplikasi Android</a>');app.scrollTop=0}
 function groupNo(n){return String(n||'').replace(/\D/g,'').replace(/(\d{4})(?=\d)/g,'$1 ')}
 sel=lv()?o.kp.m:null;draw();watch();
 function draw(){app.innerHTML=topbar('#/profil')+'<h1 style="margin-top:0;font-size:24px">Pembayaran</h1>'+itemHead(o)+'<div class="card amt rise"><span>Total pembayaran</span><div class="av2"><b id="amb"></b></div><p id="amd"></p><div class="tm" id="amt" style="display:none">Sisa waktu <b id="pt"></b></div></div><div class="card kpc"><h3>Pilih cara bayar</h3><div id="kl" class="kpl"><div class="skel" style="height:110px"></div></div><div id="kpn" class="kpp"></div><div class="kpw" id="kw" style="display:none"><span class="dots"><i></i><i></i><i></i></span>Menunggu pembayaran… terdeteksi otomatis</div></div><div id="nt"></div>'+waBtn()+'<p class="ordid">Kode pesanan '+esc(o.id)+'</p>';
  nom();metode()}
 function isTf(){return !!sel&&String(sel).indexOf('bank_')===0}
 function tfLv(){var b=o.bank;return !!(b&&b.exp+1800000>Date.now()&&o.status!=='verified')}
 function nom(){var k=o.kp,l=lv()&&k.m===sel,amb=$('#amb');if(!amb)return;
  if(isTf()){var bb=o.bank&&('bank_'+o.bank.id===sel)?o.bank:null;amb.textContent=rp(bb?bb.total:o.amount);$('#amd').textContent='Transfer persis sesuai nominal ini (termasuk 3 digit kode unik) agar langsung dikenali.';var live=!!(bb&&bb.exp>Date.now());$('#amt').style.display=live?'':'none';$('#kw').style.display='none';var pt0=$('#pt');if(pt0&&live)pt0.textContent=leftTxt(new Date(bb.exp));var nt0=$('#nt');if(nt0)nt0.innerHTML=note?'<div class="msg e">'+esc(note)+'</div>':'';return}
  amb.textContent=rp(l?k.gross:o.amount);
  $('#amd').textContent=l?(k.bearer==='customer'?'Harga '+rp(o.amount)+' + biaya layanan '+rp(k.fee):'Sudah termasuk semua biaya'):'QRIS tanpa biaya tambahan. Virtual Account ada biaya layanan bank.';
  $('#amt').style.display=l?'':'none';$('#kw').style.display=l?'':'none';var pt=$('#pt');if(pt&&l)pt.textContent=leftTxt(new Date(k.exp));var nt=$('#nt');if(nt)nt.innerHTML=note?'<div class="msg e">'+esc(note)+'</div>':''}
 async function metode(){var el0=$('#kl');
   function gambar(j){var L=j.metode||[],el=$('#kl');if(!el)return false;
    if(!L.length&&!(j.tf&&j.tf.length)){el.innerHTML='<div class="msg e">Cara bayar belum tersedia. Muat ulang halaman atau hubungi penjual.</div>';return false}
    function row(m){return '<button type="button" class="kpr" data-m="'+esc(m.c)+'"><img class="lg" src="img/bank/'+(KPLOGO[m.c]||'qris')+'.png" alt=""><span class="nm">'+(m.va?esc(m.n):'QRIS')+(m.va?'':'<small>Semua bank dan e-wallet</small>')+'</span><i class="fee">'+(m.fee>0?'+ '+rp(m.fee):'Tanpa biaya')+'</i><span class="dot" aria-hidden="true"></span></button>'}
    var q=L.filter(function(m){return !m.va}),v=L.filter(function(m){return m.va});
    var T=j.tf||[];function trow(t){return '<button type="button" class="kpr" data-m="bank_'+esc(t.id)+'"><img class="lg'+(t.id==='bca'?' sv':'')+'" src="img/bank/'+(t.id==='bca'?'bca.svg':esc(t.id)+'.png')+'" alt=""><span class="nm">Transfer '+esc(t.bank)+'<small>Unggah bukti, langsung aktif otomatis</small></span><i class="fee">Tanpa biaya</i><span class="dot" aria-hidden="true"></span></button>'}
    el.innerHTML=q.map(row).join('')+(v.length?'<div class="kph">VIRTUAL ACCOUNT BANK</div>'+v.map(row).join(''):'')+(T.length?'<div class="kph">TRANSFER BANK · UNGGAH BUKTI</div>'+T.map(trow).join(''):'');
    el.querySelectorAll('.kpr').forEach(function(b){b.onclick=function(){pilih(b.dataset.m)}});dots();panel();return true}
   var zc=null;try{zc=JSON.parse(localStorage.getItem('mt_kpm')||'null')}catch(e){}
   var dariCache=!!(zc&&zc.metode&&zc.metode.length&&gambar(zc));
   try{var j=await kpa('metode');if(!alive(g))return;try{localStorage.setItem('mt_kpm',JSON.stringify(j))}catch(e){}
    var L=j.metode||[];if(!gambar(j))return;
    if(!sel&&!busy){try{var s0=await kpa('status');if(!alive(g))return;o=Object.assign(o,s0.pesanan)}catch(e0){}
     if(tfLv()&&o.status!=='checking'){sel='bank_'+o.bank.id;dots();panel();return}
     var d=L.filter(function(m){return m.c==='qris'})[0]||L[0];if(d)pilih(d.c)}
   }catch(e){if(!alive(g))return;var el2=$('#kl');if(!el2)return;
    if(dariCache){var d2=zc.metode.filter(function(m){return m.c==='qris'})[0]||zc.metode[0];if(!sel&&!busy&&d2)pilih(d2.c);return}
    gambar({metode:[],tf:[{id:'bri',bank:'BRI'},{id:'bni',bank:'BNI'},{id:'bca',bank:'BCA'}]});el2=$('#kl');if(el2){el2.insertAdjacentHTML('afterbegin','<div class="msg e" style="margin-bottom:10px">QRIS dan Virtual Account sedang gangguan. Silakan bayar lewat <b>transfer bank</b> di bawah ini.</div>');el2.insertAdjacentHTML('beforeend','<button type="button" class="btn g w" id="kpUlang" style="margin-top:10px">Coba QRIS lagi</button>');var bu=$('#kpUlang');if(bu)bu.onclick=function(){el2.innerHTML='<div class="skel" style="height:110px"></div>';metode()}}}}
 function dots(){var el=$('#kl');if(!el)return;el.querySelectorAll('.kpr').forEach(function(b){b.classList.toggle('on',b.dataset.m===sel)});place(false)}
 function place(geser){var el=$('#kl'),p=$('#kpn');if(!el||!p)return;var r=el.querySelector('.kpr.on');if(r){if(r.nextSibling!==p)el.insertBefore(p,r.nextSibling);if(geser)setTimeout(function(){try{r.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}},80)}else if(p.parentNode===el)el.after(p)}
 function cpWire(p){p.querySelectorAll('[data-cp]').forEach(function(x){x.onclick=function(){copyText(x.dataset.cp);var r=x.closest('.av2,.tfr');x.classList.add('ok');x.innerHTML=ic('check',17,3);if(r)r.classList.add('tsl');clearTimeout(x._t);x._t=setTimeout(function(){x.classList.remove('ok');x.innerHTML=ic('copy',17);if(r)r.classList.remove('tsl')},1900)}})}
 function panelTf(p){var b=o.bank;if(!b||'bank_'+b.id!==sel){p.innerHTML='<div class="kpld"><i></i>Menyiapkan rekening…</div>';return}
  p.innerHTML='<div class="fd"><div class="card bk2" style="margin-top:8px"><span>Transfer ke '+esc(b.bank)+'</span><div class="av2"><b>'+esc(groupNo(b.no))+'</b><button type="button" class="sb" data-cp="'+esc(String(b.no).replace(/\D/g,''))+'" aria-label="Salin nomor rekening">'+ic('copy',17)+'</button></div>'
   +'<div class="tfr"><span>Atas nama</span><b>'+esc(b.name)+'</b><button type="button" class="sb" data-cp="'+esc(b.name)+'" aria-label="Salin nama penerima">'+ic('copy',17)+'</button></div>'
   +'<div class="tfr"><span>Jumlah persis</span><b class="nm2">'+esc(rp(b.total))+'</b><button type="button" class="sb" data-cp="'+esc(String(b.total))+'" aria-label="Salin jumlah">'+ic('copy',17)+'</button></div>'
   +'<p class="tfn">Transfer <b>persis '+esc(rp(b.total))+'</b>. Tiga digit terakhir ('+esc(String(b.unik))+') adalah kode unik supaya pembayaranmu dikenali. Lalu unggah tangkapan layar bukti transfer: dibaca otomatis dan akunmu <b>langsung aktif</b>.</p>'
   +'<label class="tfu" id="tfu"><span class="ic">↑</span><b id="tfT">Unggah bukti transfer</b><span id="tfD">Tangkapan layar bukti (JPG / PNG)</span><input type="file" accept="image/*" id="tfF"></label><div class="tfm" id="tfm" role="status"></div></div></div>';
  cpWire(p);$('#tfF').onchange=function(){var f=this.files&&this.files[0];this.value='';if(f)tfKirim(f)}}
 function tfImg(f){return new Promise(function(res,rej){var r=new FileReader();r.onerror=function(){rej(new Error('Gambar tidak bisa dibaca. Coba pilih gambar lain.'))};r.onload=function(){var im=new Image();im.onerror=function(){rej(new Error('Berkas ini bukan gambar yang bisa dibaca. Pilih tangkapan layar JPG atau PNG.'))};
   im.onload=function(){var k=Math.min(1,1500/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),u='';
    for(var t=0;t<5;t++){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);var q=.84;u=c.toDataURL('image/jpeg',q);while(u.length>670000&&q>.4){q-=.1;u=c.toDataURL('image/jpeg',q)}if(u.length<=670000)break;w=Math.round(w*.75);h=Math.round(h*.75)}
    if(u.length>685000)rej(new Error('Gambar terlalu besar. Pakai tangkapan layar biasa.'));else res(u)};im.src=r.result};r.readAsDataURL(f)})}
 async function tfKirim(f){if(up||busy)return;up=true;var lb=$('#tfu'),m=$('#tfm');if(lb)lb.classList.add('bz');var tt=$('#tfT');if(tt)tt.textContent='Membaca bukti…';var td=$('#tfD');if(td)td.textContent='Mohon tunggu, biasanya beberapa detik';if(m){m.className='tfm';m.textContent=''}
  function reset(msg){up=false;var l=$('#tfu');if(l){l.classList.remove('bz');$('#tfT').textContent='Unggah bukti transfer';$('#tfD').textContent='Tangkapan layar bukti (JPG / PNG)'}var mm=$('#tfm');if(mm&&msg){mm.className='tfm e';mm.textContent=msg}}
  try{var u=await tfImg(f);var j=await kpa('bukti',{image:u});if(!alive(g))return;o=Object.assign(o,j.pesanan);up=false;
   if(j.hasil==='verified'||(j.pesanan&&j.pesanan.status==='verified'))return done(await rpc('turats_my_pro'));
   if(j.hasil==='pending'||(j.pesanan&&j.pesanan.status==='checking')){PGEN++;route();return}
   reset(j.alasan||'Bukti belum bisa diterima. Periksa nominal dan unggah ulang.')}catch(e){reset(e.message||'Gagal mengunggah. Coba lagi.')}}
 async function pilihTf(id){if(busy)return;if(tfLv()&&o.bank.id===id){sel='bank_'+id;note='';dots();panel();place(true);return}
  busy=true;sel='bank_'+id;note='';dots();place(true);panel();
  try{var j=await kpa('bank',{bank:id});if(!alive(g))return;if(j.pesanan.status==='verified'){busy=false;return done(await rpc('turats_my_pro'))}o=Object.assign(o,j.pesanan);busy=false;if(o.status==='checking'){PGEN++;route();return}panel()}
  catch(e){busy=false;note=e.message||'Gagal menyiapkan rekening.';sel=lv()?o.kp.m:null;dots();panel()}}
 function panel(){var p=$('#kpn'),k=o.kp,l=lv()&&k.m===sel;nom();if(!p)return;if(!sel){p.innerHTML='';return}
  if(isTf())return panelTf(p);
  if(!l){p.innerHTML='<div class="kpld"><i></i>Menyiapkan pembayaran…</div>';return}
  if(k.qr){p.innerHTML='<div class="fd"><div class="qrbox" id="qrsvg"><div class="kpld"><i></i></div></div><button type="button" class="btn g w" id="kdl" style="margin-top:4px">Simpan gambar QRIS</button><p class="qrn">Scan lewat aplikasi bank atau e-wallet. Penerima tertulis <b>Kasera Tech</b>.</p></div>';
   qrLib().then(function(){var bx=$('#qrsvg');if(bx&&sel===k.m&&alive(g))bx.innerHTML=qrSvg(k.qr)}).catch(function(){var bx=$('#qrsvg');if(bx)bx.innerHTML=k.url?'<a class="btn w" target="_blank" rel="noopener" href="'+esc(k.url)+'">Buka halaman pembayaran</a>':'<div class="msg e">Kode QR belum bisa dimuat. Muat ulang halaman.</div>'});
   $('#kdl').onclick=function(){var bt=this;qrLib().then(function(){qrSimpan(k,o.id,bt)}).catch(function(){bt.textContent='Gagal menyimpan'})}}
  else{p.innerHTML='<div class="fd"><div class="card bk2" style="margin-top:8px"><span>Virtual Account '+esc(k.bank||k.mn)+'</span><div class="av2"><b>'+esc(groupNo(k.va))+'</b><button type="button" class="sb" data-cp="'+esc(String(k.va).replace(/\D/g,''))+'" aria-label="Salin nomor Virtual Account">'+ic('copy',17)+'</button></div><p>Transfer sesuai jumlah lewat m-banking atau ATM.</p></div></div>';
   p.querySelectorAll('[data-cp]').forEach(function(x){x.onclick=function(){copyText(x.dataset.cp);var r=x.closest('.av2');x.classList.add('ok');x.innerHTML=ic('check',17,3);if(r)r.classList.add('tsl');clearTimeout(x._t);x._t=setTimeout(function(){x.classList.remove('ok');x.innerHTML=ic('copy',17);if(r)r.classList.remove('tsl')},1900)}})}}
 async function pilih(c){if(String(c).indexOf('bank_')===0)return pilihTf(String(c).slice(5));if(busy)return;if(lv()&&o.kp.m===c){sel=c;note='';dots();panel();place(true);return}
  busy=true;sel=c;note='';dots();place(true);panel();
  try{var j=await kpa('bayar',{metode:c});if(!alive(g))return;if(j.pesanan.status==='verified'){busy=false;return done(await rpc('turats_my_pro'))}o=Object.assign(o,j.pesanan);busy=false;panel()}
  catch(e){busy=false;note=e.message||'Gagal membuat tagihan.';sel=lv()?o.kp.m:null;dots();panel()}}
 function watch(){var gagal=0,lewat=0,sepi=0,jalan=false;every(3000,g,async function(){if(busy||jalan||document.hidden)return;if(!(lv()||isTf()||o.status==='checking')&&(++sepi%5))return;if(gagal&&++lewat<Math.min(1+gagal*2,10))return;lewat=0;jalan=true;try{var j=await kpa1('status',null,10000);gagal=0;if(!alive(g))return;if(!alive(g))return;var n=j.pesanan;if(n.status==='verified')return done(await rpc('turats_my_pro'));
   if(isTf()){if(n.bank)o.bank=n.bank;if(n.status==='checking'&&!up){PGEN++;route()}return}
   var a=o.kp&&o.kp.st,b=n.kp&&n.kp.st,beda=a!==b||(!!o.kp)!==(!!n.kp);if(busy)return;o=Object.assign(o,n);if(beda){if(lv()&&sel===o.kp.m)panel();else nom()}}catch(e){gagal++}finally{jalan=false}});
  every(1000,g,function(){if(isTf()){var tb=o.bank,pt1=$('#pt');if(tb&&pt1&&tb.exp>Date.now())pt1.textContent=leftTxt(new Date(tb.exp));if(tb&&tb.exp<=Date.now()&&!note&&!busy&&!up){note='Waktu transfer untuk nominal ini habis. Belum transfer? Pilih bank lagi untuk nominal baru. Sudah terlanjur transfer? Unggah buktinya sekarang.';nom()}return}if(o.kp&&o.kp.st==='pending'&&o.kp.exp<=Date.now()&&sel===o.kp.m&&!busy){o.kp.st='expired';sel=null;note='Waktu pembayaran habis. Belum bayar? Pilih cara bayar lagi. Sudah terlanjur bayar? Tunggu sebentar, kami tetap mengecek otomatis.';dots();panel();return}var pt=$('#pt');if(pt&&o.kp&&lv())pt.textContent=leftTxt(new Date(o.kp.exp))})}
}

/* kartu Pro di halaman Profil (disembunyikan bila penjualan tertutup dan akun belum Pro) */
function proCard(){var g=PGEN;Promise.all([rpc('turats_pay_info'),rpc('turats_my_pro')]).then(function(r){var info=r[0],me=r[1],el=$('#procard');if(!el||!alive(g))return;AIINFO=me;if(!me.pro&&!info.open&&!me.order){el.innerHTML='';return}
 var chips=null,st='';
 if(me.order&&me.order.status==='checking')st='Pembayaran sedang diperiksa';else if(me.order&&me.order.status==='awaiting')st='Menunggu pembayaran';
 else if(me.pro){chips=me.ai.unlim_until?['Selamanya','Tanpa batas']:['Selamanya','Tanya AI '+me.ai.free_daily+'/hari'];if(me.ai.unlim_until){}else if(me.ai.saldo||me.ai.setengah)chips.push('Saldo '+sld(me.ai))}
 else st=rp(info.now_price)+' sekali bayar, selamanya';
 el.innerHTML='<a class="procta" href="#/pro"><i>'+ic('crown',22,2.2)+'</i><span><b>'+(me.pro?'Mujadid Pro':'Upgrade ke Pro')+'</b>'+(chips?'<span class="pch">'+chips.map(function(c){return '<em>'+esc(c)+'</em>'}).join('')+'</span>':'<small>'+esc(st)+'</small>')+'</span>'+ic('chevron-right',20)+'</a>'}).catch(function(){})}
/* ---------- panel admin ---------- */
var KEYURL='api/kunci.php';
var ADTABS=[['','Beranda','house'],['pelanggan','Pelanggan','users'],['asilah',"As'ilah",'chat'],['pesanan','Pesanan','receipt'],['katalog','Katalog','library'],['kunci','Status AI','key'],['atur','Atur','sliders']];
var adBadge=0;
function adNav(a){tb.innerHTML=ADTABS.map(function(t){return '<a href="#/admin'+(t[0]?'/'+t[0]:'')+'" class="'+(t[0]===a?'on':'')+'">'+ic(t[2],21)+t[1]+(t[0]==='pesanan'&&adBadge?'<em class="nb">'+(adBadge>99?'99+':adBadge)+'</em>':'')+'</a>'}).join('');tb.classList.add('adm');tb.style.display='flex'}
function adHead(t,right){return '<div class="top"><a class="ib" href="#/profil" aria-label="Keluar dari panel admin">'+ic('arrow-left',20,2.4)+'</a><h2 style="flex:1;margin-left:12px;font-size:21px">'+t+'</h2>'+(right||'')+'</div>'}
async function adBegin(tab,title){var g=PGEN;if(!(await guard()))return null;if(!alive(g))return null;adNav(tab);app.innerHTML=adHead(title)+'<div class="skel"></div><div class="skel"></div>';return g}
function adFail(g,title,e){if(!alive(g))return;app.innerHTML=adHead(title)+empty('info','Data belum bisa dimuat',esc(payMsg(e))+'<br><button class="btn" id="rt" style="margin-top:14px">Coba lagi</button>');var r=$('#rt');if(r)r.onclick=route}
function kpi(v,l,cls,href){return '<'+(href?'a href="'+href+'"':'div')+' class="kp '+(cls||'')+'"><b>'+v+'</b><span>'+l+'</span></'+(href?'a':'div')+'>'}
function rpShort(n){n=Number(n)||0;if(n>=1e6)return 'Rp'+String(Math.round(n/1e5)/10).replace('.',',')+' jt';return rp(n)}
function bars(days,key,fmt,unit){var mx=1;days.forEach(function(d){if(d[key]>mx)mx=d[key]});return '<div class="chart">'+days.map(function(d){var v=d[key],h=v>0?Math.max(8,Math.round(v/mx*100)):4;return '<button type="button" class="cb" data-tip="'+esc(tgl(d.d+'T00:00:00')+': '+fmt(v)+(unit?' '+unit:''))+'" aria-label="'+esc(d.d+' '+fmt(v))+'"><i class="'+(v>0?'on':'')+'" style="height:'+h+'%"></i><span>'+Number(d.d.slice(8))+'</span></button>'}).join('')+'</div>'}

async function vAdmin(){var g=await adBegin('','Beranda admin');if(g===null)return;var ov,dash,info;try{var r=await Promise.all([rpc('turats_admin_overview'),rpc('get_turats_admin_dashboard'),rpc('turats_pay_info')]);ov=r[0];dash=r[1];info=r[2]}catch(e){return adFail(g,'Beranda admin',e)}if(!alive(g))return;
 adBadge=ov.need_check;adNav('');var m=dash.metrics||{},ev={login:'masuk',download:'mengunduh',favorite_add:'menyimpan',favorite_remove:'menghapus simpanan',read:'membuka',pro:'menjadi Pro',isi_ai:'mengisi saldo AI'};
 var acts=(dash.activities||[]).filter(function(a){return a.event_type!=='read_time'}).slice(0,10);
 var tot14=ov.days.reduce(function(a,d){return a+d.rp},0),usr14=ov.days.reduce(function(a,d){return a+d.users},0);
 app.innerHTML=adHead('Beranda admin')+
 (ov.need_check?'<a class="alert rise" href="#/admin/pesanan?s=checking"><i>'+ic('receipt',22)+'</i><span><b>'+ov.need_check+' pembayaran perlu dicek</b><small>Cocokkan dengan mutasi, lalu konfirmasi</small></span>'+ic('chevron-right',20)+'</a>':'')+
 (info.open?'':'<a class="alert warn rise" href="#/admin/atur"><i>'+ic('info',22)+'</i><span><b>Penjualan Pro belum dibuka</b><small>Periksa harga di Atur, serta Kasera di Bahtsul Masail</small></span>'+ic('chevron-right',20)+'</a>')+
 '<div class="kg">'+kpi(rpShort(ov.income_today),'Pemasukan hari ini','b')+kpi(rpShort(ov.income_30d),'30 hari','b')+kpi(rpShort(ov.income_all),'Total ('+ov.paid_all+' pesanan)','b')+kpi(ov.pro_active,'Pro aktif','gold','#/admin/pelanggan?f=pro')+kpi(m.users||0,'Pengguna','','#/admin/pelanggan')+kpi(m.new_users_30d||0,'Baru 30 hari')+kpi(m.active_users_30d||0,'Aktif 30 hari')+kpi(m.views||0,'Kitab dibuka')+kpi(m.downloads||0,'Unduhan')+'</div>'+
 '<div class="card"><h3>Tanya AI</h3><div class="dg"><div><b>'+ov.ai_today+'</b><span>Pertanyaan hari ini</span></div><div><b>'+ov.ai_30d+'</b><span>30 hari</span></div><div><b>'+ov.ai_outstanding+'</b><span>Saldo pembeli belum terpakai</span></div></div><div class="kv" style="margin-top:8px"><span>Pemasukan dari Pro</span><b>'+rp(ov.income_pro)+'</b></div><div class="kv"><span>Pemasukan dari isi saldo AI</span><b>'+rp(ov.income_ai)+'</b></div></div>'+
 '<div class="card"><h3>Pemasukan 14 hari</h3>'+bars(ov.days,'rp',rp)+'<p class="csub" data-sub>Total '+rp(tot14)+'. Ketuk batang untuk melihat harinya.</p></div>'+
 '<div class="card"><h3>Pendaftar baru 14 hari</h3>'+bars(ov.days,'users',String,'orang')+'<p class="csub" data-sub>Total '+usr14+' orang.</p></div>'+
 (acts.length?'<div class="card"><h3>Aktivitas terbaru</h3><div class="acl">'+acts.map(function(a){return '<div><b>'+esc((a.email||'').split('@')[0]||'pengguna')+'</b> '+esc(ev[a.event_type]||a.event_type)+(a.book_title?' <i>'+esc(a.book_title)+'</i>':'')+'<time>'+tgl(a.created_at,true)+'</time></div>'}).join('')+'</div></div>':'');
 app.querySelectorAll('[data-tip]').forEach(function(x){x.onclick=function(){var c=x.closest('.card');$('[data-sub]',c).textContent=x.dataset.tip;c.querySelectorAll('[data-tip]').forEach(function(y){y.classList.toggle('sel',y===x)})}})}

function pager(page,size,total){var n=Math.max(1,Math.ceil(total/size));if(n<2)return '';return '<div class="pgr"><button type="button" class="btn g" data-pg="'+(page-1)+'"'+(page<=1?' disabled':'')+'>Sebelumnya</button><span>'+page+' / '+n+'</span><button type="button" class="btn g" data-pg="'+(page+1)+'"'+(page>=n?' disabled':'')+'>Berikutnya</button></div>'}
/* kerangka daftar: pencarian + saringan + halaman; hasil lama yang datang terlambat diabaikan */
function adList(g,o){var st={q:o.q||'',f:o.f||'',page:1},seq=0,last=null;
 app.innerHTML=adHead(o.title)+'<label class="search"><span style="display:flex">'+ic('search',19)+'</span><input type="search" id="lq" placeholder="'+esc(o.ph)+'" autocomplete="off"></label><div class="chips" id="lc"></div><div id="lr"><div class="skel"></div><div class="skel"></div></div>';
 function chips(c){$('#lc').innerHTML=o.chips.map(function(x){var n=o.count(c,x[0]);return '<button type="button" class="chip '+(st.f===x[0]?'on':'')+'" data-f="'+x[0]+'">'+x[1]+(n!=null?' <em>'+n+'</em>':'')+'</button>'}).join('');$('#lc').querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){st.f=b.dataset.f;st.page=1;chips(c);load()}})}
 async function load(quiet){var me=++seq;try{var r=await o.fetch(st);if(!alive(g)||me!==seq)return;var j=JSON.stringify(r);if(quiet&&j===last)return;last=j;chips(r.counts||{});
   $('#lr').innerHTML=(r.rows.length?'<div class="list">'+r.rows.map(o.row).join('')+'</div>':empty('search',o.none,''))+pager(r.page,r.size,r.total);
   $('#lr').querySelectorAll('[data-pg]').forEach(function(b){b.onclick=function(){st.page=+b.dataset.pg;load();app.scrollTop=0}});o.wire($('#lr'),r.rows,load)}
  catch(e){if(alive(g)&&me===seq&&!quiet)$('#lr').innerHTML=empty('info','Data belum bisa dimuat',esc(payMsg(e)))}}
 var tm;$('#lq').oninput=function(){var v=this.value;clearTimeout(tm);tm=setTimeout(function(){st.q=v;st.page=1;load()},350)};
 if(st.q)$('#lq').value=st.q;chips({});load();return load}

var ORDST={awaiting:['Menunggu bayar','w'],checking:['Perlu dicek','c'],verified:['Lunas','v'],rejected:['Ditolak','x'],expired:['Kedaluwarsa','e']};
function ocrLine(o){var k=o.ocr;if(!o.has_proof&&!k)return o.claimed?'<div class="ocr bad">Menandai sudah bayar tanpa bukti gambar</div>':'';if(!k)return o.has_proof?'<div class="ocr">Bukti terkirim. Periksa gambarnya.</div>':'';if(k.error||k.legible===false)return '<div class="ocr bad">Bukti tidak terbaca otomatis</div>';var cocok=k.amount===o.amount;return '<div class="ocr '+(cocok&&k.success?'good':'bad')+'">Terbaca otomatis: <b>'+(k.amount!=null?rp(k.amount):'nominal tak terbaca')+'</b> '+(cocok?'(cocok)':'(TIDAK cocok)')+' · '+(k.success?'berhasil':'belum berhasil')+(k.date?' · '+esc(k.date):'')+'</div>'}
async function vAdOrders(){var g=await adBegin('pesanan','Pesanan');if(g===null)return;var f0=parseQ().s||'';
 var reload=adList(g,{title:'Pesanan',ph:'Cari nama, email, WA, kode, nominal',f:f0,none:'Belum ada pesanan',chips:[['','Semua'],['checking','Perlu dicek'],['awaiting','Menunggu'],['verified','Lunas'],['rejected','Ditolak'],['expired','Kedaluwarsa']],
  count:function(c,k){if(!k)return null;return c[k]||null},
  fetch:async function(st){var r=await rpc('turats_admin_orders',{p_status:st.f,p_q:st.q,p_page:st.page});var n=(r.counts||{}).checking||0;if(n!==adBadge){adBadge=n;if(alive(g))adNav('pesanan')}return r},
  row:function(o){var s=ORDST[o.status]||[o.status,''];return '<article class="oc '+s[1]+'"><div class="oh"><div><b>'+esc(o.name||o.email)+'</b><small>'+esc(o.email)+'</small></div><span class="st2 '+s[1]+'">'+s[0]+'</span></div>'+
    '<div class="om"><strong>'+rp(o.amount)+'</strong><span class="tag">'+esc(o.via_name||'belum pilih')+'</span><span>'+(o.kind==='ai'?'Isi '+o.q+' tanya':o.kind==='book'?'Kitab: '+itemBook(o):'Pro seumur hidup')+'</span></div>'+ocrLine(o)+(o.note?'<div class="ocr">Catatan: '+esc(o.note)+'</div>':'')+
    '<div class="od">'+tgl(o.created_at,true)+' · '+esc(o.id)+(o.status==='verified'?' · dikonfirmasi '+(o.verified_by==='auto'?'otomatis':'admin'):'')+'</div><div class="oa">'+(o.has_proof?'<button type="button" class="btn g" data-a="bukti" data-id="'+esc(o.id)+'">Lihat bukti</button>':'')+(o.wa?'<a class="btn g" target="_blank" rel="noopener" href="'+waLink(esc(o.wa),o.status==='verified'?'Assalamualaikum '+o.name+', pembayaran '+itemTxt(o)+' (kode '+o.id+') sudah kami terima dan sudah aktif. Silakan buka kitab.solusisantri.com.\n\nPanduan penggunaan (video tutorial):\nhttps://solusisantri.com/tutorial\n\nTerima kasih.':'Assalamualaikum '+o.name+', terkait pesanan '+itemTxt(o)+' kode '+o.id+' sebesar '+rp(o.amount)+'.')+'">WhatsApp</a>':'')+
    (o.status!=='verified'?'<button type="button" class="btn" data-a="ok" data-id="'+esc(o.id)+'">Konfirmasi</button>':'')+(o.status==='checking'||o.status==='awaiting'?'<button type="button" class="btn r" data-a="no" data-id="'+esc(o.id)+'">Tolak</button>':'')+'</div></article>'},
  wire:function(box,rows,load){box.querySelectorAll('[data-a]').forEach(function(b){b.onclick=async function(){var o=rows.filter(function(x){return x.id===b.dataset.id})[0],a=b.dataset.a;
    try{if(a==='bukti'){b.disabled=true;var img=await rpc('turats_admin_proof',{p_id:o.id});b.disabled=false;if(!img||!/^data:image\//.test(img)){toast('Gambar bukti sudah tidak tersimpan');return}var v=document.createElement('div');v.className='ov full';v.innerHTML='<div class="pview"><div class="ph2"><b>'+rp(o.amount)+' · '+esc(o.name)+'</b><button type="button" class="sb" aria-label="Tutup">'+ic('plus',18,2.6).replace('<svg','<svg style="transform:rotate(45deg)"')+'</button></div><div class="pimg"><img alt="Bukti bayar" src="'+esc(img)+'"></div></div>';document.body.appendChild(v);$('button',v).onclick=function(){v.remove()};return}
     if(a==='ok'){if(!(await ask2('Konfirmasi pembayaran?','Pastikan '+rp(o.amount)+' dari '+(o.name||o.email)+' benar-benar masuk di mutasi '+(o.via_name||'rekening')+'. '+itemTxt(o)+' langsung aktif.','Sudah masuk')))return;await rpc('turats_admin_confirm',{p_id:o.id});toast('Dikonfirmasi dan sudah aktif.')}
     if(a==='no'){var why=await ask2('Tolak pesanan ini?','Alasannya akan terlihat oleh pembeli.','Tolak',true,'<input class="in" maxlength="200" placeholder="Mis. dana belum masuk" style="margin-bottom:14px">');if(why===null)return;await rpc('turats_admin_reject',{p_id:o.id,p_note:why});toast('Pesanan ditolak')}
     load()}catch(e){b.disabled=false;toast(payMsg(e));load()}}})}});
 every(20000,g,function(){if(!document.hidden&&!document.querySelector('.ov'))reload(true)})}

async function promLabel(r){if(!r||!r.rows||!r.rows.length)return r;var tk=await token();var rs=await fetch('api/promlabel.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk||''},body:JSON.stringify({ids:r.rows.map(function(u){return u.id}).slice(0,60)})});if(!rs.ok)return r;var j=await rs.json();r.rows.forEach(function(u){var m=j&&j.map&&j.map[u.id];if(m)u.prom=m.n});return r}
async function vAdUsers(){var g=await adBegin('pelanggan','Pelanggan');if(g===null)return;
 var muat=adList(g,{title:'Pelanggan',ph:'Cari nama atau email',f:parseQ().f||'',q:parseQ().q||'',none:'Tidak ada pelanggan',chips:[['','Semua'],['pro','Pro'],['free','Gratis'],['saldo','Isi saldo'],['blocked','Diblokir']],
  count:function(c,k){return c[k||'all']!=null?c[k||'all']:null},
  fetch:async function(st){var r=await rpc('turats_admin_users',{p_q:st.q,p_filter:st.f,p_page:st.page});try{r=await promLabel(r)}catch(e){}return r},
  row:function(u){return '<button type="button" class="row ur" data-u="'+esc(u.id)+'"><span class="uav'+(u.pro?' pro':'')+'">'+esc((u.name||u.email||'?').slice(0,2).toUpperCase())+'</span><span class="mid"><b style="margin:0;font-size:13.5px">'+esc(u.name||(u.email||'').split('@')[0])+'</b><small>'+esc(u.email)+'</small>'+(u.prom?'<small style="color:#b7791f;font-weight:700">Dari promotor: '+esc(u.prom)+'</small>':'')+'<small>Daftar '+tgl(u.created_at)+' · unduh '+u.downloads+(u.provider&&u.provider.indexOf('google')>-1?' · Google':'')+'</small><small>Tanya AI: hari ini '+(u.ai_today||0)+' · total '+(u.ai_total||0)+' · as’ilah '+(u.asilah||0)+'</small>'+(u.saldo_beli>0?'<small style="color:#1f7a4d;font-weight:700">Isi saldo: beli '+u.saldo_beli+' · sisa '+u.ai+'</small>':'')+'</span><span class="ub">'+(u.admin?'<span class="tag">Admin</span>':'')+(u.blocked?'<span class="st2 x">Diblokir</span>':u.pro?'<span class="st2 g">Pro</span>':'<span class="st2 e">Gratis</span>')+'<small>Saldo: '+u.ai+'</small>'+'</span></button>'},
  wire:function(box,rows,load){box.querySelectorAll('[data-u]').forEach(function(b){b.onclick=function(){userSheet(rows.filter(function(x){return x.id===b.dataset.u})[0],load)}})}});
 tambahPelanggan(muat)}
var ASJ={isi:['Isi kitab','g'],katalog:['Katalog','c'],tolak:['Ditolak','x']};
async function vAdAsilah(){var g=await adBegin('asilah','As’ilah');if(g===null)return;
 adList(g,{title:'As’ilah pengguna',ph:'Cari kata pertanyaan, email, atau nama kitab',f:parseQ().f||'',q:parseQ().q||'',none:'Belum ada as’ilah tercatat',chips:[['','Semua'],['kitab','Sebut kitab'],['isi','Isi kitab'],['katalog','Katalog'],['tolak','Ditolak']],
  count:function(c,k){return c[k||'all']!=null?c[k||'all']:null},
  fetch:function(st){return rpc('turats_admin_asilah',{p_q:st.q,p_filter:st.f,p_page:st.page})},
  row:function(a){var j=ASJ[a.jenis]||[a.jenis,'e'];return '<div class="row ur" style="align-items:flex-start"><span class="mid"><b style="margin:0;font-size:13.5px;white-space:normal;line-height:1.45">'+esc(a.q)+'</b><small>'+esc(a.name||(a.email||'').split('@')[0])+' · '+esc(a.email||'akun dihapus')+'</small><small>'+tgl(a.at,true)+(a.ket?' · '+esc(a.ket):'')+'</small></span><span class="ub"><span class="st2 '+(j[1]==='x'?'x':j[1]==='g'?'g':'e')+'">'+j[0]+'</span></span></div>'},
  wire:function(){}})}
var ADERR={EMAIL_DIPAKAI:'Email itu sudah dipakai akun lain.',EMAIL_INVALID:'Alamat email tidak valid.',SANDI_INVALID:'Kata sandi minimal 6 karakter.',IS_ADMIN:'Akun admin tidak bisa diubah dari sini.',USER_NOT_FOUND:'Akun tidak ditemukan.'};
function adGalat(e){var m=String(e&&e.message||e);for(var k in ADERR)if(m.indexOf(k)>-1)return ADERR[k];return payMsg(e)}
function sandiAcak(){var h='abcdefghjkmnpqrstuvwxyz',a='23456789',r=new Uint32Array(9),o='';crypto.getRandomValues(r);for(var i=0;i<9;i++){var k=i<6?h:a;o+=k[r[i]%k.length]}return o}
/* pendaftaran memakai kunci publik saja, supaya sesi admin tidak tersentuh */
async function daftarkanAkun(em,pw,nm){var r=await fetch(SB_URL+'/auth/v1/signup',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({email:em,password:pw,data:{display_name:nm}})});var j=null;try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j&&(j.msg||j.message||j.error_description)||('Galat '+r.status))}
function tambahPelanggan(muat){var lq=$('#lq');if(!lq)return;var f=document.createElement('form');f.id='tp';f.className='card tpl';f.noValidate=true;
 f.innerHTML='<h3>Tambah pelanggan</h3><div class="tpr"><input class="in" type="email" name="email" placeholder="Email pelanggan" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><button class="btn" id="tpb">Tambah</button></div><input class="in tpn" name="nama" maxlength="80" placeholder="Nama (boleh kosong)" autocomplete="off"><label class="lps"><input type="checkbox" name="pro" checked><span>Langsung jadikan Pro</span></label><div class="msg e" id="tpm" hidden></div>';
 var s0=lq.closest('.search');s0.parentNode.insertBefore(f,s0);
 f.onsubmit=async function(e){e.preventDefault();var em=f.email.value.trim().toLowerCase(),nm=f.nama.value.trim(),pro=f.pro.checked,b=$('#tpb'),M=$('#tpm');
  var salah=function(t){M.hidden=false;M.textContent=t};M.hidden=true;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em))return salah('Isi email yang benar.');var bt=emailKeliru(em);if(bt)return salah('Email salah ketik. Maksud Anda '+bt+'?');
  b.disabled=true;b.textContent='…';var pw='';
  try{var u=await rpc('turats_admin_siapkan',{p_email:em});
   if(!u){pw=sandiAcak();await daftarkanAkun(em,pw,nm||em.split('@')[0]);u=await rpc('turats_admin_siapkan',{p_email:em});if(!u)throw new Error('Akun belum terbentuk. Coba lagi.')}
   var jadiPro=u.pro,gagalPro='';if(pro&&!u.pro){try{await rpc('turats_admin_set_pro',{p_user:u.id,p_on:true});jadiPro=true}catch(x){gagalPro=adGalat(x)}}
   f.reset();hasilTambah(em,pw,jadiPro,u.pro,gagalPro);muat()}
  catch(x){salah(pw?adGalat(x)+' Cek daftar di bawah sebelum menambah ulang.':adGalat(x))}
  b.disabled=false;b.textContent='Tambah'}}
function hasilTambah(em,pw,pro,sudahPro,gagal){var o=document.createElement('div');o.className='ov';
 var pesan='Njih, akun Mujadid Turats sampun siap.\nBuka: https://kitab.solusisantri.com/#/profil\nEmail: '+em+(pw?'\nKata sandi: '+pw:'\nKata sandi: yang biasa dipakai (kalau lupa, tekan Lupa kata sandi)')+'\nPaket: '+(pro?'Pro':'Gratis')+'\nMonggo dicoba.';
 o.innerHTML='<div class="dlg sheet"><b>'+(pw?'Akun dibuat':sudahPro?'Akun sudah Pro':pro?'Sekarang Pro':'Akun sudah terdaftar')+'</b><p data-noi><span>'+esc(em)+'</span>'+(pw?'<br>Kata sandi: <strong class="mono" id="tpw">'+esc(pw)+'</strong>':'<br>Akun ini sudah ada sebelumnya, kata sandinya tidak diubah.')+'<br>Paket: <strong>'+(pro?'Pro seumur hidup':'Gratis')+'</strong></p>'+(gagal?'<div class="msg e">Belum jadi Pro: '+esc(gagal)+'</div>':'')+(pw?'<p class="hint">Kata sandi ini hanya tampil sekali. Kirim atau salin sekarang.</p>':'')+
 '<a class="btn w" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(pesan)+'">Kirim lewat WhatsApp</a><button type="button" class="btn g w" data-a="salin" style="margin-top:8px">Salin pesan</button><button type="button" class="btn g w" data-a="tutup" style="margin-top:8px">Tutup</button></div>';
 document.body.appendChild(o);o.onclick=async function(e){var a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='tutup')return o.remove();try{await navigator.clipboard.writeText(pesan);toast('Pesan disalin')}catch(x){toast('Tidak bisa menyalin, catat kata sandinya')}}}
function ubahPelanggan(u,load){var o=document.createElement('div');o.className='ov';
 o.innerHTML='<form class="dlg sheet" novalidate><b>Ubah data pelanggan</b><label class="f"><span>NAMA</span><input class="in" name="nama" maxlength="80" value="'+esc(u.name||'')+'"></label><label class="f"><span>EMAIL</span><input class="in" type="email" name="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="'+esc(u.email||'')+'"></label><label class="f"><span>KATA SANDI BARU (KOSONGKAN BILA TETAP)</span><input class="in" name="pw" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Minimal 6 karakter"></label><button type="button" class="linkb" data-a="acak">Buat kata sandi acak</button><div class="msg e" hidden></div><button class="btn w" style="margin-top:14px">Simpan</button><button type="button" class="btn g w" data-a="batal" style="margin-top:8px">Batal</button></form>';
 document.body.appendChild(o);var f=o.querySelector('form'),M=f.querySelector('.msg'),salah=function(t){M.hidden=false;M.textContent=t;M.scrollIntoView({block:'nearest'})};
 f.querySelector('[data-a=acak]').onclick=function(){f.pw.value=sandiAcak()};f.querySelector('[data-a=batal]').onclick=function(){o.remove()};
 f.onsubmit=async function(e){e.preventDefault();var nm=f.nama.value.trim(),em=f.email.value.trim().toLowerCase(),pw=f.pw.value.trim(),b=f.querySelector('.btn.w');M.hidden=true;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em))return salah('Isi email yang benar.');if(pw&&pw.length<6)return salah('Kata sandi minimal 6 karakter.');
  var ganti=em!==String(u.email).toLowerCase()||pw;
  if(ganti&&!(await ask2('Simpan perubahan?',(em!==String(u.email).toLowerCase()?'Email masuk berubah menjadi '+em+'. ':'')+(pw?'Kata sandi diganti dan akun ini harus masuk ulang.':''),'Simpan')))return;
  b.disabled=true;try{await rpc('turats_admin_edit_user',{p_user:u.id,p_name:nm,p_email:em,p_password:pw});o.remove();toast('Data tersimpan');load()}catch(x){b.disabled=false;salah(adGalat(x))}}}
function userSheet(u,load){var o=document.createElement('div');o.className='ov';
 o.innerHTML='<div class="dlg sheet"><b>'+esc(u.name||u.email)+'</b><p>'+esc(u.email)+(u.prom?'<br><strong>Dari promotor: '+esc(u.prom)+'</strong>':'')+'<br>Terakhir masuk: '+(u.last_sign_in_at?tgl(u.last_sign_in_at,true):'belum pernah')+' · pesanan lunas: '+u.orders+'<br>Masuk lewat: '+esc(u.provider||'email')+(u.wa?' · WA '+esc(u.wa):'')+'<br>'+(u.pro?'<strong>Pro'+(u.pro_until&&new Date(u.pro_until).getFullYear()<2100?' sampai '+tgl(u.pro_until):' seumur hidup')+'</strong>'+(u.pro_source?' ('+esc(u.pro_source)+')':''):'Paket Gratis')+'<br>Tanya AI: hari ini '+(u.ai_today||0)+', total '+(u.ai_total||0)+' · as’ilah tercatat '+(u.asilah||0)+'<br>Saldo Tanya AI: sisa '+u.ai+(u.ai_exp?' (terdekat hangus '+tgl(u.ai_exp)+')':'')+(u.saldo_beli>0?' · isi saldo (beli) '+u.saldo_beli+', terpakai '+(u.saldo_pakai||0):' · belum pernah isi saldo')+'</p>'+(u.asilah>0?'<a class="btn g w" style="margin-bottom:10px" href="#/admin/asilah?q='+encodeURIComponent(u.email)+'">'+ic('chat',17)+'Lihat as’ilah akun ini</a>':'')+
 (u.pro?'<button class="btn g w" data-a="cabut">Cabut Pro</button>':'<button class="btn w" data-a="pro">'+ic('crown',17)+'Jadikan Pro</button>')+
 '<div class="slab" style="margin-top:14px">TAMBAH PERTANYAAN AI (BERLAKU 1 TAHUN)</div><div class="sbtns"><button class="btn g" data-q="10">+10</button><button class="btn g" data-q="100">+100</button><button class="btn g" data-q="500">+500</button></div><div class="tpr" style="margin-top:8px"><input class="in" id="qn" inputmode="numeric" maxlength="5" placeholder="Jumlah lain"><button type="button" class="btn g" id="qb">Tambah</button></div>'+(u.ai?'<button class="linkb red" data-a="kosong">Kosongkan saldo AI</button>':'')+
 (u.admin?'':'<button class="btn g w" data-a="ubah" style="margin-top:14px">Ubah nama, email, kata sandi</button><div class="sbtns" style="grid-template-columns:1fr 1fr;margin-top:8px"><button class="btn g" data-a="blok">'+(u.blocked?'Buka blokir':'Blokir')+'</button><button class="btn r" data-a="hapus">Hapus akun</button></div>')+
 '<button class="btn g w" data-a="tutup" style="margin-top:14px">Tutup</button></div>';
 document.body.appendChild(o);
 var run=async function(fn,msg){try{await rpc('turats_admin_siapkan',{p_email:u.email});await fn();toast(msg)}catch(e){toast(adGalat(e))}load()};
 o.querySelectorAll('[data-q]').forEach(function(b){b.onclick=async function(){var n=+b.dataset.q;o.remove();if(await ask2('Tambah '+n+' pertanyaan?',u.email+' mendapat '+n+' pertanyaan Tanya AI tanpa pesanan, berlaku 1 tahun.','Tambah'))run(function(){return rpc('turats_admin_ai',{p_user:u.id,p_q:n,p_days:365})},'Saldo ditambah')}});
 $('#qb',o).onclick=async function(){var n=Math.floor(Number($('#qn',o).value));if(!(n>0&&n<=100000)){toast('Isi jumlah 1 sampai 100.000');return}o.remove();if(await ask2('Tambah '+n+' pertanyaan?',u.email+' mendapat '+n+' pertanyaan Tanya AI tanpa pesanan, berlaku 1 tahun.','Tambah'))run(function(){return rpc('turats_admin_ai',{p_user:u.id,p_q:n,p_days:365})},'Saldo ditambah')};
 o.querySelectorAll('[data-a]').forEach(function(b){b.onclick=async function(){var a=b.dataset.a;o.remove();if(a==='tutup')return;
  if(a==='ubah')return ubahPelanggan(u,load);
  if(a==='pro'){if(await ask2('Jadikan Pro?',u.email+' menjadi Pro selamanya tanpa pesanan.','Jadikan Pro'))run(function(){return rpc('turats_admin_set_pro',{p_user:u.id,p_on:true})},'Sekarang Pro')}
  if(a==='cabut'){if(await ask2('Cabut Pro?','Akun '+u.email+' kembali ke paket Gratis. Saldo Tanya AI tidak ikut dihapus.','Cabut',true))run(function(){return rpc('turats_admin_set_pro',{p_user:u.id,p_on:false})},'Pro dicabut')}
  if(a==='kosong'){if(await ask2('Kosongkan saldo AI?','Seluruh sisa pertanyaan '+u.email+' dihapus.','Kosongkan',true))run(function(){return rpc('turats_admin_ai',{p_user:u.id,p_q:0})},'Saldo dikosongkan')}
  if(a==='blok'){if(await ask2(u.blocked?'Buka blokir?':'Blokir akun ini?',u.blocked?u.email+' bisa masuk lagi.':u.email+' tidak bisa masuk lagi. Sesi yang sedang terbuka berakhir paling lama 1 jam.',u.blocked?'Buka':'Blokir',!u.blocked))run(function(){return rpc('turats_admin_block',{p_user:u.id,p_on:!u.blocked})},u.blocked?'Blokir dibuka':'Akun diblokir')}
  if(a==='hapus'){if(await ask2('Hapus akun ini?',u.email+' beserta riwayat baca, obrolan, dan saldonya dihapus permanen. Catatan pesanan tetap disimpan. Tidak bisa dibatalkan.','Hapus',true))run(function(){return rpc('turats_admin_delete_user',{p_user:u.id})},'Akun dihapus')}}})}

async function keyApi(body){var tk=await token();var r=await fetch(KEYURL,{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':tk||''},body:JSON.stringify(body)});var j=null;try{j=await r.json()}catch(e){}if(!r.ok||!j)throw new Error(j&&j.error||'Layanan kunci belum bisa dihubungi.');return j}
function ribu(n){n=Number(n)||0;return n>=1e6?String(Math.round(n/1e5)/10).replace('.',',')+' jt':n>=1e3?Math.round(n/1e3)+' rb':String(n)}
function biayaTeks(m){if(!m||!m.tanya)return 'Belum ada data. Angkanya muncul setelah Tanya AI dipakai.';var h=Number(localStorage.getItem('mt_hgtoken'))||0,rata=(m.masuk+m.keluar)/m.tanya;if(!h)return 'Isi harga token di atas untuk melihat biayanya.';var satu=rata*h/1e6;return 'Perkiraan biaya <b>'+rp(satu)+'</b> per pertanyaan. Satu akun Pro yang bertanya 5 kali tiap hari: <b>'+rp(satu*150)+'</b> per bulan.'}
function biayaHtml(m){var h=localStorage.getItem('mt_hgtoken')||'';return '<div class="card"><h3>Biaya Tanya AI Mujadid</h3><p>'+(m&&m.tanya?'Rata-rata <b>'+ribu((m.masuk+m.keluar)/m.tanya)+' token</b> per pertanyaan (dari '+m.tanya+' pertanyaan, 35 hari terakhir).':'Rata-rata token per pertanyaan belum tercatat.')+'</p><label class="f"><span>HARGA PENYEDIA PER 1 JUTA TOKEN (RP)</span><input class="in" id="hgt" inputmode="numeric" placeholder="Lihat tagihan penyedia AI" value="'+esc(h)+'"></label><p class="hint" id="hbiaya">'+biayaTeks(m)+'</p></div>'}
async function vAdKeys(){var g=await adBegin('kunci','Status AI');if(g===null)return;var data;try{data=await keyApi({aksi:'daftar'})}catch(e){return adFail(g,'Status AI',e)}if(!alive(g))return;
 var untuk=function(x){return x==='free'?'akun gratis':'semua akun'};
 app.innerHTML=adHead('Status AI')+'<div class="alert good"><i>'+ic('info',22)+'</i><span><b>Mengikuti Bahtsul Masail</b><small>Tambah, hapus, kunci, dan persentase penyedia diatur HANYA di panel admin Bahtsul Masail. Di sini hanya untuk melihat.</small></span></div>'+
 '<a class="btn g w" style="margin-top:12px" href="https://bm.solusisantri.com/admin.html" target="_blank" rel="noopener">Buka admin Bahtsul Masail</a>'+
 '<div class="sh2">Penyedia AI</div><div class="list">'+data.penyedia.map(function(p){return '<article class="oc '+(p.nyala&&p.kunciAktif?'v':'e')+'"><div class="oh"><div><b>'+esc(p.nama)+'</b><small>'+(p.peran==='utama'?'Utama':'Cadangan'+(p.porsi?' · porsi rutin '+p.porsi+'% untuk '+untuk(p.untuk):' · dipakai saat utama gangguan'))+'</small></div><span class="st2 '+(p.nyala?'v':'e')+'">'+(p.nyala?'Nyala':'Mati')+'</span></div><div class="om"><span class="tag">'+p.kunciAktif+' kunci aktif</span></div></article>'}).join('')+'</div>'+
 '<div class="sh2">Baterai kunci</div><div class="list">'+data.kunci.map(function(k){var p=k.pct;return '<article class="oc v"><div class="oh"><div><b>'+esc(k.label)+'</b><small class="mono">'+esc(k.prov)+(k.masked?' · '+esc(k.masked):'')+'</small></div><b style="font-size:20px;color:'+(p===null?'#566580':p<=10?'#C0392B':'#1B47A8')+'">'+(p===null?'?':p+'%')+'</b></div>'+(p===null?'':'<span class="bar" style="--fg:'+(p<=10?'#C0392B':'#2457B8')+';margin-top:10px"><i style="width:'+p+'%"></i></span>')+'</article>'}).join('')+'</div>'+(data.kunci.length?'':empty('key','Belum ada kunci aktif','Tambahkan di admin Bahtsul Masail.'))+
 '<div class="card"><h3>Token hari ini (gabungan)</h3><p><b>'+ribu(data.token.masuk+data.token.keluar)+'</b> token · '+data.token.panggilan+' panggilan</p></div>'+biayaHtml(data.mujadid);
 var hg=$('#hgt');if(hg)hg.oninput=function(){localStorage.setItem('mt_hgtoken',this.value.replace(/\D/g,''));var e=$('#hbiaya');if(e)e.innerHTML=biayaTeks(data.mujadid)}}
/* ---- kunci OCR (admin > Atur) ---- */
var OKD=null,OKF=null,OKY='',OKP='',OKPK='';
async function okApi(o){var t=await token();if(!t)throw new Error('Sesi masuk habis.');var r=await fetch('api/ocrkunci.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':t},body:JSON.stringify(o)}),j=null;try{j=await r.json()}catch(e){}if(!r.ok||!j||!j.kunci)throw new Error(j&&j.error||'Server belum bisa dihubungi.');return j}
function okJt(n){n=n/1e6;return (n>=10||n===0?Math.round(n):Math.round(n*100)/100).toString().replace('.',',')+' jt'}
function okForm(k){var n=(OKD&&OKD.kunci.length||0)+1,v=k||{nama:'Moyra '+n,fmt:'openai',base:'https://api.moyra.my.id/v1',model:'moyra/claude-opus-5.5',jatah:5e7};
 return '<form class="okf" id="okf" autocomplete="off"><div class="g2"><label class="f"><span>NAMA</span><input class="in" name="nama" maxlength="40" value="'+esc(v.nama)+'"></label><label class="f"><span>JATAH (JUTA TOKEN)</span><input class="in" name="juta" inputmode="decimal" value="'+esc(String(v.jatah/1e6))+'"></label></div>'+
 '<label class="f"><span>KUNCI API</span><input class="in" name="key" type="password" maxlength="300" autocomplete="new-password" placeholder="'+(k?'Kosongkan bila tidak diganti':'Tempel kunci dari Moyra')+'"></label>'+
 '<label class="f"><span>MODEL (harus bisa baca gambar)</span><input class="in" name="model" maxlength="100" list="okm" autocapitalize="off" value="'+esc(v.model)+'"></label><datalist id="okm"><option value="moyra/claude-opus-5.5"><option value="moyra/claude-opus-5"><option value="moyra/claude-sonnet-5.5"><option value="moyra/claude-sonnet-5"><option value="moyra/gpt-6.1-sol"></datalist>'+
 '<details'+(k&&k.base.indexOf('moyra')<0?' open':'')+'><summary>Alamat dan jenis API (sudah terisi untuk Moyra)</summary><label class="f"><span>ALAMAT API</span><input class="in" name="base" type="url" maxlength="200" autocapitalize="off" value="'+esc(v.base)+'"></label><label class="f"><span>JENIS API</span><select class="in" name="fmt"><option value="openai">Kompatibel OpenAI</option><option value="anthropic"'+(v.fmt==='anthropic'?' selected':'')+'>Anthropic (Claude)</option></select></label></details>'+
 '<div class="okb"><button class="btn">Simpan kunci</button><button type="button" class="btn r" data-okbatal="1">Batal</button></div></form>'}
function okGambar(){var el=document.getElementById('okc');if(!el)return;var h='<h3>Kunci OCR (pindai kitab)</h3><p>Terpisah dari kunci AI pengguna. Tiap kunci punya jatah token sendiri.</p>';
 if(!OKD)h+='<p class="hint">'+(OKP?esc(OKP):'Memuat…')+'</p>';else{
  if(OKD.kunci.length)h+='<div class="oks"><span><b>'+OKD.kunci.filter(function(k){return k.aktif&&k.token<k.jatah}).length+'</b>kunci siap</span><span><b>'+okJt(OKD.token)+'</b>terpakai</span><span><b>'+okJt(Math.max(0,OKD.jatah-OKD.token))+'</b>sisa</span></div>';
  h+=OKD.kunci.map(function(k){if(OKF===k.id)return '<div class="okk">'+okForm(k)+'</div>';var pc=Math.min(100,Math.round(k.token/k.jatah*100)),habis=k.token>=k.jatah;
   return '<div class="okk"><div class="okh"><b>'+esc(k.nama)+'</b><em class="'+(habis?'h':k.aktif?'y':'')+'">'+(habis?'Habis':k.aktif?'Aktif':'Dimatikan')+'</em></div><small>'+esc(k.model)+' · '+esc(k.kunci)+'</small><span class="bar"><i style="width:'+pc+'%"></i></span><small>'+okJt(k.token)+' dari '+okJt(k.jatah)+' · '+k.halaman+' halaman'+(k.gagal?' · '+k.gagal+' gagal':'')+' · hari ini '+k.hari.n+' halaman</small>'+(OKPK===k.id&&OKP?'<div class="msg o">'+esc(OKP)+'</div>':'')+
   '<div class="okb"><button type="button" class="btn" data-okuji="'+k.id+'">Uji baca gambar</button><button type="button" class="btn" data-okubah="'+k.id+'">Ubah</button><button type="button" class="btn" data-oksk="'+k.id+'">'+(k.aktif?'Matikan':'Nyalakan')+'</button><button type="button" class="btn r" data-okhp="'+k.id+'">'+(OKY===k.id?'Ketuk lagi: hapus':'Hapus')+'</button></div></div>'}).join('');
  if(!OKD.kunci.length)h+='<p class="hint">Belum ada kunci.</p>';
  if(OKP&&!OKPK)h+='<div class="msg o">'+esc(OKP)+'</div>';
  h+=OKF==='baru'?'<div class="okk">'+okForm(null)+'</div>':'<button type="button" class="btn w" style="margin-top:12px" data-oktambah="1">+ Tambah kunci</button>'}
 el.innerHTML=h;
 el.querySelectorAll('[data-oktambah]').forEach(function(b){b.onclick=function(){OKF='baru';OKP='';OKPK='';okGambar()}});
 el.querySelectorAll('[data-okubah]').forEach(function(b){b.onclick=function(){OKF=b.dataset.okubah;OKP='';OKPK='';okGambar()}});
 el.querySelectorAll('[data-okbatal]').forEach(function(b){b.onclick=function(){OKF=null;OKP='';okGambar()}});
 el.querySelectorAll('[data-oksk]').forEach(function(b){b.onclick=function(){var k=OKD.kunci.filter(function(x){return x.id===b.dataset.oksk})[0];b.disabled=true;okKirim({aksi:'saklar',id:k.id,aktif:!k.aktif},k.aktif?'Kunci dimatikan':'Kunci dinyalakan')}});
 el.querySelectorAll('[data-okhp]').forEach(function(b){b.onclick=function(){var id=b.dataset.okhp;if(OKY!==id){OKY=id;okGambar();setTimeout(function(){if(OKY===id){OKY='';okGambar()}},5000);return}OKY='';okKirim({aksi:'hapus',id:id},'Kunci dihapus')}});
 el.querySelectorAll('[data-okuji]').forEach(function(b){b.onclick=async function(){var id=b.dataset.okuji,kode=window.OCRKODE=1000+Math.floor(Math.random()*9000),c=document.createElement('canvas');c.width=900;c.height=1200;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,900,1200);x.fillStyle='#000';x.font='bold 260px sans-serif';x.textAlign='center';x.fillText(String(kode),450,650);OKPK=id;OKP='Mengirim gambar uji…';okGambar();
  try{var t=await token();var r=await fetch('api/ocrkunci.php',{method:'POST',headers:{'Content-Type':'application/json','X-MT-Token':t},body:JSON.stringify({aksi:'uji',id:id,image:c.toDataURL('image/jpeg',.7)})}),j=await r.json();OKP=!r.ok?j.error:!j.ok?j.pesan:String(j.jawab).replace(/\D/g,'').indexOf(String(kode))>=0?'Berhasil: gambar terbaca benar ('+kode+').':'Tersambung, tetapi gambar tidak terbaca benar (dijawab "'+j.jawab+'", seharusnya '+kode+'). Ganti model.'}catch(e){OKP='Server belum bisa dihubungi.'}okGambar()}});
 var f=el.querySelector('#okf');if(f)f.onsubmit=function(e){e.preventDefault();var b=f.querySelector('.btn');b.disabled=true;okKirim({aksi:'simpan',id:OKF==='baru'?'':OKF,nama:f.nama.value,fmt:f.fmt.value,base:f.base.value,model:f.model.value.trim(),key:f.key.value.trim(),juta:Number(String(f.juta.value).replace(',','.'))},'Kunci tersimpan. Tekan "Uji baca gambar".',b)}}
async function okKirim(o,pesan,btn){try{OKD=await okApi(o);OKF=null;OKP='';OKPK='';okGambar();toast(pesan)}catch(e){if(btn)btn.disabled=false;toast(e.message)}}
function okMuat(){OKD=null;OKF=null;OKP='';OKPK='';OKY='';okApi({aksi:'lihat'}).then(function(j){OKD=j;okGambar()}).catch(function(e){OKP=e.message;okGambar()})}
async function vAdSet(){var g=await adBegin('atur','Atur');if(g===null)return;var s,d;try{await sinkronBM();var r=await Promise.all([rpc('turats_admin_settings'),load()]);s=r[0];d=r[1]}catch(e){return adFail(g,'Atur',e)}if(!alive(g))return;
 var gratis=(s.free_books||[]).slice(),cari='',AB=null;okMuat();draw();rpc('turats_admin_alat').then(function(x){AB=x;if(alive(g))draw()}).catch(function(){});
 every(1000,g,function(){var c=$('#dcd');if(c&&s.disc_until){c.textContent=leftTxt(s.disc_until);if(new Date(s.disc_until)<=Date.now()){s.disc_until=null;s.now_price=s.price;draw()}}});
 async function save(p,msg,btn){if(btn)btn.disabled=true;try{s=await rpc('turats_admin_save',{p:p});gratis=(s.free_books||[]).slice();aksesLupa();toast(msg);draw();return true}catch(e){if(btn)btn.disabled=false;toast(payMsg(e));return false}}
 function num(lab,name,val,hint){return '<label class="f"><span>'+lab+'</span><input class="in" name="'+name+'" type="number" inputmode="numeric" min="0" value="'+esc(val)+'">'+(hint?'<small class="hint">'+hint+'</small>':'')+'</label>'}
 function money(lab,name,val,ph){return '<label class="f"><span>'+lab+'</span><input class="in money" name="'+name+'" inputmode="numeric" placeholder="'+(ph||'')+'" value="'+(val?esc(rp(val).slice(2)):'')+'"></label>'}
 function digits(v){return Number(String(v).replace(/\D/g,''))||0}
 function hasilCari(){var q=cari.trim().toLowerCase();if(q.length<3)return '';return crKitab(d.books.filter(function(b){return gratis.indexOf(b.id)<0}),q).slice(0,6).map(function(b){return '<button type="button" class="pk" data-add="'+esc(b.id)+'"><span><b>'+esc(b.title)+'</b><small>'+esc(autName(b))+'</small></span><strong>+</strong></button>'}).join('')}
 function draw(){var y=app.scrollTop,disc=!!s.disc_until,bank=(s.banks||[]),pk=(s.packs||[]),open=s.price>0&&(s.qris||bank.length);
  app.innerHTML=adHead('Atur')+'<div class="alert '+(open?'good':'warn')+'"><i>'+ic(open?'check':'info',22)+'</i><span><b>'+(open?'Penjualan Pro dibuka':'Penjualan Pro belum dibuka')+'</b><small>'+(open?'Harga sekarang '+rp(s.now_price)+', sekali bayar selamanya':'Isi harga di sini; pembayaran Kasera diatur di Bahtsul Masail')+'</small></span></div>'+
  '<div class="card" id="okc"></div>'+
  '<form class="card" id="fh"><h3>Harga Pro (selamanya)</h3>'+money('HARGA SEKALI BAYAR (RP)','price',s.price,'Kosongkan untuk menutup penjualan')+'<button class="btn w" style="margin-top:16px">Simpan harga</button></form>'+
  '<form class="card" id="fd"><h3>Diskon harga Pro</h3>'+(disc?'<div class="msg o">Diskon aktif: <s>'+rp(s.price)+'</s> <b>'+rp(s.now_price)+'</b> · sisa <b id="dcd">'+leftTxt(s.disc_until)+'</b></div><button type="button" class="btn r w" style="margin-top:12px" id="dstop">Hentikan diskon</button>':'')+money('HARGA DISKON (RP)','amount',0,s.price?'Di bawah '+rp(s.price):'Atur harga dulu')+'<div class="g2">'+num('LAMA','dur',24)+'<label class="f"><span>SATUAN</span><select class="in" name="unit"><option value="60">Jam</option><option value="1440">Hari</option><option value="1">Menit</option></select></label></div><button class="btn w" style="margin-top:16px"'+(s.price?'':' disabled')+'>'+(disc?'Ganti diskon':'Mulai diskon')+'</button></form>'+
  '<div class="card"><h3>Ringkasan aturan</h3><div class="kv"><span>Tanya AI gratis</span><b>'+s.ai_free_daily+' per hari'+(s.ai_free_days?', hanya '+s.ai_free_days+' hari pertama sejak daftar':', tanpa batas waktu')+'</b></div><div class="kv"><span>Tanya AI Pro</span><b>'+s.ai_pro_daily+' per hari (lebih dari itu pakai saldo, maks '+s.ai_max_daily+')</b></div>'+(AB?'<div class="kv"><span>Terjemah halaman</span><b>gratis '+AB.trj_free+' · Pro '+AB.trj_pro+' per hari (lalu saldo)</b></div>':'')+'<div class="kv"><span>Baca kitab Pro</span><b>'+(s.baca_harian||800)+' potongan per akun per hari</b></div><div class="kv"><span>Beri harakat</span><b>'+(s.hrk_akun||100)+' lembar per akun · '+(s.hrk_global||500)+' semua akun per hari</b></div><div class="kv"><span>Daftar akun baru</span><b>1 per HP per hari · '+(s.daftar_ip||40)+' per jaringan</b></div><div class="kv"><span>Kitab gratis</span><b>'+gratis.length+' kitab</b></div></div>'+
  '<form class="card" id="fr"><h3>Aturan batas harian</h3><p>Pagar supaya tidak ada yang menyedot kitab atau membuat biaya AI membengkak.</p><div class="g2">'+num('MASA COBA TANYA AI GRATIS (HARI)','ai_free_days',s.ai_free_days,'0 = tanpa batas waktu')+num('BACA KITAB PRO PER AKUN PER HARI','baca_harian',s.baca_harian,'Potongan teks; 1 potongan ≈ 20 lembar. Isi 50 atau lebih.')+'</div><div class="g2">'+num('HARAKAT PER AKUN PER HARI','hrk_akun',s.hrk_akun,'Lembar baru')+num('HARAKAT SEMUA AKUN PER HARI','hrk_global',s.hrk_global,'Pagar biaya')+'</div>'+num('DAFTAR BARU PER JARINGAN PER HARI','daftar_ip',s.daftar_ip,'Satu HP tetap hanya 1 akun baru per hari. Jaringan pesantren/kampus berbagi satu alamat, jadi jangan terlalu kecil.')+'<button class="btn w" style="margin-top:14px">Simpan aturan</button></form>'+
  '<form class="card" id="fa"><h3>Jatah Tanya AI per hari</h3><div class="g2">'+num('AKUN GRATIS','ai_free_daily',s.ai_free_daily)+num('AKUN PRO','ai_pro_daily',s.ai_pro_daily)+'</div>'+num('BATAS SEMUA AKUN GRATIS PER HARI','ai_free_global',s.ai_free_global,'Pagar biaya bila ada yang membuat banyak akun')+'<p class="hint">Batas tertinggi per akun per hari (termasuk saldo): <b>'+s.ai_max_daily+'</b>, mengikuti Bahtsul Masail.</p><button class="btn w" style="margin-top:14px">Simpan jatah AI</button></form>'+
  (AB?'<form class="card" id="fk"><h3>Jatah terjemah halaman</h3><p>Jatah Pro diisi ulang tiap hari pukul 00.00 WIB (terjemah dan beri harakat memakai jatah yang sama). Sesudah habis, akun Pro dipotong saldo (1 saldo untuk beberapa halaman, diatur di bawah); akun gratis diarahkan ke Pro.</p><div class="g2">'+(AB.trj_per_saldo?num('HALAMAN TERJEMAH PER 1 SALDO','trj_per_saldo',AB.trj_per_saldo):'')+num('TERJEMAH · GRATIS','trj_free',AB.trj_free)+num('TERJEMAH · PRO PER HARI','trj_pro',AB.trj_pro)+'</div><button class="btn w" style="margin-top:14px">Simpan jatah terjemah</button></form>':'')+
  '<div class="card"><h3>Kitab gratis ('+gratis.length+')</h3><p>Hanya kitab ini yang bisa dibuka akun gratis.</p><div class="pks">'+gratis.map(function(id){var b=bookBy(id);return '<div class="pk"><span><b>'+esc(b?b.title:id)+'</b><small>'+esc(b?autName(b):'tidak ada di katalog')+'</small></span><button type="button" class="linkb red" data-del="'+esc(id)+'">Hapus</button></div>'}).join('')+'</div><label class="f"><span>TAMBAH KITAB GRATIS</span><input class="in" id="kgq" placeholder="Ketik minimal 3 huruf judul" value="'+esc(cari)+'"></label><div class="pks" id="kgh">'+hasilCari()+'</div></div>'+
  '<div class="card"><h3>Pembayaran (mengikuti Bahtsul Masail)</h3><p>Pembayaran otomatis lewat Kasera (QRIS dan Virtual Account), paket isi saldo, dan nomor kontak diatur HANYA di panel admin Bahtsul Masail, lalu tersalin otomatis.'+(s.bm_synced_at?' Terakhir disalin '+tgl(s.bm_synced_at,true)+'.':' Belum pernah tersalin.')+'</p>'+(s.kasera?'<div class="kv"><span>Pembayaran Kasera</span><b>Aktif</b></div>':'<div class="msg e">Kasera belum aktif di Bahtsul Masail, jadi penjualan ditutup.</div>')+
   bank.map(function(b){return '<div class="kv"><span>'+esc(b.bank)+'</span><b>'+esc(b.no)+' · '+esc(b.name)+'</b></div>'}).join('')+pk.map(function(p){return '<div class="kv"><span>'+esc(p.name||'Paket')+' · '+(p.unlim?'tanpa batas':p.q+' pertanyaan')+' · '+masaTxt(p.days)+'</span><b>'+rp(p.price)+'</b></div>'}).join('')+'<div class="kv"><span>WhatsApp</span><b>'+esc(s.wa||'-')+'</b></div><button type="button" class="btn g w" style="margin-top:12px" id="sk">Salin ulang sekarang</button></div>';
  okGambar();app.scrollTop=y;
  app.querySelectorAll('.money').forEach(function(i){i.oninput=function(){var v=digits(i.value);i.value=v?rp(v).slice(2):''}});
  $('#fh').onsubmit=function(e){e.preventDefault();save({price:digits(e.target.price.value)},'Harga tersimpan',e.submitter)};
  if($('#fk'))$('#fk').onsubmit=async function(e){e.preventDefault();var f=e.target,p={};['trj_free','trj_pro'].forEach(function(n){p[n]=Math.max(0,Math.floor(Number(f[n].value)||0))});if(f.trj_per_saldo)p.trj_per_saldo=Math.max(1,Math.min(50,Math.floor(Number(f.trj_per_saldo.value)||4)));try{AB=ALATB=await rpc('turats_admin_alat',{p:p});toast('Jatah tersimpan');draw()}catch(er){toast(payMsg(er))}};
  $('#fr').onsubmit=function(e){e.preventDefault();var f=e.target,p={};['ai_free_days','baca_harian','hrk_akun','hrk_global','daftar_ip'].forEach(function(n){p[n]=f[n].value===''?-1:Math.floor(Number(f[n].value))});save(p,'Aturan batas harian tersimpan',e.submitter)};
  $('#fa').onsubmit=function(e){e.preventDefault();var f=e.target,p={};['ai_free_daily','ai_pro_daily','ai_free_global'].forEach(function(n){p[n]=f[n].value===''?-1:Math.floor(Number(f[n].value))});save(p,'Jatah Tanya AI tersimpan',e.submitter)};
  $('#fd').onsubmit=async function(e){e.preventDefault();var f=e.target,a=digits(f.amount.value),mnt=Math.floor(Number(f.dur.value)*Number(f.unit.value));if(!a){toast('Isi harga diskon');return}try{s=await rpc('turats_admin_discount',{p_price:a,p_minutes:mnt});toast('Diskon dimulai');draw()}catch(er){toast(payMsg(er))}};
  var ds=$('#dstop');if(ds)ds.onclick=async function(){try{s=await rpc('turats_admin_discount',{p_price:0});toast('Diskon dihentikan');draw()}catch(er){toast(payMsg(er))}};
  app.querySelectorAll('[data-del]').forEach(function(x){x.onclick=function(){save({free_books:gratis.filter(function(i){return i!==x.dataset.del})},'Dihapus dari kitab gratis',x)}});
  function pasang(){app.querySelectorAll('[data-add]').forEach(function(x){x.onclick=function(){cari='';save({free_books:gratis.concat([x.dataset.add])},'Ditambahkan ke kitab gratis',x)}})}
  pasang();$('#kgq').oninput=function(){cari=this.value;$('#kgh').innerHTML=hasilCari();pasang()};
  $('#sk').onclick=async function(){this.disabled=true;await sinkronBM();try{s=await rpc('turats_admin_settings');toast('Sudah disalin dari Bahtsul Masail')}catch(e){toast(payMsg(e))}draw()}}}
var adBP=1;
async function vAdBooks(){if(!(await guard()))return;var g=PGEN;var d=await load(true);if(!alive(g))return;adNav('katalog');adBP=1;draw();function draw(){var q=adQ.toLowerCase();var res=d.books.filter(function(b){return (!b.txt||b.ganti)&&(!q||(b.title+' '+autName(b)).toLowerCase().indexOf(q)>-1)});var all=d.books.filter(function(b){return !b.txt||b.ganti});var tp=Math.max(1,Math.ceil(res.length/20));if(adBP>tp)adBP=tp;var pr=res.slice((adBP-1)*20,adBP*20);
 app.innerHTML=adHead('Katalog','<a class="btn" style="height:46px;padding:0 16px" href="#/admin/baru">'+ic('plus',18,2.6)+'Tambah</a>')+
 '<div class="kg">'+kpi(all.length,'Kitab PDF')+kpi(d.authorList.length,'Pengarang')+kpi(d.books.length-all.length,'Kitab teks')+'</div>'+
 '<label class="search"><span style="display:flex">'+ic('search',19)+'</span><input type="search" id="aq" placeholder="Cari judul atau pengarang" value="'+esc(adQ)+'"></label><div class="list">'+pr.map(function(b){return '<div class="row">'+cover(b,54)+'<span class="mid"><b style="margin:0;font-size:13.5px">'+esc(b.title)+'</b><small>'+esc(autName(b))+'</small><small>'+esc(b.fan)+(b.pdf?'':' · tanpa PDF')+'</small></span><span style="display:flex;gap:6px"><a class="sb" href="#/admin/ubah/'+encodeURIComponent(b.id)+'" aria-label="Ubah">'+ic('pencil',17)+'</a><button class="sb del" data-d="'+esc(b.id)+'" aria-label="Hapus">'+ic('trash-2',17)+'</button></span></div>'}).join('')+'</div>'+(res.length?'':empty('search','Tidak ada kitab yang cocok',''))+(res.length>20?'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 4px"><button class="btn g" style="height:42px;padding:0 14px" data-bp="'+(adBP-1)+'"'+(adBP<=1?' disabled':'')+'>‹ Sebelumnya</button><small style="flex:1;text-align:center;opacity:.75;font-weight:700">'+adBP+' / '+tp+' · '+res.length+' kitab</small><button class="btn g" style="height:42px;padding:0 14px" data-bp="'+(adBP+1)+'"'+(adBP>=tp?' disabled':'')+'>Berikutnya ›</button></div>':'');
 app.querySelectorAll('[data-bp]').forEach(function(x){x.onclick=function(){adBP=+this.getAttribute('data-bp');draw();app.scrollTop=0}});
 var aq=$('#aq');aq.oninput=function(){adQ=this.value;adBP=1;var p=this.selectionStart;draw();var n=$('#aq');n.focus();n.setSelectionRange(p,p)};
 app.querySelectorAll('[data-d]').forEach(function(btn){btn.onclick=async function(){var b=bookBy(btn.dataset.d);if(!(await ask2('Hapus kitab ini?',b.title+' akan dihapus dari katalog beserta berkas PDF-nya. Tindakan ini tidak bisa dibatalkan.','Hapus',true)))return;try{if(b.path)await api('/storage/v1/object/'+BUCKET,{method:'DELETE',json:{prefixes:[b.path]}});await api('/rest/v1/turats_books?id=eq.'+encodeURIComponent(b.id),{method:'DELETE',prefer:'return=minimal'});toast('Kitab dihapus');d=await load(true);draw()}catch(e){toast(errMsg(e))}}})}}
function slug(s){return s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||('kitab-'+Date.now())}
async function vForm(id){if(!(await guard()))return;var d=await load(true);setTab(null);var ed=id?bookBy(id):null;if(id&&!ed){location.hash='#/admin/katalog';return}
 var s=ed?{title:ed.title,ar:ed.ar,aid:ed.aid,fan:ed.fan,sub:ed.sub,mz:ed.mz,lang:ed.lang||'Arab',pages:ed.pages||'',vol:ed.vol||1,desc:ed.desc,color:ed.color,mean:ed.mean||'',pub:ed.pub||'',ed:ed.ed||'',src:ed.src||'',perm:ed.perm||'',rel:ed.rel||''}:{title:'',mean:'',ar:'',aid:(d.authorList[0]||{}).id||'',fan:d.cats[0]||'',sub:'',mz:'',lang:'Arab',pages:'',vol:1,desc:'',color:'#7b3927',pub:'',ed:'',src:'',perm:'',rel:''};
 var file=null,busy=false;draw();
 function opt(list,cur,val,lab){return list.map(function(x){var v=val?x[val]:x,l=lab?x[lab]:x;return '<option value="'+esc(v)+'"'+(v===cur?' selected':'')+'>'+esc(l)+'</option>'}).join('')}
 function draw(msg){var prev={id:'x',title:s.title||'Judul kitab',ar:s.ar,aid:s.aid,fan:s.fan||'Fan',color:s.color};
  app.innerHTML='<div class="top"><a class="ib" href="#/admin/katalog" aria-label="Kembali">'+ic('arrow-left',20,2.4)+'</a><h2 style="flex:1;margin-left:12px;font-size:21px">'+(ed?'Ubah kitab':'Tambah kitab')+'</h2></div><div style="display:flex;justify-content:center;padding:6px 0 4px">'+cover(prev,120)+'</div><form id="kf" novalidate>'+
  fld('JUDUL','title','text',s.title,'Fathul Qarib al-Mujib')+fld('JUDUL ARAB','ar','text',s.ar,'فتح القريب المجيب','ar')+
  '<label class="f"><span>PENGARANG</span><select class="in" name="aid">'+opt(d.authorList,s.aid,'id','name')+'</select></label><details style="margin-top:8px"><summary style="font-size:12.5px;font-weight:800;color:#2457B8;cursor:pointer">Pengarang belum ada? Tambah baru</summary><div class="card" style="margin-top:8px"><label class="f" style="margin-top:0"><span>NAMA</span><input class="in" id="na" placeholder="Syekh ..."></label><label class="f"><span>NAMA ARAB</span><input class="in ar" id="naa"></label><label class="f"><span>BIOGRAFI SINGKAT</span><textarea class="in" id="nab"></textarea></label><button type="button" class="btn g w" id="addA" style="margin-top:12px">Simpan pengarang</button></div></details>'+
  '<label class="f"><span>FAN ILMU</span><input class="in" name="fan" list="fl" value="'+esc(s.fan)+'" placeholder="Fiqih"><datalist id="fl">'+d.cats.map(function(c){return '<option value="'+esc(c)+'">'}).join('')+'</datalist></label>'+
  '<div class="g2">'+fld('SUB-KATEGORI','sub','text',s.sub,'Matan Dasar')+'<label class="f"><span>MAZHAB</span><select class="in" name="mz">'+['','Syafi’i','Maliki','Hanafi','Hanbali'].map(function(m){return '<option value="'+esc(m)+'"'+(m===s.mz?' selected':'')+'>'+(m||'—')+'</option>'}).join('')+'</select></label></div>'+
  '<div class="g2">'+fld('BAHASA','lang','text',s.lang,'Arab')+fld('HALAMAN','pages','number',s.pages,'312')+'</div>'+fld('JILID','vol','number',s.vol,'1')+
  '<label class="f"><span>DESKRIPSI</span><textarea class="in" name="desc">'+esc(s.desc)+'</textarea></label>'+fld('TAUTAN PDF MAKNA / TERJEMAH (OPSIONAL)','mean','url',s.mean,'https://...')+fld('PENERBIT','pub','text',s.pub,'')+fld('EDISI','ed','text',s.ed,'')+fld('SUMBER','src','text',s.src,'')+fld('HAK DISTRIBUSI','perm','text',s.perm,'Public domain')+fld('HUBUNGAN KARYA','rel','text',s.rel,'Syarah atas ...')+
  '<label class="f"><span>WARNA SAMPUL</span></label><div class="sw">'+['#7b3927','#365348','#584433','#4f466e','#315948','#9a632f','#27406b','#6d3c33'].map(function(c){return '<button type="button" data-c="'+c+'" class="'+(c===s.color?'on':'')+'" style="background:'+c+'" aria-label="Warna '+c+'"></button>'}).join('')+'</div>'+
  '<label class="f"><span>BERKAS PDF (MAKS. 100 MB)</span><input class="in" type="file" name="pdf" accept="application/pdf" style="padding:12px 14px;height:auto">'+(ed&&ed.pdf?'<small style="display:block;margin-top:6px;color:#566580">PDF saat ini: '+esc(ed.pdfName||'tersedia')+'. Pilih berkas baru hanya untuk menggantinya.</small>':'')+'</label>'+
  (msg?'<div class="msg '+msg[0]+'">'+esc(msg[1])+'</div>':'')+'<button class="btn w" style="margin-top:20px" id="sv">'+ic('check',20,2.6)+'Simpan kitab</button></form>';
  var f=$('#kf');
  f.oninput=function(e){var n=e.target.name;if(n&&n!=='pdf'&&n in s){s[n]=e.target.value;if(n==='title'||n==='ar'||n==='fan'||n==='aid'){var pv=app.querySelector('div[style*="justify-content:center"]');if(pv)pv.innerHTML=cover({id:'x',title:s.title||'Judul kitab',ar:s.ar,aid:s.aid,fan:s.fan||'Fan',color:s.color},120)}}if(e.target.name==='pdf')file=e.target.files[0]||null};
  f.onchange=f.oninput;
  app.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){s.color=b.dataset.c;draw()}});
  $('#addA').onclick=async function(){var nm=$('#na').value.trim();if(!nm){toast('Isi nama pengarang');return}try{var aid=slug(nm);await api('/rest/v1/turats_authors',{method:'POST',json:{id:aid,name:nm,arabic_name:$('#naa').value.trim(),biography:$('#nab').value.trim()},prefer:'return=minimal'});d=await load(true);s.aid=aid;toast('Pengarang ditambahkan');draw()}catch(e){toast(errMsg(e))}};
  f.onsubmit=async function(e){e.preventDefault();if(busy)return;var t=s.title.trim();if(!t){draw(['e','Judul wajib diisi.']);return}if(!s.aid){draw(['e','Pilih pengarang.']);return}var fanN=String(s.fan).trim();if(!fanN){draw(['e','Isi fan ilmu.']);return}
   if(file){if(file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name)){draw(['e','Berkas harus PDF.']);return}if(file.size>100*1048576){draw(['e','PDF maksimal 100 MB.']);return}}
   busy=true;var btn=$('#sv');btn.disabled=true;btn.lastChild.textContent='Menyimpan…';var bid=ed?ed.id:slug(t),path=null;
   try{if(d.cats.indexOf(fanN)<0)await api('/rest/v1/turats_categories',{method:'POST',json:{name:fanN},prefer:'return=minimal'});
    if(file){var safe=file.name.toLowerCase().replace(/[^a-z0-9._-]+/g,'-');path='books/'+bid+'/'+(safe.slice(-4)==='.pdf'?safe:safe+'.pdf');await api('/storage/v1/object/'+BUCKET+'/'+path,{method:'POST',body:file,headers:{'Content-Type':'application/pdf','x-upsert':'false'}})}
    var row={title:t,arabic_title:s.ar.trim(),author_id:s.aid,fan:fanN,subcategory:s.sub.trim()||fanN,mazhab:s.mz||null,language:s.lang.trim()||'Arab',description:s.desc.trim(),publisher:s.pub.trim()||null,edition:s.ed.trim()||null,source:s.src.trim()||null,distribution_permission:s.perm.trim()||null,relationship:s.rel.trim()||null,page_count:Number(s.pages)||null,volume_count:Number(s.vol)||1,cover_color:s.color,meaning_pdf_url:s.mean.trim()||null};
    if(file)Object.assign(row,{pdf_path:path,external_pdf_url:null,pdf_original_name:file.name,file_size_bytes:file.size});
    if(ed){row.updated_at=new Date().toISOString();await api('/rest/v1/turats_books?id=eq.'+encodeURIComponent(ed.id),{method:'PATCH',json:row,prefer:'return=minimal'});if(file&&ed.path)api('/storage/v1/object/'+BUCKET,{method:'DELETE',json:{prefixes:[ed.path]}}).catch(function(){})}
    else{row.id=bid;row.added_year=new Date().getFullYear();await api('/rest/v1/turats_books',{method:'POST',json:row,prefer:'return=minimal'})}
    toast('Kitab tersimpan');await load(true);location.hash='#/admin/katalog'}
   catch(er){if(path)api('/storage/v1/object/'+BUCKET,{method:'DELETE',json:{prefixes:[path]}}).catch(function(){});busy=false;draw(['e',errMsg(er)])}}}
 function fld(lab,name,type,val,ph,cls){return '<label class="f"><span>'+lab+'</span><input class="in '+(cls||'')+'" type="'+type+'" name="'+name+'" value="'+esc(val)+'" placeholder="'+esc(ph)+'"></label>'}}
/* ---------- router ---------- */
async function routeIn(){window.KMODE='';rdCleanup();PGEN++;document.querySelectorAll('.ov').forEach(function(x){x.remove()});var h=(location.hash||'#/').replace(/^#/,''),p=h.split('?')[0].split('/').filter(Boolean);app.style.padding='';app.scrollTop=0;
 var first=!D;if(first)app.innerHTML=skeleton();
 try{var a=p[0]||'',b=p[1]?decodeURIComponent(p[1]):'';
  var sh=document.getElementById('shell');if(sh)sh.setAttribute('data-hal',a||'beranda');
  var gk=PGEN;if(a!=='admin'){try{await Promise.race([akses(a==='pro'||a==='profil'),tungguMs(a==='pro'||a==='profil'?4000:(AK.t?1200:3000))])}catch(e){}if(gk!==PGEN)return}
  popWn(gk,a);popGrup(gk,a);popAju(gk,a);fabBantuan(a,b);
  if(a==='')await vHome();else if(a==='ajukan')await vAjukan();else if(a==='fan')await vFan();else if(a==='katalog')await vKatalog();else if(a==='kitab')await vDetail(b,parseQ().t);else if(a==='teks')await vTeks(b,parseQ().p,parseQ().h);else if(a==='tanya')await vTanya();else if(a==='bantuan')await vBantuan();else if(a==='baca')await vBaca(b,parseQ().v,parseQ().t,parseQ().p);else if(a==='koleksi')await vKoleksi();else if(a==='ibarat')await vIbarat();else if(a==='pengarang')await vPengarang(b);else if(a==='profil')await vProfil(b);
  else if(a==='offline')await vOffline();else if(a==='pro')await vPro();else if(a==='admin'){if(b==='baru')await vForm();else if(b==='ubah')await vForm(decodeURIComponent(p[2]||''));else if(b==='pelanggan')await vAdUsers();else if(b==='asisten')await vAsisten();else if(b==='asilah')await vAdAsilah();else if(b==='pesanan')await vAdOrders();else if(b==='katalog')await vAdBooks();else if(b==='kunci')await vAdKeys();else if(b==='atur')await vAdSet();else if(b==='lama')await vAdmin();else{if(KELOLA)window.parent.postMessage({mt:'tutup'},location.origin);else if(await guard())location.replace('admin/')}}else await vHome()}
 catch(e){if(a===''&&Object.keys(OFFL).length&&!OFFBAL){OFFBAL=1;location.replace('#/offline');return}setTab('home');app.innerHTML=topbar()+empty('info','Katalog belum bisa dimuat','Periksa sambungan internet Anda, lalu coba lagi.<br><button class="btn" id="rt" style="margin-top:14px">'+ic('clock',18)+'Coba lagi</button>'+offTaut());var r=$('#rt');if(r)r.onclick=function(){D=null;route()}}}
function route(){var g=PGEN+1,f0=app.firstElementChild,rd=/^#\/(baca|teks)/.test(location.hash||'');
 var t1=setTimeout(function(){if(PGEN===g&&!rd&&app.firstElementChild===f0&&!document.querySelector('.ov'))app.innerHTML=skeleton()},160);
 var t2=setTimeout(function(){if(PGEN!==g||rd||document.querySelector('.ov'))return;var k=app.firstElementChild;if(k&&k!==f0&&!k.classList.contains('top')&&!k.classList.contains('skel'))return;
  app.innerHTML=topbar()+empty('info','Memuat terlalu lama','Sambungan sedang lambat.<br><button class="btn" id="rtl" style="margin-top:14px">'+ic('clock',18)+'Coba lagi</button>');var b=$('#rtl');if(b)b.onclick=function(){D=null;route()}},12000);
 var p=routeIn();var z=function(){clearTimeout(t1);clearTimeout(t2)};p.then(z,z);return p}
window.addEventListener('hashchange',route);
/* navbar bawah: sorotan langsung saat diketuk; ketuk tab yang sedang aktif = gulir ke atas */
(function(){var st=document.createElement('style');st.textContent='.tb a{-webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:opacity .08s}.tb a:active{opacity:.55}';document.head.appendChild(st);
 tb.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a||!tb.contains(a))return;var h=a.getAttribute('href')||'';var cur=location.hash||'#/';
  if(cur===h||(h==='#/'&&(cur===''||cur==='#'))){e.preventDefault();try{app.scrollTo({top:0,behavior:'smooth'})}catch(x){app.scrollTop=0}return}
  [].forEach.call(tb.children,function(x){x.classList.toggle('on',x===a)})},true)})();
/* tarik dari atas untuk memuat ulang (halaman daftar; tidak aktif di pembaca kitab atau saat ada dialog) */
(function(){var sy=0,dy=0,act=false,ind=null,busy=false;
 function ok(){var h=location.hash||'#/';return !busy&&!/^#\/(baca|teks)/.test(h)&&!document.querySelector('.ov,.ptv,.dlg')&&app.scrollTop<=0}
 function mk(){if(ind)return ind;var st=document.createElement('style');st.textContent='@keyframes ptrs{to{transform:rotate(360deg)}}';document.head.appendChild(st);ind=document.createElement('div');ind.setAttribute('data-noi','');
  ind.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 8px);z-index:70;width:42px;height:42px;margin-left:-21px;border-radius:50%;background:#fff;color:#1B6BFF;box-shadow:0 8px 24px rgba(15,42,74,.28);display:grid;place-items:center;transform:translateY(-90px);opacity:0;pointer-events:none';
  ind.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>';document.body.appendChild(ind);return ind}
 function reset(){if(!ind)return;ind.style.transition='transform .2s,opacity .2s';ind.style.transform='translateY(-90px)';ind.style.opacity='0';ind.firstChild.style.animation=''}
 app.addEventListener('touchstart',function(e){act=false;if(e.touches.length!==1||!ok())return;var t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[data-noptr]'))return;sy=e.touches[0].clientY;dy=0;act=true},{passive:true});
 app.addEventListener('touchmove',function(e){if(!act)return;dy=e.touches[0].clientY-sy;if(dy<=0||app.scrollTop>0){act=false;reset();return}var d=Math.min(dy*.5,80);mk();ind.style.transition='none';ind.style.opacity=String(Math.min(1,d/40));ind.style.transform='translateY('+(d-50)+'px) rotate('+(d*5)+'deg)'},{passive:true});
 app.addEventListener('touchend',function(){if(!act)return;act=false;var d=dy*.5;if(!ind||d<42){reset();return}
  busy=true;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  ind.style.transition='transform .2s';ind.style.transform='translateY(18px)';ind.style.opacity='1';ind.firstChild.style.animation='ptrs .8s linear infinite';
  D=null;var done=function(){setTimeout(function(){busy=false;reset()},350)};try{Promise.resolve(route()).then(done,done)}catch(e){done()}});
 app.addEventListener('touchcancel',function(){act=false;reset()});
})();
var T0=Date.now();function hideBoot(){var b=document.getElementById('boot');if(!b)return;setTimeout(function(){b.classList.add('off');setTimeout(function(){if(b.parentNode)b.remove()},600)},Math.max(0,800-(Date.now()-T0)))}
kembaliGoogle().catch(function(){}).then(function(){return kembaliEmail()}).catch(function(){}).then(function(){return siapKelola()}).catch(function(){}).then(function(){return route()}).then(hideBoot,hideBoot);
setTimeout(function(){if(S)loadPdfjs().catch(function(){})},3000);
document.addEventListener('gesturestart',function(e){e.preventDefault()});document.addEventListener('gesturechange',function(e){e.preventDefault()});document.addEventListener('touchmove',function(e){if(e.touches.length>1&&!(e.target.closest&&e.target.closest('.rscroll')))e.preventDefault()},{passive:false});
var BUILD='20261214211544';window.__MT_BUILD=BUILD;window.__MT_SB_URL=SB_URL;window.__MT_SB_KEY=SB_KEY;
function showUpd(v){if($('#upd'))return;var d=document.createElement('div');d.id='upd';d.className='upd';d.setAttribute('role','alert');d.innerHTML='<span class="ui">'+ic('refresh-cw',20,2.4)+'</span><span class="um"><b>Versi baru tersedia</b><small>Ketuk untuk memuat pembaruan</small></span><button class="ug" id="updgo">Perbarui sekarang</button><button class="ux" id="updx" aria-label="Nanti">'+ic('x',16,2.6)+'</button>';document.body.appendChild(d);
 $('#updx').onclick=function(){d.remove();snooze=Date.now()+10*60000};
 $('#updgo').onclick=function(){this.textContent='Memperbarui…';d.classList.add('go');try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.update()})})}catch(e){}var u=new URL('index.html',location.href);u.searchParams.set('u',v);u.hash=location.hash;setTimeout(function(){location.replace(u.toString())},250)}}
var snooze=0;
var UPDV=null;
/* pembaruan DIAM-DIAM: tanpa banner. Versi baru hanya dicatat; dimuat otomatis saat pengguna PINDAH HALAMAN (hashchange), sekali per versi. */
function cekVer(){if(BUILD.indexOf('__')===0)return;fetch('ver.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.v&&j.v!==BUILD)UPDV=j.v}).catch(function(){})}
window.addEventListener('hashchange',function(){if(!UPDV)return;if(/^#\/(teks|baca)\//.test(location.hash))return;var k='mt_upd_'+UPDV;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){return}location.reload()});
setInterval(cekVer,60000);setTimeout(cekVer,15000);document.addEventListener('visibilitychange',function(){if(!document.hidden)cekVer()});
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
/* ===== Terjemah pilihan: blok sebagian teks Arab di pembaca teks, ketuk Terjemahkan, hanya bagian itu yang diterjemahkan ===== */
(function(){
var AR=/[ء-ي]/g,DIA=/[ً-ٰٟـ]/g,MAKS=700,TP={tb:null,pn:null,sel:'',c:null,id:0,ctl:null,mem:{}};
function css(){if(document.getElementById('tpil-css'))return;var s=document.createElement('style');s.id='tpil-css';
 s.textContent='.tpil-b{position:fixed;z-index:300;display:none;align-items:center;gap:7px;border:0;background:#2457B8;color:#fff;border-radius:99px;padding:9px 15px 9px 12px;font:700 13px/1 "Plus Jakarta Sans",system-ui,sans-serif;box-shadow:0 6px 20px rgba(11,27,58,.32);direction:ltr;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}'+
 '.tpil-b.on{display:flex}.tpil-b svg{width:16px;height:16px;flex:none}'+
 '.tpil-p{position:fixed;left:0;right:0;bottom:0;z-index:310;display:none;justify-content:center;padding:0 10px max(10px,env(safe-area-inset-bottom,0px));direction:ltr;pointer-events:none}.tpil-p.on{display:flex}'+
 '.tpil-k{pointer-events:auto;box-sizing:border-box;width:100%;max-width:640px;max-height:62vh;display:flex;flex-direction:column;background:#fff;color:#14213D;border:1px solid #D7E2F7;border-radius:18px;box-shadow:0 -6px 34px rgba(11,27,58,.28);font:400 14px/1.5 "Plus Jakarta Sans",system-ui,sans-serif;animation:tpilUp .22s ease-out}'+
 '@keyframes tpilUp{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}'+
 '.tpil-h{display:flex;align-items:center;gap:8px;padding:11px 12px 8px 16px;border-bottom:1px solid #EAF0FB}.tpil-h b{flex:1;font-size:13px;color:#2457B8;letter-spacing:.2px}.tpil-h button{border:0;background:#EEF4FF;color:#2457B8;border-radius:10px;min-width:34px;height:32px;font:700 12px/1 inherit;font-family:inherit;padding:0 10px;cursor:pointer}'+
 '.tpil-a{direction:rtl;text-align:right;font:400 20px/1.9 "Amiri","Scheherazade New","Noto Naskh Arabic",serif;color:#0B1B3A;padding:9px 16px;max-height:15vh;overflow:auto;border-bottom:1px dashed #D7E2F7;background:#FAFCFF}'+
 '.tpil-t{padding:10px 16px 14px;overflow:auto;-webkit-overflow-scrolling:touch;font:400 15px/1.7 Georgia,"Times New Roman",serif}.tpil-t p{margin:0 0 .7em}.tpil-t b{font-weight:700;color:#0B1B3A}.tpil-t .trj-ket{margin-top:.5em;font:italic 400 11.5px/1.4 Georgia,serif;color:#8A8F9C}'+
 '.tpil-w{display:flex;align-items:center;gap:7px;justify-content:center;margin:14px 0;font:700 13px/1 "Plus Jakarta Sans",system-ui,sans-serif;color:#2457B8}.tpil-w i{width:7px;height:7px;border-radius:50%;background:#2457B8;animation:tpilD 1s infinite ease-in-out}.tpil-w i:nth-child(2){animation-delay:.15s}.tpil-w i:nth-child(3){animation-delay:.3s}@keyframes tpilD{0%,80%,100%{opacity:.25;transform:scale(.7)}40%{opacity:1;transform:scale(1)}}'+
 '.tpil-e{color:#B3261E;font-weight:600;padding:6px 0}'+
 '.tpil-p.night .tpil-k{background:#14203D;color:#E6EBF7;border-color:#2A3A63}.tpil-p.night .tpil-h{border-color:#2A3A63}.tpil-p.night .tpil-h b{color:#A9C4FF}.tpil-p.night .tpil-h button{background:#22335C;color:#C9D9F8}.tpil-p.night .tpil-a{background:#101A33;color:#fff;border-color:#2A3A63}.tpil-p.night .tpil-t b{color:#fff}';
 document.head.appendChild(s)}
function bangun(){if(TP.tb)return;css();
 var b=document.createElement('button');b.type='button';b.className='tpil-b';b.setAttribute('aria-label','Terjemahkan teks yang diblok');
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg><span>Terjemahkan</span>';
 var last=0;function ketuk(e){e.preventDefault();e.stopPropagation();var t=Date.now();if(t-last<700)return;last=t;jalan()}
 function tahan(){TP.tap=Date.now()}
 ['pointerdown','mousedown'].forEach(function(ev){b.addEventListener(ev,function(e){tahan();e.preventDefault();e.stopPropagation()})});
 b.addEventListener('touchstart',function(e){tahan();e.stopPropagation()},{passive:true});
 b.addEventListener('touchend',ketuk,{passive:false});b.addEventListener('pointerup',ketuk);b.addEventListener('click',ketuk);
 document.body.appendChild(b);TP.tb=b;
 var p=document.createElement('div');p.className='tpil-p';p.setAttribute('role','dialog');p.setAttribute('aria-label','Terjemah bagian yang diblok');
 p.innerHTML='<div class="tpil-k"><div class="tpil-h"><b>Terjemah bagian terpilih</b><button type="button" data-a="salin">Salin</button><button type="button" data-a="tutup" aria-label="Tutup">Tutup</button></div><div class="tpil-a" dir="rtl"></div><div class="tpil-t"></div></div>';
 p.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='tutup')tutup();else if(a.dataset.a==='salin'){var t=p.querySelector('.tpil-t').innerText;try{navigator.clipboard.writeText(t).then(function(){toast('Disalin')},function(){})}catch(x){}}});
 document.body.appendChild(p);TP.pn=p}
function konteks(){
 var s=window.getSelection();if(!s||s.rangeCount<1||s.isCollapsed)return null;
 var r=s.getRangeAt(0),n=r.commonAncestorContainer;n=n&&n.nodeType===1?n:n&&n.parentNode;
 var ttx=n&&n.closest?n.closest('.rd.tx .ttx'):null;if(!ttx||ttx.classList.contains('trj-id'))return null;
 var rd=ttx.closest('.rd');if(rd&&rd.classList.contains('hldraw'))return null;              /* mode stabilo: seret = menyorot */
 var tp=ttx.closest('.tp'),b=tp&&tp.querySelector('.trj-b');if(!b)return null;
 var k=b.getAttribute('data-k')||'',i=k.lastIndexOf('/');if(i<1)return null;
 var t=s.toString().replace(/\s+/g,' ').trim(),h=t.match(AR);if(!h||h.length<2)return null;
 return{slug:k.slice(0,i),idx:parseInt(k.slice(i+1),10),teks:t,r:r}}
function posisi(c){var rs=c.r.getClientRects(),a=rs.length?rs[rs.length-1]:c.r.getBoundingClientRect();if(!a||(!a.width&&!a.height)||a.bottom<0||a.top>window.innerHeight)return false;
 var w=TP.tb.offsetWidth||130,h=TP.tb.offsetHeight||38,vw=window.innerWidth,vh=window.innerHeight,x=Math.min(vw-w-10,Math.max(10,a.left+a.width/2-w/2)),y=a.bottom+12;
 if(y+h>vh-8)y=(rs.length?rs[0].top:a.top)-h-12;y=Math.max(8,Math.min(vh-h-8,y));
 TP.tb.style.left=Math.round(x)+'px';TP.tb.style.top=Math.round(y)+'px';return true}
var tm=0;
function cek(){clearTimeout(tm);tm=setTimeout(function(){
 if(TP.pn&&TP.pn.classList.contains('on'))return;
 var c=konteks();if(!c){if(TP.tb&&!(TP.tap&&Date.now()-TP.tap<1500))TP.tb.classList.remove('on');return}
 bangun();TP.c=c;TP.tb.classList.add('on');if(!posisi(c))TP.tb.classList.remove('on')},180)}
function tutup(){if(TP.ctl){try{TP.ctl.abort()}catch(e){}TP.ctl=null}TP.id++;if(TP.pn)TP.pn.classList.remove('on');if(TP.tb)TP.tb.classList.remove('on')}
function tulis(h,gagal){var t=TP.pn.querySelector('.tpil-t');t.innerHTML=h;t.classList.toggle('gagal',!!gagal)}
async function jalan(){
 var c=TP.c;if(!c)return;
 var sel=c.teks.slice(0,MAKS),potong=c.teks.length>MAKS,id=++TP.id;
 TP.tb.classList.remove('on');try{var s=window.getSelection();if(s)s.removeAllRanges()}catch(e){}
 var rd=document.querySelector('.rd.tx');TP.pn.classList.toggle('night',!!(rd&&rd.classList.contains('night')));
 TP.pn.querySelector('.tpil-a').textContent=sel+(potong?' …':'');TP.pn.classList.add('on');
 var kunci=c.slug+'/'+c.idx+'|'+sel;
 if(TP.mem[kunci]){tulis(trjHtml(TP.mem[kunci]));return}
 tulis('<div class="tpil-w"><i></i><i></i><i></i><span>Menerjemahkan…</span></div>');
 var ctl=TP.ctl=new AbortController(),tm2=setTimeout(function(){try{ctl.abort()}catch(e){}},70000);
 try{
  var tk=await token();
  var r=await fetch('api/terjemah.php',{method:'POST',headers:mtHdr(tk),body:JSON.stringify({kitab:c.slug,lembar:c.idx,hingga:RNG[c.slug+'/'+c.idx],pilih:sel}),signal:ctl.signal});
  var j=null;try{j=await r.json()}catch(e){}
  if(id!==TP.id)return;
  if(j&&j.habis){tutup();popAlat(j.habis,j.error);return}
  if(!r.ok||!j||!j.teks)throw new Error(j&&j.error||'Layanan terjemah belum bisa dihubungi.');
  TP.mem[kunci]=j.teks;tulis(trjHtml(j.teks,'Terjemahan otomatis AI untuk bagian yang diblok, bisa keliru. Rujuk teks Arabnya.'))
 }catch(e){if(id!==TP.id)return;tulis('<div class="tpil-e">'+esc(e&&e.name==='AbortError'?'Terjemah terlalu lama. Coba lagi.':(e&&e.message)||'Gagal menerjemahkan.')+'</div>',1)}
 finally{clearTimeout(tm2)}}
document.addEventListener('selectionchange',cek);
window.addEventListener('scroll',function(){if(TP.tb&&TP.tb.classList.contains('on'))cek()},true);
window.addEventListener('hashchange',tutup);
document.addEventListener('keydown',function(e){if(e.key==='Escape')tutup()});
})();
})();
/* layar tetap menyala saat membaca kitab (teks & PDF): Wake Lock API; cadangan video senyap untuk WebView/iOS lama */
(function(){var D=document.documentElement,wl=null,vid=null,minta=false;
function vidOn(){try{if(!vid){vid=document.createElement('video');vid.setAttribute('playsinline','');vid.setAttribute('muted','');vid.muted=true;vid.loop=true;vid.setAttribute('aria-hidden','true');
 vid.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none;z-index:-1';vid.src='data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMrbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAlV0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAHNbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABeG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAThzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAK/+EAFmdCwArZHsBEAAADAAQAAAMACDxImSABAAVoy4PLIAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAApAAAAKQAAAABhzdHRzAAAAAAAAAAEAAAACAABAAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAACAAAAAQAAABxzdHN6AAAAAAAAAAAAAAACAAAChgAAAAoAAAAUc3RjbwAAAAAAAAABAAADWwAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjAuMTYuMTAwAAAACGZyZWUAAAKYbWRhdAAAAnAGBf//bNxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMxNzIgYzFjOTkzMSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjMgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0zIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTEgc2NlbmVjdXQ9NDAgaW50cmFfcmVmcmVzaD0wIHJjX2xvb2thaGVhZD00MCByYz1jcmYgbWJ0cmVlPTEgY3JmPTIzLjAgcWNvbXA9MC42MCBxcG1pbj0wIHFwbWF4PTY5IHFwc3RlcD00IGlwX3JhdGlvPTEuNDAgYXE9MToxLjAwAIAAAAAOZYiEBb///w9FAAFPf4AAAAAGQZo4CvqA';document.body.appendChild(vid)}
 var p=vid.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
function on(){if('wakeLock' in navigator){if(wl||minta)return;minta=true;navigator.wakeLock.request('screen').then(function(l){minta=false;wl=l;l.addEventListener('release',function(){wl=null})}).catch(function(){minta=false;vidOn()})}else vidOn()}
function off(){if(wl){try{wl.release()}catch(e){}wl=null}if(vid)try{vid.pause()}catch(e){}}
function baca(){return D.classList.contains('rd-open')&&!document.hidden}
function cek(){if(baca())on();else off()}
try{new MutationObserver(cek).observe(D,{attributes:true,attributeFilter:['class']})}catch(e){}
document.addEventListener('visibilitychange',cek);setInterval(cek,5000);
['touchend','click'].forEach(function(t){document.addEventListener(t,function(){if(baca()&&!wl&&(!('wakeLock' in navigator)||(vid&&vid.paused)))on()},{passive:true,capture:true})});
cek()})();
