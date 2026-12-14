/* Pencatat kunjungan untuk beranda admin. Berdiri sendiri: tidak mengubah app.js. Tanpa alamat IP; perangkat dikenali dengan nomor acak. */
(function(){
 var U=window.__MT_SB_URL,K=window.__MT_SB_KEY;if(!U||!K||!window.fetch)return;
 var id;try{id=localStorage.getItem('mt_dev');if(!id){id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2));localStorage.setItem('mt_dev',id)}}catch(e){return}
 var ua=navigator.userAgent;
 var os=/Android/i.test(ua)?'android':(/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))?'ios':/Windows|Macintosh|Linux/i.test(ua)?'desktop':'lain';
 var sa=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 var plat=(/MujadidTuratsApp/i.test(ua)||/; wv\)/.test(ua)&&/MujadidTurats/i.test(ua)||document.referrer.indexOf('android-app://')===0)?'apk':sa?'pwa':'web';
 var last='',lastBook='';
 function send(){
  if(document.visibilityState==='hidden')return;
  var h=(location.hash||'#/').replace(/^#\/?/,'').split('/'),page=(h[0]||'beranda').split('?')[0].slice(0,40),book=null;
  if(h[1]){try{book=decodeURIComponent(h[1]).split('?')[0]}catch(e){}}
  var reading=/^(baca|teks|reader|pdf)/.test(page)&&!!book,nb=reading&&book!==lastBook;if(reading)lastBook=book;
  var tok=null;try{var s=JSON.parse(localStorage.getItem('mt_sess')||'null');if(s&&s.access_token&&s.exp>Date.now())tok=s.access_token}catch(e){}
  fetch(U+'/rest/v1/rpc/turats_ping',{method:'POST',keepalive:true,headers:{apikey:K,Authorization:'Bearer '+(tok||K),'Content-Type':'application/json'},body:JSON.stringify({p_device:id,p_platform:plat,p_os:os,p_page:page,p_book:book,p_new_book:!!nb,p_ver:window.__MT_BUILD||null})}).catch(function(){});
 }
 setTimeout(send,1500);setInterval(send,60000);
 addEventListener('hashchange',function(){if(location.hash!==last){last=location.hash;setTimeout(send,800)}});
 document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')send()});
})();
