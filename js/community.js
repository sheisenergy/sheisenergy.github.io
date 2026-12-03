// هي طاقة — community: posts feed (like/comment/share) + daily general chat.
// Reading is public; writing needs a confirmed member account.
// Deletes are soft: the row stays and shows "اتمسحت".
(function(){
  var sb=window.sbClient;
  if(!sb) return;
  var isEn=location.pathname.indexOf('/en/')!==-1;
  var T=isEn?{
    posts:'Posts',chat:'General chat',composerPh:'Share something with the community...',post:'Post',
    share:'Share',send:'Send',chatPh:'Write a message...',
    noPosts:'No posts yet. Be the first.',noChat:'No messages yet today. Say hi.',
    join:'Log in or sign up to post, like, comment and chat.',
    joinBtn:'Log in / Sign up',confirm:'Confirm your email to join the community.',
    copied:'Link copied',empty:'Write something first.',del:'Delete',addComment:'Add a comment...',
    needAcc:'You need an account to do that.',removed:'Deleted',
    delPostQ:'Delete this post?',delCommentQ:'Delete this comment?',delMsgQ:'Delete this message?',
    newest:'Newest',top:'Most engagement',search:'Search posts...',more:'Show more',
    pinned:'Pinned',pin:'Pin',unpin:'Unpin',updated:'Updated 6:00 AM',noResults:'No posts match your search.',
    noPostsProfile:'No posts yet.',seeAll:'See all posts',loadMore:'Show more',
    delLogout:'Log out of your account?',endOfFeed:'That is everything for now.',
    addPhoto:'Add photos',photoMax:'Up to 4 photos.',uploading:'Uploading...',photoFail:'Could not upload the photo.'
  }:{
    posts:'البوستات',chat:'الشات العام',composerPh:'شاركي حاجة مع الكوميونيتي...',post:'انشر',
    share:'شير',send:'ابعت',chatPh:'اكتبي رسالة...',
    noPosts:'لسه مفيش بوستات. ابدئي إنتي.',noChat:'لسه مفيش رسائل النهاردة. قولي أهلاً.',
    join:'سجلي دخولك أو اعملي حساب عشان تنشري وتعملي لايك وتعلقي وتشاركي في الشات.',
    joinBtn:'تسجيل الدخول / حساب جديد',confirm:'أكدي إيميلك الأول علشان تدخلي الكوميونيتي.',
    copied:'اتنسخ اللينك',empty:'اكتبي حاجة الأول.',del:'حذف',addComment:'اكتبي تعليق...',
    needAcc:'محتاجة حساب عشان تعملي ده.',removed:'اتمسحت',
    delPostQ:'تمسحي البوست ده؟',delCommentQ:'تمسحي التعليق ده؟',delMsgQ:'تمسحي الرسالة دي؟',
    newest:'الأحدث',top:'الأكثر تفاعل',search:'ابحثي في البوستات...',more:'شوف المزيد',
    pinned:'مثبت',pin:'تثبيت',unpin:'إلغاء التثبيت',updated:'تم التحديث ٦:٠٠ ص',noResults:'مفيش بوستات مطابقة لبحثك.',
    noPostsProfile:'لسه مفيش بوستات.',seeAll:'شوف كل البوستات',loadMore:'شوف المزيد',
    delLogout:'تسجيل خروج من حسابك؟',endOfFeed:'ده كل اللي موجود لحد دلوقتي.',
    addPhoto:'إضافة صور',photoMax:'لحد 4 صور.',uploading:'بيترفع...',photoFail:'مقدرناش نرفع الصورة.'
  };
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function when(iso){
    var d=new Date(iso),diff=(Date.now()-d.getTime())/60000;
    if(diff<1) return isEn?'just now':'دلوقتي';
    if(diff<60) return Math.round(diff)+(isEn?'m ago':' د');
    if(diff<1440) return Math.round(diff/60)+(isEn?'h ago':' س');
    return d.toLocaleDateString(isEn?'en-GB':'ar-EG',{day:'numeric',month:'short'});
  }
  // chat day runs 06:00 → 06:00 Africa/Cairo
  function cairoParts(){
    var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hour12:false});
    var o={}; f.formatToParts(new Date()).forEach(function(p){if(p.type!=='literal')o[p.type]=p.value;});
    return {y:+o.year,m:+o.month,d:+o.day,h:+o.hour%24};
  }
  function chatDayKey(){
    var p=cairoParts(),dt=new Date(Date.UTC(p.y,p.m-1,p.d));
    if(p.h<6) dt=new Date(dt.getTime()-86400000);
    return dt.toISOString().slice(0,10);
  }
  var singleId=new URLSearchParams(location.search).get('post');
  var me=null,names={},member=false;
  var rows=[],shown=5,sortMode='new',searchQ='',searchTimer=null,loading=false;

  function ask(msg,onYes){
    var ov=document.createElement('div');
    ov.className='cm-modal';
    ov.innerHTML='<div class="cm-modal-box"><p>'+esc(msg)+'</p><div class="cm-modal-row">'+
      '<button type="button" class="btn btn-solid cm-btn" data-yes>'+(isEn?'Yes, delete':'أيوه، امسح')+'</button>'+
      '<button type="button" class="btn btn-outline cm-btn" data-no>'+(isEn?'Cancel':'إلغاء')+'</button></div></div>';
    document.body.appendChild(ov);
    function close(){ if(ov.parentNode) ov.parentNode.removeChild(ov); }
    ov.querySelector('[data-no]').addEventListener('click',close);
    ov.addEventListener('click',function(e){if(e.target===ov) close();});
    ov.querySelector('[data-yes]').addEventListener('click',function(){close();onYes();});
  }
  function loginPrompt(){
    return '<div class="cm-box cm-join"><p class="cm-note">'+T.join+'</p>'+
      '<a class="btn btn-solid cm-btn" href="'+(isEn?'../login.html':'login.html')+'">'+T.joinBtn+'</a></div>';
  }
  function loadNames(ids){
    var miss=ids.filter(function(i){return i&&!names[i];});
    if(!miss.length) return Promise.resolve();
    return sb.from('member_names').select('id,username').in('id',miss).then(function(r){
      (r.data||[]).forEach(function(p){names[p.id]=p.username;});
    });
  }
  function isAdmin(){return me&&window.sbAdmin&&window.sbAdmin.indexOf(me.email)>-1;}

  function renderApp(app){
    if(singleId){
      // a shared link opens one post: the "posts & chat" heading does not apply
      var hd=document.querySelector('#community .rv');
      if(hd) hd.style.display='none';
      app.innerHTML=
        '<div class="cm-singlebar"><a class="cm-back" href="community.html">'+(isEn?'&larr; Back to the community':'&rarr; رجوع للكوميونيتي')+'</a></div>'+
        '<div id="cmFeed"></div>';
      loadFeed(true);
      return;
    }
    app.innerHTML=
      '<div class="cm-tabs">'+
        '<button type="button" class="cm-tab is-on" data-tab="posts">'+T.posts+'</button>'+
        '<button type="button" class="cm-tab" data-tab="chat">'+T.chat+'</button>'+
      '</div>'+
      '<div id="cmPosts" class="cm-pane">'+
        (member?'<div class="cm-box">'+
          '<textarea id="cmBody" class="cm-input" rows="3" maxlength="2000" placeholder="'+T.composerPh+'"></textarea>'+
          '<div id="cmPrev" class="cm-prev" hidden></div>'+
          '<div class="cm-row"><label class="btn btn-outline cm-btn cm-photobtn" for="cmFiles">'+T.addPhoto+'</label>'+
          '<input id="cmFiles" class="cm-file" type="file" accept="image/*" multiple>'+
          '<button type="button" class="btn btn-solid cm-btn" id="cmPost">'+T.post+'</button><span class="cm-note" id="cmErr"></span></div>'+
        '</div>':loginPrompt())+
        '<div class="cm-toolbar">'+
          '<div class="cm-filters"><button type="button" class="cm-chip is-on" data-sort="new">'+T.newest+'</button>'+
          '<button type="button" class="cm-chip" data-sort="top">'+T.top+'</button></div>'+
          '<input id="cmSearch" class="cm-input cm-search" type="search" placeholder="'+T.search+'">'+
        '</div>'+
        '<div id="cmFeed"></div>'+
        '<div class="cm-morewrap"><button type="button" class="btn btn-outline cm-btn" id="cmMore" hidden>'+T.more+'</button><span class="cm-note" id="cmEnd" hidden>'+T.endOfFeed+'</span></div>'+
      '</div>'+
      '<div id="cmChat" class="cm-pane" hidden>'+
        '<div class="cm-box cm-chat">'+
          '<div class="cm-chat-head"><span class="cm-updated">'+T.updated+'</span></div>'+
          '<div id="cmChatList" class="cm-chat-list"></div>'+
          (member?'<div class="cm-row"><input id="cmChatBody" class="cm-input" maxlength="1000" placeholder="'+T.chatPh+'"><button type="button" class="btn btn-solid cm-btn" id="cmSend">'+T.send+'</button></div>':loginPrompt())+
        '</div>'+
      '</div>';
    var tabs=app.querySelectorAll('.cm-tab');
    Array.prototype.forEach.call(tabs,function(t){
      t.addEventListener('click',function(){
        Array.prototype.forEach.call(tabs,function(x){x.classList.remove('is-on');});
        t.classList.add('is-on');
        var chat=t.getAttribute('data-tab')==='chat';
        document.getElementById('cmPosts').hidden=chat;
        document.getElementById('cmChat').hidden=!chat;
        if(chat) loadChat(true);
      });
    });
    app.querySelectorAll('[data-sort]').forEach(function(b){
      b.addEventListener('click',function(){
        app.querySelectorAll('[data-sort]').forEach(function(x){x.classList.remove('is-on');});
        b.classList.add('is-on');
        sortMode=b.getAttribute('data-sort'); shown=5; renderFeed();
      });
    });
    document.getElementById('cmSearch').addEventListener('input',function(){
      var v=this.value.trim();
      clearTimeout(searchTimer);
      searchTimer=setTimeout(function(){ searchQ=v; shown=5; loadFeed(true); },350);
    });
    document.getElementById('cmMore').addEventListener('click',function(){ shown+=10; renderFeed(); });
    if(member){
      var fi=document.getElementById('cmFiles');
      if(fi) fi.addEventListener('change',function(){ pickFiles(fi.files); fi.value=''; });
      document.getElementById('cmPost').addEventListener('click',createPost);
      document.getElementById('cmSend').addEventListener('click',sendChat);
      document.getElementById('cmChatBody').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sendChat();}});
    }
    loadFeed(true);
    setInterval(function(){ var c=document.getElementById('cmChat'); if(c&&!c.hidden) loadChat(false); },5000);
  }

  function mountCommunity(){
    var app=document.getElementById('communityApp');
    if(!app) return;
    sb.auth.getSession().then(function(r){
      var s=r.data.session;
      if(!s){me=null;member=false;renderApp(app);return;}
      me=s.user;
      sb.from('profiles').select('confirmed').eq('id',me.id).single().then(function(pr){
        member=!(pr.data&&pr.data.confirmed===false);
        if(!member){
          app.innerHTML='<div class="cm-box"><p class="cm-note">'+T.confirm+'</p></div>';
          var host=document.createElement('div');
          app.appendChild(host);
          renderApp(host);
          return;
        }
        renderApp(app);
      });
    });
  }

  var picked=[];
  function pickFiles(list){
    if(!list||!list.length) return;
    var err=document.getElementById('cmErr');
    Array.prototype.forEach.call(list,function(f){
      if(picked.length>=4){ if(err) err.textContent=T.photoMax; return; }
      if(!/^image\//.test(f.type||'')) return;
      picked.push(f);
    });
    drawPicked();
  }
  function drawPicked(){
    var box=document.getElementById('cmPrev');
    if(!box) return;
    if(!picked.length){box.hidden=true;box.innerHTML='';return;}
    box.hidden=false;
    box.innerHTML=picked.map(function(f,i){
      return '<span class="cm-previtem"><img alt="" src="'+URL.createObjectURL(f)+'">'+
        '<button type="button" class="cm-prevx" data-rm="'+i+'" aria-label="remove">&times;</button></span>';
    }).join('');
    box.querySelectorAll('[data-rm]').forEach(function(b){
      b.addEventListener('click',function(){ picked.splice(+b.getAttribute('data-rm'),1); drawPicked(); });
    });
  }
  // resize in the browser: max 1600px long edge, JPEG
  function shrink(file){
    return new Promise(function(res){
      var img=new Image(),url=URL.createObjectURL(file);
      img.onload=function(){
        var w=img.width,h=img.height,max=1600;
        if(w>max||h>max){var s=max/Math.max(w,h);w=Math.round(w*s);h=Math.round(h*s);}
        var c=document.createElement('canvas');c.width=w;c.height=h;
        c.getContext('2d').drawImage(img,0,0,w,h);
        URL.revokeObjectURL(url);
        c.toBlob(function(b){res(b);},'image/jpeg',0.82);
      };
      img.onerror=function(){URL.revokeObjectURL(url);res(null);};
      img.src=url;
    });
  }
  function uploadPicked(){
    var list=picked.slice(0,4), out=[], chain=Promise.resolve();
    list.forEach(function(f,i){
      chain=chain.then(function(){
        return shrink(f).then(function(blob){
          if(!blob) return null;
          var path=me.id+'/'+Date.now()+'-'+i+'.jpg';
          return sb.storage.from('post-images').upload(path,blob,{contentType:'image/jpeg',cacheControl:'31536000'}).then(function(r){
            if(r.error) return null;
            out.push(sb.storage.from('post-images').getPublicUrl(path).data.publicUrl);
          });
        });
      });
    });
    return chain.then(function(){return out;});
  }
  function createPost(){
    if(!member) return;
    var ta=document.getElementById('cmBody'), err=document.getElementById('cmErr'), btn=document.getElementById('cmPost');
    var body=(ta.value||'').trim();
    if(!body&&!picked.length){err.textContent=T.empty;return;}
    btn.disabled=true;
    err.textContent=picked.length?T.uploading:'';
    var had=picked.length;
    uploadPicked().then(function(imgs){
      if(had&&!imgs.length){btn.disabled=false;err.textContent=T.photoFail;return;}
      sb.from('posts').insert({user_id:me.id,body:body,images:imgs}).then(function(r){
        btn.disabled=false;
        if(r.error){err.textContent=isEn?'Could not post, try again.':'مقدرناش ننشر، جربي تاني.';return;}
        ta.value='';err.textContent='';picked=[];drawPicked();shown=5;loadFeed(true);
      });
    });
  }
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

  // one post, opened from a shared link: community.html?post=<id>
  function loadSingle(){
    var feed=document.getElementById('cmFeed');
    if(!feed||loading) return;
    loading=true;
    feed.innerHTML='<div class="cm-box"><p class="cm-note">...</p></div>';
    var cols='id,user_id,body,created_at,deleted,pinned,images';
    sb.from('posts').select(cols).eq('id',singleId).maybeSingle().then(function(r){
      if(r.error){
        sb.from('posts').select('id,user_id,body,created_at,deleted,images').eq('id',singleId).maybeSingle().then(function(r2){go(r2.data);});
        return;
      }
      go(r.data);
    });
    function go(p){
      if(!p){
        loading=false;
        feed.innerHTML='<div class="cm-box"><p class="cm-note">'+(isEn?'This post is not available anymore.':'البوست ده مش موجود خلاص.')+'</p></div>';
        return;
      }
      Promise.all([
        sb.from('post_likes').select('post_id,user_id').eq('post_id',p.id),
        sb.from('post_comments').select('id,post_id,user_id,body,created_at,deleted').eq('post_id',p.id).order('created_at',{ascending:true})
      ]).then(function(rs){
        var likes=rs[0].data||[], comments=rs[1].data||[];
        loadNames([p.user_id].concat(comments.map(function(c){return c.user_id;}))).then(function(){
          p._likes=likes; p._comments=comments;
          p._score=likes.length+comments.filter(function(c){return !c.deleted;}).length;
          rows=[p];
          loading=false;
          feed.innerHTML=postHtml(p);
          var cl=feed.querySelector('.cm-comments');
          if(cl) cl.classList.add('is-open');
          bindFeed();
          var nm=names[p.user_id]||(isEn?'Post':'بوست');
          document.title=nm+(isEn?' — a post | She Is Energy':' — بوست | هي طاقة');
        });
      });
    }
  }

  function loadFeed(reset){
    if(singleId) return loadSingle();
    var feed=document.getElementById('cmFeed');
    if(!feed||loading) return;
    loading=true;
    if(reset&&!rows.length) feed.innerHTML='<div class="cm-box"><p class="cm-note">...</p></div>';
    var q=sb.from('posts').select('id,user_id,body,created_at,deleted,pinned,images');
    if(searchQ) q=q.ilike('body','%'+searchQ+'%');
    q.order('created_at',{ascending:false}).limit(200).then(function(r){
      if(r.error){
        // pinned column may be missing on an older schema: retry without it
        sb.from('posts').select('id,user_id,body,created_at,deleted,images').order('created_at',{ascending:false}).limit(200).then(function(r2){
          finish(r2.data||[]);
        });
        return;
      }
      finish(r.data||[]);
    });
    function finish(posts){
      rows=posts;
      if(!rows.length){loading=false;renderFeed();return;}
      var pids=rows.map(function(p){return p.id;});
      Promise.all([
        sb.from('post_likes').select('post_id,user_id').in('post_id',pids),
        sb.from('post_comments').select('id,post_id,user_id,body,created_at,deleted').in('post_id',pids).order('created_at',{ascending:true})
      ]).then(function(rs){
        var likes=rs[0].data||[],comments=rs[1].data||[];
        var ids=rows.map(function(p){return p.user_id;}).concat(comments.map(function(c){return c.user_id;}));
        loadNames(ids).then(function(){
          rows.forEach(function(p){
            p._likes=likes.filter(function(l){return l.post_id===p.id;});
            p._comments=comments.filter(function(c){return c.post_id===p.id;});
            p._score=p._likes.length+p._comments.filter(function(c){return !c.deleted;}).length;
          });
          loading=false;
          renderFeed();
        });
      });
    }
  }

  function postHtml(p){
    var pl=p._likes||[],pc=p._comments||[];
    var mine=member&&pl.some(function(l){return l.user_id===me.id;});
    var canDel=member&&(p.user_id===me.id||isAdmin());
    var head='<div class="cm-head"><span class="cm-who">'+esc(names[p.user_id]||(isEn?'Member':'عضوة'))+'</span><span class="cm-time">'+when(p.created_at)+'</span>'+
      (p.pinned?'<span class="cm-pin-tag">'+T.pinned+'</span>':'')+
      (canDel&&!p.deleted?'<button type="button" class="cm-del" data-del="'+p.id+'">'+T.del+'</button>':'')+
      (isAdmin()&&!p.deleted?'<button type="button" class="cm-del cm-pinbtn" data-pin="'+p.id+'" data-pinned="'+(p.pinned?'1':'0')+'">'+(p.pinned?T.unpin:T.pin)+'</button>':'')+
      '</div>';
    if(p.deleted){
      return '<article class="cm-box cm-post is-gone" data-id="'+p.id+'">'+head+'<p class="cm-text cm-gone">'+T.removed+'</p></article>';
    }
    return '<article class="cm-box cm-post" data-id="'+p.id+'">'+head+
      (p.body?'<p class="cm-text">'+esc(p.body).replace(/\n/g,'<br>')+'</p>':'')+
      mediaHtml(p)+
      '<div class="cm-actions">'+
        '<button type="button" class="cm-act'+(mine?' is-on':'')+'" data-like="'+p.id+'">'+(isEn?'Like':'لايك')+' <span class="cm-count">'+pl.length+'</span></button>'+
        '<button type="button" class="cm-act" data-cmt="'+p.id+'">'+(isEn?'Comment':'تعليق')+' <span class="cm-count">'+pc.filter(function(c){return !c.deleted;}).length+'</span></button>'+
        '<button type="button" class="cm-act" data-share="'+p.id+'">'+T.share+'</button>'+
      '</div>'+
      '<div class="cm-comments" data-cl="'+p.id+'">'+
        pc.map(function(c){
          var cCanDel=member&&(c.user_id===me.id||isAdmin());
          return '<div class="cm-c'+(c.deleted?' is-gone':'')+'"><span class="cm-who">'+esc(names[c.user_id]||(isEn?'Member':'عضوة'))+'</span> <span class="cm-time">'+when(c.created_at)+'</span>'+
            (cCanDel&&!c.deleted?'<button type="button" class="cm-del" data-cdel="'+c.id+'">'+T.del+'</button>':'')+
            '<p'+(c.deleted?' class="cm-gone"':'')+'>'+(c.deleted?T.removed:esc(c.body))+'</p></div>';
        }).join('')+
        (member?'<div class="cm-cform"><input class="cm-input cm-cinput" maxlength="1000" placeholder="'+T.addComment+'"><button type="button" class="cm-sendc" data-send="'+p.id+'">'+(isEn?'Send':'ابعت')+'</button></div>'
              :'<p class="cm-note cm-joinline">'+T.join+'</p>')+
      '</div>'+
    '</article>';
  }

  function renderFeed(){
    var feed=document.getElementById('cmFeed');
    if(!feed) return;
    if(!rows.length){
      feed.innerHTML='<div class="cm-box"><p class="cm-note">'+(searchQ?T.noResults:T.noPosts)+'</p></div>';
      document.getElementById('cmMore').hidden=true;
      document.getElementById('cmEnd').hidden=true;
      return;
    }
    var pinned=rows.filter(function(p){return p.pinned&&!p.deleted;});
    var rest=rows.filter(function(p){return !(p.pinned&&!p.deleted);});
    if(sortMode==='top') rest=rest.slice().sort(function(a,b){return (b._score||0)-(a._score||0);});
    var page=rest.slice(0,shown);
    feed.innerHTML=pinned.map(postHtml).join('')+page.map(postHtml).join('');
    var more=rest.length>shown;
    document.getElementById('cmMore').hidden=!more;
    document.getElementById('cmEnd').hidden=more||!rest.length;
    bindFeed();
  }

  function bindFeed(){
    var feed=document.getElementById('cmFeed');
    if(!feed) return;
    feed.querySelectorAll('[data-like]').forEach(function(b){
      b.addEventListener('click',function(){
        if(!member){alert(T.needAcc);return;}
        var id=b.getAttribute('data-like');
        var on=b.classList.contains('is-on');
        var q=on?sb.from('post_likes').delete().eq('post_id',id).eq('user_id',me.id)
                :sb.from('post_likes').insert({post_id:id,user_id:me.id});
        q.then(function(r){if(!r.error) loadFeed(true);});
      });
    });
    feed.querySelectorAll('[data-cmt]').forEach(function(b){
      b.addEventListener('click',function(){
        var box=feed.querySelector('[data-cl="'+b.getAttribute('data-cmt')+'"]');
        if(box) box.classList.toggle('is-open');
      });
    });
    feed.querySelectorAll('[data-send]').forEach(function(b){
      b.addEventListener('click',function(){
        if(!member){alert(T.needAcc);return;}
        var id=b.getAttribute('data-send');
        var inp=feed.querySelector('[data-cl="'+id+'"] .cm-cinput');
        var body=(inp.value||'').trim();
        if(!body) return;
        sb.from('post_comments').insert({post_id:id,user_id:me.id,body:body}).then(function(r){if(!r.error) loadFeed(true);});
      });
    });
    feed.querySelectorAll('[data-img]').forEach(function(b){
      b.addEventListener('click',function(e){ e.preventDefault(); openImg(b.getAttribute('data-img')); });
    });
    feed.querySelectorAll('[data-share]').forEach(function(b){
      b.addEventListener('click',function(){
        var url=location.origin+(isEn?'/en/':'/')+'community.html?post='+b.getAttribute('data-share');
        if(navigator.share){navigator.share({url:url}).catch(function(){});}
        else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){b.textContent=T.copied;setTimeout(function(){b.textContent=T.share;},1500);});}
      });
    });
    feed.querySelectorAll('[data-del]').forEach(function(b){
      b.addEventListener('click',function(){
        var pid=b.getAttribute('data-del');
        ask(T.delPostQ,function(){
          var p=null;
          rows.forEach(function(x){if(x.id===pid) p=x;});
          var imgs=(p&&p.images)||[];
          var paths=imgs.map(function(u){
            var k='/post-images/';
            var i=u.indexOf(k);
            return i>-1?decodeURIComponent(u.slice(i+k.length).split('?')[0]):null;
          }).filter(Boolean);
          var done=function(){ sb.from('posts').delete().eq('id',pid).then(function(){loadFeed(true);}); };
          if(paths.length){ sb.storage.from('post-images').remove(paths).then(done, done); } else done();
        });
      });
    });
    feed.querySelectorAll('[data-cdel]').forEach(function(b){
      b.addEventListener('click',function(){
        var cid=b.getAttribute('data-cdel');
        ask(T.delCommentQ,function(){sb.from('post_comments').delete().eq('id',cid).then(function(){loadFeed(true);});});
      });
    });
    feed.querySelectorAll('[data-pin]').forEach(function(b){
      b.addEventListener('click',function(){
        var pid=b.getAttribute('data-pin');
        var on=b.getAttribute('data-pinned')==='1';
        sb.from('posts').update({pinned:!on}).eq('id',pid).then(function(r){
          if(r.error){alert(isEn?'Could not pin.':'مقدرناش نثبت البوست.');return;}
          loadFeed(true);
        });
      });
    });
  }

  var chatRows=[];
  function loadChat(force){
    var list=document.getElementById('cmChatList');
    if(!list) return;
    sb.from('chat_messages').select('id,user_id,body,created_at,deleted,chat_day').eq('chat_day',chatDayKey()).order('created_at',{ascending:true}).limit(200).then(function(r){
      if(r.error) return;
      var rows2=r.data||[];
      if(!force&&rows2.length===chatRows.length&&rows2.length&&rows2[rows2.length-1].id===chatRows[chatRows.length-1].id) return;
      chatRows=rows2;
      renderChat();
    });
  }
  function renderChat(){
    var list=document.getElementById('cmChatList');
    if(!list) return;
    if(!chatRows.length){list.innerHTML='<p class="cm-note">'+T.noChat+'</p>';return;}
    loadNames(chatRows.map(function(m){return m.user_id;})).then(function(){
      list.innerHTML=chatRows.map(function(m){
        var mine=member&&m.user_id===me.id;
        var canDel=member&&(mine||isAdmin());
        return '<div class="cm-msg'+(mine?' is-me':'')+(m.deleted?' is-gone':'')+'">'+
          '<span class="cm-who">'+esc(mine?(isEn?'You':'إنتي'):(names[m.user_id]||(isEn?'Member':'عضوة')))+'</span>'+
          '<span class="cm-bub'+(m.deleted?' cm-gone':'')+'">'+(m.deleted?T.removed:esc(m.body))+'</span>'+
          '<span class="cm-time">'+when(m.created_at)+'</span>'+
          (canDel&&!m.deleted?'<button type="button" class="cm-del" data-cdel="'+m.id+'">'+T.del+'</button>':'')+'</div>';
      }).join('');
      list.querySelectorAll('[data-cdel]').forEach(function(b){
        b.addEventListener('click',function(){
          var mid=b.getAttribute('data-cdel');
          ask(T.delMsgQ,function(){sb.from('chat_messages').update({deleted:true}).eq('id',mid).then(function(){loadChat(true);});});
        });
      });
      list.scrollTop=list.scrollHeight;
    });
  }
  function sendChat(){
    if(!member) return;
    var inp=document.getElementById('cmChatBody');
    var body=(inp.value||'').trim();
    if(!body) return;
    inp.value='';
    sb.from('chat_messages').insert({user_id:me.id,body:body}).then(function(){loadChat(true);});
  }

  // profile: 3-per-row grid of the latest 6 posts + link to the full list
  function mountProfilePosts(){
    var el=document.getElementById('profilePosts');
    if(!el) return;
    var uid=new URLSearchParams(location.search).get('u');
    var go=function(id){
      sb.from('posts').select('id,user_id,body,created_at,deleted,images').eq('user_id',id).order('created_at',{ascending:false}).limit(6).then(function(r2){
        var posts=r2.data||[];
        var head='<h2 class="cm-sec">'+(isEn?'Posts':'البوستات')+'</h2>';
        if(!posts.length){el.innerHTML=head+'<p class="cm-note">'+T.noPostsProfile+'</p>';return;}
        var tiles=posts.map(function(p,i){
          var href=(isEn?'community.html':'community.html')+'?post='+encodeURIComponent(p.id);
          var first=(p.images&&p.images[0])||null;
          if(first) return '<a class="cm-tile has-img" href="'+href+'"><img src="'+esc(first)+'" alt="" loading="lazy"></a>';
          var txt=p.deleted?T.removed:(p.body||'');
          var words=txt.split(/\s+/).slice(0,6).join(' ');
          var hue=(i*67+p.id.charCodeAt(0)*13)%360;
          return '<a class="cm-tile" href="'+href+'" style="--tile-h:'+hue+'"><span>'+esc(words)+'</span></a>';
        }).join('');
        el.innerHTML=head+'<div class="cm-grid">'+tiles+'</div>'+
          '<div class="cm-morewrap"><a class="btn btn-outline cm-btn" href="'+(isEn?'../posts.html':'posts.html')+'?u='+encodeURIComponent(id)+'">'+T.seeAll+'</a></div>';
      });
    };
    if(uid){go(uid);return;}
    sb.auth.getSession().then(function(r){
      var s=r.data.session;
      if(!s){el.innerHTML='';return;}
      me=s.user; go(s.user.id);
    });
  }

  mountCommunity();
  mountProfilePosts();
})();
