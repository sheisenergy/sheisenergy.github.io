// هي طاقة — الكورسات: الكتالوج، صفحة الكورس، صفحة الدرس، وكورساتي في البروفايل.
// المحتوى هنا مؤقت (هيكل فاضي). الكورس الحقيقي بيتحط في COURSES تحت.
(function () {
  var isEn = location.pathname.indexOf('/en/') !== -1;
  var T = isEn ? {
    register: 'Register for this course', registered: 'Registered', goProfile: 'Go to my profile',
    openCourse: 'Open the course', soon: 'Coming soon', soonBtn: 'Registration opens soon',
    units: 'Units', lessons: 'Lessons', level: 'Level', progress: 'Your progress',
    lessonWord: 'lessons', of: 'of', done: 'Completed', locked: 'Locked',
    lockedTitle: 'This lesson is still locked', lockedBody: 'Lessons open in order. Finish the lesson before it first.',
    openPrev: 'Open the previous lesson', backCourse: 'Back to the course',
    loginFirst: 'Log in first, then register.', complete: 'I finished this lesson',
    completed: 'Lesson completed', nextUnlocked: 'The next lesson is open now.', next: 'Next', prev: 'Previous',
    inLesson: 'In this lesson you will', discuss: 'Stop and discuss', videoHint: 'Room reserved for the explanation video',
    myCourses: 'My courses', continueBtn: 'Continue where I stopped', coursePage: 'Course page',
    noCourses: 'No courses in your profile yet.', browse: 'See the courses', loadErr: 'Something went wrong, try again.',
    unitWord: 'Unit', video: 'Intro video', taskTitle: 'Practical task', quiz: 'Unit quiz',
    finished: 'Course completed', lessonsDone: 'lessons completed', notEnrolled: 'You are not registered in this course yet.',
    regFirst: 'Register first, then the content opens from your profile.',
    quizTitle: 'Quick quiz',
    worked: 'Worked example', loading: 'Loading...', quizCheck: 'Submit the quiz',
    quizIntro: 'Answer the questions, then submit. No answers are shown here: if the score is not enough, review the lesson and try again.',
    quizDoneTag: 'Quiz passed', quizDoneBody: 'You passed the lesson quiz. The lesson is complete and the next one is open.',
    quizRetry: 'Not enough to pass. Review the lesson and try again.',
    contactUs: 'Talk to us', lessonDoneTag: 'Lesson complete', lessonNotDone: 'Lesson not complete',
    lessonOpenHint: 'Pass the lesson quiz and the next lesson opens.', attempted: 'Attempt used',
    goProfile: 'Go to my profile', unitLockedTitle: 'This unit is still locked', unitLockedBody: 'A unit opens after you pass the previous unit quiz.', triesLeft1: '1 attempt left.', triesLeft2: '2 attempts left.', triesOver: 'Your attempts are used up',
    triesOverBody: 'This quiz allows two attempts, and both are used without reaching the pass mark.',
    quizCorrectOnly: 'The correct answers are marked below.', retryBtn: 'Try again', quizScore: 'Your score', quizRight: 'Correct', quizWrong: 'Not quite',
    quizFirst: 'Answer the quiz first', sources: 'Sources', quizNeedAll: 'Answer every question first',
    unitQuiz: 'Unit quiz', finalQuiz: 'Final quiz', quizLocked: 'The quiz is still locked',
    quizLockedUnit: 'This quiz opens after you finish the unit\'s lessons.', quizLockedFinal: 'The final quiz opens after you pass all three unit quizzes.',
    quizIntro2: 'Every question is multiple choice.', quizPassRule: 'Pass mark {n}%.', quizAlreadyPassed: 'You already passed this quiz.',
    quizPassed: 'Passed', quizFailed: 'Not enough correct answers — review the lesson and try again.', unitPassed: 'You passed the unit quiz.',
    finalPassed: 'You finished the whole course.', certTitle: 'Certificate', certSoon: 'Being designed — it appears here when ready.', ready: 'Ready', passedTag: 'Passed', quizMissing: 'This quiz does not exist.'
  } : {
    register: 'سجّلي في الكورس', registered: 'مسجّلة', goProfile: 'روحي لبروفايلي',
    openCourse: 'افتحي الكورس', soon: 'قريبًا', soonBtn: 'التسجيل هيفتح قريبًا',
    units: 'وحدات', lessons: 'دروس', level: 'المستوى', progress: 'تقدمك',
    lessonWord: 'دروس', of: 'من', done: 'خلصتيه', locked: 'مقفول',
    lockedTitle: 'الدرس ده لسه مقفول', lockedBody: 'الدروس بتفتح بالترتيب. خليكي مخلّصة الدرس اللي قبله الأول.',
    openPrev: 'افتحي الدرس اللي قبله', backCourse: 'ارجعي للكورس',
    loginFirst: 'سجلي دخولك الأول، وبعدها سجّلي في الكورس.', complete: 'أيوه، خلصت الدرس',
    completed: 'خلصتي الدرس ده', nextUnlocked: 'الدرس اللي بعده اتفتح.', next: 'اللي بعده', prev: 'السابق',
    inLesson: 'في الدرس ده هتعملي', discuss: 'وقفة ونقاش', videoHint: 'المكان محجوز لفيديو الشرح',
    myCourses: 'كورساتي', continueBtn: 'كملي من حيث وقفتي', coursePage: 'صفحة الكورس',
    noCourses: 'لسه مفيش كورسات في بروفايلك.', browse: 'شوفي الكورسات', loadErr: 'حصلت مشكلة، جربي تاني.',
    unitWord: 'الوحدة', video: 'فيديو تعريفي', taskTitle: 'تطبيق عملي', quiz: 'اختبار الوحدة',
    finished: 'خلصتي الكورس', lessonsDone: 'دروس مكتملة', notEnrolled: 'لسه مش مسجّلة في الكورس ده.',
    regFirst: 'سجّلي الأول، وبعدها المحتوى بيفتح من بروفايلك.',
    quizTitle: 'اختبار صغير',
    worked: 'مثال حسابي', loading: 'بيتحمّل…', quizCheck: 'سلّمي الاختبار',
    quizIntro: 'جاوبي على الأسئلة وسلّمي. مفيش تصحيح بيظهر هنا: لو الدرجة مش كفاية، راجعي الدرس وجرّبي تاني.',
    quizDoneTag: 'الاختبار عدّى', quizDoneBody: 'عدّيتي اختبار الدرس، والدرس مكتمل واللي بعده اتفتح.',
    quizRetry: 'الدرجة مش كفاية للنجاح. راجعي الدرس وجرّبي تاني.',
    contactUs: 'كلّمينا', lessonDoneTag: 'الدرس مكتمل', lessonNotDone: 'الدرس مش مكتمل',
    lessonOpenHint: 'حلّي اختبار الدرس، ولما تعدّي يتفتح اللي بعده.', attempted: 'اتحل',
    goProfile: 'روحي للبروفايل', unitLockedTitle: 'الوحدة دي لسه مقفولة', unitLockedBody: 'الوحدة بتفتح بعد ما تعدّي اختبار الوحدة اللي قبلها.', triesLeft1: 'فاضلك محاولة واحدة.', triesLeft2: 'فاضلك محاولتين.', triesOver: 'خلصت محاولاتك',
    triesOverBody: 'الاختبار ده بيتحل مرتين، وخلصت المحاولتين من غير ما توصلي للدرجة المطلوبة.',
    quizCorrectOnly: 'الإجابات الصح معلّمة تحت.', retryBtn: 'جرّبي تاني', quizScore: 'نتيجتك', quizRight: 'صح', quizWrong: 'غلط',
    quizFirst: 'جاوبي على الاختبار الأول', sources: 'المصادر', quizNeedAll: 'جاوبي على كل الأسئلة الأول',
    unitQuiz: 'اختبار الوحدة', finalQuiz: 'الاختبار النهائي', quizLocked: 'الاختبار لسه مقفول',
    quizLockedUnit: 'الاختبار بيفتح بعد ما تخلّصي دروس الوحدة.', quizLockedFinal: 'الاختبار النهائي بيفتح بعد ما تنجحي في اختبارات الوحدات التلاتة.',
    quizIntro2: 'كل الأسئلة اختيار من متعدد.', quizPassRule: 'النجاح من {n}٪.', quizAlreadyPassed: 'إنتي نجحتي في الاختبار ده قبل كده.',
    quizPassed: 'نجحتي', quizFailed: 'محتاجة تجاوبي صح أكتر — راجعي الدرس وجرّبي تاني.', unitPassed: 'نجحتي في اختبار الوحدة.',
    finalPassed: 'خلصتي الكورس كله.', certTitle: 'الشهادة', certSoon: 'بتتصمم — هتظهر هنا أول ما تخلص.', ready: 'جاهز', passedTag: 'نجحتي', quizMissing: 'الاختبار ده مش موجود.'
  };
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function num(n) { return isEn ? String(n) : ar(n); }
  function t(o) { return o ? (isEn ? o.en : o.ar) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function $(id) { return document.getElementById(id); }

  // ---------- البيانات (هيكل مؤقت، النصوص مكانها) ----------
  function lesson(u, i) {
    return {
      id: 'u' + u + '-l' + i, minutes: i === 1 ? 12 : 9,
      title: { ar: i === 1 ? 'اسم الدرس الأول' : 'اسم الدرس التاني', en: i === 1 ? 'First lesson' : 'Second lesson' },
      will: { ar: ['هدف من أهداف الدرس', 'هدف تاني', 'هدف تالت'], en: ['A goal for this lesson', 'A second goal', 'A third goal'] },
      blocks: [
        { h: { ar: 'عنوان الجزء الأول', en: 'Part one' }, p: { ar: 'هنا بيتحط شرح الجزء، بنفس أسلوب الكورس ولغة المتدربات.', en: 'The explanation goes here, in the course voice and language.' } },
        { h: { ar: 'عنوان الجزء التاني', en: 'Part two' }, p: { ar: 'جزء تاني من الشرح، أو مثال عملي من حياتها، أو خطوة بتعملها بنفسها.', en: 'A second part: a worked example, or a step she does herself.' } }
      ],
      discuss: { ar: 'سؤال نقاش للدرس: هنا بيتحط السؤال اللي المتدربات يتناقشوا فيه بعد الدرس.', en: 'A discussion question for the lesson goes here.' }
    };
  }
  function unit(n) {
    return {
      n: n,
      title: { ar: 'اسم الوحدة', en: 'Unit title' },
      intro: { ar: 'سطر بيوصّف الوحدة في جملة واحدة.', en: 'One line describing the unit.' },
      minutes: 45,
      will: { ar: ['هدف أول من أهداف الوحدة', 'هدف تاني', 'هدف تالت', 'هدف رابع'], en: ['First goal of the unit', 'Second goal', 'Third goal', 'Fourth goal'] },
      task: {
        title: { ar: 'اسم التطبيق', en: 'Task title' },
        lead: { ar: 'وصف قصير للتطبيق: إيه اللي المتدربة هتعمله في بيتها أو في شغلها، وإيه اللي هترفعه للفريق.', en: 'A short description of the task: what she does at home or at work, and what she uploads.' },
        steps: { ar: ['الخطوة الأولى في التطبيق', 'الخطوة التانية', 'الخطوة التالتة'], en: ['First step of the task', 'Second step', 'Third step'] }
      },
      quiz: 6,
      lessons: [lesson(n, 1), lesson(n, 2)]
    };
  }
  var COURSES = [
    {
      slug: 'saving-energy', open: true,
      kicker: { ar: 'الكورس الأول', en: 'First course' },
      title: { ar: 'عنوان الكورس', en: 'Course title' },
      desc: { ar: 'وصف قصير للكورس: بيتكلم عن إيه، ولمين، وإيه اللي المتعلمة هتخرج بيه بعد ما تخلصه. الوصف ده هو اللي بيظهر على الكارت قبل التسجيل.', en: 'A short description of the course: what it covers, who it is for, and what she takes away. This is what the card shows before registration.' },
      level: { ar: 'مبتدئ', en: 'Beginner' },
      units: [unit(1), unit(2), unit(3)]
    },
    { slug: 'course-2', open: false, kicker: { ar: 'الكورس التاني', en: 'Second course' }, title: { ar: 'عنوان الكورس التاني', en: 'Second course title' }, desc: { ar: 'وصف قصير للكورس التاني. المحتوى لسه بيتجهز، فالكارت بيظهر «قريبًا».', en: 'A short description of the second course. The content is being prepared, so the card shows "coming soon".' }, level: { ar: 'مبتدئ', en: 'Beginner' }, units: [] },
    { slug: 'course-3', open: false, kicker: { ar: 'الكورس التالت', en: 'Third course' }, title: { ar: 'عنوان الكورس التالت', en: 'Third course title' }, desc: { ar: 'وصف قصير للكورس التالت. نفس الشكل، ولما المحتوى يبقى جاهز بيتفتح التسجيل.', en: 'A short description of the third course. Same shape; registration opens when the content is ready.' }, level: { ar: 'متوسط', en: 'Intermediate' }, units: [] }
  ];
  // الكورس الحقيقي بيتحمّل من js/course-renewable.js لو موجود
  if (window.SIE_COURSE_RENEWABLE) { COURSES[0] = window.SIE_COURSE_RENEWABLE; }

  function bySlug(slug) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].slug === slug) return COURSES[i]; return null; }
  function allLessons(c) { var out = []; c.units.forEach(function (u) { u.lessons.forEach(function (l) { out.push(l); }); }); return out; }
  function totalMinutes(c) { return allLessons(c).reduce(function (s, l) { return s + l.minutes; }, 0); }

  // ---------- حالة المتعلمة ----------
  var state = { user: null, enrolled: [], done: [] };
  function isEnrolled(slug) { return state.enrolled.indexOf(slug) !== -1; }
  function isDone(slug, id) { return state.done.indexOf(slug + '|' + id) !== -1; }
  function progress(c) {
    var all = allLessons(c), n = all.filter(function (l) { return isDone(c.slug, l.id); }).length;
    var unitsPassed = 0;
    c.units.forEach(function (u) { if (isDone(c.slug, 'quiz-u' + u.n)) unitsPassed++; });
    var finalPassed = isDone(c.slug, 'quiz-final') ? 1 : 0;
    var total = all.length + c.units.length + 1;
    var done = n + unitsPassed + finalPassed;
    var pct = total ? Math.round(done * 100 / total) : 0;
    if (!finalPassed) pct = Math.min(pct, 99);
    return { done: done, total: total, pct: pct };
  }
  function lockOf(c, id) {
    var all = allLessons(c), idx = -1, i;
    for (i = 0; i < all.length; i++) if (all[i].id === id) idx = i;
    if (idx <= 0) return null;
    for (i = 0; i < idx; i++) if (!isDone(c.slug, all[i].id)) return all[i];
    return null;
  }
  function nextLesson(c) {
    var all = allLessons(c);
    for (var i = 0; i < all.length; i++) if (!isDone(c.slug, all[i].id)) return all[i];
    return null;
  }

  function load() {
    if (!window.sbClient) return Promise.resolve();
    return window.sbClient.auth.getSession().then(function (r) {
      var s = r && r.data ? r.data.session : null;
      state.user = s && s.user ? s.user : null;
      if (!state.user) return;
      return Promise.all([
        window.sbClient.from('enrollments').select('course_slug'),
        window.sbClient.from('lesson_progress').select('course_slug,lesson_id')
      ]).then(function (rs) {
        state.enrolled = (rs[0] && rs[0].data ? rs[0].data : []).map(function (x) { return x.course_slug; });
        state.done = (rs[1] && rs[1].data ? rs[1].data : []).map(function (x) { return x.course_slug + '|' + x.lesson_id; });
      });
    }).catch(function () { /* مش مسجلة دخول */ });
  }

  function register(slug, btn) {
    if (!state.user) { location.href = 'login.html?next=' + encodeURIComponent('course.html?c=' + slug); return; }
    btn.disabled = true;
    window.sbClient.rpc('enroll_course', { p_slug: slug }).then(function (r) {
      if (r.error) { btn.disabled = false; alert(T.loadErr); return; }
      if (state.enrolled.indexOf(slug) === -1) state.enrolled.push(slug);
      location.href = 'course.html?c=' + encodeURIComponent(slug);
    });
  }
  function complete(slug, id, btn) {
    btn.disabled = true;
    window.sbClient.rpc('complete_lesson', { p_slug: slug, p_lesson: id }).then(function (r) {
      if (r.error) { btn.disabled = false; alert(T.loadErr); return; }
      location.reload();
    });
  }

  // ---------- الكارتالوج ----------
  function videoBox(label, vid) {
    if (vid) {
      return '<div class="lesson-video" style="position:relative;width:100%;aspect-ratio:16/9;margin:22px 0 26px;border-radius:18px;overflow:hidden;background:#03211f;box-shadow:0 18px 40px rgba(3,32,31,.28)">' +
        '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(vid) + '?rel=0" title="' + esc(label) + '" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>';
    }
    return '<div class="cat-video"><span class="cat-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span><b>' + esc(label) + '</b><i>' + esc(T.videoHint) + '</i></div>';
  }
  function card(c) {
    var enrolled = isEnrolled(c.slug), all = allLessons(c);
    var h = '<article class="cat-card' + (enrolled ? ' is-enrolled' : '') + (c.open ? '' : ' is-soon') + '">';
    h += videoBox(t(c.title));
    h += '<div class="cat-body">';
    h += '<div class="cat-head"><span class="cat-kicker">' + esc(t(c.kicker)) + '</span>';
    if (enrolled) h += '<span class="badge badge-ok">' + esc(T.registered) + '</span>';
    else if (!c.open) h += '<span class="badge">' + esc(T.soon) + '</span>';
    h += '</div>';
    h += '<h3>' + esc(t(c.title)) + '</h3><p>' + esc(t(c.desc)) + '</p>';
    if (c.open) {
      h += '<div class="chips cat-chips">' +
        '<span class="chip">' + num(c.units.length) + ' ' + esc(T.units) + '</span>' +
        '<span class="chip">' + num(all.length) + ' ' + esc(T.lessons) + '</span>' +
        '<span class="chip">' + esc(t(c.level)) + '</span></div>';
    }
    h += '<div class="cat-foot">';
    if (!c.open) h += '<span class="btn btn-outline is-off">' + esc(T.soonBtn) + '</span>';
    else if (enrolled) h += '<a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.openCourse) + '</a>';
    else h += '<button type="button" class="btn btn-solid" data-reg="' + esc(c.slug) + '">' + esc(T.register) + '</button>';
    h += '</div></div></article>';
    return h;
  }
  function renderCatalogue() {
    var root = $('courseCatalogue');
    if (!root) return;
    root.innerHTML = '<div class="cat-grid">' + COURSES.filter(function(c){return c.units&&c.units.length;}).map(card).join('') + '</div>';
    Array.prototype.forEach.call(root.querySelectorAll('[data-reg]'), function (b) {
      b.addEventListener('click', function () { register(b.getAttribute('data-reg'), b); });
    });
  }

  // ---------- صفحة الكورس ----------
  function renderCourse(slug) {
    var c = bySlug(slug) || COURSES[0];
    var root = $('courseRoot');
    if (!root) return;
    var ht = $('courseHeroTitle'), hd = $('courseHeroDesc'), hk = $('courseHeroKicker'), hc = $('courseHeroChips');
    if (ht) ht.textContent = t(c.title);
    if (hd) hd.textContent = t(c.desc);
    if (hk) hk.textContent = t(c.kicker);
    if (hc) hc.innerHTML = '<span class="chip">' + num(c.units.length) + ' ' + esc(T.units) + '</span><span class="chip">' + num(allLessons(c).length) + ' ' + esc(T.lessons) + '</span><span class="chip">' + esc(t(c.level)) + '</span>';
    document.title = t(c.title) + ' | ' + (isEn ? 'She Is Energy' : 'هي طاقة');
    if (!isEnrolled(c.slug)) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.notEnrolled) + '</h2><p>' + esc(T.regFirst) + '</p>' +
        '<div class="cat-foot">' + (c.open ? '<button type="button" class="btn btn-solid" data-reg="' + esc(c.slug) + '">' + esc(T.register) + '</button>' : '') +
        '<a class="btn btn-outline" href="courses.html">' + esc(T.browse) + '</a></div></div>';
      Array.prototype.forEach.call(root.querySelectorAll('[data-reg]'), function (b) {
        b.addEventListener('click', function () { register(b.getAttribute('data-reg'), b); });
      });
      return;
    }
    var p = progress(c), all = allLessons(c), nx = nextLesson(c);
    var h = '<div class="panel progress-panel"><div><b>' + esc(T.progress) + '</b><span>' + num(p.done) + ' ' + esc(T.of) + ' ' + num(p.total) + ' ' + esc(T.lessons) + '</span></div>' +
      '<div class="pbar"><i style="width:' + p.pct + '%"></i></div><span class="pnum">' + num(p.pct) + (isEn ? '%' : '٪') + '</span></div>';
    if (nx) h += '<div class="cat-foot start-row"><a class="btn btn-solid" href="lesson.html?c=' + esc(c.slug) + '&l=' + esc(nx.id) + '">' + esc(p.done ? T.continueBtn : T.openCourse) + '</a></div>';
    c.units.forEach(function (u) {
      h += '<section class="unit-block"><div class="unit-head"><span class="step-num">' + num(u.n) + '</span><div><h3>' + esc(T.unitWord) + ' ' + num(u.n) + ': ' + esc(t(u.title)) + '</h3><p>' + esc(t(u.intro)) + '</p></div></div>';
      h += '<div class="lesson-list">';
      u.lessons.forEach(function (l, i) {
        var done = isDone(c.slug, l.id), lock = lockOf(c, l.id);
        h += '<div class="lesson-row' + (lock ? ' is-locked' : '') + (done ? ' is-done' : '') + '">' +
          '<span class="lr-ico">' + (done ? '✓' : lock ? '🔒' : num(u.n) + '.' + num(i + 1)) + '</span>' +
          '<span class="lr-main"><b>' + esc(t(l.title)) + '</b><i>' + (done ? esc(T.done) : lock ? esc(T.locked) : num(l.minutes) + ' ' + (isEn ? 'min' : 'دقيقة')) + '</i></span>' +
          (lock ? '<span class="lr-go is-locked" aria-label="' + esc(T.locked) + '" title="' + esc(T.locked) + '">&#128274;</span>' : '<a class="lr-go" href="lesson.html?c=' + esc(c.slug) + '&l=' + esc(l.id) + '">' + (done ? esc(T.openCourse) : esc(T.next)) + '</a>') +
          '</div>';
      });
      var uq = 'u' + u.n, uDone = unitAllDone(c, u), uPass = quizPassed(c.slug, uq), uTries = attemptCount(c.slug, uq);
      var uState = uPass ? T.passedTag : (uTries >= MAX_TRIES ? T.triesOver : uDone ? (uTries ? (MAX_TRIES - uTries === 1 ? T.triesLeft1 : T.triesLeft2) : T.ready) : T.locked);
      h += '<div class="lesson-row is-quiz' + (uPass ? ' is-done' : '') + '"><span class="lr-ico">' + (uPass ? '✓' : '?') + '</span><span class="lr-main"><b>' + esc(T.unitQuiz) + ' ' + num(u.n) + '</b><i>' + esc(uState) + '</i></span>' +
        (uDone && uTries < MAX_TRIES ? '<a class="lr-go" href="quiz.html?c=' + esc(c.slug) + '&q=' + uq + '">' + esc(uPass ? T.openCourse : T.ready) + '</a>' : '<span class="lr-go is-locked" aria-label="' + esc(T.locked) + '" title="' + esc(T.locked) + '">&#128274;</span>') + '</div>';
      h += '</div></section>';
    });
    var fPass = quizPassed(c.slug, 'final'), fOpen = allUnitsPassed(c), fTries = attemptCount(c.slug, 'final');
    var fState = fPass ? T.passedTag : (fTries >= MAX_TRIES ? T.triesOver : fOpen ? (fTries ? (MAX_TRIES - fTries === 1 ? T.triesLeft1 : T.triesLeft2) : T.ready) : T.locked);
    h += '<section class="unit-block final-block"><div class="unit-head"><span class="step-num">★</span><div><h3>' + esc(T.finalQuiz) + '</h3><p>' + esc(isEn ? 'Covers all three units.' : 'على الوحدات التلاتة كلها.') + '</p></div></div>';
    h += '<div class="lesson-row is-quiz' + (fPass ? ' is-done' : '') + '"><span class="lr-ico">' + (fPass ? '✓' : '★') + '</span><span class="lr-main"><b>' + esc(T.finalQuiz) + '</b><i>' + esc(fState) + '</i></span>' +
      (fOpen && fTries < MAX_TRIES ? '<a class="lr-go" href="quiz.html?c=' + esc(c.slug) + '&q=final">' + esc(fPass ? T.openCourse : T.ready) + '</a>' : '<span class="lr-go is-locked" aria-label="' + esc(T.locked) + '" title="' + esc(T.locked) + '">&#128274;</span>') + '</div></section>';
    root.innerHTML = h;
  }

  // ---------- صفحة الدرس ----------
  function renderLesson(slug, id) {
    var c = bySlug(slug) || COURSES[0];
    var root = $('lessonRoot');
    if (!root) return;
    var all = allLessons(c), idx = -1, i;
    for (i = 0; i < all.length; i++) if (all[i].id === id) idx = i;
    if (idx < 0) idx = 0;
    var l = all[idx], u = null;
    document.title = t(l.title) + ' | ' + t(c.title) + ' | ' + (isEn ? 'She Is Energy' : 'هي طاقة');
    c.units.forEach(function (uu) { uu.lessons.forEach(function (ll) { if (ll.id === l.id) u = uu; }); });
    if (!isEnrolled(c.slug)) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.notEnrolled) + '</h2><p>' + esc(T.regFirst) + '</p><div class="cat-foot"><a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.openCourse) + '</a></div></div>';
      return;
    }
    var lUnit = unitOfLesson(c, l.id), unitBlocked = null;
    if (lUnit) {
      var li = c.units.indexOf(lUnit);
      if (li > 0 && !quizPassed(c.slug, 'u' + c.units[li - 1].n)) unitBlocked = c.units[li - 1];
    }
    if (unitBlocked) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.unitLockedTitle) + '</h2><p>' + esc(T.unitLockedBody) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="quiz.html?c=' + esc(c.slug) + '&q=u' + esc(String(unitBlocked.n)) + '">' + esc(T.unitQuiz + ' ' + num(unitBlocked.n)) + '</a>' +
        '<a class="btn btn-outline" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div></div>';
      return;
    }
    var lock = lockOf(c, l.id);
    if (lock) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.lockedTitle) + '</h2><p>' + esc(T.lockedBody) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="lesson.html?c=' + esc(c.slug) + '&l=' + esc(lock.id) + '">' + esc(T.openPrev) + '</a>' +
        '<a class="btn btn-outline" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div></div>';
      return;
    }
    var done = isDone(c.slug, l.id), nx = idx + 1 < all.length ? all[idx + 1] : null;
    var h = '<div class="crumbs"><a href="courses.html">' + esc(isEn ? 'Courses' : 'الكورسات') + '</a><span>/</span><a href="course.html?c=' + esc(c.slug) + '">' + esc(t(c.title)) + '</a><span>/</span><span>' + esc(t(l.title)) + '</span></div>';
    h += '<h1 class="lesson-h1">' + esc(t(l.title)) + '</h1>';
    h += '<div class="lesson-meta"><span>' + num(l.minutes) + ' ' + (isEn ? 'min read' : 'دقيقة قراية') + '</span><span>' + esc(T.unitWord) + ' ' + num(u.n) + ': ' + esc(t(u.title)) + '</span><span>' + (isEn ? 'Lesson ' : 'درس ') + num(idx + 1) + ' ' + esc(T.of) + ' ' + num(all.length) + '</span>' + (done ? '<span class="is-done-tag">' + esc(T.done) + '</span>' : '') + '</div>';
    h += videoBox(t(l.title), isEn ? null : l.video);
    h += '<div class="inlesson"><b>' + esc(T.inLesson) + '</b><ul>' + t(l.will).map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div>';
    l.blocks.forEach(function (b) {
      h += '<h2 class="lesson-h2">' + esc(t(b.h)) + '</h2>';
      if (b.p) h += '<p class="lesson-p">' + esc(t(b.p)) + '</p>';
      if (b.list) h += '<ul class="lesson-bullets">' + t(b.list).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      if (b.calc) {
        var lines = t(b.calc);
        h += '<div class="lesson-calc"><b>' + esc(T.worked) + '</b>' + lines.map(function (x, i) {
          var ltr = /^[\u0660-\u0669\u06F0-\u06F9\d]/.test(x) ? ' dir="ltr"' : '';
          return '<div class="calc-line' + (i === lines.length - 1 ? ' is-result' : '') + '"' + ltr + '>' + esc(x) + '</div>';
        }).join('') + '</div>';
      }
    });
    h += quizBlock(l, c);
    h += sourcesBlock(l, c);
    if (l.discuss) h += '<div class="discuss"><b>' + esc(T.discuss) + '</b><p>' + esc(t(l.discuss)) + '</p></div>';
    h += '<div class="complete-bar' + (done ? ' is-done' : '') + '"><div><b>' + esc(done ? T.lessonDoneTag : T.lessonNotDone) + '</b><i>' + esc(done ? T.nextUnlocked : T.lessonOpenHint) + '</i></div>';
    if (done && nx) h += '<a class="btn btn-solid" href="lesson.html?c=' + esc(c.slug) + '&l=' + esc(nx.id) + '">' + esc(T.next) + '</a>';
    h += '</div>';
    h += '<div class="lesson-nav">' + (idx > 0 ? '<a class="btn btn-outline" href="lesson.html?c=' + esc(c.slug) + '&l=' + esc(all[idx - 1].id) + '">' + esc(T.prev) + '</a>' : '<a class="btn btn-outline" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a>') +
      (idx > 0 ? '<a class="btn btn-outline" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a>' : '') + '</div>';
    root.innerHTML = h;
    var qc = $('quizCheck');
    if (qc) qc.addEventListener('click', function () { submitQuiz(c, l, qc); });
  }

  // ---------- الاختبار والمصادر ----------
  function sourcesBlock(l, c) {
    if (!l.sources || !l.sources.length || !c.sources) return '';
    var h = '<section class="lesson-sources"><b>' + esc(T.sources) + '</b><ul>';
    l.sources.forEach(function (k) {
      var s = c.sources[k];
      if (!s) return;
      h += '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(isEn ? (s.labelEn || s.label) : s.label) + '</a></li>';
    });
    return h + '</ul></section>';
  }

  // ---------- اختبار الدرس: مرة بعد مرة لحد النجاح، من غير أي تصحيح ----------
  function quizBlock(l, c) {
    if (!l.quiz || !l.quiz.length) return '';
    if (isDone(c.slug, l.id)) {
      return '<section class="lesson-quiz" id="lessonQuiz"><h2 class="lesson-h2">' + esc(T.quizTitle) + '</h2>' +
        '<div class="panel notice quiz-passed"><b>' + esc(T.quizDoneTag) + '</b><p>' + esc(T.quizDoneBody) + '</p></div></section>';
    }
    var h = '<section class="lesson-quiz" id="lessonQuiz"><h2 class="lesson-h2">' + esc(T.quizTitle) + '</h2><p class="quiz-intro">' + esc(T.quizIntro) + '</p>';
    l.quiz.forEach(function (q, qi) {
      h += '<div class="quiz-q" data-q="' + qi + '"><p class="qq-text"><span class="qq-num">' + num(qi + 1) + '</span>' + esc(t(q.q)) + '</p><div class="qq-opts">';
      t(q.options).forEach(function (opt, oi) {
        h += '<label class="qq-opt"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + esc(opt) + '</span></label>';
      });
      h += '</div></div>';
    });
    h += '<button type="button" class="btn btn-solid" id="quizCheck">' + esc(T.quizCheck) + '</button>';
    h += '<p class="quiz-score" id="quizScore" hidden></p></section>';
    return h;
  }

  function submitQuiz(c, l, btn) {
    var qs = document.querySelectorAll('#lessonQuiz .quiz-q'), right = 0, answered = 0;
    Array.prototype.forEach.call(qs, function (el, qi) {
      var picked = el.querySelector('input:checked');
      if (!picked) return;
      answered++;
      if (Number(picked.value) === l.quiz[qi].correct) right++;
    });
    var score = $('quizScore');
    if (answered < qs.length) {
      if (score) { score.hidden = false; score.className = 'quiz-score is-no'; score.textContent = T.quizNeedAll; }
      return;
    }
    var pct = Math.round(right * 100 / qs.length), pass = pct >= (c.passMark || 50);
    if (!pass) {
      if (score) { score.hidden = false; score.className = 'quiz-score is-no'; score.textContent = T.quizRetry; }
      return;
    }
    btn.disabled = true;
    if (score) { score.hidden = false; score.className = 'quiz-score is-ok'; score.textContent = T.quizPassed; }
    window.sbClient.rpc('complete_lesson', { p_slug: c.slug, p_lesson: l.id }).then(function (r) {
      if (r.error) { btn.disabled = false; alert(T.loadErr); return; }
      if (state.done.indexOf(c.slug + '|' + l.id) === -1) state.done.push(c.slug + '|' + l.id);
      location.href = afterLesson(c, l);
    });
  }

  // ---------- اختبارات الوحدات والاختبار النهائي: محاولتين، وتصحيح بعد النجاح ----------
  function quizPassed(slug, key) { return isDone(slug, 'quiz-' + key); }
  function passMarkFor(c, key) { return key === 'final' ? (c.finalMark || 70) : (c.passMark || 50); }
  function unitOfLesson(c, id) {
    var out = null;
    c.units.forEach(function (u) { u.lessons.forEach(function (l) { if (l.id === id) out = u; }); });
    return out;
  }
  function afterLesson(c, l) {
    var all = allLessons(c), idx = -1, i;
    for (i = 0; i < all.length; i++) if (all[i].id === l.id) idx = i;
    if (idx + 1 < all.length) return 'lesson.html?c=' + c.slug + '&l=' + all[idx + 1].id;
    var u = unitOfLesson(c, l.id);
    if (u && !quizPassed(c.slug, 'u' + u.n)) return 'quiz.html?c=' + c.slug + '&q=u' + u.n;
    if (u) {
      var k = c.units.indexOf(u);
      if (k + 1 < c.units.length) return 'lesson.html?c=' + c.slug + '&l=' + c.units[k + 1].lessons[0].id;
    }
    return 'quiz.html?c=' + c.slug + '&q=final';
  }
  function afterQuiz(c, key) {
    if (key === 'final') return 'profile.html';
    var n = Number(key.slice(1));
    if (c.units[n]) return 'lesson.html?c=' + c.slug + '&l=' + c.units[n].lessons[0].id;
    return 'quiz.html?c=' + c.slug + '&q=final';
  }
  function attemptCount(slug, key) {
    var pre = slug + '|quiztry-' + key + '-', n = 0;
    state.done.forEach(function (x) { if (x.indexOf(pre) === 0) n++; });
    return n;
  }
  function recordAttempt(slug, key, n) {
    return window.sbClient.rpc('complete_lesson', { p_slug: slug, p_lesson: 'quiztry-' + key + '-' + n }).then(function (r) {
      if (!r.error && state.done.indexOf(slug + '|quiztry-' + key + '-' + n) === -1) state.done.push(slug + '|quiztry-' + key + '-' + n);
      return r;
    });
  }
  function unitAllDone(c, u) { return u.lessons.every(function (l) { return isDone(c.slug, l.id); }); }
  function allUnitsPassed(c) { return c.units.every(function (u) { return quizPassed(c.slug, 'u' + u.n); }); }
  function quizQuestions(c, key) { return (c.quizzes && c.quizzes[key]) || []; }
  var MAX_TRIES = 2;

  function renderQuizPage(slug, key) {
    var c = bySlug(slug) || COURSES[0];
    var root = $('quizRoot');
    if (!root) return;
    var qs = quizQuestions(c, key);
    var isFinal = key === 'final';
    var unit = null;
    c.units.forEach(function (u) { if (key === 'u' + u.n) unit = u; });
    var label = isFinal ? T.finalQuiz : (T.unitQuiz + ' ' + num(unit ? unit.n : ''));
    document.title = label + ' | ' + t(c.title) + ' | ' + (isEn ? 'She Is Energy' : 'هي طاقة');

    if (!isEnrolled(c.slug)) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.notEnrolled) + '</h2><p>' + esc(T.regFirst) + '</p><div class="cat-foot"><a class="btn btn-solid" href="courses.html">' + esc(T.browse) + '</a></div></div>';
      return;
    }
    if (!qs.length) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.quizMissing) + '</h2><div class="cat-foot"><a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div></div>';
      return;
    }
    var open = isFinal ? allUnitsPassed(c) : (unit && unitAllDone(c, unit));
    if (!open) {
      root.innerHTML = '<div class="panel notice"><h2>' + esc(T.quizLocked) + '</h2><p>' + esc(isFinal ? T.quizLockedFinal : T.quizLockedUnit) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div></div>';
      return;
    }
    var passed = quizPassed(c.slug, key), tries = attemptCount(c.slug, key);
    var head = '<h1 class="lesson-h1">' + esc(label) + '</h1>';
    if (passed) {
      root.innerHTML = head + '<div class="panel notice quiz-passed"><b>' + esc(T.quizAlreadyPassed) + '</b><p>' + esc(isFinal ? T.finalPassed : T.unitPassed) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div></div>';
      return;
    }
    if (tries >= MAX_TRIES) {
      root.innerHTML = head + '<div class="panel notice"><b>' + esc(T.triesOver) + '</b><p>' + esc(T.triesOverBody) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a>' +
        '<a class="btn btn-outline" href="contact.html">' + esc(T.contactUs) + '</a></div></div>';
      return;
    }
    var h = head;
    if (unit) h += '<p class="quiz-unit-name">' + esc(t(unit.title)) + '</p>';
    h += '<section class="lesson-quiz" id="lessonQuiz">';
    qs.forEach(function (q, qi) {
      h += '<div class="quiz-q" data-q="' + qi + '"><p class="qq-text"><span class="qq-num">' + num(qi + 1) + '</span>' + esc(t(q.q)) + '</p><div class="qq-opts">';
      t(q.options).forEach(function (opt, oi) {
        h += '<label class="qq-opt" data-opt="' + oi + '"><input type="radio" name="q' + qi + '" value="' + oi + '"><span>' + esc(opt) + '</span></label>';
      });
      h += '</div><p class="qq-fb" hidden></p></div>';
    });
    h += '<button type="button" class="btn btn-solid" id="quizCheck">' + esc(T.quizCheck) + '</button><p class="quiz-score" id="quizScore" hidden></p></section>';
    root.innerHTML = h;
    var qc = $('quizCheck');
    if (qc) qc.addEventListener('click', function () { checkQuizPage(c, key, qs, qc); });
  }

  function checkQuizPage(c, key, qs, btn) {
    var els = document.querySelectorAll('#lessonQuiz .quiz-q'), right = 0, answered = 0;
    var picks = [];
    Array.prototype.forEach.call(els, function (el, qi) {
      var picked = el.querySelector('input:checked');
      picks[qi] = picked ? Number(picked.value) : -1;
      if (!picked) return;
      answered++;
      if (Number(picked.value) === qs[qi].correct) right++;
    });
    var score = $('quizScore');
    if (answered < els.length) {
      if (score) { score.hidden = false; score.className = 'quiz-score is-no'; score.textContent = T.quizNeedAll; }
      return;
    }
    btn.disabled = true;
    Array.prototype.forEach.call(document.querySelectorAll('#lessonQuiz input'), function (i) { i.disabled = true; });
    var pct = Math.round(right * 100 / els.length);
    var pass = pct >= passMarkFor(c, key);
    var tries = attemptCount(c.slug, key) + 1;
    recordAttempt(c.slug, key, tries).then(function () {
      if (pass) {
        window.sbClient.rpc('complete_lesson', { p_slug: c.slug, p_lesson: 'quiz-' + key }).then(function () {
          if (state.done.indexOf(c.slug + '|quiz-' + key) === -1) state.done.push(c.slug + '|quiz-' + key);
        });
      }
      reviewQuiz(c, key, qs, els, picks, pass, tries, right, pct);
    });
  }

  function reviewQuiz(c, key, qs, els, picks, pass, tries, right, pct) {
    var score = $('quizScore');
    if (score) score.hidden = true;
    var btn0 = $('quizCheck');
    if (btn0) btn0.style.display = 'none';
    var isFinal = key === 'final';
    var result = T.quizScore + ': ' + num(right) + ' ' + T.of + ' ' + num(els.length) + ' (' + num(pct) + (isEn ? '%)' : '٪)') + ' — ' + (pass ? T.quizPassed : T.quizFailed);
    Array.prototype.forEach.call(els, function (el, qi) {
      var correct = qs[qi].correct;
      Array.prototype.forEach.call(el.querySelectorAll('.qq-opt'), function (lab) {
        var oi = Number(lab.getAttribute('data-opt'));
        if (oi === correct) {
          lab.classList.add('is-correct');
          var m = document.createElement('b');
          m.className = 'qq-mark ok';
          m.textContent = T.quizRight;
          lab.appendChild(m);
        } else if (pass && oi === picks[qi]) {
          lab.classList.add('is-wrong');
          var n = document.createElement('b');
          n.className = 'qq-mark no';
          n.textContent = T.quizWrong;
          lab.appendChild(n);
        }
      });
      if (pass) {
        var fb = el.querySelector('.qq-fb');
        var ok = picks[qi] === correct;
        el.classList.add(ok ? 'is-right' : 'is-wrong');
        if (fb) {
          fb.hidden = false;
          fb.className = 'qq-fb ' + (ok ? 'is-ok' : 'is-no');
          fb.textContent = (ok ? T.quizRight : T.quizWrong) + ' — ' + t(qs[qi].why);
        }
      }
    });
    var box = document.createElement('div');
    box.className = 'panel notice' + (pass ? ' quiz-passed' : '');
    var left = MAX_TRIES - tries === 1 ? T.triesLeft1 : T.triesLeft2;
    if (pass) {
      box.innerHTML = '<b>' + esc(isFinal ? T.finalPassed : T.unitPassed) + '</b><p class="is-ok-line">' + esc(result) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="' + esc(afterQuiz(c, key)) + '">' + esc(isFinal ? T.goProfile : T.next) + '</a>' +
        '<a class="btn btn-outline" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div>';
    } else if (tries < MAX_TRIES) {
      box.innerHTML = '<b>' + esc(T.quizCorrectOnly) + '</b><p class="is-no-line">' + esc(result) + '</p><p>' + esc(left) + '</p>' +
        '<div class="cat-foot"><button type="button" class="btn btn-solid" id="retryQuiz">' + esc(T.retryBtn) + '</button>' +
        '<a class="btn btn-outline" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a></div>';
    } else {
      box.innerHTML = '<b>' + esc(T.triesOver) + '</b><p class="is-no-line">' + esc(result) + '</p><p>' + esc(T.triesOverBody) + '</p>' +
        '<div class="cat-foot"><a class="btn btn-solid" href="course.html?c=' + esc(c.slug) + '">' + esc(T.backCourse) + '</a>' +
        '<a class="btn btn-outline" href="contact.html">' + esc(T.contactUs) + '</a></div>';
    }
    var quiz = $('lessonQuiz');
    if (quiz) quiz.parentNode.insertBefore(box, quiz);
    var rt = $('retryQuiz');
    if (rt) rt.addEventListener('click', function () { location.reload(); });
    var btn = $('quizCheck');
    if (btn) btn.hidden = true;
  }

  // ---------- كورساتي في البروفايل ----------
  function renderProfileCourses() {
    var root = $('myCourses');
    if (!root) return;
    var mine = COURSES.filter(function (c) { return isEnrolled(c.slug); });
    if (!mine.length) {
      root.innerHTML = '<p class="profile-empty">' + esc(T.noCourses) + ' <a href="courses.html">' + esc(T.browse) + '</a></p>';
      return;
    }
    root.innerHTML = mine.map(function (c) {
      var p = progress(c), nx = nextLesson(c);
      return '<div class="my-course"><div class="mc-top"><b>' + esc(t(c.title)) + '</b><span class="mc-pct">' + (p.pct >= 100 ? esc(T.finished) : num(p.pct) + (isEn ? '%' : '٪')) + '</span></div>' +
        '<div class="pbar"><i style="width:' + p.pct + '%"></i></div>' +
        '<p class="mc-meta">' + num(p.done) + ' ' + esc(T.of) + ' ' + num(p.total) + ' ' + esc(T.lessonsDone) + '</p>' +
        '<div class="cat-foot">' + (nx ? '<a class="btn btn-solid btn-sm" href="lesson.html?c=' + esc(c.slug) + '&l=' + esc(nx.id) + '">' + esc(T.continueBtn) + '</a>' : '') +
        '<a class="btn btn-outline btn-sm" href="course.html?c=' + esc(c.slug) + '">' + esc(T.coursePage) + '</a></div>' +
        (quizPassed(c.slug, 'final') ? '<div class="cert-box"><b>' + esc(T.certTitle) + '</b><span class="soon-chip">' + esc(T.certSoon) + '</span></div>' : '') + '</div>';
    }).join('');
  }

  // ---------- تشغيل ----------
  var PAGE_ROOT = { catalogue: 'courseCatalogue', course: 'courseRoot', lesson: 'lessonRoot', profile: 'myCourses', quiz: 'quizRoot' };
  function boot() {
    var q = new URLSearchParams(location.search);
    var page = document.body.getAttribute('data-course-page');
    var holder = PAGE_ROOT[page] ? $(PAGE_ROOT[page]) : null;
    if (holder && !holder.innerHTML.trim()) holder.innerHTML = '<p class="profile-empty">' + esc(T.loading) + '</p>';
    load().then(function () {
      if (page === 'catalogue') renderCatalogue();
      else if (page === 'course') renderCourse(q.get('c'));
      else if (page === 'lesson') renderLesson(q.get('c'), q.get('l'));
      else if (page === 'profile') renderProfileCourses();
      else if (page === 'quiz') renderQuizPage(q.get('c'), q.get('q') || 'final');
    }).catch(function () {
      if (holder) holder.innerHTML = '<div class="panel notice"><h2>' + esc(T.loadErr) + '</h2></div>';
    });
    // البروفايل بيتبني بعد ما account.js يخلص
    if (page === 'profile') {
      var tries = 0;
      var iv = setInterval(function () {
        tries++;
        if ($('myCourses')) { clearInterval(iv); renderProfileCourses(); }
        else if (tries > 40) clearInterval(iv);
      }, 150);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.SIECourses = { courses: COURSES, state: state };
})();
