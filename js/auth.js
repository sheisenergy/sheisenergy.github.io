// هي طاقة — auth (Supabase): nav account state, signup (username), login (username or email), forgot/reset, admin gate
(function(){
  var SUPABASE_URL='https://cpmdmotasgysalyhdjlq.supabase.co';
  var SUPABASE_KEY='sb_publishable_vhVjc8FcwDKF61emyVlcNg_XwkTmyWF';
  if(!window.supabase) return;
  // remember-me: session lives in localStorage when on, sessionStorage when off
  var REMEMBER_KEY='sb_remember';
  function rememberOn(){try{return localStorage.getItem(REMEMBER_KEY)!=='0';}catch(e){return true;}}
  var storageAdapter={
    getItem:function(k){return (rememberOn()?localStorage:sessionStorage).getItem(k);},
    setItem:function(k,v){(rememberOn()?localStorage:sessionStorage).setItem(k,v);},
    removeItem:function(k){try{localStorage.removeItem(k);sessionStorage.removeItem(k);}catch(e){}}
  };
  var sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{storage:storageAdapter,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  var ADMIN_EMAILS=['janafarag895@gmail.com','muhamadruhoma@gmail.com','sietest6@mailinator.com'];
  var isEn=location.pathname.indexOf('/en/')!==-1;
  var T=isEn?{
    login:'Log in',logout:'Log out',dashboard:'Dashboard',
    ctaOutH:'Create your account',ctaOutP:'A free account keeps your place: certificates, progress, and community access when the platform launches.',
    ctaInH:'Welcome, ',ctaInP:'Your account is ready for launch day.',
    wrong:'Wrong email/username or password.',exists:'This email already has an account. Try logging in.',
    weak:'Password must be at least 8 characters with a letter and a number.',
    mismatch:"Passwords don't match.",taken:'That username is taken, try another.',
    baduser:'English letters, numbers and _ only, 3-20 characters.',
    nouser:'No account with that username.',generic:'Something went wrong. Try again.',bademail:'That email address won\'t work, try another one.',ratelimit:'Too many emails sent, wait a little and try again.',
    unconfirmed:'Confirm your email first: open the link we sent you, then log in.',
    checkEmail:'Your account is created! Check your inbox (and spam) and tap the confirmation link, then come log in.'
  }:{
    login:'تسجيل الدخول',logout:'خروج',dashboard:'لوحة التحكم',
    ctaOutH:'اعملي حسابك',ctaOutP:'حساب مجاني يحفظ مكانك: الشهادات والتقدم والكوميونيتي أول ما المنصة تنزل.',
    ctaInH:'أهلاً بيكي، ',ctaInP:'حسابك جاهز لما المنصة تنزل.',
    wrong:'الإيميل/اليوزرنيم أو كلمة السر غلط.',exists:'البريد ده عليه حساب بالفعل. جربي تسجيل الدخول.',
    weak:'كلمة السر لازم تكون 8 حروف على الأقل وفيها حرف ورقم على الأقل.',
    mismatch:'كلمتا السر مش متطابقين.',taken:'اسم المستخدم ده متاخد، جربي غيره.',
    baduser:'حروف إنجليزية وأرقام و _ فقط، من 3 لـ 20 حرف.',
    nouser:'مفيش حساب باسم المستخدم ده.',generic:'حصلت مشكلة. جربي تاني.',bademail:'الإيميل ده مش شغال، جربي إيميل تاني.',ratelimit:'محاولات كتير ورا بعض، استني شوية وجربي تاني.',
    unconfirmed:'لازم تأكدي إيميلك الأول: افتحي اللينك اللي اتبعتلك وبعدين سجلي دخولك.',
    checkEmail:'اتعمل حسابك! بصي على إيميلك (والسبام) ودوسي على لينك التأكيد، وبعدين تعالي سجلي دخولك.'
  };
  window.sbClient=sb;window.sbIsEn=isEn;window.sbAdmin=ADMIN_EMAILS;

  window.sbStrong=function(p){return p.length>=8&&/[A-Za-z]/.test(p)&&/[0-9]/.test(p);};
  window.sbUserOk=function(u){return /^[A-Za-z0-9_]{3,20}$/.test(u);};

  // show the username everywhere; fall back to email until the profile loads
  function displayName(user,cb){
    var m=user.user_metadata&&user.user_metadata.username;
    if(m){cb(m);return;}
    sb.from('profiles').select('username').eq('id',user.id).single().then(function(r){cb((r.data&&r.data.username)||user.email);});
  }

  // avatar (or initial) for the mobile nav chip
  function displayAvatar(user,cb){
    var m=user.user_metadata&&user.user_metadata.username;
    sb.from('profiles').select('username,avatar_url').eq('id',user.id).single().then(function(r){
      var d=r.data||{};
      cb(d.avatar_url||'',(d.username||m||user.email||'?').charAt(0).toUpperCase());
    });
  }

  function render(session){
    if(session&&session.user&&(document.getElementById('identifier')||document.getElementById('username'))){location.href='platform.html';return;}
    var slot=document.getElementById('navAuth');
    if(slot){
      if(session&&session.user){
        var isAdmin=ADMIN_EMAILS.indexOf(session.user.email)!==-1;
        slot.innerHTML='<a class="nav-user" href="profile.html" title=""><span class="nav-avatar"></span><span class="nav-user-txt"></span></a>'+
          (isAdmin?'<a class="nav-login" href="admin.html" id="navAdmin"></a>':'');
        var nu=slot.querySelector('.nav-user');
        nu.title=session.user.email;
        nu.querySelector('.nav-user-txt').textContent=session.user.email;
        displayName(session.user,function(n){nu.querySelector('.nav-user-txt').textContent=n;nu.title=n;});
        var av=nu.querySelector('.nav-avatar');
        displayAvatar(session.user,function(url,initial){
          if(url&&/^https:\/\//i.test(url)){av.style.backgroundImage='url("'+url+'")';av.textContent='';}
          else{av.style.backgroundImage='none';av.textContent=initial;}
        });
        if(isAdmin)slot.querySelector('#navAdmin').textContent=T.dashboard;
      }else{
        slot.innerHTML='<a class="nav-login" href="login.html"></a>';
        slot.querySelector('.nav-login').textContent=T.login;
      }
    }
    var cta=document.getElementById('authCta');
    if(cta){
      if(session&&session.user){
        cta.innerHTML='<div class="cta-box rv vis"><h3></h3><p></p></div>';
        var h=cta.querySelector('h3');
        h.textContent=T.ctaInH+session.user.email;
        displayName(session.user,function(n){h.textContent=T.ctaInH+n;});
        cta.querySelector('p').textContent=T.ctaInP;
      }else{
        cta.innerHTML='<div class="cta-box rv vis"><h3></h3><p></p><a class="btn btn-solid" href="signup.html"></a></div>';
        cta.querySelector('h3').textContent=T.ctaOutH;
        cta.querySelector('p').textContent=T.ctaOutP;
        cta.querySelector('.btn').textContent=isEn?'Sign up free':'اعملي حساب مجاني';
      }
    }
  }

  sb.auth.getSession().then(function(r){render(r.data.session);});
  sb.auth.onAuthStateChange(function(ev,s){render(s);});

  function showErr(el,msg){el.textContent=msg;el.style.display='block';}

  var form=document.getElementById('authForm');
  if(form){
    var mode=form.getAttribute('data-mode');
    var err=document.getElementById('authErr');
    var btn=form.querySelector('button[type=submit]');

    // live username availability on the signup form
    var uname=document.getElementById('username');
    if(uname){
      var stat=document.getElementById('userStat'),timer=null;
      uname.addEventListener('input',function(){
        var u=uname.value.trim();
        stat.className='auth-hint';stat.textContent=window.sbUserOk(u)?(isEn?'Checking...':'بيراجع...'):T.baduser;
        if(!window.sbUserOk(u))return;
        clearTimeout(timer);
        timer=setTimeout(function(){
          sb.rpc('username_available',{p_username:u}).then(function(r){
            if(uname.value.trim()!==u)return;
            if(r.error||r.data===false){stat.className='auth-hint taken';stat.textContent=T.taken;}
            else{stat.className='auth-hint ok';stat.textContent=isEn?'Available ✓':'متاح ✓';}
          });
        },450);
      });
    }

    form.addEventListener('submit',function(e){
      e.preventDefault();
      err.style.display='none';
      btn.disabled=true;
      function fail(m){err&&(showErr(err,m));btn.disabled=false;}

      if(mode==='forgot'){
        var femail=document.getElementById('email').value.trim();
        sb.auth.resetPasswordForEmail(femail,{redirectTo:location.origin+(isEn?'/en/reset.html':'/reset.html')}).then(function(r){
          btn.disabled=false;
          var ok=document.getElementById('authOk');
          ok.textContent=isEn?'Sent! Check your inbox (and spam).':'اتبعت! بصي على إيميلك (والسبام).';
          ok.style.display='block';form.querySelector('#email').value='';
        });
        return;
      }

      var pass=document.getElementById('password').value;

      if(mode==='signup'){
        var u=document.getElementById('username').value.trim();
        var email=document.getElementById('email').value.trim();
        var pass2=document.getElementById('password2').value;
        if(!window.sbUserOk(u))return fail(T.baduser);
        if(!window.sbStrong(pass))return fail(T.weak);
        if(pass!==pass2)return fail(T.mismatch);
        sb.rpc('username_available',{p_username:u}).then(function(av){
          if(av.error)return fail(T.generic);
          if(av.data===false)return fail(T.taken);
          sb.auth.signUp({email:email,password:pass,options:{data:{username:u},emailRedirectTo:location.origin+(isEn?'/en/confirmed.html':'/confirmed.html')}}).then(function(r){
            if(r.error){
              var m=(r.error.message||'').toLowerCase();
              if(m.indexOf('already registered')!==-1)return fail(T.exists);
              if(m.indexOf('database error')!==-1)return fail(T.taken);
              if(m.indexOf('invalid')!==-1)return fail(T.bademail);
              if(m.indexOf('rate limit')!==-1)return fail(T.ratelimit);
              return fail(T.generic);
            }
            // profile row is created by a database trigger
            // confirm email ON: no session -> tell them to check email. OFF: session exists -> log straight in
            if(r.data&&r.data.session){location.href='platform.html';return;}
            btn.disabled=false;
            var ok=document.getElementById('authOk');
            ok.textContent=T.checkEmail;ok.style.display='block';
            form.reset();
            var stat=document.getElementById('userStat');if(stat){stat.className='auth-hint';stat.textContent='';}
          });
        });
        return;
      }

      // login: username or email
      var idf=document.getElementById('identifier').value.trim();
      function doLogin(email){
        var rem=document.getElementById('remember');
        try{localStorage.setItem(REMEMBER_KEY,(!rem||rem.checked)?'1':'0');}catch(e){}
        sb.auth.signInWithPassword({email:email,password:pass}).then(function(r){
          if(r.error){
            var m=(r.error.message||'').toLowerCase();
            if(m.indexOf('invalid login')!==-1)return fail(T.wrong);
            if(m.indexOf('email not confirmed')!==-1)return fail(T.unconfirmed);
            return fail(T.generic);
          }
          location.href='platform.html';
        });
      }
      if(idf.indexOf('@')!==-1){doLogin(idf);}
      else{
        if(!window.sbUserOk(idf))return fail(T.baduser);
        sb.rpc('email_for_username',{p_username:idf}).then(function(r){
          if(r.error)return fail(T.generic);
          if(!r.data)return fail(T.nouser);
          doLogin(r.data);
        });
      }
    });
  }
})();
