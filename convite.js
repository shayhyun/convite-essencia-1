(function(){
  var body=document.body, env=document.getElementById('env'), stage=document.getElementById('stage'), hint=document.getElementById('hint');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // estrelinhas
  var sp=document.querySelector('.sparks'), cols=['#a38dbd','#68734a','#c5b4d9'];
  for(var i=0;i<14;i++){var e=document.createElement('i');
    e.style.cssText='left:'+(Math.random()*96)+'%;top:'+(Math.random()*96)+'%;--s:'+(10+Math.random()*16)+'px;--c:'+cols[i%3]+';--d:'+(4+Math.random()*4)+'s;--t:'+(Math.random()*5)+'s';
    sp.appendChild(e);}

  function show(){body.classList.add('shown');stage.classList.add('gone');window.scrollTo(0,0);}
  function open(){
    if(env.classList.contains('open'))return;
    env.classList.add('open');hint.classList.add('off');
    if(reduce){show();return;}
    setTimeout(function(){env.classList.add('leave');},1700);
    setTimeout(show,2100);
  }
  env.addEventListener('click',open);
  if(reduce){env.setAttribute('aria-label','Abrir convite');}

  // contagem regressiva
  var t=new Date(document.getElementById('timer').dataset.date).getTime();
  var D=document.getElementById('d'),H=document.getElementById('h'),M=document.getElementById('m'),S=document.getElementById('s');
  function p(n){return n<10?'0'+n:n}
  function tick(){
    var diff=Math.max(0,t-Date.now()),s=Math.floor(diff/1000);
    D.textContent=Math.floor(s/86400);H.textContent=p(Math.floor(s%86400/3600));M.textContent=p(Math.floor(s%3600/60));S.textContent=p(s%60);
  }
  tick();setInterval(tick,1000);
})();
