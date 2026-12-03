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
        html+='<div class="admin-wrap"><table class="admin-table"><thead><tr><th>'+(isEn?'Username':'اسم المستخدم')+'</th><th>'+(isEn?'Email':'الإيميل')+'</th><th>'+(isEn?'Joined':'اتسجل')+'</th><th>'+(isEn?'Courses':'الكورسات')+'</th></tr></thead><tbody>';
        profiles.forEach(function(p){
          var courses=(byUser[p.id]||[]).join(', ')||(isEn?'No courses yet':'لسه مفيش كورسات');
          var d=new Date(p.created_at).toLocaleDateString(isEn?'en-GB':'ar-EG',{year:'numeric',month:'short',day:'numeric'});
          html+='<tr><td class="u"></td><td class="e" dir="ltr"></td><td>'+d+'</td><td>'+courses+'</td></tr>';
        });
        html+='</tbody></table></div>';
        root.innerHTML=html;
        var rows=root.querySelectorAll('tbody tr');
        profiles.forEach(function(p,i){rows[i].querySelector('.u').textContent=p.username;rows[i].querySelector('.e').textContent=p.email;});
      });
    });
  }
})();
