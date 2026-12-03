// هي طاقة — reset password + admin dashboard
(function(){
  var sb=window.sbClient;if(!sb)return;
  var isEn=window.sbIsEn;

  // ---------- reset password ----------
  var resetForm=document.getElementById('resetForm');
  if(resetForm){
    var err=document.getElementById('authErr'),ok=document.getElementById('authOk'),
        note=document.getElementById('resetNote'),btn=resetForm.querySelector('button[type=submit]');
    function ready(){note.style.display='none';resetForm.style.display='block';}
    function bad(){note.textContent=isEn?'This link is invalid or expired. Request a new one from the forgot-password page.':'اللينك ده مش شغال أو خلصت مُدته. اطلبي لينك جديد من صفحة نسيت كلمة السر.';}
    sb.auth.onAuthStateChange(function(ev){if(ev==='PASSWORD_RECOVERY')ready();});
    sb.auth.getSession().then(function(r){if(r.data.session)ready();});
    setTimeout(function(){if(resetForm.style.display!=='block')bad();},6000);
    resetForm.addEventListener('submit',function(e){
      e.preventDefault();err.style.display='none';btn.disabled=true;
      var p1=document.getElementById('password').value,p2=document.getElementById('password2').value;
      function fail(m){err.textContent=m;err.style.display='block';btn.disabled=false;}
      if(!(p1.length>=8&&/[A-Za-z]/.test(p1)&&/[0-9]/.test(p1)))return fail(isEn?'Password must be at least 8 characters with a letter and a number.':'كلمة السر لازم تكون 8 حروف على الأقل وفيها حرف ورقم على الأقل.');
      if(p1!==p2)return fail(isEn?"Passwords don't match.":'كلمتا السر مش متطابقين.');
      sb.auth.updateUser({password:p1}).then(function(r){
        if(r.error)return fail(isEn?'Something went wrong. Try again.':'حصلت مشكلة. جربي تاني.');
        ok.textContent=isEn?'Password changed! Taking you to the platform...':'اتغيرت كلمة السر! بحولك للمنصة...';
        ok.style.display='block';
        setTimeout(function(){location.href='platform.html';},1500);
      });
    });
  }

  // ---------- email confirmed: sign out so the member logs in manually ----------
  var croot=document.getElementById('confirmedRoot');
  if(croot){
    sb.auth.signOut().then(function(){
      croot.innerHTML='<h3 style="margin-top:0"></h3><p style="font-weight:500"></p><a class="btn btn-solid" href="login.html"></a>';
      croot.querySelector('h3').textContent=isEn?'Your email is confirmed ✓':'اتأكد إيميلك ✓';
      croot.querySelector('p').textContent=isEn?'Now log in with the email/username and password you signed up with.':'دلوقتي سجلي دخولك بالإيميل/اليوزرنيم والباسورد اللي اتسجلتي بيهم.';
      croot.querySelector('.btn').textContent=isEn?'Log in':'تسجيل الدخول';
    });
  }

  // ---------- profile page ----------
  var proot=document.getElementById('profileRoot');
  if(proot){
    sb.auth.getSession().then(function(r){
      var s=r.data.session;
      if(!s){
        proot.innerHTML='<div class="cta-box rv vis"><h3></h3><a class="btn btn-solid" href="login.html"></a></div>';
        proot.querySelector('h3').textContent=isEn?'Log in to see your profile.':'سجلي دخولك الأول علشان تشوفي بروفايلك.';
        proot.querySelector('.btn').textContent=isEn?'Log in':'تسجيل الدخول';
        return;
      }
      var myId=s.user.id;
      var isAdmin=window.sbAdmin.indexOf(s.user.email)!==-1;
      var viewId=new URLSearchParams(location.search).get('u');
      var uid=(viewId&&isAdmin&&viewId!==myId)?viewId:myId;
      var own=uid===myId;
      sb.from('profiles').select('username,email,created_at,avatar_url').eq('id',uid).single().then(function(pr){
        if(pr.error||!pr.data){proot.innerHTML='<p class="lead">'+(isEn?'Could not load the profile.':'مش قادرين نحمّل البروفايل.')+'</p>';return;}
        var p=pr.data;
        var d=new Date(p.created_at).toLocaleDateString(isEn?'en-GB':'ar-EG',{year:'numeric',month:'long',day:'numeric'});
        proot.innerHTML=
          '<div class="profile-top">'+
            '<div class="profile-avatar-wrap"><div class="profile-avatar" id="pAvatar"></div></div>'+
            '<div class="profile-id"><h3 class="profile-name" id="pName"></h3><div class="profile-joined" id="pJoined"></div></div>'+
          '</div>'+
          (own?'<div class="profile-upload"><label class="btn btn-outline" for="avatarFile"></label><input type="file" id="avatarFile" accept="image/*" hidden><div class="auth-hint" id="avatarStat"></div></div>':'')+
          '<div class="profile-sec"><h4>'+(isEn?'My certificates':'شهاداتي')+'</h4><span class="soon-chip">'+(isEn?'Coming soon':'قريبًا')+'</span></div>'+
          '<div class="profile-sec"><h4>'+(isEn?'My courses':'كورساتي')+'</h4><span class="soon-chip">'+(isEn?'Coming soon':'قريبًا')+'</span></div>'+
          (own?'<div class="profile-logout"><button class="btn btn-outline" id="pLogout" type="button"></button></div>':'');
        proot.querySelector('#pName').textContent=p.username;
        proot.querySelector('#pJoined').textContent=(isEn?'Member since ':'عضوة من ')+d;
        if(!own){
          var hero=document.querySelector('.page-hero');
          if(hero){
            var h1=hero.querySelector('h1'),el=hero.querySelector('.en-label');
            if(h1)h1.textContent=isEn?p.username+"'s profile":'بروفايل '+p.username;
            if(el)el.textContent=isEn?'MEMBER PROFILE':'MEMBER PROFILE';
          }
          document.title=(isEn?p.username+"'s profile":'بروفايل '+p.username)+' | '+(isEn?'She Is Energy':'هي طاقة');
        }
        if(own){
          proot.querySelector('.profile-upload label').textContent=isEn?'Change profile picture':'غيّري صورة البروفايل';
          var lo=proot.querySelector('#pLogout');
          lo.textContent=isEn?'Log out':'خروج';
          lo.addEventListener('click',function(){sb.auth.signOut().then(function(){location.href='index.html';});});
        }
        function paintAvatar(url){
          var av=proot.querySelector('#pAvatar');
          if(url&&/^https:\/\//i.test(url)){av.innerHTML='';av.style.backgroundImage='url("'+url+'")';av.classList.add('has-img');av.textContent='';}
          else{av.style.backgroundImage='none';av.classList.remove('has-img');av.textContent=(p.username||'?').charAt(0).toUpperCase();}
        }
        paintAvatar(p.avatar_url);
        if(!own)return;
        var fin=proot.querySelector('#avatarFile'),stat=proot.querySelector('#avatarStat');
        fin.addEventListener('change',function(){
          var f=fin.files&&fin.files[0];if(!f)return;
          if(f.size>2*1024*1024){stat.textContent=isEn?'Max 2MB, pick a smaller image.':'حد أقصى 2 ميجا، اختاري صورة أصغر.';return;}
          stat.textContent=isEn?'Uploading...':'بيترفع...';
          var ext=(f.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg';
          var path=uid+'/avatar.'+ext;
          sb.storage.from('avatars').upload(path,f,{upsert:true,contentType:f.type||undefined}).then(function(up){
            if(up.error){stat.textContent=isEn?'Upload failed, try again.':'الرفع فشل، جربي تاني.';return;}
            var url=sb.storage.from('avatars').getPublicUrl(path).data.publicUrl+'?v='+Date.now();
            sb.from('profiles').update({avatar_url:url}).eq('id',uid).then(function(u2){
              if(u2.error){stat.textContent=isEn?'Upload failed, try again.':'الرفع فشل، جربي تاني.';return;}
              paintAvatar(url);
              stat.textContent=isEn?'Done ✓':'تمام ✓';
            });
          });
        });
      });
    });
  }

  // ---------- admin dashboard ----------
  var root=document.getElementById('adminRoot');
  if(root){
    sb.auth.getSession().then(function(r){
      var s=r.data.session;
      if(!s){
        root.innerHTML='<div class="cta-box rv vis"><h3></h3><a class="btn btn-solid" href="login.html"></a></div>';
        root.querySelector('h3').textContent=isEn?'Log in with the admin account first.':'سجلي دخولك بحساب الأدمن الأول.';
        root.querySelector('.btn').textContent=isEn?'Log in':'تسجيل الدخول';
        return;
      }
      if(window.sbAdmin.indexOf(s.user.email)===-1){
        root.innerHTML='<div class="cta-box rv vis"><h3></h3></div>';
        root.querySelector('h3').textContent=isEn?'This page is for admins only.':'الصفحة دي للأدمن بس.';
        return;
      }
      root.innerHTML='<p class="lead" style="margin-top:0">'+(isEn?'Loading members...':'بتحميل الأعضاء...')+'</p>';
      Promise.all([
        sb.from('profiles').select('id,username,email,created_at').order('created_at',{ascending:false}),
        sb.from('enrollments').select('user_id,course_slug')
      ]).then(function(rs){
        if(rs[0].error){root.innerHTML='<p class="lead">Error loading members.</p>';return;}
        var profiles=rs[0].data||[],enr=rs[1].data||[],byUser={};
        enr.forEach(function(e){(byUser[e.user_id]=byUser[e.user_id]||[]).push(e.course_slug);});
        var html='<div class="admin-count">'+(isEn?'Members: ':'عدد الأعضاء: ')+profiles.length+'</div>';
        html+='<p class="admin-hint">'+(isEn?'Tap any member to open their profile.':'دوسي على أي عضوة علشان تفتحي بروفايلها.')+'</p>';
        html+='<div class="admin-wrap"><table class="admin-table"><thead><tr><th>'+(isEn?'Username':'اسم المستخدم')+'</th><th>'+(isEn?'Email':'الإيميل')+'</th><th>'+(isEn?'Joined':'اتسجل')+'</th><th>'+(isEn?'Courses':'الكورسات')+'</th><th></th></tr></thead><tbody>';
        profiles.forEach(function(p){
          var courses=(byUser[p.id]||[]).join(', ')||(isEn?'No courses yet':'لسه مفيش كورسات');
          var d=new Date(p.created_at).toLocaleDateString(isEn?'en-GB':'ar-EG',{year:'numeric',month:'short',day:'numeric'});
          html+='<tr data-uid="'+p.id+'"><td class="u"></td><td class="e" dir="ltr"></td><td>'+d+'</td><td class="c"></td><td class="del"><button type="button" class="admin-del">'+(isEn?'Delete':'حذف')+'</button></td></tr>';
        });
        html+='</tbody></table></div>';
        html+='<div class="modal-overlay" id="delModal" hidden><div class="modal-card"><h3></h3><p class="modal-msg"></p><p class="modal-err"></p><div class="modal-btns"><button type="button" class="btn btn-danger" id="delYes"></button><button type="button" class="btn btn-outline" id="delNo"></button></div></div></div>';
        root.innerHTML=html;
        var rows=root.querySelectorAll('tbody tr');
        var countEl=root.querySelector('.admin-count');
        var modal=root.querySelector('#delModal'),mH=modal.querySelector('h3'),mM=modal.querySelector('.modal-msg'),mE=modal.querySelector('.modal-err'),yes=modal.querySelector('#delYes'),no=modal.querySelector('#delNo');
        var pending=null;
        function closeModal(){modal.hidden=true;pending=null;mE.textContent='';yes.disabled=false;}
        no.addEventListener('click',closeModal);
        modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
        yes.addEventListener('click',function(){
          if(!pending)return;
          yes.disabled=true;mE.textContent='';
          var row=pending.row,name=pending.name;
          sb.rpc('admin_delete_user',{p_user_id:pending.id}).then(function(r){
            if(r.error){mE.textContent=isEn?'Delete failed, try again.':'المسح فشل، جربي تاني.';yes.disabled=false;return;}
            row.remove();
            profiles=profiles.filter(function(x){return x.id!==pending.id;});
            countEl.textContent=(isEn?'Members: ':'عدد الأعضاء: ')+profiles.length;
            closeModal();
          });
        });
        profiles.forEach(function(p,i){
          rows[i].querySelector('.u').textContent=p.username;rows[i].querySelector('.e').textContent=p.email;
          rows[i].querySelector('.c').textContent=(byUser[p.id]||[]).join(', ')||(isEn?'No courses yet':'لسه مفيش كورسات');
          rows[i].addEventListener('click',function(){location.href='profile.html?u='+p.id;});
          var delBtn=rows[i].querySelector('.admin-del');
          delBtn.addEventListener('click',function(e){
            e.stopPropagation();
            pending={id:p.id,name:p.username,row:rows[i]};
            mH.textContent=isEn?'Delete member permanently?':'تمسحي العضوة نهائيًا؟';
            mM.textContent=isEn?('This permanently deletes '+p.username+'\'s account, profile and data. No undo.'):('ده هيشيل حساب "'+p.username+'" وبروفايلها وبياناتها نهائيًا، ومفيش تراجع.');
            yes.textContent=isEn?'Yes, delete permanently':'أيوه، امسحي نهائيًا';
            no.textContent=isEn?'Cancel':'إلغاء';
            modal.hidden=false;
          });
        });
      });
    });
  }
})();
