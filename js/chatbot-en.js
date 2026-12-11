// She Is Energy | English answer set for the scripted chatbot.
// Same topics as the Arabic set, written from the site's own English copy.
window.SIE_BOT = {
  lang: 'en',
  ui: { placeholder: 'Type your question…', send: 'Send', chipHead: 'Try asking:' },
  chips: ['about', 'signup', 'courseswhen', 'team'],
  fallback: {
    a: [
      'I do not have a written answer for that one, and I would rather not guess. The team would rather answer you properly than have me improvise.',
      'That one is not in my written answers, and I will not invent an answer for it. Send us a message and a person will reply.'
    ],
    link: { lead: 'You can also reach us from', t: 'the contact page', href: 'contact.html' }
  },
  follow: {
    time: ['when', 'what time', 'when exactly'],
    cost: ['how much', 'cost', 'price', 'paid', 'fees', 'bkam', 'bfeloos'],
    more: ['more', 'details', 'tell me more', 'go on', 'and then']
  },
  intents: [
    { id:'greet', q:'Hello', k:['hello','hi','hey','good morning','good evening','salam','assalam'],
      a:['Hello! I am the She Is Energy chatbot. Ask me about the initiative, the courses or the community.',
         'Hi there! Want to know about the initiative, the courses, or how to create an account?'],
      next:['about','signup','courseswhen'] },

    { id:'howareyou', q:'How are you?', k:['how are you','how is it going','how do you do','are you ok'],
      a:['I am doing well, thanks for asking! I am here to help with anything about the initiative or the site.',
         'All good here. How are you? And if you have a question about She Is Energy, I am ready.'],
      next:['about','courseswhen'] },

    { id:'thanks', q:'Thanks', k:['thanks','thank you','appreciate it'],
      a:['You are welcome. If another question comes up I am here.',
         'Any time. Anything else you would like to know about the site?'],
      next:['courseswhen','contact'] },

    { id:'bye', q:'Goodbye', k:['bye','goodbye','see you','talk later'],
      a:['Goodbye. If you come back with a question, I am here.','See you, and have a good day.'] },

    { id:'name', q:'What is your name?', k:['your name','what are you called','who am i talking to'],
      a:['I am the She Is Energy chatbot, part of the initiative platform. Not a person, but I answer from the information written on this site.',
         'My name is the She Is Energy chatbot. I answer visitors from the site content itself.'],
      next:['botwhat','about'] },

    { id:'botwhat', q:'Are you a bot?', k:['are you a bot','are you human','are you real','are you a robot','what are you'],
      a:['I am the She Is Energy chatbot, answering with written replies from the initiative team, drawn from this site. Not a person, but I answer accurately from what I have.',
         'I am the initiative automatic helper: written answers, nothing invented. Ask me anything about the site.'],
      next:['botai','bothelp'] },

    { id:'botai', q:'Are you an AI?', k:['artificial intelligence','chatgpt','gpt','gemini','smart bot','an ai'],
      a:['Right now I answer from written replies by the team, not an AI model. The smart version that answers from the course content is still being prepared.',
         'Not AI yet: every answer is written and reviewed by the initiative team. The smart version comes after the courses.'],
      next:['botfuture','courseswhen'] },

    { id:'botmade', q:'Who made you?', k:['who made you','who built you','who programmed you','who created you'],
      a:['The She Is Energy team built me as part of the platform, so anyone can get a quick answer without waiting.',
         'I am part of the initiative site, built with the She Is Energy team to help visitors.'],
      next:['team','about'] },

    { id:'about', q:'What is the initiative?', k:['what is the initiative','about the initiative','what is she is energy','who are you','tell me about','what is this initiative'],
      a:['She Is Energy is an initiative working so that Egypt\u2019s girls get their chance to enter renewable energy and achieve their ambitions in it. We raise awareness of women\u2019s rightful place in the field, provide more learning sources and resources, and look for ways to create equal opportunities in education, training and employment.',
         'The initiative is about Egypt\u2019s girls finding their way into renewable energy: awareness of women\u2019s place in the field, more learning sources and resources, and research into equal chances in education, training and employment.'],
      next:['why','goals','signup'] },

    { id:'why', q:'Why women and energy?', k:['why women','why girls','women right','stereotype','why focus on women'],
      a:['Because women have a fundamental right to work in this field and pursue their ambitions, beyond stereotypes. Excluding women, even partially, deprives the country of buried talents and ideas.',
         'Diverse experience produces innovations and improvements that benefit the whole country, so the initiative links women\u2019s place in the field with support for sustainable energy.'],
      next:['goals','about','beliefs'] },

    { id:'beliefs', q:'What do you believe?', k:['what do you believe','your values','your message','mission'],
      a:['We believe women have a fundamental right to work in renewable energy and pursue their ambitions, and that excluding them, even partially, deprives the country of buried talents and ideas.',
         'We believe diverse experience produces innovations and improvements that benefit the whole country. That is not sentiment, it is an investment in the country.'],
      next:['goals','why'] },

    { id:'goals', q:'What are your goals?', k:['goals','your goal','un goals','sdg','sustainable development'],
      a:['We connect women\u2019s empowerment with support for sustainable energy: UN Goal 5, gender equality, and UN Goal 7, affordable and clean energy.',
         'Our goal is to put women\u2019s empowerment next to sustainable energy: Goal 5 for gender equality and Goal 7 for affordable and clean energy.'],
      next:['sdg5','sdg7','about'] },

    { id:'sdg5', q:'What is Goal 5?', k:['goal 5','sdg 5','gender equality'],
      a:['UN Goal 5 is gender equality and empowering all women and girls. We link it to renewable energy, because women entering this field is part of real equality.',
         'Goal 5 means gender equality and empowering women and girls. Linking it to renewable energy means equal chances in this field too.'],
      next:['sdg7','goals'] },

    { id:'sdg7', q:'What is Goal 7?', k:['goal 7','sdg 7','clean energy','sustainable energy'],
      a:['Goal 7 is affordable and clean energy. Renewable energy comes from sources that renew themselves, like the sun and the wind, instead of fuel that runs out.',
         'Goal 7 links energy being available, clean and fairly priced. The initiative believes that gets stronger when women are part of the field.'],
      next:['goals','whatisrenewable'] },

    { id:'whatwedo', q:'What do you actually do?', k:['what do you do','activities','what you offer','your work'],
      a:['We raise awareness of women\u2019s rightful place in the field, provide more learning sources and resources, and look for ways to create equal opportunities in education, training and employment across renewable energy.',
         'Three things: awareness of women\u2019s place in the field, more learning sources and resources, and research into equal chances in education, training and employment.'],
      next:['platform','courseswhen','community'] },

    { id:'newinitiative', q:'When did the initiative start?', k:['when did it start','is it new','how old is the initiative','just started'],
      a:['The initiative is young and grows with every new member, which you can see in the community growing day by day. No dates are published on the site, so ask us if you need details.',
         'We are at the beginning: the platform is live and the community is growing, while the courses and the smart chatbot are still being prepared.'],
      next:['platform','coming','about'] },

    { id:'where', q:'Where are you based?', k:['where are you','location','based','in egypt','address'],
      a:['The initiative is Egyptian and works on Egypt\u2019s girls. There is no office to visit; everything runs on the site and the official channels.',
         'We are an initiative in Egypt, and everything reaches us online: the site, the email, and the initiative accounts.'],
      next:['contact','online'] },

    { id:'free', q:'Does it cost anything?', k:['cost','free','price','pay','fees','money','subscription','charge','courses free','how much','course cost','course price'],
      a:['There are no fees to sign up or to use the site, and the initiative is a community initiative, not a business.',
         'It is free: signing up, the site and the community cost nothing. All we ask is that you join in and learn.'],
      next:['signup','courseswhen'] },

    { id:'team', q:'Who is behind the initiative?', k:['who is behind','the team','founder','who made it','who runs it'],
      a:['She Is Energy is a community initiative run by a volunteer team. For anything about the team or a partnership, message us and we will answer.',
         'A volunteer team runs the initiative, and all official contact goes through the channels on the contact page.'],
      link:{ lead:'Every contact route is on', t:'the contact page', href:'contact.html' },
      next:['volunteer','about'] },

    { id:'audience', q:'Is it only for girls?', k:['only for girls','only women','boys','can men join','who can join','for men'],
      a:['The initiative is aimed at Egypt\u2019s girls, because it works on their chance to enter renewable energy. The site and the community are open to anyone interested in following and learning.',
         'The focus is on Egypt\u2019s girls, because that is the heart of the initiative. Anyone interested in the field can still read the site and follow the accounts.'],
      next:['about','signup'] },

    { id:'age', q:'Is there an age limit?', k:['age limit','how old','too young','too old','minimum age'],
      a:['No age limit is written on the site. What matters is that you are interested in the field and want to learn.',
         'The site is open to anyone interested, and there is no age condition in the sign-up requirements.'],
      next:['signup','audience'] },

    { id:'governorates', q:'Do I have to be from a certain governorate?', k:['governorate','cairo','alexandria','which city','from anywhere'],
      a:['The initiative works on Egypt\u2019s girls as a whole, not one governorate, and everything on the site means you can follow from anywhere.',
         'No particular governorate: the initiative is for all of Egypt, and everything is reached online.'],
      next:['online','about'] },

    { id:'online', q:'Is everything online?', k:['online','remote','in person','where are the classes'],
      a:['Everything is on the site: signing up, the community, and the courses once they open. There are no in-person classes at a published place.',
         'The initiative is fully online. No office and no in-person schedule are published on the site.'],
      next:['platform','courseswhen'] },

    { id:'volunteer', q:'How can I help?', k:['volunteer','can i help','i want to help'],
      a:['We would love that. Email the official address and tell us how you would like to help, and the team will get back to you.',
         'Volunteering is welcome. Send us a message with your background or the area you would like to help in, and we will reply.'],
      next:['contact','partner'] },

    { id:'partner', q:'Can we partner or sponsor?', k:['partner','sponsor','sponsorship','partnership'],
      a:['Absolutely, let us talk. Email the official address with the kind of partnership or sponsorship you have in mind, and the team will reply.',
         'Partnerships go through the initiative team. Send us the details of your idea at the official email.'],
      next:['contact','team'] },

    { id:'contact', q:'How can I reach you?', k:['contact','how do i contact','phone number','call you'],
      a:['The official email is she.is.energy.info@gmail.com, Instagram @she.is.energy_, Facebook She is Energy, YouTube @SheIsEnergy, and the WhatsApp community. There are no phone numbers.',
         'Every route is official: email, Instagram, Facebook, YouTube and the WhatsApp community. There are no phone numbers.'],
      link:{ lead:'All the links are on', t:'the contact page', href:'contact.html' },
      next:['emailofficial','social'] },

    { id:'emailofficial', q:'What is the official email?', k:['official email','your email','email address'],
      a:['The official email is she.is.energy.info@gmail.com, used for questions and account deletion requests.',
         'You can write to she.is.energy.info@gmail.com and we will reply as soon as we can.'],
      next:['contact','deleteaccount'] },

    { id:'social', q:'What are your social accounts?', k:['instagram','facebook','youtube','linkedin','social media'],
      a:['Instagram @she.is.energy_, Facebook She is Energy, and YouTube @SheIsEnergy. All of them are linked on the contact page.',
         'The official accounts are Instagram, Facebook and YouTube, and every link is on the contact page.'],
      next:['whatsapp','contact'] },

    { id:'whatsapp', q:'Is there a WhatsApp group?', k:['whatsapp','group chat','community group'],
      a:['Yes, there is a WhatsApp community you can join from the contact page and ask freely.',
         'The WhatsApp community exists, and the join link is on the contact page.'],
      next:['contact','social'] },

    { id:'news', q:'Where do I follow the news?', k:['news','updates','announcements','what is new'],
      a:['Anything new is announced on the site and on the initiative official accounts. Follow Instagram or Facebook to hear first.',
         'Updates go out on the site and the initiative accounts. If you need something specific, email us.'],
      next:['social','coming'] },

    { id:'app', q:'Is there a mobile app?', k:['mobile app','application','app store','google play','download app'],
      a:['There is no app for now. The site itself works on a phone and everything is available from it.',
         'No app yet. You open the same site in your phone browser.'],
      next:['mobileweb','platform'] },

    { id:'platform', q:'What is on the platform?', k:['platform','what is on the site','features','the platform'],
      a:['The platform brings everything together: the community is live now, and the courses with their parts, quizzes and certificates plus the smart chatbot are still being prepared.',
         'On the platform: an account, a profile, a community with posts and chat, courses being prepared, and a chatbot that answers questions.'],
      next:['pages','courseswhen','community'] },

    { id:'pages', q:'What pages does the site have?', k:['what pages','sections','site pages','what is on the website'],
      a:['Home, Platform, Courses, Chatbot, Community and Contact, plus the account pages: sign up, log in, reset password, profile and the privacy policy.',
         'You have Home, Platform, Courses, Chatbot, Community and Contact, plus your account page and the privacy policy.'],
      next:['platform','community'] },

    { id:'darkmode', q:'Is there a dark mode?', k:['dark mode','dark theme','night mode','colours'],
      a:['Yes, there is a dark mode. The moon/sun button at the top switches it, and the site remembers your choice.',
         'The site follows your device setting automatically, and you can switch it with the button at the top; your choice is saved.'],
      next:['lang','platform'] },

    { id:'lang', q:'Is there an Arabic version?', k:['arabic','english version','language','in english'],
      a:['The site has a full Arabic version and a full English one. The AR button at the top takes you to Arabic and EN back to English.',
         'Yes, every page exists in Arabic and English, and you switch with the button at the top.'],
      next:['platform','about'] },

    { id:'mobileweb', q:'Does the site work on a phone?', k:['on my phone','from my mobile','phone browser'],
      a:['Yes, the site is built for phones and every page works from your mobile.',
         'It works on a phone, and nothing needs a computer.'],
      next:['app','platform'] },

    { id:'coming', q:'What is coming next?', k:['what is coming','next','your plans','coming soon'],
      a:['What is coming: the courses with their parts, quizzes and certificates, and the smart version of the chatbot that will answer from the course content.',
         'We are working on the courses and on the smart chatbot, and the community is live and growing now.'],
      next:['courseswhen','botfuture'] }
    ,{ id:'signup', q:'How do I sign up?', k:['sign up','signup','create an account','register','join','how do i join','new account'],
      a:['Use the sign-up button at the top: a username (English letters, numbers and _ only, 3 to 20 characters), an email, and a password of at least 8 characters with at least one letter and one number. We then send a confirmation link to your email, and you open it before your first login.',
         'Sign up from the button at the top: username, email and password, agree to the privacy policy, then open the confirmation link we send to your email before you log in.'],
      fu:{ more:'verify' },
      next:['usernamerules','passwordrules','verify'] },

    { id:'usernamerules', q:'What are the username rules?', k:['username rules','username','choose a username'],
      a:['A username uses English letters, numbers and _ only, 3 to 20 characters.',
         'Between 3 and 20 characters, English letters, numbers and _ only. No spaces and no Arabic letters.'],
      next:['signup','passwordrules'] },

    { id:'passwordrules', q:'What are the password rules?', k:['password rules','password requirements','how long should the password'],
      a:['At least 8 characters, with at least one letter and one number, typed twice when you sign up.',
         '8 characters or more with at least one letter and one number. If you forget it, there is a reset link to your email.'],
      next:['signup','forgot'] },

    { id:'verify', q:'My confirmation email never came', k:['confirmation email','verify email','did not get the email','no email','spam','confirmation link','didnt arrive'],
      a:['The confirmation link goes to the email you signed up with, and you open it before your first login. If you cannot find it, check your spam or promotions folder, and if it is still missing let us know and we will look into it.',
         'The confirmation goes to the email you used. If it is not in your inbox, check spam. If it is still missing, send us a message.'],
      fu:{ more:'login' },
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['login','forgot'] },

    { id:'login', q:'I cannot log in', k:['cannot log in','cant log in','log in','sign in','password not working','login problem'],
      a:['You log in with your email and password. If the password is not working, use the forgot-password link on the login page. If the problem is the email itself, message us.',
         'First make sure your email is confirmed, then use the forgot-password link if the password is not working. If it still fails, send us a message.'],
      fu:{ more:'forgot' },
      next:['forgot','verify','contact'] },

    { id:'forgot', q:'I forgot my password', k:['forgot my password','forgot password','reset password','new password'],
      a:['On the forgot-password page, enter your email and we will send you a link to set a new password. The link goes only to the email on your account.',
         'Use the forgot-password link on the login page, enter your email, and open the link to set a new password.'],
      fu:{ more:'resetlink' },
      next:['resetlink','login'] },

    { id:'resetlink', q:'The reset link never arrived', k:['reset link not arrived','no reset email','send the link again','did not receive the link'],
      a:['Check spam or promotions first, then request a new link from the same page. If the problem continues, message us.',
         'Request the link again from the forgot-password page and check spam. If it is still missing, send us a message.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['forgot','contact'] },

    { id:'changepassword', q:'How do I change my password?', k:['change my password','change password','update password'],
      a:['Changing the password works through the reset link: use forgot password, open the link from your email, and set a new password.',
         'From the forgot-password page you can set a new password, which works the same as changing it.'],
      next:['forgot','login'] },

    { id:'remember', q:'Is there a remember-me option?', k:['remember me','keep me logged in','stay signed in'],
      a:['Yes, the login page has a remember-me option, and it keeps you signed in on the same device.',
         'There is a remember-me box when you log in, so it is easier to get back in from that device.'],
      next:['login','logout'] },

    { id:'logout', q:'How do I log out?', k:['log out','logout','sign out'],
      a:['The log-out button sits at the bottom of your profile page, and it asks you to confirm first.',
         'On your profile page, at the very bottom, you will find log out with a confirmation.'],
      next:['profile','login'] },

    { id:'profile', q:'What is on my profile?', k:['profile','my page','my account page'],
      a:['Your profile shows your photo and username, your latest 6 posts, and a log-out button at the end. Other members only see your username and photo.',
         'The profile has your photo, your username, your recent posts and log out. Your email is not shown to other members.'],
      next:['avatar','emailvisible'] },

    { id:'avatar', q:'How do I change my photo?', k:['change my photo','profile photo','profile picture','upload a photo'],
      a:['On the profile page there is a photo upload button, and you can change it any time.',
         'Open your profile and use the profile photo upload: pick an image from your device and it updates straight away.'],
      next:['profile','changeusername'] },

    { id:'changeusername', q:'Can I change my username?', k:['change username','change my username','edit my name'],
      a:['There is no option to change the username on the site for now. If you need a change, message us from the email on your account and we will look at it.',
         'Editing the username is not available from the profile page yet. Email the official address and we will help.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['profile','contact'] },

    { id:'changeemail', q:'Can I change my email?', k:['change my email','change email address','edit email'],
      a:['Changing the email is not available from the site for now. Message us from the email on your account and tell us the new one.',
         'There is no email edit in the profile page. Message us from your registered email and we will help.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['profile','contact'] },

    { id:'deleteaccount', q:'How do I delete my account?', k:['delete my account','delete account','remove my account','erase my data'],
      a:['Email she.is.energy.info@gmail.com from the same address you signed up with, and we will remove the account and all its data: posts, images and comments.',
         'To delete the account permanently, message us from the email you registered with and we will remove the account and everything tied to it.'],
      next:['privacy','contact'] },

    { id:'privacy', q:'What happens to my data?', k:['privacy','my data','what do you store','privacy policy','data'],
      a:['We collect your username, email and password, and the password is stored encrypted with Supabase so nobody on the team can read it. Your email is not shown to other members, and there is no marketing email and no selling of data.',
         'The data: your username, your email, the encrypted password, and anything you write or upload yourself. No ads, no ad tracking and no selling of data.'],
      link:{ lead:'The details are in', t:'the privacy policy', href:'privacy.html' },
      next:['emailvisible','datastorage','deleteaccount'] },

    { id:'emailvisible', q:'Will other members see my email?', k:['see my email','email visible','is my email public'],
      a:['No, your email is not shown to other members. What they see is your username and profile photo with your posts and comments.',
         'Your email is not visible to any member. Account data itself is available only to the admin who manages members.'],
      next:['privacy','admin'] },

    { id:'datastorage', q:'Where is the data stored?', k:['where is data stored','supabase','server','hosting'],
      a:['The account and content are stored on Supabase (database and images), the site itself is hosted on GitHub Pages, and emails go through an external email service.',
         'Data lives on Supabase and the site on GitHub Pages. Your login session is kept in your browser so you stay signed in, and it is cleared when you log out.'],
      next:['privacy','accountsecurity'] },

    { id:'noads', q:'Are there ads or data selling?', k:['ads','advertising','sell my data','marketing email'],
      a:['No ads and no ad tracking, and no marketing emails, only account confirmation and password reset messages.',
         'We do not sell or share your data with third parties for marketing, and there are no ads on the site.'],
      next:['privacy','emailofficial'] },

    { id:'admin', q:'Who can see my data?', k:['admin','who sees my data','moderators'],
      a:['Account data (email and confirmation) is available only to the admin who manages members. Your username and photo are visible to members with your posts.',
         'The admin sees username, email and sign-up date to manage members. The password is encrypted and nobody can read it.'],
      next:['privacy','emailvisible'] },

    { id:'accountsecurity', q:'Is my account secure?', k:['account security','is my account safe','hacked'],
      a:['The password is stored encrypted and nobody on the team can read it, and logging in requires a confirmed email. Use a strong password and never share it.',
         'The basics: an encrypted password and email confirmation before the first login. If you think someone knows your password, reset it right away.'],
      next:['privacy','forgot'] },

    { id:'courseswhen', q:'When are the courses?', k:['when are the courses','when courses','courses coming','the courses','courses','course','no courses'],
      grp:'courses', fu:{ cost:'free', more:'coursestructure' },
      a:['The courses are still being prepared, which is why the site still marks them as coming soon. The community is live now, and when the courses open we will announce it on the site and our official accounts.',
         'The courses are in preparation. The community is live now, and the announcement will be on the site and the initiative accounts.'],
      next:['coursestructure','certific','community'] },

    { id:'coursestructure', q:'What does a course look like?', k:['course structure','how is a course','how many parts','parts','three parts','modules'],
      grp:'courses', fu:{ time:'courseswhen', cost:'free', more:'certific' },
      a:['Every course covers one specific topic and is split into 3 organized parts, and each part ends with a short quiz that checks your understanding before you move on.',
         'A course is 3 parts: learn a part, apply it practically, and test yourself before moving to the next one.'],
      next:['certific','practical','quizzes'] },

    { id:'certific', q:'Is there a certificate?', k:['certificate','certification','70'],
      grp:'courses', fu:{ more:'certifhow', time:'courseswhen', cost:'free' },
      a:['Score above 70% across the course quizzes and the course certificate is yours.',
         'Yes, and the condition is that your total across the quizzes is above 70%.'],
      next:['certifhow','coursestructure'] },

    { id:'certifhow', q:'How do I get the certificate?', k:['get the certificate','how is the certificate delivered','certificate delivery'],
      grp:'courses',
      a:['The certificate comes after you pass 70% across the course quizzes, and the delivery details will be announced when the courses open on the site.',
         'The certificate condition is clear (above 70%), but how it is delivered will be announced with the course launch.'],
      next:['certific','courseswhen'] },

    { id:'coursetopics', q:'What are the courses about?', k:['what are the courses about','course topics','topics','course content','course about'],
      grp:'courses', fu:{ time:'courseswhen', more:'coursestructure' },
      a:['One example of our topics: a course on how to cut your energy consumption, one topic, practical, and useful in your daily life. The rest of the topics and the content are being prepared by the initiative team.',
         'The topics are built around practical things, and the first published example is cutting energy consumption. The content itself comes from the initiative team and is still being prepared.'],
      next:['courseswhen','saveenergy','coursestructure'] },

    { id:'courseduration', q:'How long is a course?', k:['course duration','how long','how many hours'],
      grp:'courses',
      a:['No duration is published on the site yet. What we know is that a course has 3 parts, each with learning and a quiz, and that is what sets your pace.',
         'The duration is not settled officially yet. What is certain is 3 consecutive parts, each ending with a quiz.'],
      next:['coursestructure','courseswhen'] },

    { id:'courselevel', q:'Is there a required level?', k:['level','beginners','experience needed','difficulty'],
      grp:'courses',
      a:['No level is stated on the site. A course is one practical topic that moves step by step, so no previous experience is needed.',
         'The 3 consecutive parts let a course start from the beginning, and no experience condition is written.'],
      next:['coursestructure','coursetopics'] },

    { id:'practical', q:'Is there hands-on practice?', k:['hands-on','practical','not just theory','exercises'],
      grp:'courses',
      a:['The courses are not just theoretical videos: you apply what you learn, and learners share with each other as they go.',
         'Practice is a core part: you apply what you learned and share with other learners in the community.'],
      next:['coursestructure','community'] },

    { id:'videos', q:'Are there videos in a course?', k:['videos','video','video lessons'],
      grp:'courses',
      a:['The courses are not just theoretical videos; they include explanation, hands-on practice and quizzes. The exact format will be announced when the courses open.',
         'Videos alone are not the idea: a course is learning, practice and a quiz. Full details come with the courses.'],
      next:['practical','coursestructure'] },

    { id:'quizzes', q:'Are there quizzes?', k:['quiz','quizzes','tests','exams'],
      grp:'courses',
      a:['Each part ends with a short quiz that checks your understanding before you move on to the next part.',
         'Yes, a quiz after every part, and the scores are what decide the certificate (above 70%).'],
      next:['certific','coursestructure'] },

    { id:'courseregister', q:'How do I register for a course?', k:['register for a course','course registration','join a course','enrol'],
      grp:'courses',
      a:['Course registration opens with the courses themselves; then you will find a register button on the courses page and the course appears on your profile.',
         'There is no course registration yet because the courses are being prepared. When they open, registration will be from the courses page.'],
      next:['courseswhen','signup'] },

    { id:'progress', q:'Is my progress saved?', k:['progress saved','my progress','continue where i left'],
      grp:'courses',
      a:['Progress will be saved on your site account, so you continue where you stopped on any device.',
         'Progress is tied to your site account, not the browser, so you can carry on from any device.'],
      next:['coursestructure','signup'] },

    { id:'certifaccredit', q:'Is the certificate accredited?', k:['accredited','accreditation','recognised certificate'],
      grp:'courses',
      a:['The certificate comes from the She Is Energy initiative itself, and the site says nothing about external accreditation, so I will not claim any.',
         'What the site states is the course certificate with a score above 70%. Details about any external accreditation are not something I have.'],
      next:['certific','courseswhen'] },

    { id:'courselanguage', q:'Are the courses in Arabic?', k:['course language','in arabic','in english'],
      grp:'courses',
      a:['The site itself is Arabic and English; the language of the course content will be announced when the courses open.',
         'Nothing is written about the course language yet, and the site exists in both Arabic and English.'],
      next:['lang','courseswhen'] },

    { id:'coursecount', q:'How many courses are there?', k:['how many courses','number of courses'],
      grp:'courses',
      a:['No number is published. What the site says is that each course covers one topic, and the first published topic is cutting energy consumption.',
         'The number is not announced yet. What is certain is that each course focuses on one topic and is split into 3 parts.'],
      next:['coursetopics','courseswhen'] },

    { id:'firstcourse', q:'What is the first course?', k:['first course','first topic'],
      grp:'courses',
      a:['The first published topic is how to cut your energy consumption: one topic, practical, and useful in your daily life.',
         'The example on the site: a course on cutting energy consumption, practical and tied to your daily life.'],
      next:['saveenergy','courseswhen'] },

    { id:'community', q:'What is the community?', k:['community','posts','comments','share with others'],
      a:['The community is where learners share with each other: posts, comments and chat, asking questions and answering one another. It shows to signed-in members.',
         'In the community you share what you learn, ask questions and comment on other members posts. Access is for registered members.'],
      next:['post','visibility','signup'] },

    { id:'post', q:'How do I post?', k:['make a post','write a post','post something','share a post'],
      a:['Once you have an account and are signed in, write your post on the community page and publish it, and you can add images.',
         'Posting needs a registered account. Open the community, write, and publish, and you can attach images.'],
      next:['signup','images','comment'] },

    { id:'comment', q:'How do I comment?', k:['comment','reply to a post','leave a comment'],
      a:['Commenting is available to signed-in members: open the post and write your comment.',
         'You can comment on any post once signed in, and all members can see the comments.'],
      next:['post','community'] },

    { id:'likeshare', q:'Can I like and share?', k:['like','share','likes','sharing a post'],
      a:['Yes, posts have a like, a comment and a share, and a share link opens that single post.',
         'Every post has like, comment and share, and sharing opens the post itself for whoever receives it.'],
      next:['community','post'] },

    { id:'chatroom', q:'Is there a chat?', k:['the chat','public chat','group chat'],
      a:['There is a public chat in the community where people ask and answer one another, and it refreshes every day.',
         'The public chat is part of the community and starts fresh every day at 6 AM.'],
      next:['chatreset','community'] },

    { id:'chatreset', q:'Does the chat reset?', k:['chat reset','messages disappeared','chat cleared'],
      a:['Yes, the community chat runs on a day that starts at 6 AM, then starts over, so it stays light and useful.',
         'The chat refreshes daily at 6 AM, and older messages are not kept in an archive on the site.'],
      next:['chatroom','community'] },

    { id:'rules', q:'What are the community rules?', k:['rules','community rules','allowed','not allowed'],
      a:['There is no written rules page on the site, but the basics are clear: respect everyone and keep it useful. Anything abusive can be reported to us by email.',
         'The community is for questions and sharing with respect. If you see something abusive, report it at the official email.'],
      next:['report','community'] },

    { id:'visibility', q:'Who can see the posts?', k:['who can see the posts','who can see my posts','see my posts','posts visible','is the community public'],
      a:['The community, posts and chat, shows to registered members only, not to anyone who opens the site.',
         'Posts and chat are for signed-in members. Username and photo appear with posts, but email does not.'],
      next:['emailvisible','community'] },

    { id:'deletepost', q:'Can I delete a post or comment?', k:['delete a post','delete my post','delete a comment','remove post'],
      a:['You can delete your own posts and comments, and the site asks you to confirm first.',
         'Deleting your post or comment is yours to do, with a confirmation before it happens.'],
      next:['community','deleteaccount'] },

    { id:'images', q:'Can I add images?', k:['add images','upload images','photo with a post'],
      a:['Yes, a post can carry images, up to 4 images per post.',
         'You can attach images to a post, with a maximum of 4 per post.'],
      next:['post','community'] },

    { id:'report', q:'How do I report something?', k:['report','abuse','something offensive','complaint'],
      a:['Email the official address with what happened, and the initiative team will follow up.',
         'Reporting goes through the official email: send the link or a description and we will review it.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['contact','rules'] },

    { id:'pin', q:'Who can pin a post?', k:['pinned post','pin a post','pinning'],
      a:['Pinning is for the admin only, so an important post stays at the top.',
         'A pinned post shows first, and only the admin can pin it.'],
      next:['community','admin'] },

    { id:'botprivacy', q:'Is this conversation saved?', k:['is this saved','is this private','does anyone see this','is this recorded'],
      a:['Your question stays between you and the bot; it is not published in the community and is not sent to anyone. The conversation itself is not stored by us.',
         'What you type here is not saved and not published; this chat lives in your browser only.'],
      next:['botwhat','privacy'] },

    { id:'botwrong', q:'Your answer is wrong', k:['wrong answer','that is wrong','not correct','you are wrong'],
      a:['Sorry if that was not the answer you needed. Try asking in another way and I will try again, and if it is still unclear, message us and a person will reply.',
         'Sorry if that was not accurate. Try a different phrasing, and if you need a person, message us from the contact page.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['bothelp','contact'] },

    { id:'bothelp', q:'What can you help with?', k:['what can you help with','what do you know','what can you do'],
      a:['I can help with the initiative, signing up, account problems, the courses being prepared, the community, privacy, and how to reach the team.',
         'Site, account, courses and community questions, and if something is not mine, I point you to the contact page.'],
      next:['about','signup','courseswhen'] },

    { id:'botfuture', q:'When is the smart version?', k:['smart version','ai version','when will you be smart'],
      a:['The smart version that answers from the course content comes after the courses themselves, because it learns from that content.',
         'The smart bot is tied to the courses: once the content is live, the smart version can answer from it.'],
      next:['botai','courseswhen'] },

    { id:'whatisrenewable', q:'What is renewable energy?', k:['renewable energy','what is renewable','clean energy meaning'],
      a:['Renewable energy comes from sources that renew themselves naturally, like the sun, the wind and water, instead of fuel that runs out.',
         'Renewable means the source does not run out: sun, wind, water and heat from inside the earth, unlike limited fossil fuel.'],
      next:['types','solar','wind'] },

    { id:'types', q:'What types are there?', k:['types of energy','kinds of renewable','what types'],
      a:['The main types: solar, wind, hydro, biomass and geothermal.',
         'The basics: solar, wind, hydro, biomass and geothermal, each with its own uses.'],
      next:['solar','wind','hydro'] },

    { id:'solar', q:'What about solar energy?', k:['solar','solar panels','sun energy'],
      a:['Solar energy comes from sunlight and is turned into electricity or heat with panels and solar collectors.',
         'Solar is one of the best known renewables: panels turn light into electricity, and heat warms water.'],
      next:['types','saveenergy'] },

    { id:'wind', q:'What about wind energy?', k:['wind energy','wind turbines','wind power'],
      a:['Wind energy becomes electricity through wind turbines, and it is one of the fastest growing renewables.',
         'Turbines turn the movement of air into electricity, on land or offshore.'],
      next:['types','egyptenergy'] },

    { id:'hydro', q:'What about hydropower?', k:['hydropower','hydro','dams'],
      a:['Hydropower uses moving water, such as dams, to generate electricity, and it is one of the oldest renewables.',
         'Flowing or stored water behind a dam spins turbines, which is renewable electricity.'],
      next:['types','egyptenergy'] },

    { id:'biomass', q:'What about biomass?', k:['biomass','organic waste energy'],
      a:['Biomass energy comes from organic material such as agricultural or plant waste, converted to energy by controlled burning or processing.',
         'Organic waste can be an energy source, like biogas, and it counts as renewable when the source is replenished.'],
      next:['types','whatisrenewable'] },

    { id:'geothermal', q:'What about geothermal energy?', k:['geothermal','heat from the earth'],
      a:['Geothermal energy comes from heat inside the earth, used for heating or electricity in certain regions.',
         'Earth heat is a renewable source, used for heating and in power plants where there is thermal activity.'],
      next:['types','whatisrenewable'] },

    { id:'fossil', q:'How is it different from fossil fuel?', k:['fossil fuel','difference from','coal and oil'],
      a:['Fossil fuels such as coal, oil and gas are limited and produce emissions, while renewables renew and have a smaller climate impact.',
         'Renewables renew and do not run out at the speed we use them, while fossil fuel is limited and affects the climate.'],
      next:['whatisrenewable','sdg7'] },

    { id:'saveenergy', q:'How do I save energy at home?', k:['save energy','energy consumption','electricity bill','cut my energy'],
      a:['The simplest things: switch off lights and devices you are not using, use efficient bulbs, and go easy on the air conditioning. The first course is about exactly this.',
         'Saving energy starts with habits: unplug devices, use LED bulbs, and run appliances only when needed. The course being prepared goes deeper.'],
      next:['firstcourse','courseswhen'] },

    { id:'egyptenergy', q:'And Egypt in renewable energy?', k:['egypt and energy','energy in egypt','egypt projects'],
      a:['Egypt has strong sun and wind resources and large projects in the field, and the initiative works so Egypt\u2019s girls are part of it.',
         'The field in Egypt keeps growing, which is what makes training and jobs in it matter, and that is exactly what the initiative works on.'],
      next:['jobs','study'] },

    { id:'jobs', q:'Are there jobs in the field?', k:['jobs','job','get a job','work in the field','careers','employment'],
      a:['Renewable energy has many areas: installation and maintenance, system design, data analysis and project management. The initiative aims to widen training and employment chances for women in it.',
         'The opportunities are varied (technical, engineering, administrative), and the initiative wants them to be equal for women.'],
      next:['study','whatwedo'] },

    { id:'study', q:'What should I study to enter the field?', k:['what to study','learn what','how to enter the field','where to start'],
      a:['The start is usually engineering (electrical or mechanical) or technical training in solar systems, plus short courses in installation and maintenance.',
         'You can start from the basics of energy and electricity, then hands-on training on solar systems. The courses here will help you start with practical steps.'],
      next:['courseswhen','jobs'] },

    { id:'encourage', q:'I am tired and need encouragement', k:['i am tired','i feel stuck','i cannot continue','need motivation'],
      a:['That is normal in the middle of anything new. A small step today beats a big plan that never starts, and we are here to help you keep going.',
         'Take a breath and start with one small thing. The initiative itself started with a step and grew one at a time.'],
      next:['courseswhen','about'] },

    { id:'studytalk', q:'I am studying', k:['i am studying','in school','university','exams'],
      a:['Good luck with your studies! If you want to connect them to renewable energy, start with the basics of energy and the practical courses.',
         'Studying is a solid base. Stay close to the site, and once the courses open you will find a practical start.'],
      next:['study','courseswhen'] },

    { id:'worktalk', q:'I am working', k:['i am working','my job','at work'],
      a:['Good that you are working and still learning something new. Renewable energy keeps growing, and practical skills make the difference.',
         'Experience matters. If you want to know how to enter the field from your current job, message us and we will point you.'],
      next:['jobs','study'] },

    { id:'compliment', q:'You are great', k:['you are great','nice','love it','well done'],
      a:['That is kind of you! I am here to help, so ask me anything about the initiative.',
         'Thank you! Want to keep going with questions about the site or the courses?'],
      next:['about','courseswhen'] },

    { id:'negative', q:'I do not like this', k:['i do not like this','this is bad','not good','disappointed'],
      a:['Sorry the experience is not working for you. Tell me what is off and I will try to help, and if you need a person, message us.',
         'Sorry something is not right. If you can share the details, I can point you to the right place or to the team.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['botwrong','contact'] }

  ]
};
