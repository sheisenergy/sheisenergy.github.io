// هي طاقة — community: posts feed (like/comment/share) + general chat.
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
    today:'Today',older:'Earlier days',noPostsProfile:'No posts yet.',
    delLogout:'Log out of your account?'
  }:{
    posts:'البوستات',chat:'الشات العام',composerPh:'شاركي حاجة مع الكوميونيتي...',post:'انشر',
    share:'شير',send:'ابعت',chatPh:'اكتبي رسالة...',
    noPosts:'لسه مفيش بوستات. ابدئي إنتي.',noChat:'لسه مفيش رسائل النهاردة. قولي أهلاً.',
    join:'سجلي دخولك أو اعملي حساب عشان تنشري وتعملي لايك وتعلقي وتشاركي في الشات.',
    joinBtn:'تسجيل الدخول / حساب جديد',confirm:'أكدي إيميلك الأول علشان تدخلي الكوميونيتي.',
    copied:'اتنسخ اللينك',empty:'اكتبي حاجة الأول.',del:'حذف',addComment:'اكتبي تعليق...',
    needAcc:'محتاجة حساب عشان تعملي ده.',removed:'اتمسحت',
    delPostQ:'تمسحي البوست ده؟',delCommentQ:'تمسحي التعليق ده؟',delMsgQ:'تمسحي الرسالة دي؟',
    today:'النهاردة',older:'الأيام السابقة',noPostsProfile:'لسه مفيش بوستات.',
    delLogout:'تسجيل خروج من حسابك؟'
  };
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function when(iso){
    var d=new Date(iso),diff=(Date.now()-d.getTime())/60000;
    if(diff<1) return isEn?'just now':'دلوقتي';
    if(diff<60) return Math.round(diff)+(isEn?'m ago':' د');
    if(diff<1440) return Math.round(diff/60)+(isEn?'h ago':' س');
    return d.toLocaleDateString(isEn?'en-GB':'ar-EG',{day:'numeric',month:'short'});
  }
  function dayKey(iso){var d=new Date(iso);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
  function dayLabel(key){
    var t=dayKey(new Date().toISOString());
    if(key===t) return T.today;
    var p=key.split('-');
    return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(isEn?'en-GB':'ar-EG',{day:'numeric',month:'short'});
  }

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
  var me=null,names={},member=false,chatDay=null;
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
    app.innerHTML=
      '<div class="cm-tabs">'+
        '<button type="button" class="cm-tab is-on" data-tab="posts">'+T.posts+'</button>'+
        '<button type="button" class="cm-tab" data-tab="chat">'+T.chat+'</button>'+
      '</div>'+
      '<div id="cmPosts" class="cm-pane">'+
        (member?'<div class="cm-box">'+
          '<textarea id="cmBody" class="cm-input" rows="3" maxlength="2000" placeholder="'+T.composerPh+'"></textarea>'+
          '<div class="cm-row"><button type="button" class="btn btn-solid cm-btn" id="cmPost">'+T.post+'</button><span class="cm-note" id="cmErr"></span></div>'+
        '</div>':loginPrompt())+
        '<div id="cmFeed"></div>'+
      '</div>'+
      '<div id="cmChat" class="cm-pane" hidden>'+
        '<div class="cm-box cm-chat">'+
          '<div class="cm-daybar"><label class="cm-note" for="cmDaySel">'+T.older+'</label><select id="cmDaySel" class="cm-input cm-daysel"></select></div>'+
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
    if(member){
      document.getElementById('cmPost').addEventListener('click',createPost);
      document.getElementById('cmSend').addEventListener('click',sendChat);
      document.getElementById('cmChatBody').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sendChat();}});
    }
    document.getElementById('cmDaySel').addEventListener('change',function(){
      chatDay=this.value; renderChat();
    });
    loadFeed();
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

  function createPost(){
    if(!member) return;
    var ta=document.getElementById('cmBody'), err=document.getElementById('cmErr');
    var body=(ta.value||'').trim();
    if(!body){err.textContent=T.empty;return;}
    document.getElementById('cmPost').disabled=true;
    sb.from('posts').insert({user_id:me.id,body:body}).then(function(r){
      document.getElementById('cmPost').disabled=false;
      if(r.error){err.textContent=isEn?'Could not post, try again.':'مقدرناش ننشر، جربي تاني.';return;}
      ta.value='';err.textContent='';loadFeed();
    });
  }

  function loadFeed(){
    var feed=document.getElementById('cmFeed');
    if(!feed) return;
    sb.from('posts').select('id,user_id,body,created_at,deleted').order('created_at',{ascending:false}).limit(50).then(function(r){
      if(r.error){feed.innerHTML='<div class="cm-box"><p class="cm-note">'+(isEn?'Could not load posts.':'مقدرناش نجيب البوستات.')+'</p></div>';return;}
      var posts=r.data||[];
      if(!posts.length){feed.innerHTML='<div class="cm-box"><p class="cm-note">'+T.noPosts+'</p></div>';return;}
      var pids=posts.map(function(p){return p.id;});
      Promise.all([
        sb.from('post_likes').select('post_id,user_id').in('post_id',pids),
        sb.from('post_comments').select('id,post_id,user_id,body,created_at,deleted').in('post_id',pids).order('created_at',{ascending:true})
      ]).then(function(rs){
        var likes=rs[0].data||[],comments=rs[1].data||[];
        var ids=posts.map(function(p){return p.user_id;}).concat(comments.map(function(c){return c.user_id;}));
        loadNames(ids).then(function(){
          var html='';
          posts.forEach(function(p){
            var pl=likes.filter(function(l){return l.post_id===p.id;});
            var mine=member&&pl.some(function(l){return l.user_id===me.id;});
            var pc=comments.filter(function(c){return c.post_id===p.id;});
            var canDel=member&&(p.user_id===me.id||isAdmin());
            var head='<div class="cm-head"><span class="cm-who">'+esc(names[p.user_id]||(isEn?'Member':'عضوة'))+'</span><span class="cm-time">'+when(p.created_at)+'</span>'+
              (canDel&&!p.deleted?'<button type="button" class="cm-del" data-del="'+p.id+'">'+T.del+'</button>':'')+'</div>';
            if(p.deleted){
              html+='<article class="cm-box cm-post is-gone" data-id="'+p.id+'">'+head+
                '<p class="cm-text cm-gone">'+T.removed+'</p></article>';
              return;
            }
            html+='<article class="cm-box cm-post" data-id="'+p.id+'">'+head+
              '<p class="cm-text">'+esc(p.body).replace(/\n/g,'<br>')+'</p>'+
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
          });
          feed.innerHTML=html;
          bindFeed();
        });
      });
    });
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
        q.then(function(r){if(!r.error) loadFeed();});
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
        sb.from('post_comments').insert({post_id:id,user_id:me.id,body:body}).then(function(r){if(!r.error) loadFeed();});
      });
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
        ask(T.delPostQ,function(){sb.from('posts').update({deleted:true}).eq('id',pid).then(function(){loadFeed();});});
      });
    });
    feed.querySelectorAll('[data-cdel]').forEach(function(b){
      b.addEventListener('click',function(){
        var cid=b.getAttribute('data-cdel');
        ask(T.delCommentQ,function(){sb.from('post_comments').update({deleted:true}).eq('id',cid).then(function(){loadFeed();});});
      });
    });
  }

  var chatRows=[];
  function loadChat(force){
    var list=document.getElementById('cmChatList');
    if(!list) return;
    sb.from('chat_messages').select('id,user_id,body,created_at,deleted').order('created_at',{ascending:false}).limit(200).then(function(r){
      if(r.error) return;
      var rows=r.data||[];
      if(!force&&rows.length===chatRows.length&&rows.length&&rows[0].id===chatRows[0].id) return;
      chatRows=rows;
      var days=[],seen={};
      rows.forEach(function(m){var k=dayKey(m.created_at); if(!seen[k]){seen[k]=1;days.push(k);}});
      var today=dayKey(new Date().toISOString());
      if(!days.length) days=[today];
      if(!chatDay||days.indexOf(chatDay)===-1) chatDay=days[0];
      var sel=document.getElementById('cmDaySel');
      if(sel) sel.innerHTML=days.map(function(k){return '<option value="'+k+'"'+(k===chatDay?' selected':'')+'>'+dayLabel(k)+'</option>';}).join('');
      renderChat();
    });
  }
  function renderChat(){
    var list=document.getElementById('cmChatList');
    if(!list) return;
    var msgs=chatRows.filter(function(m){return dayKey(m.created_at)===chatDay;}).slice().reverse();
    if(!msgs.length){list.innerHTML='<p class="cm-note">'+T.noChat+'</p>';return;}
    loadNames(msgs.map(function(m){return m.user_id;})).then(function(){
      list.innerHTML=msgs.map(function(m){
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
    sb.from('chat_messages').insert({user_id:me.id,body:body}).then(function(){chatDay=null;loadChat(true);});
  }

  function mountProfilePosts(){
    var el=document.getElementById('profilePosts');
    if(!el) return;
    var uid=new URLSearchParams(location.search).get('u');
    var go=function(id){
      sb.from('posts').select('id,user_id,body,created_at,deleted').eq('user_id',id).order('created_at',{ascending:false}).limit(30).then(function(r2){
        var posts=r2.data||[];
        var head='<h2 class="cm-sec">'+(isEn?'Posts':'البوستات')+'</h2>';
        if(!posts.length){el.innerHTML=head+'<p class="cm-note">'+T.noPostsProfile+'</p>';return;}
        el.innerHTML=head+posts.map(function(p){
          return '<div class="cm-box cm-post'+(p.deleted?' is-gone':'')+'"><div class="cm-head"><span class="cm-time">'+when(p.created_at)+'</span></div>'+
            '<p class="cm-text'+(p.deleted?' cm-gone':'')+'">'+(p.deleted?T.removed:esc(p.body).replace(/\n/g,'<br>'))+'</p></div>';
        }).join('');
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
