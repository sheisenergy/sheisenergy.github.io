// هي طاقة — auth (Supabase email/password): nav account state, login/signup forms, member CTA
(function(){
  var SUPABASE_URL='https://cpmdmotasgysalyhdjlq.supabase.co';
  var SUPABASE_KEY='sb_publishable_vhVjc8FcwDKF61emyVlcNg_XwkTmyWF';
  if(!window.supabase) return;
  var sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
  var isEn=location.pathname.indexOf('/en/')!==-1;
  var T=isEn?{
    login:'Log in',logout:'Log out',signup:'Sign up free',
    ctaOutH:'Create your account',ctaOutP:'A free account keeps your place: certificates, progress, and community access when the platform launches.',
    ctaInH:'Welcome, ',ctaInP:'Your account is ready for launch day.',
    wrong:'Wrong email or password.',exists:'This email already has an account. Try logging in.',
    weak:'Password must be at least 6 characters.',generic:'Something went wrong. Try again.'
  }:{
    login:'تسجيل الدخول',logout:'خروج',signup:'اعملي حساب مجاني',
    ctaOutH:'اعملي حسابك',ctaOutP:'حساب مجاني يحفظ مكانك: الشهادات والتقدم والكوميونيتي أول ما المنصة تنزل.',
    ctaInH:'أهلاً بيكي، ',ctaInP:'حسابك جاهز لما المنصة تنزل.',
    wrong:'البريد أو كلمة السر غلط.',exists:'البريد ده عليه حساب بالفعل. جربي تسجيل الدخول.',
    weak:'كلمة السر لازم تكون 6 حروف على الأقل.',generic:'حصلت مشكلة. جربي تاني.'
  };

  function render(session){
    var slot=document.getElementById('navAuth');
    if(slot){
      if(session&&session.user){
        slot.innerHTML='<span class="nav-user" title=""></span><a class="nav-logout" href="#" id="navLogout"></a>';
        slot.querySelector('.nav-user').textContent=session.user.email;
        slot.querySelector('.nav-user').title=session.user.email;
        slot.querySelector('#navLogout').textContent=T.logout;
        slot.querySelector('#navLogout').addEventListener('click',function(e){
          e.preventDefault();sb.auth.signOut().then(function(){location.reload();});
        });
      }else{
        slot.innerHTML='<a class="nav-login" href="login.html"></a>';
        slot.querySelector('.nav-login').textContent=T.login;
      }
    }
    var cta=document.getElementById('authCta');
    if(cta){
      if(session&&session.user){
        cta.innerHTML='<div class="cta-box rv vis"><h3></h3><p></p></div>';
        cta.querySelector('h3').textContent=T.ctaInH+session.user.email;
        cta.querySelector('p').textContent=T.ctaInP;
      }else{
        cta.innerHTML='<div class="cta-box rv vis"><h3></h3><p></p><a class="btn btn-solid" href="signup.html"></a></div>';
        cta.querySelector('h3').textContent=T.ctaOutH;
        cta.querySelector('p').textContent=T.ctaOutP;
        cta.querySelector('.btn').textContent=T.signup;
      }
    }
  }

  sb.auth.getSession().then(function(r){render(r.data.session);});
  sb.auth.onAuthStateChange(function(ev,s){render(s);});

  var form=document.getElementById('authForm');
  if(form){
    var mode=form.getAttribute('data-mode');
    var err=document.getElementById('authErr');
    var btn=form.querySelector('button[type=submit]');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      err.style.display='none';
      var email=document.getElementById('email').value.trim();
      var pass=document.getElementById('password').value;
      if(pass.length<6){err.textContent=T.weak;err.style.display='block';return;}
      btn.disabled=true;
      var p=(mode==='signup')?sb.auth.signUp({email:email,password:pass})
                             :sb.auth.signInWithPassword({email:email,password:pass});
      p.then(function(r){
        btn.disabled=false;
        if(r.error){
          var m=(r.error.message||'').toLowerCase();
          err.textContent=m.indexOf('invalid login')!==-1?T.wrong:
                          m.indexOf('already registered')!==-1?T.exists:
                          m.indexOf('at least 6')!==-1?T.weak:T.generic;
          err.style.display='block';
          return;
        }
        location.href='platform.html';
      });
    });
  }
})();
