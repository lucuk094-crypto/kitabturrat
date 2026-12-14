/* Bukti sosial untuk pengguna gratis: pembayaran nyata yang baru lunas muncul sebagai kartu kecil naik dari bawah. Email disamarkan di server. */
(function(){
 if(!window.fetch)return;
 var U=window.__MT_SB_URL,K=window.__MT_SB_KEY,pro=null,seen={},lastT=0,first=true,box,timer,antre=[],tampil=false;
 try{var rs=JSON.parse(localStorage.getItem('mt_bukti_seen')||'{}');for(var k in rs)if(Date.now()-rs[k]<3600000)seen[k]=rs[k]}catch(e){}
 function simpan(){try{localStorage.setItem('mt_bukti_seen',JSON.stringify(seen))}catch(e){}}
 function sess(){try{return JSON.parse(localStorage.getItem('mt_sess')||'null')}catch(e){return null}}
 function tok(){var s=sess();if(s&&s.access_token&&s.exp>Date.now())return s.access_token;return null}
 /* Hanya TAMU sungguhan (tanpa sesi) dan akun gratis yang terverifikasi yang boleh melihat kartu ini.
    Akun yang pernah terbukti Pro tidak pernah melihatnya; sesi kedaluwarsa / jawaban server tak jelas = tidak tampil (pro=null). */
 function cekPro(){
  var s=sess(),ada=!!(s&&(s.access_token||s.user));
  try{if(ada&&localStorage.getItem('mt_bukti_pro')==='1'){pro=true;if(box)box.classList.remove('on')}}catch(e){}
  if(!ada){pro=false;return Promise.resolve()}
  var t=tok();if(!t||!U){if(pro!==true)pro=null;return Promise.resolve()}
  return fetch(U+'/rest/v1/rpc/turats_my_pro',{method:'POST',headers:{apikey:K,Authorization:'Bearer '+t,'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.ok?r.json():null}).then(function(m){
   if(!m||typeof m!=='object'){if(pro!==true)pro=null;return}
   if(m.pro||m.admin){pro=true;try{localStorage.setItem('mt_bukti_pro','1')}catch(e){}if(box)box.classList.remove('on')}
   else{pro=false;try{localStorage.removeItem('mt_bukti_pro')}catch(e){}}
  }).catch(function(){if(pro!==true)pro=null});
 }
 function css(){
  var s=document.createElement('style');
  s.textContent='#mt-bukti{pointer-events:none}body:has(.hltb) #mt-bukti{display:none!important}#mt-bukti{position:fixed;left:12px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:9000;max-width:min(340px,calc(100vw - 24px));display:flex;align-items:center;gap:10px;padding:10px 14px 10px 10px;border-radius:16px;background:#fff;color:#10241A;border:1px solid #CFE6D8;box-shadow:0 10px 30px rgba(15,61,39,.22);font:600 13px/1.35 system-ui,-apple-system,sans-serif;transform:translateY(140%);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.25,1.15),opacity .4s;cursor:pointer}'
  +'#mt-bukti.on{transform:none;opacity:1}'
  +'#mt-bukti i{flex:none;width:34px;height:34px;border-radius:50%;background:#0F3D27;color:#F6D27A;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px}'
  +'#mt-bukti small{display:block;font-weight:500;color:#5B6B60;font-size:11.5px;margin-top:1px}'
  +'#mt-bukti b{font-weight:800;word-break:break-all}';
  document.head.appendChild(s);
 }
 function tutup(){if(box){box.classList.remove('on')}tampil=false;setTimeout(next,900)}
 function next(){
  if(tampil||!antre.length||pro!==false)return;
  var x=antre.shift(),n=Math.max(0,Math.round((Date.now()/1000-x.t)/60));
  if(!box){css();box=document.createElement('div');box.id='mt-bukti';box.setAttribute('role','status');box.onclick=tutup;document.body.appendChild(box)}
  box.innerHTML='<i>✓</i><div><b>'+x.e.replace(/[<>&]/g,'')+'</b> '+(x.k==='ai'?'baru saja mengisi saldo AI':'baru saja berlangganan Pro')+'<small>'+(n<1?'barusan':n+' menit lalu')+' · Mujadid Turats</small></div>';
  tampil=true;void box.offsetWidth;box.classList.add('on');
  clearTimeout(timer);timer=setTimeout(tutup,6500);
 }
 function ambil(){
  if(document.visibilityState==='hidden'||pro!==false)return;
  fetch('/api/bukti.php',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
   var L=(j&&j.items)||[];L.sort(function(a,b){return a.t-b.t});
   L.forEach(function(x){
    if(seen[x.id])return;seen[x.id]=Date.now();
    /* saat pertama dibuka: tampilkan paling banyak satu yang terbaru (kurang dari 10 menit), sisanya hanya ditandai */
    if(first){if(x===L[L.length-1]&&Date.now()/1000-x.t<600)antre.push(x);return}
    antre.push(x);
   });
   first=false;simpan();if(antre.length>3)antre=antre.slice(-3);next();
  }).catch(function(){});
 }
 cekPro().then(function(){setTimeout(ambil,6000);setInterval(function(){if(pro===null)cekPro();ambil()},25000)});
 addEventListener('hashchange',function(){cekPro()});
})();
