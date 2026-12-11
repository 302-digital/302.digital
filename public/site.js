(function(){
  var h=document.documentElement,l=null;
  try{l=localStorage.getItem('l')}catch(e){}
  if(['az','en','ru'].indexOf(l)<0){var n=(navigator.language||'').toLowerCase().slice(0,2);l=n==='az'?'az':n==='ru'?'ru':'en';}
  function set(v){h.dataset.l=v;h.lang=v;try{localStorage.setItem('l',v)}catch(e){}}
  set(l);
  var t=null;
  try{t=localStorage.getItem('t')}catch(e){}
  if(t!=='dark'&&t!=='light')t=window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  h.dataset.theme=t;
  document.querySelectorAll('.theme').forEach(function(b){b.addEventListener('click',function(){
    t=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=t;try{localStorage.setItem('t',t)}catch(e){}})});
  document.querySelectorAll('[data-set]').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.set)})});
})();
