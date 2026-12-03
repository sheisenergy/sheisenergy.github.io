// هي طاقة — a member's posts page: full posts with likes and comments, 10 more per tap.
(function(){
  var sb=window.sbClient;
  if(!sb) return;
  var isEn=location.pathname.indexOf('/en/')!==-1;
  var T=isEn?{
    title:'Posts',more:'Show more',end:'That is everything.',noPosts:'No posts yet.',
    removed:'Deleted',back:'Back to profile',loadFail:'Could not load posts.',needLogin:'Log in to see your posts.'
  }:{
    title:'البوستات',more:'شوف المزيد',end:'ده كل اللي موجود.',noPosts:'لسه مفيش بوستات.',
    removed:'اتمسحت',back:'رجوع للبروفايل',loadFail:'مقدرناش نجيب البوستات.',needLogin:'سجلي دخولك علشان تشوفي بوستاتك.'
  };
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function when(iso){
    var d=new Date(iso),diff=(Date.now()-d.getTime())/60000;
    if(diff<1) return isEn?'just now':'دلوقتي';
    if(diff<60) return Math.round(diff)+(isEn?'m ago':' د');
    if(diff<1440) return Math.round(diff/60)+(isEn?'h ago':' س');
    return d.toLocaleDateString(isEn?'en-GB':'ar-EG',{day:'numeric',month:'short'});
  }
  var root=document.getElementById('memberPosts');
  if(!root) return;
  var params=new URLSearchParams(location.search);
  var uid=params.get('u'), focus=params.get('post');
  var shown=10, all=[], names={}, comments=[], likes=[];
  var head=document.getElementById('memberPostsHead');

  function nameOf(id){return names[id]||(isEn?'Member':'عضوة');}
  function openImg(u){
    var ov=document.createElement('div');
    ov.className='cm-lightbox';
    ov.innerHTML='<img alt="" src="'+esc(u)+'"><button type="button" class="cm-lbx" aria-label="close">&times;</button>';
    document.body.appendChild(ov);
    function close(){ if(ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener('keydown',k); }
    function k(e){ if(e.key==='Escape') close(); }
    ov.addEventListener('click',close);
    document.addEventListener('keydown',k);
  }
  function mediaHtml(p){
    var imgs=(p.images||[]).slice(0,4);
    if(!imgs.length) return '';
    return '<div class="cm-media n'+imgs.length+'">'+imgs.map(function(u){
      return '<button type="button" class="cm-img" data-img="'+esc(u)+'"><img src="'+esc(u)+'" alt="" loading="lazy"></button>';
    }).join('')+'</div>';
  }
  function card(p){
    var pl=likes.filter(function(l){return l.post_id===p.id;});
    var pc=comments.filter(function(c){return c.post_id===p.id;});
    var isFocus=focus&&p.id===focus;
    if(p.deleted){
      return '<article class="cm-box cm-post is-gone'+(isFocus?' is-focus':'')+'" id="post-'+p.id+'"><div class="cm-head"><span class="cm-who">'+esc(nameOf(p.user_id))+'</span><span class="cm-time">'+when(p.created_at)+'</span></div><p class="cm-text cm-gone">'+T.removed+'</p></article>';
    }
    return '<article class="cm-box cm-post'+(isFocus?' is-focus':'')+'" id="post-'+p.id+'">'+
      '<div class="cm-head"><span class="cm-who">'+esc(nameOf(p.user_id))+'</span><span class="cm-time">'+when(p.created_at)+'</span></div>'+
      '<p class="cm-text">'+esc(p.body).replace(/\n/g,'<br>')+'</p>'+
      mediaHtml(p)+
      '<div class="cm-actions"><span class="cm-act">'+(isEn?'Like':'لايك')+' <span class="cm-count">'+pl.length+'</span></span>'+
      '<span class="cm-act">'+(isEn?'Comment':'تعليق')+' <span class="cm-count">'+pc.filter(function(c){return !c.deleted;}).length+'</span></span></div>'+
      (pc.length?'<div class="cm-comments is-open">'+pc.map(function(c){
        return '<div class="cm-c'+(c.deleted?' is-gone':'')+'"><span class="cm-who">'+esc(nameOf(c.user_id))+'</span> <span class="cm-time">'+when(c.created_at)+'</span><p'+(c.deleted?' class="cm-gone"':'')+'>'+(c.deleted?T.removed:esc(c.body))+'</p></div>';
      }).join('')+'</div>':'')+
    '</article>';
  }
  function render(){
    if(!all.length){root.innerHTML='<div class="cm-box"><p class="cm-note">'+T.noPosts+'</p></div>';return;}
    root.innerHTML=all.slice(0,shown).map(card).join('');
    root.querySelectorAll('[data-img]').forEach(function(b){
      b.addEventListener('click',function(e){ e.preventDefault(); openImg(b.getAttribute('data-img')); });
    });
    var more=all.length>shown;
    var b=document.getElementById('memberPostsMore');
    if(b){b.hidden=!more;b.textContent=T.more;}
    var e=document.getElementById('memberPostsEnd');
    if(e) e.hidden=more||!all.length;
    if(focus){
      var f=document.getElementById('post-'+focus);
      if(f) f.scrollIntoView({block:'center'});
    }
  }
  if(!uid){
    sb.auth.getSession().then(function(r){
      var s=r.data.session;
      if(s&&s.user){ location.replace(location.pathname+'?u='+encodeURIComponent(s.user.id)); return; }
      root.innerHTML='<div class="cm-box"><p class="cm-note">'+T.needLogin+'</p></div>';
    });
    return;
  }
  sb.from('member_names').select('id,username').eq('id',uid).then(function(r){
    var nm=(r.data&&r.data[0])?r.data[0].username:(isEn?'Member':'عضوة');
    names[uid]=nm;
    if(head) head.textContent=(isEn?nm+"'s posts":'بوستات '+nm);
    document.title=(isEn?nm+"'s posts":'بوستات '+nm)+' | '+(isEn?'She Is Energy':'هي طاقة');
  });
  sb.from('posts').select('id,user_id,body,created_at,deleted,images').eq('user_id',uid).order('created_at',{ascending:false}).limit(200).then(function(r){
    if(r.error){root.innerHTML='<div class="cm-box"><p class="cm-note">'+T.loadFail+'</p></div>';return;}
    all=r.data||[];
    if(!all.length){render();return;}
    var ids=all.map(function(p){return p.id;});
    Promise.all([
      sb.from('post_likes').select('post_id,user_id').in('post_id',ids),
      sb.from('post_comments').select('id,post_id,user_id,body,created_at,deleted').in('post_id',ids).order('created_at',{ascending:true})
    ]).then(function(rs){
      likes=rs[0].data||[];comments=rs[1].data||[];
      var cids=comments.map(function(c){return c.user_id;}).filter(function(i){return i&&!names[i];});
      var p=Promise.resolve();
      if(cids.length) p=sb.from('member_names').select('id,username').in('id',cids).then(function(r2){(r2.data||[]).forEach(function(x){names[x.id]=x.username;});});
      p.then(render);
    });
  });
  var btn=document.getElementById('memberPostsMore');
  if(btn) btn.addEventListener('click',function(){shown+=10;render();});
})();
