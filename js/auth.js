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
  // where to go after login: a relative page from ?next=, never an external URL
  function nextTarget(){try{var n=new URLSearchParams(location.search).get('next');if(!n)return null;if(!/^[A-Za-z0-9_\-]+\.html(\?[A-Za-z0-9_=&%\-\.]*)?$/.test(n))return null;return n;}catch(e){return null;}}
  var ADMIN_EMAILS=['janafarag895@gmail.com','muhamadruhoma@gmail.com'];
  var isEn=location.pathname.indexOf('/en/')!==-1;
  var T=isEn?{
    login:'Log in',logout:'Log out',dashboard:'Dashboard',
    ctaOutH:'Create your account',ctaOutP:'A free account keeps your name and course progress, and gets you into the community.',
    ctaInH:'Welcome, ',ctaInP:'Your account is ready: the community is live now, and courses will show up here as soon as they land.',
    wrong:'Wrong email or password.',exists:'This email already has an account. Try logging in.',
    weak:'Password must be at least 8 characters with a letter and a number.',
    mismatch:"Passwords don't match.",taken:'That username is taken, try another.',
    baduser:'English letters, numbers and _ only, 3-20 characters.',
    nouser:'No account with that username.',generic:'Something went wrong. Try again.',bademail:'That email address won\'t work, try another one.',ratelimit:'Too many emails sent, wait a little and try again.',
    unconfirmed:'Confirm your email first: open the link we sent you, then log in.',
    checkEmail:'Your account is created! Check your inbox (and spam) and tap the confirmation link, then come log in.'
  }:{
    login:'تسجيل الدخول',logout:'تسجيل خروج',dashboard:'لوحة التحكم',
    ctaOutH:'اعملي حسابك',ctaOutP:'حساب مجاني بيحفظ اسمك وتقدمك في الكورسات، وبيدخلك الكوميونيتي.',
    ctaInH:'أهلاً بيكي، ',ctaInP:'حسابك جاهز: الكوميونيتي شغالة دلوقتي، والكورسات هتلاقيها هنا أول ما تنزل.',
    wrong:'الإيميل أو كلمة السر غلط.',exists:'البريد ده عليه حساب بالفعل. جربي تسجيل الدخول.',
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
    sb.from('profiles').select('username').eq('id',user.id).maybeSingle().then(function(r){cb((r.data&&r.data.username)||user.email);});
  }

  // avatar (or initial) for the mobile nav chip
  function displayAvatar(user,cb){
    var m=user.user_metadata&&user.user_metadata.username;
    sb.from('profiles').select('username,avatar_url').eq('id',user.id).maybeSingle().then(function(r){
      var d=r.data||{};
      cb(d.avatar_url||'',(d.username||m||user.email||'?').charAt(0).toUpperCase());
    });
  }

  function checkGhost(session){
    if(!session||!session.user) return;
    sb.from('profiles').select('id').eq('id',session.user.id).maybeSingle().then(function(r){
      if(!r.error&&!r.data){ sb.auth.signOut(); }
    });
  }

  function render(session){
    checkGhost(session);
    if(session&&session.user&&(document.getElementById('identifier')||document.getElementById('username'))){location.href=nextTarget()||'platform.html';return;}
    var slot=document.getElementById('navAuth');
    if(slot){
      if(session&&session.user){
        var isAdmin=ADMIN_EMAILS.indexOf(session.user.email)!==-1;
        slot.innerHTML='<a class="nav-user" href="profile.html" title=""><span class="nav-avatar"></span><span class="nav-user-txt"></span></a>'+
          (isAdmin?'<a class="nav-login nav-dash-inline" href="admin.html" id="navAdmin"></a>':'');
        var nu=slot.querySelector('.nav-user');
        nu.title=session.user.email;
        nu.querySelector('.nav-user-txt').textContent=session.user.email;
        displayName(session.user,function(n){nu.querySelector('.nav-user-txt').textContent=n;nu.title=n;});
        var av=nu.querySelector('.nav-avatar');
        displayAvatar(session.user,function(url,initial){
          if(url&&/^https:\/\/[^"'()\\\s]+$/.test(url)){av.style.backgroundImage='url("'+url+'")';av.textContent='';}
          else{av.style.backgroundImage='none';av.textContent=initial;}
        });
        if(isAdmin){
          slot.querySelector('#navAdmin').textContent=T.dashboard;
          var nl=document.getElementById('navLinks');
          if(nl&&!nl.querySelector('.nav-dash-menu')){
            var dl=document.createElement('a');
            dl.className='nav-dash-menu';dl.href='admin.html';dl.textContent=T.dashboard;
            nl.insertBefore(dl,nl.firstChild);
          }
        }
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

  // post-signup confirmation card: shows the email, resend with 60s cooldown, start over
  function showConfirmCard(form,email){
    var redirect=location.origin+(isEn?'/en/confirmed.html':'/confirmed.html');
    form.innerHTML=
      '<div class="confirm-card">'+
        '<div class="confirm-ico" aria-hidden="true">&#9993;</div>'+
        '<h3 class="confirm-h">'+(isEn?'Check your email':'اتأكد من إيميلك')+'</h3>'+
        '<p class="confirm-p">'+(isEn?'We sent a confirmation link to:':'بعتنا لينك تأكيد على:')+'</p>'+
        '<p class="confirm-email" dir="ltr"></p>'+
        '<p class="confirm-p">'+(isEn?'Open the email (check spam too), tap the link, then come back and log in.':'افتحي الإيميل (وشوفي السبام كمان)، دوسي على اللينك، وبعدين ارجعي سجلي دخولك.')+'</p>'+
        '<button type="button" class="btn btn-solid" id="resendBtn">'+(isEn?'Resend the email':'ابعتي الإيميل تاني')+'</button>'+
        '<p class="confirm-note" id="resendNote" role="status"></p>'+
        '<p class="auth-alt">'+(isEn?'Wrong email? ':'الإيميل غلط؟ ')+'<a href="#" id="startOver">'+(isEn?'Start over':'ابدئي من جديد')+'</a></p>'+
        '<p class="auth-alt">'+(isEn?'Already confirmed? ':'اتأكد خلاص؟ ')+'<a href="login.html">'+(isEn?'Log in':'سجلي دخولك')+'</a></p>'+
      '</div>';
    form.querySelector('.confirm-email').textContent=email;
    var btn=form.querySelector('#resendBtn'), note=form.querySelector('#resendNote');
    form.querySelector('#startOver').addEventListener('click',function(e){e.preventDefault();location.href=location.pathname;});
    var left=0,timer=null;
    function label(){
      if(left>0){btn.disabled=true;btn.textContent=(isEn?'Resend in ':'ابعتي تاني بعد ')+left+(isEn?'s':' ث');}
      else{btn.disabled=false;btn.textContent=(isEn?'Resend the email':'ابعتي الإيميل تاني');}
    }
    function cooldown(){
      left=60;label();
      if(timer)clearInterval(timer);
      timer=setInterval(function(){left--;label();if(left<=0)clearInterval(timer);},1000);
    }
    btn.addEventListener('click',function(){
      if(btn.disabled)return;
      note.className='confirm-note';note.textContent=isEn?'Sending...':'بتبعت...';
      sb.auth.resend({type:'signup',email:email,options:{emailRedirectTo:redirect}}).then(function(r){
        var m=((r.error&&r.error.message)||'').toLowerCase();
        if(r.error&&(m.indexOf('rate limit')!==-1||m.indexOf('too many')!==-1)){
          note.className='confirm-note err';
          note.textContent=isEn?'Too many emails just now, wait a bit.':'إيميلات كتير ورا بعض، استني شوية.';
          cooldown();return;
        }
        if(r.error){
          note.className='confirm-note err';
          note.textContent=isEn?'Could not send it, try again in a minute.':'مقدرناش نبعت، جربي تاني بعد شوية.';
          return;
        }
        note.className='confirm-note ok';
        note.textContent=isEn?'Sent again. Check your inbox and spam.':'اتبعت تاني. بصي على إيميلك والسبام.';
        cooldown();
      });
    });
    cooldown();
  }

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
            showConfirmCard(form,email);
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
          location.href=nextTarget()||'platform.html';
        });
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(idf))return fail(T.bademail);
      doLogin(idf);
    });
  }
})();
