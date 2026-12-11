// هي طاقة — interactions (scroll reveal, cursor, progress bar, nav, hero particles)
(function(){
  // scroll progress bar
  var prog=document.getElementById('progress');
  if(prog){
    window.addEventListener('scroll',function(){
      var h=document.documentElement;
      prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
    },{passive:true});
  }

  // sticky nav state + burger
  var nav=document.querySelector('nav');
  if(nav){
    window.addEventListener('scroll',function(){
      nav.classList.toggle('scrolled',window.scrollY>24);
    },{passive:true});
  }
  var burger=document.getElementById('burger');
  var links=document.getElementById('navLinks');
  if(burger&&links){
    burger.addEventListener('click',function(){links.classList.toggle('open');});
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){links.classList.remove('open');});
    });
  }

  // scroll reveal
  if('IntersectionObserver' in window){
    var obs=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target);}
      });
    },{threshold:.08});
    document.querySelectorAll('.rv').forEach(function(el){obs.observe(el);});
  }else{
    document.querySelectorAll('.rv').forEach(function(el){el.classList.add('vis');});
  }

  // custom cursor: dot follows instantly, ring eases behind
  if(window.matchMedia('(pointer:fine)').matches){
    var dot=document.createElement('div');dot.className='cursor-dot';
    var ring=document.createElement('div');ring.className='cursor-ring';
    document.body.appendChild(dot);document.body.appendChild(ring);
    dot.style.opacity='0';ring.style.opacity='0';
    var mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,shown=false;
    document.addEventListener('mousemove',function(e){
      mx=e.clientX;my=e.clientY;
      dot.style.left=mx+'px';dot.style.top=my+'px';
      if(!shown){shown=true;dot.style.opacity='1';ring.style.opacity='1';}
    });
    (function loop(){
      rx+=(mx-rx)*.12;ry+=(my-ry)*.12;
      ring.style.left=rx+'px';ring.style.top=ry+'px';
      requestAnimationFrame(loop);
    })();
  }

  // hero particles: drifting gold/teal dots, gently pushed by the mouse
  var canvas=document.getElementById('hero-canvas');
  if(canvas){
    var ctx=canvas.getContext('2d'),W,H,parts=[],mouse={x:-999,y:-999};
    var COLORS=['rgba(242,169,0,','rgba(11,110,110,'];
    function size(){W=canvas.width=canvas.offsetWidth;H=canvas.height=canvas.offsetHeight;}
    function make(){
      parts=[];
      var n=Math.min(70,Math.floor(W*H/16000));
      for(var i=0;i<n;i++){
        parts.push({
          x:Math.random()*W,y:Math.random()*H,
          r:1.4+Math.random()*2.6,
          vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,
          c:COLORS[Math.random()<.5?0:1],a:.18+Math.random()*.3
        });
      }
    }
    size();make();
    window.addEventListener('resize',function(){size();make();});
    canvas.parentElement.addEventListener('mousemove',function(e){
      var r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;
    });
    canvas.parentElement.addEventListener('mouseleave',function(){mouse.x=-999;mouse.y=-999;});
    (function tick(){
      ctx.clearRect(0,0,W,H);
      for(var i=0;i<parts.length;i++){
        var p=parts[i];
        var dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;
        if(d2<12000){var f=(12000-d2)/12000*.6;p.x+=dx/Math.sqrt(d2+1)*f*3;p.y+=dy/Math.sqrt(d2+1)*f*3;}
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;
        if(p.y<-10)p.y=H+10;if(p.y>H+10)p.y=-10;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);
        ctx.fillStyle=p.c+p.a+')';ctx.fill();
      }
      requestAnimationFrame(tick);
    })();
  }

  // Add the initiative's LinkedIn and TikTok links wherever social links appear.
  (function(){
    var en=document.documentElement.lang==='en';
    var linkedin='https://www.linkedin.com/company/she-is-energy';
    var tiktok='https://www.tiktok.com/@she.is.energy3';
    var linkedInSvg='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 8.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM3.8 9.7h2.8v10.5H3.8zM9 9.7h2.7v1.4h.1a3 3 0 0 1 2.7-1.6c2.9 0 3.5 1.9 3.5 4.3v6.4h-2.8v-5.7c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3v5.8H9z"/></svg>';
    var tiktokSvg='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.6 8.1a6.8 6.8 0 0 1-4.2-1.4v7.1a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3a2.8 2.8 0 1 0 1.7 2.6V2.5h3a6.8 6.8 0 0 0 4 4.5z"/></svg>';
    var footer=document.querySelector('.f-social');
    if(footer){
      if(!footer.querySelector('a[href="'+linkedin+'"]')){
        var li=document.createElement('a');li.href=linkedin;li.setAttribute('aria-label',en?'LinkedIn':'لينكد إن');li.title=en?'LinkedIn':'لينكد إن';li.target='_blank';li.rel='noopener';li.innerHTML=linkedInSvg;
        var wa=footer.querySelector('a[href*="chat.whatsapp.com"]');footer.insertBefore(li,wa||null);
      }
      if(!footer.querySelector('a[href="'+tiktok+'"]')){
        var tt=document.createElement('a');tt.href=tiktok;tt.setAttribute('aria-label','TikTok');tt.title='TikTok';tt.target='_blank';tt.rel='noopener';tt.innerHTML=tiktokSvg;
        var wa2=footer.querySelector('a[href*="chat.whatsapp.com"]');footer.insertBefore(tt,wa2||null);
      }
    }
    var grid=document.querySelector('.contact-grid');
    if(grid&&!grid.querySelector('a[href="'+linkedin+'"]')){
      var liCard=document.createElement('a');liCard.className='contact-card';liCard.href=linkedin;liCard.target='_blank';liCard.rel='noopener';
      liCard.innerHTML='<span class="cc-icon">'+linkedInSvg+'</span><span class="cc-label">'+(en?'LinkedIn':'لينكد إن')+'</span><span class="cc-value">She Is Energy</span><span class="cc-note">'+(en?'Our initiative page':'صفحة المبادرة')+'</span><span class="cc-btn">'+(en?'Visit our page':'زورينا على لينكد إن')+'</span>';
      grid.appendChild(liCard);
    }
    if(grid&&!grid.querySelector('a[href="'+tiktok+'"]')){
      var ttCard=document.createElement('a');ttCard.className='contact-card';ttCard.href=tiktok;ttCard.target='_blank';ttCard.rel='noopener';
      ttCard.innerHTML='<span class="cc-icon">'+tiktokSvg+'</span><span class="cc-label">TikTok</span><span class="cc-value" dir="ltr">@she.is.energy3</span><span class="cc-note">'+(en?'Short videos and updates':'فيديوهات قصيرة وآخر الأخبار')+'</span><span class="cc-btn">'+(en?'Follow us on TikTok':'تابعينا على تيك توك')+'</span>';
      grid.appendChild(ttCard);
    }
  })();

  // Keep all initiative logo plates softly square in both themes.
  (function(){
    var style=document.createElement('style');
    style.textContent='.hero-logo{border-radius:10px!important} .nav-brand img,.footer-logo{background:#FFF8EA;border-radius:8px!important}';
    document.head.appendChild(style);
  })();

  // theme: device default, manual choice remembered
  (function(){
    var root=document.documentElement, btn=document.getElementById('themeToggle'), KEY='sie-theme';
    var mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
    function stored(){try{var v=localStorage.getItem(KEY);return (v==='dark'||v==='light')?v:null;}catch(e){return null;}}
    function apply(t){root.setAttribute('data-theme',t);if(btn){btn.setAttribute('aria-pressed',t==='dark'?'true':'false');}}
    if(btn){btn.addEventListener('click',function(){var next=root.getAttribute('data-theme')==='dark'?'light':'dark';try{localStorage.setItem(KEY,next);}catch(e){}apply(next);});}
    if(mq){var onSys=function(e){if(!stored()){apply(e.matches?'dark':'light');}};
      if(mq.addEventListener){mq.addEventListener('change',onSys);}else if(mq.addListener){mq.addListener(onSys);}}
  })();
})();
