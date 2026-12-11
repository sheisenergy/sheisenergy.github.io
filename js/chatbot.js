// هي طاقة — She Is Energy | rule-based chatbot
// Scripted answers only: every reply is written from the site's own copy.
// No API, no key, nothing leaves the browser.
(function(){
  'use strict';

  var root = document.documentElement;
  var LANG = (root.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar';

  // ---------- text normalisation (Arabic spelling variants + punctuation) ----------
  function norm(s){
    s = String(s || '').toLowerCase();
    s = s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');       // tashkeel + tatweel
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');
    s = s.replace(/[٠-٩]/g, function(d){ return String(d.charCodeAt(0) - 1632); });
    s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  var KB = {
    ar: {
      placeholder: 'اكتبي سؤالك هنا…',
      send: 'إرسال',
      chipHead: 'جرّبي تسألي:',
      fallback: 'السؤال ده مش عندي إجابة مكتوبة عليه، ومش بحب أفتي. ابعتي لنا من صفحة التواصل أو على الإيميل الرسمي، وفريق المبادرة هيرد عليكي.',
      fallbackLink: { href: 'contact.html', lead: 'تقدري تكلمينا من', t: 'صفحة التواصل' },
      chips: ['about', 'signup', 'courseswhen', 'team'],
      intents: [
        { id:'greet', q:'أهلاً', k:['سلام','سلام عليكم','اهلا','اهلين','هاي','مرحبا','ازيك','صباح الخير','مساء الخير','هالو'],
          a:'أهلاً بيكي! أنا شات بوت «هي طاقة». اسأليني عن المبادرة، أو الكورسات، أو الكوميونيتي، وأنا أجاوبك من معلومات الموقع.',
          next:['about','signup','courseswhen'] },

        { id:'about', q:'إيه هي المبادرة؟', k:['مين انتم','انتوا مين','انتو مين','المبادره ايه','ما هي المبادره','ايه هي المبادره','هي طاقه','هي طاقه ايه','ايه هي هي طاقه','عرفيني','مين احنا','عن المبادره','المبادره دي'],
          a:'«هي طاقة» مبادرة بتشتغل علشان بنات مصر ياخدوا فرصتهم في دخول مجال الطاقة المتجددة ويحققوا طموحهم فيه. بنوعّي بحق المرأة في المجال، بنوفّر مصادر تعلم وموارد أكتر، وبنبحث إزاي نوفّر فرص متساوية في التعليم والتدريب والتوظيف في القطاع.',
          next:['why','goals','signup'] },

        { id:'why', q:'ليه مبادرة عن النساء والطاقة؟', k:['ليه النساء','ليه البنات','ليه المراه','حق المراه','استبعاد المراه','المراه في المجال','النمطيه','ليه مخصوص'],
          a:'لأن للمرأة حق أصيل في الشغل في المجال ده وتحقيق طموحها بعيدًا عن النمطية. واستبعادها، ولو جزئيًا، بيحرم البلد من مواهب وأفكار مدفونة، وتنوع الخبرات بيطلّع ابتكارات وتحسينات تفيد البلد كلها.',
          next:['goals','about','courseswhen'] },

        { id:'goals', q:'أهدافكم إيه؟', k:['الاهداف','اهدافكم','هدفكم','امم المتحده','اس دي جي','اهداف التنميه','تمكين المراه','اهدافنا'],
          a:'بنربط تمكين المرأة بدعم الطاقة المستدامة: هدف الأمم المتحدة 5 — المساواة بين الجنسين، وهدف 7 — طاقة نظيفة وبأسعار معقولة.',
          next:['sdg5','sdg7','about'] },

        { id:'sdg5', q:'إيه هو هدف 5؟', k:['هدف 5','هدف خمسه','المساواه بين الجنسين'],
          a:'هدف 5 من أهداف الأمم المتحدة هو المساواة بين الجنسين وتمكين كل النساء والفتيات. إحنا بنربطه بالطاقة المتجددة، لأن دخول النساء للمجال ده جزء من المساواة الحقيقية.',
          next:['sdg7','goals'] },

        { id:'sdg7', q:'إيه هو هدف 7؟', k:['هدف 7','هدف سبعه','طاقه نظيفه','الطاقه المتجدده','ايه الطاقه المتجدده','الطاقه المستدامه ايه','الطاقه النظيفه'],
          a:'هدف 7 هو طاقة نظيفة وبأسعار معقولة. والطاقة المتجددة هي الطاقة اللي بتيجي من مصادر بتتجدد زي الشمس والريح، بدل الوقود اللي بيخلص وبيأثر على المناخ.',
          next:['goals','about'] },

        { id:'whatwedo', q:'بتعملوا إيه بالظبط؟', k:['بتعملوا ايه','انشطتكم','بتقدموا ايه','ايه اللي بتعملوه','شغلكم'],
          a:'بنوعّي بحق المرأة في المجال، بنوفّر مصادر تعليم وموارد أكتر، وبنبحث إزاي نوفّر فرص متساوية في التعليم والتدريب والتوظيف في قطاع الطاقة المتجددة. وكل ده ظاهر في المنصة: كورسات، كوميونيتي، وشات بوت.',
          next:['platform','courseswhen','community'] },

        { id:'free', q:'المبادرة بفلوس؟', k:['بفلوس','الكورسات بفلوس','هو بفلوس','فيه فلوس','مجاني','مجانيه','مجانا','رسوم','فلوس','تكلفه','الاسعار','السعر','بكم','مصاريف'],
          a:'مفيش أي رسوم على التسجيل ولا على استخدام الموقع، والمبادرة مجتمعية مش تجارية. اللي محتاجينه منك إنك تشاركي وتتعلمي.',
          next:['signup','courseswhen'] },

        { id:'signup', q:'إزاي أعمل حساب؟', k:['اسجل','ازاي اسجل','تسجيل','اعمل حساب','انشاء حساب','اشترك','ازاي اشارك','عايز اشارك','عايزه اشارك','ممكن اشارك','افتح حساب','حساب جديد'],
          a:'من زرار «تسجيل» اللي فوق: اسم مستخدم (حروف إنجليزية وأرقام و _ من 3 لـ 20 حرف)، إيميل، وكلمة سر 8 حروف على الأقل وفيها حرف ورقم. بعدها بنبعتلك لينك تأكيد على إيميلك، ولازم تفتحيه قبل أول دخول.',
          next:['verify','login','community'] },

        { id:'verify', q:'مفيش لينك تأكيد وصلني', k:['تاكيد الايميل','لينك التاكيد','ايميل التاكيد','مفيش ايميل','ماجانيش ايميل','الايميل مش وصل','مش لاقي','مش لاقيه الايميل','سبام','spam','تفعيل الحساب','تاكيد الحساب'],
          a:'لينك التأكيد بيتبعت على نفس الإيميل اللي سجلتي بيه، ولازم تفتحيه قبل أول دخول. لو مش لاقياه، بصي في مجلد السبام أو العروض، ولو لسه مش موجود ابعتي لنا على الإيميل الرسمي ونشوفها معاكي.',
          link:{ href:'contact.html', lead:'تقدري تكلمينا من', t:'صفحة التواصل' },
          next:['login','contact'] },

        { id:'login', q:'مش قادرة أدخل بحسابي', k:['مش عارفه ادخل','مش قادره ادخل','تسجيل الدخول','مش بيدخل','مش شغال','مش عارف يدخل','باسورد','كلمه السر','الدخول'],
          a:'الدخول بالإيميل وكلمة السر. لو كلمة السر مش شغالة، اضغطي «نسيت كلمة السر؟» في صفحة الدخول، ولو المشكلة في الإيميل نفسه ابعتي لنا على الإيميل الرسمي.',
          next:['forgot','verify','contact'] },

        { id:'forgot', q:'نسيت كلمة السر', k:['نسيت كلمه السر','نسيت الباسورد','نسيت','كلمه سر جديده','استعاده كلمه السر','اعمل كلمه سر'],
          a:'من صفحة «نسيت كلمة السر؟» اكتبي إيميلك وهنبعتلك لينك تعيدي بيه ضبط كلمة السر. اللينك بيتبعت على الإيميل المسجل بس.',
          next:['login','contact'] },

        { id:'courseswhen', q:'الكورسات امتى؟', k:['الكورسات امتي','امتي الكورسات','الكورس امتي','كورسات','كورس','الكورسات','هتفتحوا الكورسات','الكورسات جاهزه','مفيش كورسات','فين الكورسات'],
          a:'الكورسات لسه بتتجهز، ولسه مكتوب عليها «قريبًا» على الموقع. اللي شغال دلوقتي هو الكوميونيتي، وأول ما الكورسات تنزل هنعلن على الموقع والحسابات الرسمية.',
          next:['coursestructure','certific','community'] },

        { id:'coursestructure', q:'الكورس شكله إيه؟', k:['شكل الكورس','الكورس بيتكون','كذا جزء','كام جزء','3 اجزاء','تلات اجزاء','اختبار','امتحان','كويز','اجزاء الكورس','اجزاء'],
          a:'كل كورس في موضوع واحد محدد ومقسوم 3 أجزاء مرتبة، وكل جزء آخره اختبار قصير يقيس فهمك قبل ما تكملي. والكورس عملي مش نظري بس.',
          next:['certific','coursetopics','courseswhen'] },

        { id:'certific', q:'في شهادة؟', k:['شهاده','شهادات','سرتيفيكيت','certificate','70'],
          a:'لو مجموعك في اختبارات الكورس عدّى 70% بتاخدي شهادة الكورس.',
          next:['coursestructure','courseswhen'] },

        { id:'coursetopics', q:'الكورسات عن إيه؟', k:['الكورسات عن ايه','مواضيع الكورسات','ايه المواضيع','كورس ايه','محتوي الكورس','الكورس بيتكلم عن','موضوع الكورس'],
          a:'مثال على الموضوعات اللي بنشتغل عليها: كورس إزاي توفّري في استهلاك الطاقة، موضوع واحد عملي ومفيد في حياتك اليومية. باقي المواضيع والمحتوى بيتجهزوا من فريق المبادرة.',
          next:['courseswhen','coursestructure'] },

        { id:'community', q:'الكوميونيتي دي إيه؟', k:['الكوميونيتي','في الكوميونيتي','المجتمع','بوست','بوستات','تعليق','شات الكوميونيتي','ازاي انشر','انزل بوست'],
          a:'الكوميونيتي مكان الدارسين بيشاركوا فيه بعض: بوستات وتعليقات وشات، والناس بتسأل وترد على بعض. بتظهر للأعضاء المسجلين، وتقدري تنزّلي بوست أو تعلقي بعد ما تعملي حساب.',
          next:['signup','privatetalk'] },

        { id:'privatetalk', q:'الكلام هنا خاص؟', k:['علي الخاص','شات خاص','ده خاص','الكلام ده خاص','بينك وبين','مش عايزه اسال قدام','محدش يشوف','سري','خصوصيه السؤال'],
          a:'سؤالك هنا بينك وبين البوت، مش بيتنشر في الكوميونيتي ولا بيتبعت لأي حد. لو حابة رأي الدارسين، الكوميونيتي موجودة برضه.',
          next:['botwhat','community'] },

        { id:'botwhat', q:'إنت مين؟', k:['انت مين','انتي مين','مين انت','مين انتي','انت بوت','شات بوت','بتفهم ازاي','بترد ازاي','انت انسان','انت روبوت'],
          a:'أنا شات بوت «هي طاقة»، بردود مكتوبة من فريق المبادرة وبجاوب من معلومات الموقع نفسه. النسخة اللي بترد بالذكاء الاصطناعي من محتوى الكورسات لسه بتتجهز.',
          next:['botai','contact'] },

        { id:'botai', q:'إنت ذكاء اصطناعي؟', k:['ذكاء اصطناعي','جي بي تي','chatgpt','gemini','بوت ذكي'],
          a:'النسخة الذكية اللي بترد من محتوى الكورسات لسه بتتجهز وهتكون على نفس الصفحة. دلوقتي الردود مكتوبة من فريق المبادرة ومبنية على معلومات الموقع.',
          next:['botwhat','courseswhen'] },

        { id:'contact', q:'أتواصل معاكم إزاي؟', k:['تواصل','اتواصل','ايميل','اميل','انستجرام','فيسبوك','يوتيوب','واتساب','رقم','تليفون','كلموني','جروب'],
          a:'الإيميل الرسمي she.is.energy.info@gmail.com، وإنستجرام @she.is.energy_، وفيسبوك She is Energy، ويوتيوب @SheIsEnergy، وكوميونيتي واتساب. مفيش أرقام تليفونات، وكل التواصل من القنوات دي.',
          link:{ href:'contact.html', lead:'كل روابط الحسابات وطرق التواصل على', t:'صفحة التواصل' },
          next:['deleteaccount','privacy'] },

        { id:'privacy', q:'بتعملوا إيه في بياناتي؟', k:['الخصوصيه','بياناتي','بيانات','خصوصيتي','بتخزنوا ايه','البيانات','سياسه الخصوصيه','الايميل بتاعي هيظهر'],
          a:'بنجمع اسم المستخدم والإيميل وكلمة السر، وكلمة السر بتتخزن مشفرة عند Supabase ومحدش من الفريق بيقدر يشوفها. الإيميل مش بيظهر لباقي الأعضاء، ومفيش رسائل تسويقية ولا بيع بيانات.',
          link:{ href:'privacy.html', lead:'التفاصيل كلها في', t:'سياسة الخصوصية' },
          next:['deleteaccount','contact'] },

        { id:'deleteaccount', q:'أحذف حسابي إزاي؟', k:['احذف حسابي','حذف الحساب','امسح حسابي','الغاء الحساب','مسح البيانات','حذف البيانات'],
          a:'ابعتي من نفس الإيميل المسجل على she.is.energy.info@gmail.com وهنشيل الحساب وكل بياناته: البوستات والصور والتعليقات.',
          next:['privacy','contact'] },

        { id:'team', q:'مين اللي ورا المبادرة؟', k:['مين ورا المبادره','مين اللي عاملها','الفريق','مين صاحبها','مين اسسها','مين اللي بيعملها','ورا المبادره'],
          a:'«هي طاقة» مبادرة مجتمعية بيشتغل عليها فريق متطوعين، وكل التواصل الرسمي من الإيميل والحسابات اللي على صفحة التواصل. لأي سؤال عن الفريق أو شراكة، ابعتي على الإيميل الرسمي.',
          link:{ href:'contact.html', lead:'كل قنوات التواصل على', t:'صفحة التواصل' },
          next:['about','volunteer'] },

        { id:'audience', q:'المبادرة للبنات بس؟', k:['للولاد','للبنات بس','الرجاله','انا ولد','ممكن اشارك وانا ولد','مين يقدر يشارك','مخصصه لمين'],
          a:'المبادرة موجهة لبنات مصر، لأنها بتشتغل على فرصتهم في دخول مجال الطاقة المتجددة. والموقع والكوميونيتي مفتوحين لأي حد مهتم يتابع ويتعلم.',
          next:['about','signup'] },

        { id:'where', q:'إنتم فين؟', k:['انتم فين','انتو فين','فين مقركم','مكانكم','في مصر','مصر','بلدكم','دوله'],
          a:'المبادرة مصرية وبتشتغل على بنات مصر. مفيش مقر بيتزار، وكل حاجة على الموقع والقنوات الرسمية.',
          next:['contact','about'] },

        { id:'volunteer', q:'أقدر أساعدكم إزاي؟', k:['اتطوع','تطوع','اساعد','شراكه','partner','sponsor','رعايه','دعم'],
          a:'يسعدنا! ابعتي على she.is.energy.info@gmail.com وقوليلنا عايزة تساعدي في إيه أو إيه نوع الشراكة، وفريق المبادرة هيرد عليكي.',
          next:['team','contact'] },

        { id:'platform', q:'المنصة فيها إيه؟', k:['المنصه','ايه في المنصه','الموقع فيه ايه','امكانيات الموقع','الموقع ده'],
          a:'المنصة بتجمع كل حاجة في مكان واحد: الكوميونيتي شغالة دلوقتي، والكورسات بأجزائها واختباراتها وشهاداتها والشات بوت بيتجهزوا.',
          next:['courseswhen','community','chatlang'] },

        { id:'chatlang', q:'في نسخة إنجليزية؟', k:['انجليزي','english','بالانجليزي','لغه','لغتين','عربي وانجليزي'],
          a:'الموقع فيه نسخة إنجليزية كاملة، وزرار EN اللي فوق بينقلك عليها، وزرار AR بيرجّعك للعربي. البوت بيرد بالعربي هنا، وبالإنجليزي على النسخة الإنجليزية.',
          next:['platform','about'] },

        { id:'thanks', q:'شكرًا', k:['شكرا','متشكره','تسلمي','تسلم','ميرسي'],
          a:'العفو! لو عندك سؤال تاني أنا هنا، ولو محتاجة حد من الفريق ابعتي على الإيميل الرسمي.',
          next:['contact','courseswhen'] },

        { id:'bye', q:'', k:['باي','مع السلامه','يلا باي'],
          a:'سلام! لو رجعتي وعندك سؤال أنا هنا.' }
      ]
    },

    en: {
      placeholder: 'Type your question…',
      send: 'Send',
      chipHead: 'Try asking:',
      fallback: 'I do not have a written answer for that one, and I would rather not guess. Send us a message from the contact page or the official email, and the team will answer you.',
      fallbackLink: { href: 'contact.html', lead: 'You can also reach us from', t: 'the contact page' },
      chips: ['about', 'signup', 'courseswhen', 'team'],
      intents: [
        { id:'greet', q:'Hello', k:['hello','hi','hey','good morning','good evening','salam','assalam'],
          a:'Hello! I am the She Is Energy chatbot. Ask me about the initiative, the courses or the community, and I will answer from the information on this site.',
          next:['about','signup','courseswhen'] },

        { id:'about', q:'What is the initiative?', k:['what is the initiative','about the initiative','what is she is energy','who is she is energy','she is energy','tell me about','what is this'],
          a:'She Is Energy is an initiative working so that Egypt\u2019s girls get their chance to enter renewable energy and achieve their ambitions in it. We raise awareness of women\u2019s rightful place in the field, provide more learning sources and resources, and look for ways to create equal opportunities in education, training and employment across the sector.',
          next:['why','goals','signup'] },

        { id:'why', q:'Why women and energy?', k:['why women','why girls','women right','why an initiative about','why focus on women','stereotype','why only women'],
          a:'Because women have a fundamental right to work in this field and pursue their ambitions, beyond stereotypes. Excluding women, even partially, deprives the country of buried talents and ideas, and diverse experience produces innovations and improvements that benefit the whole country.',
          next:['goals','about','courseswhen'] },

        { id:'goals', q:'What are your goals?', k:['goals','your goal','un goals','sdg','sustainable development','empowerment'],
          a:'We connect women\u2019s empowerment with support for sustainable energy: UN Goal 5, gender equality, and UN Goal 7, affordable and clean energy.',
          next:['sdg5','sdg7','about'] },

        { id:'sdg5', q:'What is Goal 5?', k:['goal 5','sdg 5','gender equality'],
          a:'UN Goal 5 is gender equality and empowering all women and girls. We link it to renewable energy, because women entering this field is part of real equality.',
          next:['sdg7','goals'] },

        { id:'sdg7', q:'What is Goal 7?', k:['goal 7','sdg 7','clean energy','renewable energy','what is renewable'],
          a:'Goal 7 is affordable and clean energy. Renewable energy comes from sources that renew themselves, like the sun and the wind, instead of fuel that runs out and harms the climate.',
          next:['goals','about'] },

        { id:'whatwedo', q:'What do you actually do?', k:['what do you do','activities','what you offer','your work','what does the initiative do'],
          a:'We raise awareness of women\u2019s rightful place in the field, provide more learning sources and resources, and look for ways to create equal opportunities in education, training and employment across renewable energy. All of that shows up on the platform: courses, the community and this chatbot.',
          next:['platform','courseswhen','community'] },

        { id:'free', q:'Does it cost anything?', k:['cost','free','price','paid','pay','fees','money','subscription','charge','courses paid','courses free','course free'],
          a:'There are no fees to sign up or to use the site, and the initiative is a community initiative, not a business. All we ask is that you join in and learn.',
          next:['signup','courseswhen'] },

        { id:'signup', q:'How do I sign up?', k:['sign up','signup','create an account','register','join','account','new account'],
          a:'Use the sign-up button at the top: a username (English letters, numbers and _ only, 3 to 20 characters), an email, and a password of at least 8 characters with at least one letter and one number. We then send a confirmation link to your email, and you need to open it before your first login.',
          next:['verify','login','community'] },

        { id:'verify', q:'My confirmation email never came', k:['confirmation email','verify email','did not get the email','no email','spam','activate account','confirmation link'],
          a:'The confirmation link goes to the email you signed up with, and you need to open it before your first login. If you cannot find it, check your spam or promotions folder, and if it is still missing email us at the official address and we will look into it.',
          link:{ href:'contact.html', lead:'You can also reach us from', t:'the contact page' },
          next:['login','contact'] },

        { id:'login', q:'I cannot log in', k:['cannot log in','cant log in','can not log in','login','log in','sign in','password not working','password'],
          a:'You log in with your email and password. If the password is not working, use the forgot-password link on the login page. If the problem is the email itself, send us a message at the official address.',
          next:['forgot','verify','contact'] },

        { id:'forgot', q:'I forgot my password', k:['forgot my password','forgot password','reset password','new password'],
          a:'On the forgot-password page, enter your email and we will send you a link to set a new password. The link goes only to the email on your account.',
          next:['login','contact'] },

        { id:'courseswhen', q:'When are the courses?', k:['when are the courses','when courses','courses coming','course release','courses','course','no courses'],
          a:'The courses are still being prepared, which is why the site still marks them as coming soon. The community is live now, and when the courses open we will announce it on the site and our official accounts.',
          next:['coursestructure','certific','community'] },

        { id:'coursestructure', q:'What does a course look like?', k:['course structure','how is a course','how many parts','parts','three parts','quiz','test','modules'],
          a:'Every course covers one specific topic and is split into 3 organized parts, and each part ends with a short quiz that checks your understanding before you move on. The courses are practical, not just theory.',
          next:['certific','coursetopics','courseswhen'] },

        { id:'certific', q:'Is there a certificate?', k:['certificate','certification','certificates','70'],
          a:'Score above 70% across the course quizzes and the course certificate is yours.',
          next:['coursestructure','courseswhen'] },

        { id:'coursetopics', q:'What are the courses about?', k:['what are the courses about','course about','course topics','topics','course content','which course','course topic'],
          a:'One example of our topics: a course on how to cut your energy consumption, one topic, practical, and useful in your daily life. The rest of the topics and the content are being prepared by the initiative team.',
          next:['courseswhen','coursestructure'] },

        { id:'community', q:'What is the community?', k:['community','join the community','posts','comments','post something','share with'],
          a:'The community is where learners share with each other: posts, comments and chat, asking questions and answering one another. It shows to signed-in members, and you can post or comment once you have an account.',
          next:['signup','privatetalk'] },

        { id:'privatetalk', q:'Is this private?', k:['private','privately','nobody sees','secret','confidential'],
          a:'Your question here stays between you and the bot; it is not published in the community and is not sent to anyone. If you would like other learners\u2019 input, the community is there too.',
          next:['botwhat','community'] },

        { id:'botwhat', q:'Who are you?', k:['who are you','are you a bot','are you an ai','chatbot','how do you answer','are you human','robot'],
          a:'I am the She Is Energy chatbot, answering with written replies from the initiative team, drawn from the information on this site. The version that answers with AI from the course content is still being prepared.',
          next:['botai','contact'] },

        { id:'botai', q:'Are you an AI?', k:['artificial intelligence','chatgpt','gpt','gemini','smart bot','ai'],
          a:'The smart version that answers from the course content is still being prepared and will live on this same page. For now the replies are written by the initiative team from the information on the site.',
          next:['botwhat','courseswhen'] },

        { id:'contact', q:'How can I reach you?', k:['contact','email','instagram','facebook','youtube','whatsapp','phone','number','group'],
          a:'The official email is she.is.energy.info@gmail.com, Instagram @she.is.energy_, Facebook She is Energy, YouTube @SheIsEnergy, and the WhatsApp community. There are no phone numbers; everything goes through these channels.',
          link:{ href:'contact.html', lead:'Every account link and contact route is on', t:'the contact page' },
          next:['deleteaccount','privacy'] },

        { id:'privacy', q:'What happens to my data?', k:['privacy','my data','what do you store','policy','email visible','data'],
          a:'We collect your username, email and password, and the password is stored encrypted with Supabase so nobody on the team can read it. Your email is not shown to other members, and there is no marketing email and no selling of data.',
          link:{ href:'privacy.html', lead:'The details are in', t:'the privacy policy' },
          next:['deleteaccount','contact'] },

        { id:'deleteaccount', q:'How do I delete my account?', k:['delete my account','delete account','remove my account','erase my data','delete my data'],
          a:'Email she.is.energy.info@gmail.com from the same address you signed up with, and we will remove the account and all its data: posts, images and comments.',
          next:['privacy','contact'] },

        { id:'team', q:'Who is behind the initiative?', k:['who is behind','the team','founder','who made it','who runs it','runs the initiative','behind the initiative'],
          a:'She Is Energy is a community initiative run by a volunteer team, and all official contact goes through the email and accounts on the contact page. For anything about the team or a partnership, email the official address.',
          link:{ href:'contact.html', lead:'Every contact route is on', t:'the contact page' },
          next:['about','volunteer'] },

        { id:'audience', q:'Is it only for girls?', k:['only for girls','only women','boys','can men join','who can join','for men','girls only'],
          a:'The initiative is aimed at Egypt\u2019s girls, because it works on their chance to enter renewable energy. The site and the community are open to anyone interested in following and learning.',
          next:['about','signup'] },

        { id:'where', q:'Where are you based?', k:['where are you','location','based','in egypt','egypt','address'],
          a:'The initiative is Egyptian and works on Egypt\u2019s girls. There is no office to visit; everything runs on the site and the official channels.',
          next:['contact','about'] },

        { id:'volunteer', q:'How can I help?', k:['volunteer','help you','partner','sponsorship','support you','collaborate'],
          a:'We would love that. Email she.is.energy.info@gmail.com and tell us how you would like to help or what kind of partnership you have in mind, and the team will get back to you.',
          next:['team','contact'] },

        { id:'platform', q:'What is on the platform?', k:['platform','what is on the site','features','on the site'],
          a:'The platform brings everything together in one place: the community is live now, and the courses with their parts, quizzes and certificates, plus this chatbot, are still being prepared.',
          next:['courseswhen','community','chatlang'] },

        { id:'chatlang', q:'Is there an Arabic version?', k:['arabic','in arabic','english version','language','ar en'],
          a:'The site has a full Arabic version and a full English one. The EN button at the top takes you to English and AR takes you back to Arabic. The bot answers in English here, and in Arabic on the Arabic site.',
          next:['platform','about'] },

        { id:'thanks', q:'Thanks', k:['thanks','thank you','appreciate'],
          a:'You are welcome. If another question comes up I am here, and for anything from the team email the official address.',
          next:['contact','courseswhen'] },

        { id:'bye', q:'', k:['bye','goodbye','see you'],
          a:'Goodbye. If you come back with a question, I am here.' }
      ]
    }
  };

  var cfg = KB[LANG];
  var byId = {};
  cfg.intents.forEach(function(it){
    it.kn = it.k.map(norm);
    if (it.q) it.kn.push(norm(it.q));   // the suggested question always finds its own answer
    byId[it.id] = it;
  });

  // ---------- matching ----------
  function find(raw){
    var t = norm(raw);
    if (!t) return null;
    var best = null, bestScore = 0;
    cfg.intents.forEach(function(it){
      var s = 0;
      it.kn.forEach(function(k){
        if (!k) return;
        if (t === k) { s += 40; return; }
        if (t.indexOf(k) > -1) s += Math.min(k.length, 10) + 2 + (k.indexOf(' ') > -1 ? 8 : 0);
      });
      if (s > bestScore) { bestScore = s; best = it; }
    });
    return bestScore >= 6 ? best : null;
  }

  // ---------- UI ----------
  var log = document.getElementById('botLog');
  var chipsEl = document.getElementById('botChips');
  var form = document.getElementById('botForm');
  var input = document.getElementById('botInput');
  var send = document.getElementById('botSend');
  if (!log || !form || !input) return;

  input.setAttribute('placeholder', cfg.placeholder);
  if (send) {
    send.textContent = cfg.send;
    send.setAttribute('aria-label', cfg.send);
  }
  if (chipsEl) chipsEl.setAttribute('aria-label', cfg.chipHead);

  function scrollDown(){
    log.scrollTop = log.scrollHeight;
  }

  function addBubble(who, text, link){
    var row = document.createElement('div');
    row.className = 'msg is-' + who;
    var bub = document.createElement('div');
    bub.className = 'bub';
    bub.appendChild(document.createTextNode(text));
    if (link) {
      var line = document.createElement('div');
      line.className = 'bub-link';
      line.appendChild(document.createTextNode((link.lead ? link.lead + ' ' : '')));
      var a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.t;
      line.appendChild(a);
      line.appendChild(document.createTextNode('.'));
      bub.appendChild(line);
    }
    row.appendChild(bub);
    log.appendChild(row);
    scrollDown();
  }

  function showTyping(){
    var row = document.createElement('div');
    row.className = 'msg is-bot';
    row.id = 'botTyping';
    var bub = document.createElement('div');
    bub.className = 'bub';
    bub.innerHTML = '<span class="typing" aria-hidden="true"><i></i><i></i><i></i></span>';
    row.appendChild(bub);
    log.appendChild(row);
    scrollDown();
  }

  function renderChips(ids){
    if (!chipsEl) return;
    chipsEl.innerHTML = '';
    (ids && ids.length ? ids : cfg.chips).forEach(function(id){
      var it = byId[id];
      if (!it || !it.q) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bot-chip';
      b.textContent = it.q;
      b.addEventListener('click', function(){ ask(it.q); });
      chipsEl.appendChild(b);
    });
  }

  var busy = false;
  function ask(text){
    text = String(text || '').trim();
    if (!text || busy) return;
    busy = true;
    if (send) send.disabled = true;
    input.value = '';
    if (chipsEl) chipsEl.innerHTML = '';
    addBubble('me', text);
    showTyping();

    var it = find(text);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var delay = reduce ? 120 : Math.min(1400, 480 + text.length * 18);

    setTimeout(function(){
      var t = document.getElementById('botTyping');
      if (t) t.remove();
      if (it) {
        addBubble('bot', it.a, it.link);
        renderChips(it.next);
      } else {
        addBubble('bot', cfg.fallback, cfg.fallbackLink);
        renderChips(cfg.chips);
      }
      busy = false;
      if (send) send.disabled = false;
      try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
    }, delay);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    ask(input.value);
  });

  // first message
  addBubble('bot', cfg.intents.filter(function(i){ return i.id === 'greet'; })[0].a);
  renderChips(cfg.chips);
})();
