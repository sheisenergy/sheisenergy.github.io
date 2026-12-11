// She Is Energy | English answer set for the scripted chatbot.
// Same topics as the Arabic set, written from the site's own English copy.
window.SIE_BOT = {
  lang: 'en',
  ui: { noDeeper: 'I do not have more detail than what is in the lesson; the team can go further.', suggest: 'Did you mean one of these?', placeholder: 'Type your question…', send: 'Send', chipHead: 'Try asking:' },
  chips: ['courseoverview', 'courseswhen', 'courseenroll', 'signup'],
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
    more: ['more', 'details', 'tell me more', 'go on', 'and then'],
    why: ['why'],
    how: ['how'],
    where: ['where'],
    who: ['who'],
    deeper: ['do not understand','dont understand','do not get it','explain more','simpler','more detail','not clear','explain again','i am lost']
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

    { id:'botwhat', q:'Are you a bot?', k:['are you a bot','are you human','are you real','are you a robot','what are you','bot','chatbot'],
      a:['I am the She Is Energy chatbot, answering with written replies from the initiative team, drawn from this site. Not a person, but I answer accurately from what I have.',
         'I am the initiative automatic helper: written answers, nothing invented. Ask me anything about the site.'],
      next:['botai','bothelp'] },

    { id:'botai', q:'Are you an AI?', k:['artificial intelligence','chatgpt','gpt','gemini','smart bot','an ai'],
      a:[
         'I am a bot answering from written replies by the initiative team, from the site content. Not an AI model.',
         'Written replies from the initiative team, not an AI model. Every answer comes from the site content.'],
      next:['botfuture','courseswhen'] },

    { id:'botmade', q:'Who made you?', k:['who made you','who built you','who programmed you','who created you'],
      a:['The She Is Energy team built me as part of the platform, so anyone can get a quick answer without waiting.',
         'I am part of the initiative site, built with the She Is Energy team to help visitors.'],
      next:['team','about'] },

    { id:'about', q:'What is the initiative?', k:['what is the initiative','about the initiative','what is she is energy','who are you','tell me about','what is this initiative','initiative','she is energy','what is this','what is this initiative','what is she is energy','tell me about the initiative','what is this site about','about this project'],
      a:[
         'She Is Energy is an Egyptian initiative opening the renewable energy field to Egypt girls: awareness of their right to it, learning resources, and equal chances in education, training and employment.',
         'In short: we help Egypt girls get into renewable energy through awareness, learning resources, and training and employment chances.'],
      next:['why','goals','signup'] },

    { id:'why', q:'Why women and energy?', k:['why women','why girls','women right','stereotype','why focus on women','why women','why girls only','why focus on women','why women in energy','women in this field'],
      a:[
         'Because women have a right to work in this field and pursue their ambitions, beyond stereotypes. Excluding them, even partly, costs the country talent and ideas.',
         'Diverse experience produces innovation that benefits the whole country, so the initiative ties women place in the field to sustainable energy.'],
      next:['goals','about','beliefs'] },

    { id:'beliefs', q:'What do you believe?', k:['what do you believe','your values','your message','mission'],
      a:[
         'We believe women have a right to work in renewable energy, and that excluding them, even partly, costs the country talent and ideas.',
         'We believe diverse experience produces innovation for the whole country. That is not sentiment, it is an investment.'],
      next:['goals','why'] },

    { id:'goals', q:'What are your goals?', k:['goals','your goal','un goals','sdg','sustainable development','your goals','what are your goals','what do you work on','the goal of the initiative','sdg 5 and 7'],
      a:['We connect women\u2019s empowerment with support for sustainable energy: UN Goal 5, gender equality, and UN Goal 7, affordable and clean energy.',
         'Our goal is to put women\u2019s empowerment next to sustainable energy: Goal 5 for gender equality and Goal 7 for affordable and clean energy.'],
      next:['sdg5','sdg7','about'] },

    { id:'sdg5', q:'What is Goal 5?', k:['goal 5','sdg 5','gender equality','goal 5','gender equality','empowering women','sdg 5'],
      a:['UN Goal 5 is gender equality and empowering all women and girls. We link it to renewable energy, because women entering this field is part of real equality.',
         'Goal 5 means gender equality and empowering women and girls. Linking it to renewable energy means equal chances in this field too.'],
      next:['sdg7','goals'] },

    { id:'sdg7', q:'What is Goal 7?', k:['goal 7','sdg 7','clean energy','sustainable energy','goal 7','affordable clean energy','sdg 7'],
      a:['Goal 7 is affordable and clean energy. Renewable energy comes from sources that renew themselves, like the sun and the wind, instead of fuel that runs out.',
         'Goal 7 links energy being available, clean and fairly priced. The initiative believes that gets stronger when women are part of the field.'],
      next:['goals','whatisrenewable'] },

    { id:'whatwedo', q:'What do you actually do?', k:['activities','what you offer','your work','your work','what you offer','activities'],
      a:[
         'Three things: awareness of women rightful place in the field, more learning resources, and equal chances in education, training and employment.',
         'Our work: awareness of women place in the field, more learning resources, and equal chances in education, training and employment.'],
      next:['platform','courseswhen','community'] },

    { id:'newinitiative', q:'When did the initiative start?', k:['when did it start','is it new','how old is the initiative','just started'],
      a:[
         'It is an Egyptian initiative working on Egypt girls. No dates are published on the site.',
         'No start date is published. What the site says is that it is an Egyptian initiative for Egypt girls.'],
      next:['platform','coming','about'] },

    { id:'where', q:'Where are you based?', k:['where are you','location','based','in egypt','address'],
      a:['The initiative is Egyptian and works on Egypt\u2019s girls. There is no office to visit; everything runs on the site and the official channels.',
         'We are an initiative in Egypt, and everything reaches us online: the site, the email, and the initiative accounts.'],
      next:['contact','online'] },

    { id:'free', q:'Does it cost anything?', k:['cost','free','price','pay','fees','money','subscription','charge','courses free','how much','course cost','course price','free','cost money','paid'],
      a:['There are no fees to sign up or to use the site, and the initiative is a community initiative, not a business.',
         'It is free: signing up, the site and the community cost nothing. All we ask is that you join in and learn.'],
      next:['signup','courseswhen'] },

    { id:'team', q:'Who is behind the initiative?', k:['who is behind','the team','founder','who made it','who runs it','who runs','who runs this','runs it','who is behind it','who is the team','your team','who manages','who leads','who is behind','the people behind'],
      a:['She Is Energy is a community initiative run by a volunteer team. For anything about the team or a partnership, message us and we will answer.',
         'A volunteer team runs the initiative, and all official contact goes through the channels on the contact page.'],
      link:{ lead:'Every contact route is on', t:'the contact page', href:'contact.html' },
      next:['volunteer','about'] },

    { id:'audience', q:'Is it only for girls?', k:['only for girls','only women','boys','can men join','who can join','for men'],
      a:[
         'It is aimed at Egypt girls, since that is the heart of it. The site and community are open to anyone interested in following and learning.',
         'The focus is Egypt girls. Anyone interested in the field can still read the site and follow the accounts.'],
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

    { id:'contact', q:'How can I reach you?', k:['contact','how do i contact','phone number','call you','contact','how do i contact','phone number','call you','your email','how do i reach you','contact details','talk to a person','speak to someone'],
      a:[
         'Official email: she.is.energy.info@gmail.com, Instagram @she.is.energy_, Facebook, YouTube and the WhatsApp community. No phone numbers.',
         'Every route is official: email, Instagram, Facebook, YouTube and the WhatsApp community. No phone numbers.'],
      link:{ lead:'All the links are on', t:'the contact page', href:'contact.html' },
      next:['emailofficial','social'] },

    { id:'emailofficial', q:'What is the official email?', k:['official email','your email','email address','official email','your email address','where do i write','email address'],
      a:['The official email is she.is.energy.info@gmail.com, used for questions and account deletion requests.',
         'You can write to she.is.energy.info@gmail.com and we will reply as soon as we can.'],
      next:['contact','deleteaccount'] },

    { id:'social', q:'What are your social accounts?', k:['instagram','facebook','youtube','linkedin','social media','instagram','facebook','youtube','social media','your page'],
      a:['Instagram @she.is.energy_, Facebook She is Energy, and YouTube @SheIsEnergy. All of them are linked on the contact page.',
         'The official accounts are Instagram, Facebook and YouTube, and every link is on the contact page.'],
      next:['whatsapp','contact'] },

    { id:'whatsapp', q:'Is there a WhatsApp group?', k:['whatsapp','group chat','community group','whatsapp group','whatsapp community','join whatsapp'],
      a:['Yes, there is a WhatsApp community you can join from the contact page and ask freely.',
         'The WhatsApp community exists, and the join link is on the contact page.'],
      next:['contact','social'] },

    { id:'news', q:'Where do I follow the news?', k:['news','updates','announcements','what is new','news','updates','what is new','latest'],
      a:['Anything new is announced on the site and on the initiative official accounts. Follow Instagram or Facebook to hear first.',
         'Updates go out on the site and the initiative accounts. If you need something specific, email us.'],
      next:['social','coming'] },

    { id:'app', q:'Is there a mobile app?', k:['mobile app','application','app store','google play','download app','app','application','mobile app','android','ios'],
      a:['There is no app for now. The site itself works on a phone and everything is available from it.',
         'No app yet. You open the same site in your phone browser.'],
      next:['mobileweb','platform'] },

    { id:'platform', q:'What is on the platform?', k:['platform','what is on the site','features','the platform'],
      a:[
         'The platform has an account and profile, the first course with 3 units and 6 lessons and its quizzes, the community, and the chatbot.',
         'The platform: an account, the first course with its lessons and quizzes, the community, and the chatbot.'],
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
      a:[
         'The first course is on the site now. No other courses are announced.',
         'Nothing else is announced beyond the first course that is on the site.'],
      next:['courseswhen','botfuture'] }
    ,{ id:'signup', q:'How do I sign up?', k:['sign up','signup','create an account','register','join','how do i join','new account','sign up','signup','account','how do i sign up','create an account','make an account','register','join the site','how do i register','new account'],
      a:[
         'Use "Create your account" under the Log in button at the top: username, email, and a password of at least 8 characters with a letter and a number. Then open the confirmation link we send before your first login.',
         'Sign up with a username, an email and a password, agree to the privacy policy, then open the confirmation link before you log in.'],
      fu:{ more:'verify' },
      next:['usernamerules','passwordrules','verify'] },

    { id:'usernamerules', q:'What are the username rules?', k:['username rules','username','choose a username','username','username rules','name rules','what username'],
      a:['A username uses English letters, numbers and _ only, 3 to 20 characters.',
         'Between 3 and 20 characters, English letters, numbers and _ only. No spaces and no Arabic letters.'],
      next:['signup','passwordrules'] },

    { id:'passwordrules', q:'What are the password rules?', k:['password rules','password requirements','how long should the password','password','password rules','strong password','how long password'],
      a:['At least 8 characters, with at least one letter and one number, typed twice when you sign up.',
         '8 characters or more with at least one letter and one number. If you forget it, there is a reset link to your email.'],
      next:['signup','forgot'] },

    { id:'verify', q:'My confirmation email never came', k:['confirmation email','verify email','did not get the email','no email','spam','confirmation link','didnt arrive','confirmation email','verify email','email confirmation','confirmation email','confirm my email','verify my account','no confirmation email','email not confirmed'],
      a:[
         'The confirmation link goes to the email you signed up with, and you open it before your first login. If it is missing, check spam, then message us.',
         'The confirmation goes to your email. Check spam if you cannot find it, and send us a message if it is still missing.'],
      fu:{ more:'login' },
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['login','forgot'] },

    { id:'login', q:'I cannot log in', k:['cannot log in','cant log in','log in','sign in','password not working','login problem','cannot log in','login not working','cannot sign in','password wrong','cannot get in'],
      a:['You log in with your email and password. If the password is not working, use the forgot-password link on the login page. If the problem is the email itself, message us.',
         'First make sure your email is confirmed, then use the forgot-password link if the password is not working. If it still fails, send us a message.'],
      fu:{ more:'forgot' },
      next:['forgot','verify','contact'] },

    { id:'forgot', q:'I forgot my password', k:['forgot my password','forgot password','reset password','new password','forgot password','reset password','forgot my password','new password'],
      a:['On the forgot-password page, enter your email and we will send you a link to set a new password. The link goes only to the email on your account.',
         'Use the forgot-password link on the login page, enter your email, and open the link to set a new password.'],
      fu:{ more:'resetlink' },
      next:['resetlink','login'] },

    { id:'resetlink', q:'The reset link never arrived', k:['reset link not arrived','no reset email','send the link again','did not receive the link','reset link not arrived','no link','did not get the link','password link'],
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

    { id:'logout', q:'How do I log out?', k:['log out','logout','sign out','log out','sign out','how do i log out'],
      a:['The log-out button sits at the bottom of your profile page, and it asks you to confirm first.',
         'On your profile page, at the very bottom, you will find log out with a confirmation.'],
      next:['profile','login'] },

    { id:'profile', q:'What is on my profile?', k:['profile','my page','my account page','my profile','my account','account settings','profile page'],
      a:['Your profile shows your photo and username, your latest 6 posts, and a log-out button at the end. Other members only see your username and photo.',
         'The profile has your photo, your username, your recent posts and log out. Your email is not shown to other members.'],
      next:['avatar','emailvisible'] },

    { id:'avatar', q:'How do I change my photo?', k:['change my photo','profile photo','profile picture','upload a photo','profile photo','change my photo','upload a photo','profile picture'],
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

    { id:'deleteaccount', q:'How do I delete my account?', k:['delete my account','delete account','remove my account','erase my data','delete my account','remove my account','close my account','erase my account'],
      a:['Email she.is.energy.info@gmail.com from the same address you signed up with, and we will remove the account and all its data: posts, images and comments.',
         'To delete the account permanently, message us from the email you registered with and we will remove the account and everything tied to it.'],
      next:['privacy','contact'] },

    { id:'privacy', q:'What happens to my data?', k:['privacy','my data','what do you store','privacy policy','data','privacy','my data','privacy','is my data safe','privacy policy','who sees my data','data protection'],
      a:[
         'We collect your username, email and password. The password is stored encrypted and nobody on the team can read it, your email is not shown to members, and there are no ads and no selling of data.',
         'Your data: username, email, the encrypted password, and anything you write or upload. No ads, no ad tracking, no selling of data.'],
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

    { id:'courseswhen', q:'When are the courses?', k:['when are the courses','when courses','courses coming','no courses'],
      grp:'courses', fu:{ cost:'free', more:'coursestructure' },
      a:[
         'The first course, Renewable energy basics, is on the site now: 3 units and 6 lessons.',
         'It is on the courses page, and registration is open.'],
      next:['coursestructure','certific','community'] },

    { id:'coursestructure', q:'What does a course look like?', k:['course structure','how is a course','how many parts','parts','three parts','modules','course shape','how is the course split','number of lessons','how many lessons'],
      grp:'courses', fu:{ time:'courseswhen', cost:'free', more:'certific' },
      a:[
         '3 units, two lessons each, a quiz at the end of every lesson, a quiz per unit, and a final quiz.',
         '3 units of two lessons, a quiz at the end of each lesson, a quiz per unit, and a final quiz.'],
      next:['certific','practical','quizzes'] },

    { id:'certific', q:'Is there a certificate?', k:['certificate','certification','70','certificat','certificate for','get a certificate','certificate','is there a certificate','course certificate'],
      grp:'courses', fu:{ more:'certifhow', time:'courseswhen', cost:'free' },
      a:[
         'There is no certificate in the course now. What is recorded is your progress and quiz results.',
         'The course does not issue a certificate now; your progress and quiz results are recorded.'],
      next:['certifhow','coursestructure'] },

    { id:'certifhow', q:'How do I get the certificate?', k:['get the certificate','how is the certificate delivered','certificate delivery'],
      grp:'courses',
      a:[
         'No certificate comes out of the course at the moment.',
         'There is no certificate in the course, so there is nothing to collect.'],
      next:['certific','courseswhen'] },

    { id:'coursetopics', q:'What are the courses about?', k:['what are the courses about','course topics','topics','course content','course about'],
      grp:'courses', fu:{ time:'courseswhen', more:'coursestructure' },
      a:[
         'The topics: what renewable energy is and its sources, solar and wind, installed capacity in Egypt, the job market, and sizing a solar system.',
         'From what renewables are, to solar and wind, to Egypt figures, to the job market, to sizing a system.'],
      next:['courseswhen','saveenergy','coursestructure'] },

    { id:'courseduration', q:'How long is a course?', k:['course duration','how long','how many hours','course duration','how long is the course','how much time','time needed'],
      grp:'courses',
      a:[
         'A lesson is 7 to 10 minutes of reading, and the course is 6 lessons, quizzes aside.',
         'Each lesson is 7 to 10 minutes of reading, quizzes aside.'],
      next:['coursestructure','courseswhen'] },

    { id:'courselevel', q:'Is there a required level?', k:['level','beginners','experience needed','difficulty','course level','is it beginner','do i need experience','is it hard'],
      grp:'courses',
      a:[
         'Beginner level, no prior experience needed.',
         'Beginner, no experience needed.'],
      next:['coursestructure','coursetopics'] },

    { id:'practical', q:'Is there hands-on practice?', k:['hands-on','practical','not just theory','exercises'],
      grp:'courses',
      a:[
         'The course is practical: sizing a solar system from the bill to the number of panels, with real figures.',
         'There is a full sizing example from the bill to panel count, and the Benban power density calculation.'],
      next:['coursestructure','community'] },

    { id:'videos', q:'Are there videos in a course?', k:['videos','video','video lessons'],
      grp:'courses',
      a:[
         'Lesson 1 has a video on YouTube, the other lessons are written.',
         'One video in lesson 1, the rest is written.'],
      next:['practical','coursestructure'] },

    { id:'quizzes', q:'Are there quizzes?', k:['quiz','quizzes','tests','exams','quizzes','the tests','lesson quiz','unit quiz','final quiz'],
      grp:'courses',
      a:[
         'Every lesson ends with a short quiz, every unit has a quiz, and there is a final quiz on the whole course.',
         'A quiz after every lesson, a quiz per unit, and a final quiz.'],
      next:['certific','coursestructure'] },

    { id:'courseregister', q:'How do I register for a course?', k:['register for a course','course registration','join a course','enrol','register for the course','enrol in the course','join the course','how do i start the course'],
      grp:'courses',
      a:[
         'From the courses page, open the course and press register. You need to be signed in.',
         'Sign in, open the courses page, and press register on Renewable energy basics.'],
      next:['courseswhen','signup'] },

    { id:'progress', q:'Is my progress saved?', k:['progress saved','my progress','continue where i left','my progress','where am i','progress saved','next lesson','lesson locked'],
      grp:'courses',
      a:[
         'Your progress is saved on your account, and the next lesson opens when you pass the one before.',
         'Progress sits on your account, and the next lesson opens when you pass its quiz.'],
      next:['coursestructure','signup'] },

    { id:'certifaccredit', q:'Is the certificate accredited?', k:['accredited','accreditation','recognised certificate'],
      grp:'courses',
      a:[
         'There is no certificate in the course, so nothing on accreditation.',
         'There is no certificate, so nothing on accreditation.'],
      next:['certific','courseswhen'] },

    { id:'courselanguage', q:'Are the courses in Arabic?', k:['course language','in arabic','in english','course language','is the course in english','arabic or english'],
      grp:'courses',
      a:[
         'The course is in Arabic.',
         'The lessons and quizzes are in Arabic.'],
      next:['lang','courseswhen'] },

    { id:'coursecount', q:'How many courses are there?', k:['how many courses','number of courses'],
      grp:'courses',
      a:[
         'One course is available: Renewable energy basics.',
         'One course on the site: Renewable energy basics.'],
      next:['coursetopics','courseswhen'] },

    { id:'firstcourse', q:'What is the first course?', k:['first course','first topic'],
      grp:'courses',
      a:[
         'The first course is Renewable energy basics: 3 units and 6 lessons, beginner level, with a video in lesson 1.',
         'Renewable energy basics: 3 units, 6 lessons, beginner, with a video in lesson 1.'],
      next:['saveenergy','courseswhen'] },

    { id:'community', q:'What is the community?', k:['community','posts','comments','share with others','community','the community','members area','the group','where people talk'],
      a:['The community is where learners share with each other: posts, comments and chat, asking questions and answering one another. It shows to signed-in members.',
         'In the community you share what you learn, ask questions and comment on other members posts. Access is for registered members.'],
      next:['post','visibility','signup'] },

    { id:'post', q:'How do I post?', k:['make a post','write a post','post something','share a post','write a post','make a post','how do i post','new post','publish a post'],
      a:['Once you have an account and are signed in, write your post on the community page and publish it, and you can add images.',
         'Posting needs a registered account. Open the community, write, and publish, and you can attach images.'],
      next:['signup','images','comment'] },

    { id:'comment', q:'How do I comment?', k:['comment','reply to a post','leave a comment','comment','write a comment','reply to a post'],
      a:['Commenting is available to signed-in members: open the post and write your comment.',
         'You can comment on any post once signed in, and all members can see the comments.'],
      next:['post','community'] },

    { id:'likeshare', q:'Can I like and share?', k:['like','share','likes','sharing a post'],
      a:['Yes, posts have a like, a comment and a share, and a share link opens that single post.',
         'Every post has like, comment and share, and sharing opens the post itself for whoever receives it.'],
      next:['community','post'] },

    { id:'chatroom', q:'Is there a chat?', k:['the chat','public chat','group chat','the chat','community chat','group chat','chat room'],
      a:['There is a public chat in the community where people ask and answer one another, and it refreshes every day.',
         'The public chat is part of the community and starts fresh every day at 6 AM.'],
      next:['chatreset','community'] },

    { id:'chatreset', q:'Does the chat reset?', k:['chat reset','messages disappeared','chat cleared','chat resets','messages disappear','chat starts fresh','when does the chat reset'],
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

    { id:'images', q:'Can I add images?', k:['add images','upload images','photo with a post','upload a photo','how many photos'],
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
      a:['I can help with the initiative, signing up and accounts, the course and its lessons, the community, privacy, and reaching the team.',
         'Site, account, courses and community questions, and if something is not mine, I point you to the contact page.'],
      next:['about','signup','courseswhen'] },

    { id:'botfuture', q:'When is the smart version?', k:['smart version','ai version','when will you be smart'],
      a:[
         'There is no second version of the bot. I answer from written replies by the team.',
         'There is no second version. I am the only bot on the site, answering from written replies.'],
      next:['botai','courseswhen'] },

    { id:'whatisrenewable', q:'What is renewable energy?', k:['renewable energy','what is renewable','clean energy meaning','what is renewable energy','meaning of renewable','clean energy','definition of renewable'],
      a:['Renewable energy comes from sources that renew themselves naturally, like the sun, the wind and water, instead of fuel that runs out.',
         'Renewable means the source does not run out: sun, wind, water and heat from inside the earth, unlike limited fossil fuel.'],
      next:['types','solar','wind'] },

    { id:'types', q:'What types are there?', k:['types of energy','kinds of renewable','what types','energy types','renewable types','types','types of energy','types of renewables','energy sources','classes of sources'],
      a:['The main types: solar, wind, hydro, biomass and geothermal.',
         'The basics: solar, wind, hydro, biomass and geothermal, each with its own uses.'],
      next:['solar','wind','hydro'] },

    { id:'solar', q:'What about solar energy?', k:['solar','solar panels','sun energy','solar energy','solar panels','photovoltaic','solar systems'],
      a:['Solar energy comes from sunlight and is turned into electricity or heat with panels and solar collectors.',
         'Solar is one of the best known renewables: panels turn light into electricity, and heat warms water.'],
      next:['types','saveenergy'] },

    { id:'wind', q:'What about wind energy?', k:['wind energy','wind turbines','wind power','wind energy','turbines','wind farms','wind power'],
      a:['Wind energy becomes electricity through wind turbines, and it is one of the fastest growing renewables.',
         'Turbines turn the movement of air into electricity, on land or offshore.'],
      next:['types','egyptenergy'] },

    { id:'hydro', q:'What about hydropower?', k:['hydropower','hydro','dams','hydro','dams','water power','hydropower'],
      a:['Hydropower uses moving water, such as dams, to generate electricity, and it is one of the oldest renewables.',
         'Flowing or stored water behind a dam spins turbines, which is renewable electricity.'],
      next:['types','egyptenergy'] },

    { id:'biomass', q:'What about biomass?', k:['biomass','organic waste energy','biomass','biogas','organic waste'],
      a:['Biomass energy comes from organic material such as agricultural or plant waste, converted to energy by controlled burning or processing.',
         'Organic waste can be an energy source, like biogas, and it counts as renewable when the source is replenished.'],
      next:['types','whatisrenewable'] },

    { id:'geothermal', q:'What about geothermal energy?', k:['geothermal','heat from the earth','geothermal','earth heat','ground heat'],
      a:['Geothermal energy comes from heat inside the earth, used for heating or electricity in certain regions.',
         'Earth heat is a renewable source, used for heating and in power plants where there is thermal activity.'],
      next:['types','whatisrenewable'] },

    { id:'fossil', q:'How is it different from fossil fuel?', k:['fossil fuel','difference from','coal and oil','fossil fuel','coal and oil','natural gas','fuel that runs out'],
      a:['Fossil fuels such as coal, oil and gas are limited and produce emissions, while renewables renew and have a smaller climate impact.',
         'Renewables renew and do not run out at the speed we use them, while fossil fuel is limited and affects the climate.'],
      next:['whatisrenewable','sdg7'] },

    { id:'saveenergy', q:'How do I save energy at home?', k:['save energy','energy consumption','electricity bill','cut my energy','save energy','lower my bill','use less electricity','energy saving'],
      a:[
         'Simple habits: switch off lights and idle devices, use efficient bulbs, and run the AC less. The course lesson on this goes deeper.',
         'Saving starts with habits: unplug devices, use LED bulbs, run appliances only when needed.'],
      next:['firstcourse','courseswhen'] },

    { id:'egyptenergy', q:'And Egypt in renewable energy?', k:['egypt and energy','energy in egypt','egypt projects'],
      a:['Egypt has strong sun and wind resources and large projects in the field, and the initiative works so Egypt\u2019s girls are part of it.',
         'The field in Egypt keeps growing, which is what makes training and jobs in it matter, and that is exactly what the initiative works on.'],
      next:['jobs','study'] },

    { id:'jobs', q:'Are there jobs in the field?', k:['jobs','job','get a job','work in the field','careers','employment','jobs in the field','work in energy','job opportunities','the labour market','career in energy'],
      a:[
         'The field has installation and maintenance, system design, data analysis and project management. The initiative works on widening training and employment chances for women in it.',
         'The chances are varied, technical and engineering and administrative, and the initiative wants them equal for women.'],
      next:['study','whatwedo'] },

    { id:'study', q:'What should I study to enter the field?', k:['what to study','learn what','how to enter the field','where to start','what should i study','how do i learn','which specialisation','studying energy'],
      a:['The start is usually engineering (electrical or mechanical) or technical training in solar systems, plus short courses in installation and maintenance.',
         'You can start from the basics of energy and electricity, then hands-on training on solar systems. The courses here will help you start with practical steps.'],
      next:['courseswhen','jobs'] },

    { id:'encourage', q:'I am tired and need encouragement', k:['i am tired','i feel stuck','i cannot continue','need motivation','i cannot continue','i am tired','need encouragement','i feel i cannot do it'],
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

    { id:'negative', q:'I do not like this', k:['i do not like this','this is bad','not good','disappointed','i do not like it','the site is bad','not happy','there is a problem'],
      a:['Sorry the experience is not working for you. Tell me what is off and I will try to help, and if you need a person, message us.',
         'Sorry something is not right. If you can share the details, I can point you to the right place or to the team.'],
      link:{ lead:'You can also reach us from', t:'the contact page', href:'contact.html' },
      next:['botwrong','contact'] }
,

    { id:'founder', q:'Who founded the initiative?', k:['who founded','founder','who started it','who made it'],
      a:['The site does not name the founders. What it does say is that a volunteer team runs the initiative. If you need names or official details, the official email is the route.',
         'No names are published on the site. What is published is that She Is Energy is a community initiative with a volunteer team, and the team can answer founding questions by email.'],
      next:['team','contact'] },

    { id:'startwhen', q:'When did the initiative start?', k:['when did it start','founded when','how old is the initiative','start date'],
      a:['No date is written on the site. What is clear is that the initiative is still at the beginning and the community grows day by day.',
         'The site does not publish a start date. It describes a young initiative that is still growing, and the timing details are not published.'],
      next:['newinitiative','about'] },

    { id:'ngo', q:'Is the initiative a registered organisation?', k:['registered','ngo','licensed','is it official'],
      a:[
         'The site calls it a community initiative and says nothing about formal registration. If you need that for a collaboration, ask the team at the official email.',
         'Nothing about formal registration is published. The site describes a community initiative working on Egypt girls chances in renewable energy.'],
      next:['team','contact'] },

    { id:'internships', q:'Are there internships?', k:['internship','training program','internships','training'],
      a:['No internship programme is published on the site. What it does say is that training is part of the initiative goal, and the course is on the site now.',
         'The site talks about opportunities in training and employment as a goal, but no separate training programme is announced. The courses are what is coming.'],
      next:['jobs','courseswhen'] },

    { id:'events', q:'Are there events or meetups?', k:['events','meetups','webinar','workshops'],
      a:['No events or meetup dates are announced on the site, and everything runs online. Anything new is announced on the site and the initiative accounts.',
         'No scheduled meetups are published. The initiative is online, and announcements go out on the site and the official accounts.'],
      next:['news','online'] },

    { id:'menjoin', q:'Can men join?', k:['can men','men join','boys','is it only for girls'],
      a:['The initiative is aimed at Egypt girls and that is its heart, but the site and the community are open to anyone interested in following and learning.',
         'The focus is on Egypt girls. Anyone interested in the field can still read the site and follow the accounts.'],
      next:['audience','signup'] },

    { id:'donate', q:'Can I donate?', k:['donate','donation','support you financially'],
      a:['There is no donation option on the site. If you would like to support the initiative, the official email is the route to talk to the team.',
         'The site does not ask for donations and there is no donate button. Support or collaboration is discussed with the team at the official email.'],
      next:['partner','contact'] },

    { id:'newsletter', q:'Is there a newsletter?', k:['newsletter','subscribe to email','mailing list'],
      a:['There is no newsletter on the site. Announcements go out on the site and the initiative accounts, and the only emails an account gets are confirmation and password reset.',
         'There is no newsletter subscription. You follow through the site or the initiative accounts, and there is no marketing email.'],
      next:['news','social'] },

    { id:'waitinglist', q:'Is there a waiting list for the courses?', k:['waiting list','waitlist','reserve a place','hold my place'],
      a:['No waiting list is announced. What you can do is create an account and follow the site and accounts, and the launch will be announced.',
         'Places in the courses cannot be reserved yet. Registration opens when the courses launch, announced on the site and the initiative accounts.'],
      next:['courseregister','news'] },

    { id:'accessibility', q:'Does the site work with a screen reader?', k:['screen reader','accessibility','visually impaired','blind'],
      a:['The site says nothing about screen reader support or accessibility. If something is getting in your way, message the team at the official email and they will look at it.',
         'The site does not describe accessibility details. Tell me what is not working for you, and the team at the official email can follow it up.'],
      next:['contact'] },

    { id:'browsers', q:'Which browser should I use?', k:['browser','chrome','safari','firefox','which browser'],
      a:['The site does not publish a browser list. Try a current browser, and if something does not show, update it or try another one; if it still fails, message the team.',
         'No particular browser is required. If something looks wrong on your device, message us at the official email with the browser and device.'],
      next:['contact','mobileweb'] },

    { id:'offline', q:'Does the site work offline?', k:['offline','without internet','no internet'],
      a:['No, the site needs an internet connection to open, and so do the courses and the community.',
         'The site is fully online and needs a connection.'],
      next:['online','mobileweb'] },

    { id:'emailtaken', q:'My email is already registered', k:['email already','already registered','already in use','email taken'],
      a:[
         'If the email is already registered, an account exists with it. Try the forgot-password page, and message the team if you do not remember signing up.',
         'One email holds one account. Use forgot password if the account is yours, and message us if it is not.'],
      next:['forgot','login'] },

    { id:'usernametaken', q:'My username is taken', k:['username taken','taken username','name is taken'],
      a:['Try a different username, it has to be unique. The rules are English letters, numbers and _ from 3 to 20 characters.',
         'If the name is taken, change it and finish signing up. The name is 3 to 20 characters, English letters, numbers and _ only.'],
      next:['usernamerules','signup'] },

    { id:'forgotusername', q:'I forgot my username', k:['forgot username','lost my username','do not remember my username'],
      a:['The username is not included in the reset link, and the site has no separate username recovery. Message the team from the email on your account and they will help.',
         'There is no username recovery on the site. Send a message from the email you registered with and we will help.'],
      next:['forgot','contact'] },

    { id:'twoaccounts', q:'Can I have two accounts?', k:['two accounts','second account','more than one account'],
      a:['The site says nothing about multiple accounts, and each email holds one account. If you need a second account for a specific reason, ask the team at the official email.',
         'Nothing on the site covers multiple accounts. Any special case is handled with the team at the official email.'],
      next:['signup','contact'] },

    { id:'sessions', q:'I am signed in on another device', k:['signed in elsewhere','other device','another device','session'],
      a:['Your login session is kept in the browser on the device you signed in from, and it clears when you log out on that device.',
         'Signing in is tied to a browser session, and it ends when you log out from the profile page.'],
      next:['logout','remember'] },

    { id:'terms', q:'Are there terms of use?', k:['terms of use','terms and conditions','terms'],
      a:['The site publishes a privacy policy, and there is no separate terms of use page. The team can answer terms questions at the official email.',
         'What the site publishes is the privacy policy. If you need terms of use, message the team at the official email.'],
      next:['privacy','contact'] },

    { id:'editpost', q:'Can I edit a post after posting?', k:['edit post','edit my post','change a post'],
      a:['You can delete a post with a confirmation, but the site does not mention editing a post after it goes up. Delete it and post again if you need a change.',
         'Editing a post is not described on the site. What you can do is delete your own post after confirming, then post the new version.'],
      next:['deletepost','post'] },

    { id:'video', q:'Can I post a video?', k:['upload video','post a video','video in a post'],
      a:['Images only, up to 4 per post. There is no video upload on the site.',
         'A post takes images, up to 4. Video is not one of the options.'],
      next:['images','post'] },

    { id:'privatemessage', q:'Can I send someone a private message?', k:['private message','dm','direct message'],
      a:['There are no private messages in the community. What exists is posts, comments and a public chat that resets every day.',
         'The community has posts, comments and one public chat. Nothing private between members.'],
      next:['community','chatroom'] },

    { id:'follow', q:'Can I follow a member?', k:['follow someone','follow a member','following'],
      a:['There is no follow button for members. You see their posts in the community and comment on them.',
         'Following is not a feature. What exists is posts, comments and the public chat.'],
      next:['community','post'] },

    { id:'moderation', q:'Who moderates the community?', k:['moderate','moderator','who runs the community'],
      a:['The site admin manages the community. If you see something abusive, send it to the official email.',
         'Moderation sits with the admin who manages members, and reporting anything abusive goes to the official email.'],
      next:['report','rules'] },

    { id:'notifications', q:'Are there notifications?', k:['notifications','notification','alerts'],
      a:['The site does not mention notifications. You follow news through the community and the initiative accounts.',
         'No notifications are described. Follow the community and the official accounts.'],
      next:['news','community'] },

    { id:'anonymity', q:'Can I post without my name?', k:['without my name','anonymous','anonymously'],
      a:['Your posts show your username and photo. The email is the only thing that stays hidden.',
         'There is no anonymous posting: your username and photo appear with the post.'],
      next:['emailvisible','profile'] },

    { id:'oldposts', q:'Do old posts get removed?', k:['old posts','my old post','posts deleted'],
      a:['Your posts stay on your account and the profile shows the latest 6. The public chat is the part that resets daily at 6 AM.',
         'Your posts are not removed on their own. What starts fresh every day is the community chat.'],
      next:['profile','chatreset'] },

    { id:'retake', q:'Can I retake the quiz?', k:['retake','retake the quiz','repeat the quiz'],
      a:[
         'A lesson quiz can be retaken until you pass. The unit and final quizzes allow two attempts.',
         'The lesson quiz can be retaken freely until you pass; the unit and final quizzes allow two attempts.'],
      next:['certific','quizzes'] },

    { id:'deadline', q:'Is there a deadline to finish a course?', k:['deadline','how long do i have','time limit'],
      a:[
         'No fixed deadline, you go at your own pace.',
         'No fixed time, you set the pace.'],
      next:['courseduration','coursestructure'] },

    { id:'pdf', q:'Are there PDF files?', k:['pdf','download','downloadable'],
      a:[
         'The lessons are on the site, there are no downloadable files.',
         'No downloads, the lessons are on the site.'],
      next:['videos','coursestructure'] },

    { id:'whowrites', q:'Who writes the courses?', k:['who writes','who wrote the course','who prepares the course','course author'],
      a:[
         'The course content is written by the initiative team, and every figure has its source at the end of the lesson.',
         'The team wrote the content, and every figure carries its source.'],
      next:['team','coursetopics'] },

    { id:'morecourses', q:'Will there be more courses?', k:['more courses','other courses','new courses'],
      a:[
         'One course is available. No others are announced.',
         'No other courses are announced.'],
      next:['firstcourse','coursetopics'] },

    { id:'coursenotify', q:'How will I know when the courses open?', k:['how will i know','notify me','when they open'],
      a:[
         'The course is open now: go to the courses page and start.',
         'The course is open, start from the courses page.'],
      next:['news','courseregister'] },

    { id:'coursematerial', q:'Are there extra materials with a course?', k:['extra materials','resources','study material'],
      a:[
         'Each lesson is written content with a quiz at the end, and lesson 1 has a video.',
         'Written content with a quiz at the end of each lesson, and a video first.'],
      next:['coursestructure','practical'] },

    { id:'quizfail', q:'What if I fail a quiz?', k:['fail the quiz','i failed','did not pass'],
      a:[
         'If the lesson quiz is not enough to pass, review the lesson and try again.',
         'Review the lesson and try again, the lesson quiz can be retaken.'],
      next:['certific','quizzes'] },

    { id:'certificatecopy', q:'How do I get the certificate?', k:['get the certificate','certificate delivered','certificate copy'],
      a:[
         'There is no certificate in the course now.',
         'No certificate in the course at the moment.'],
      next:['certifhow','certific'] },

    { id:'passwordstrength', q:'What makes a strong password?', k:['strong password','good password','password tips'],
      a:['The site asks for at least 8 characters with a letter and a number. Longer is better, and never share it.',
         'Minimum is 8 characters with a letter and a number. Longer and harder is safer.'],
      next:['passwordrules','accountsecurity'] },

    { id:'spamaccount', q:'I got a strange email from the initiative', k:['strange email','suspicious email','phishing'],
      a:['The initiative writes from she.is.energy.info@gmail.com only. Any other address is not official, and forward it to us to confirm.',
         'Official mail comes from the address on the contact page. If another one arrives, do not open its links, send it to us.'],
      next:['emailofficial','contact'] },

    { id:'panelwork', q:'How do solar panels work?', k:['solar panel','how do panels work','photovoltaic'],
      a:['Light hits the cells in the panel and becomes electricity, which you use at home or send to the grid.',
         'A solar cell turns sunlight into electricity directly, with no fuel.'],
      next:['solar','whatisrenewable'] },

    { id:'turbine', q:'How does a wind turbine work?', k:['turbine','wind turbine','blades'],
      a:['The wind turns the blades, the turning drives a generator inside, and the generator makes electricity.',
         'Wind spins the blades, the blades spin a generator, the generator makes electricity.'],
      next:['wind','whatisrenewable'] },

    { id:'battery', q:'How is energy stored?', k:['battery','storage','store energy'],
      a:['Batteries store electricity when the sun or wind produces more than you need, and you use it later.',
         'Extra electricity goes into batteries and comes back out when you need it.'],
      next:['solar','wind'] },

    { id:'efficiency', q:'What does energy efficiency mean?', k:['energy efficiency','efficient','use less energy'],
      a:['Getting the same result with less electricity, like an LED bulb or an appliance that draws less.',
         'Energy efficiency means the same result for less electricity.'],
      next:['saveenergy','whatisrenewable'] },

    { id:'carbon', q:'What about carbon emissions?', k:['carbon','emissions','co2'],
      a:['Burning coal, oil and gas releases carbon dioxide, and renewables produce far less of it.',
         'Fossil fuels are the source of most carbon emissions, and renewables cut them.'],
      next:['fossil','whatisrenewable'] },

    { id:'grid', q:'What is the electricity grid?', k:['grid','power grid','electricity network'],
      a:['The grid is the set of power lines connecting plants to homes, and renewable plants feed into it.',
         'Electricity travels over a network of lines, and renewable plants supply it.'],
      next:['whatisrenewable','solar'] },

    { id:'solarcost', q:'Is solar expensive?', k:['expensive','solar cost','is it costly'],
      a:['The cost of solar systems has fallen a lot in recent years, and the site publishes no figures. The team can answer any number you need.',
         'No numbers on the site. The site talks about access to renewable energy, not prices.'],
      next:['solar','contact'] },

    { id:'goodnight', q:'Good night', k:['good night','goodnight','night night'],
      a:['Good night to you too. If you come back with a question, I am here.',
         'Sleep well, and have a better day tomorrow.'],
      next:['about','courseswhen'] },

    { id:'loveyou', q:'I love you', k:['i love you','love you','love this bot'],
      a:['That is kind of you. I am here to help with anything about the initiative.',
         'Thank you. Stay close and I am here for any question.'],
      next:['about','compliment'] },

    { id:'bored', q:'I do not know what to ask', k:['do not know what to ask','bored','nothing to ask about'],
      a:['Start simple: what the initiative is, when the courses come, or how to create an account. Pick one and I answer.',
         'Want to start with the courses, the community, or signing up?'],
      next:['about','courseswhen','signup'] },

    { id:'dontunderstand', q:'I do not understand', k:['do not understand','not clear','confusing','i do not understand','i do not get it','not clear','can you explain'],
      a:['No problem, tell me which part is unclear and I will put it simply.',
         'Simply: ask me about the initiative, the courses or your account and I will explain.'],
      next:['bothelp','about'] },

    { id:'sayagain', q:'Say that again', k:['say again','repeat that','one more time'],
      a:['Sure, ask the question again and I will answer it in different words.',
         'Of course. Type the question and I will answer again.'],
      next:['bothelp','about'] },

    { id:'help', q:'Help me', k:['help me','i need help','can you help','i need help','help me','what should i do','assist me'],
      a:[
         'I can help with the initiative, signing up and accounts, the course and its lessons, the community, privacy, and renewable energy.',
         'Ask me anything about the site: your account, the course, the community, or reaching the team.'],
      next:['bothelp','about','contact'] },

    { id:'joke', q:'Tell me a joke', k:['tell me a joke','joke','make me laugh'],
      a:['I have no jokes written, but I do have useful things about renewable energy if you like.',
         'I will not make you laugh, but I can be useful: want something about renewable energy?'],
      next:['whatisrenewable','types'] },

    { id:'weather', q:'How is the weather?', k:['weather','is it hot','raining'],
      a:['I cannot see the weather, I am a chatbot on the site. Want to ask something about the initiative?',
         'No idea about the weather. I am here for the site and the initiative.'],
      next:['about','bothelp'] },

    { id:'friday', q:'Happy Friday', k:['happy friday','blessed friday','juma mubarak'],
      a:['Happy Friday to you. If you have a question, I am here.',
         'And to you, have a good day.'],
      next:['about','courseswhen'] },

    { id:'botage', q:'How old are you?', k:['how old are you','your age'],
      a:['I am a chatbot, I have no age. I answer from the information on this site.',
         'No age, I am a bot on the site.'],
      next:['name','botwhat'] },

    { id:'courseoverview', q:'What is in the course?', k:['what is in the course','about the course','course covers','what is the course about','course content','what does the course cover','what will i learn','tell me about the course'],
      a:['Renewable energy basics: 3 units, 6 lessons, beginner level, in Arabic. From what renewable energy is to sizing a solar system with a full example.',
         '6 lessons in 3 units: definition and sources, solar and wind, Egypt and its figures, the job market, power and energy, and sizing a solar system.'],
      next:['courseunits','coursestructure'] },

    { id:'courseunits', q:'What are the units?', k:['the units','how many units','course units','how many units','the units','course units','course structure units'],
      a:['Unit 1 Foundations and technologies, unit 2 Renewables in Egypt and the job market, unit 3 Measurement and practical sizing.',
         'Three units: foundations, Egypt and the job market, and practical sizing. Two lessons each.'],
      next:['unit1','unit2','unit3'] },

    { id:'unit1', q:'What is in unit 1?', k:['unit 1','first unit','unit one'],
      a:['Unit 1, Foundations and technologies: the definition of renewable energy and its sources, then solar and wind and how they work.',
         'The first unit builds the base: the definition and its limits, the five classes, then solar and wind in detail.'],
      next:['lesson1','lesson2','courseunits'] },

    { id:'unit2', q:'What is in unit 2?', k:['unit 2','second unit','unit two'],
      a:['Unit 2, Renewables in Egypt and the job market: installed capacity and projects, then the job market and skills.',
         'The second unit is Egypt: official figures, capacity and Benban, then the roles and skills the market needs.'],
      next:['lesson3','lesson4','courseunits'] },

    { id:'unit3', q:'What is in unit 3?', k:['unit 3','third unit','unit three'],
      a:['Unit 3, Measurement and practical sizing: power, energy and units, then sizing a solar system with a worked example.',
         'The last unit is practical: power versus energy, reading a bill, and sizing a system from consumption to panel count.'],
      next:['lesson5','lesson6','courseunits'] },

    { id:'lesson1', q:'What is lesson 1 about?', k:['lesson 1','first lesson','lesson one'],
      a:['Lesson 1, Renewable energy: definition and sources (7 min): the definition and its limits, the five classes, and how each becomes electricity.',
         'The first lesson defines renewables precisely, classifies the five sources, and draws the line from fossil fuel. It has the video.'],
      next:['lesson2','coursevideo'] },

    { id:'lesson2', q:'What is lesson 2 about?', k:['lesson 2','second lesson','lesson two'],
      a:['Lesson 2, Solar and wind (9 min): the photovoltaic cell, effective sun hours, and the cube of wind speed.',
         'The second lesson covers how solar and wind work, the variable that drives output, and the limits of each.'],
      next:['lesson1','lesson3'] },

    { id:'lesson3', q:'What is lesson 3 about?', k:['lesson 3','third lesson','lesson three'],
      a:['Lesson 3, Installed capacity in Egypt and operating projects (9 min): the Authority and international figures, Benban, and the official target.',
         'The third lesson is Egypt in numbers: 8.6 GW at end of FY2024/2025, 9,258 MW in the 2025 statistics, Benban, and the 42% target.'],
      next:['lesson2','lesson4'] },

    { id:'lesson4', q:'What is lesson 4 about?', k:['lesson 4','fourth lesson','lesson four'],
      a:['Lesson 4, The job market and required skills (8 min): the project value chain, technical and administrative roles, and qualification routes.',
         'The fourth lesson is work: which roles exist, what each needs, and how to start with no experience.'],
      next:['lesson3','lesson5','jobs'] },

    { id:'lesson5', q:'What is lesson 5 about?', k:['lesson 5','fifth lesson','lesson five'],
      a:['Lesson 5, Power, energy and units (9 min): the difference, the multiples, reading a bill, and a simple daily load profile.',
         'The fifth lesson is the arithmetic: power is a rate, energy is the total, energy equals power times time.'],
      next:['lesson4','lesson6'] },

    { id:'lesson6', q:'What is lesson 6 about?', k:['lesson 6','sixth lesson','lesson six'],
      a:['Lesson 6, Sizing a small solar system (10 min): from consumption to capacity, losses, panel count, with a full example.',
         'The last lesson is practical: a worked sizing from the bill to panel count and inverter capacity.'],
      next:['lesson5','coursestructure'] },

    { id:'coursevideo', q:'Is there a video in the course?', k:['course video','is there a video','the video','video','course videos','video explanation','youtube course'],
      a:['Lesson 1 has a video on YouTube, at the top of the lesson page.',
         'One video, in lesson 1. The other lessons are written.'],
      next:['lesson1','videos'] },

    { id:'courseenroll', q:'How do I open the course?', k:['open the course','enter the course','join the course','enrol'],
      a:['From the courses page, open the course and press register. Lessons then open in order.',
         'You need an account and to register in the course. Lessons do not open before that.'],
      next:['signup','courseregister'] },

    { id:'quizlesson', q:'How is the lesson quiz scored?', k:['lesson quiz','quiz scoring','pass mark','pass mark','did i pass','how is it scored','no answers shown'],
      a:['The lesson quiz is two multiple choice questions and the pass mark is 50%. No answers are shown: if it is not enough, review the lesson and try again.',
         'Nothing is revealed in the lesson quiz. You retake it until you pass, and passing opens the next lesson.'],
      next:['quizzes','lesson1'] },

    { id:'quizunit', q:'How many attempts does a unit quiz allow?', k:['unit quiz','attempts','how many attempts','unit quiz attempts','two attempts','required mark'],
      a:['A unit quiz has 10 questions, two attempts, and a 50% pass mark. If you pass you see what was right and wrong; if not, only the correct answers.',
         'Units: two attempts and a 50% pass mark. Full review after passing, correct answers only before that.'],
      next:['quizzes','quizfinal'] },

    { id:'quizfinal', q:'What about the final quiz?', k:['final quiz','final exam','final quiz','the final test','end of course test'],
      a:['The final quiz has 10 questions across all three units, two attempts, a 70% pass mark, and it opens after the unit quizzes.',
         'The final covers the whole course: 10 questions, two attempts, 70% to pass.'],
      next:['quizunit','quizzes'] },

    { id:'coursefree', q:'Does the course cost anything?', k:['course cost','course free','course price'],
      a:['The course is free, you only need an account and to register.',
         'Free, all of it.'],
      next:['free','courseregister'] },

    { id:'coursestart', q:'Where do I start?', k:['where do i start the course','how do i start the course','first step in the course'],
      a:['Create an account, then register in Renewable energy basics from the courses page and start lesson 1.',
         'The start: an account, register in the course, then lesson 1 with its video.'],
      next:['signup','courseenroll'] },

    { id:'con-u1-l1-0', q:'Definition', k:['Definition'],
      a:['Renewable energy is energy drawn from sources that nature replenishes at a rate close to the rate of consumption, so they do not run out on a human timescale.',
         'Renewable energy is energy drawn from sources that nature replenishes at a rate close to the rate of consumption, so they do not run out on a human timescale. The definition rests on the property of the source itself, not on its price or its environmental record: a source is renewable because it renews, even if it is costly or p…'],
      ex:[
         'The source itself renews, like the sun and the wind. It does not have to be cheap or impact-free; the point is that it does not run out.',
         'Example: the sun rises every day whatever we consume, unlike coal, where the amount in the ground is fixed and falls as we burn it.'] },

    { id:'con-u1-l1-1', q:'Classification', k:['Classification'],
      a:['Renewable sources fall into five classes, each with a different conversion technology:',
         'Renewable sources fall into five classes, each with a different conversion technology: Solar: photovoltaic converts light directly, thermal concentrates radiation to raise steam.'] },

    { id:'con-u1-l1-2', q:'The structural difference from fossil fuel', k:['The structural difference from fossil fuel'],
      a:['Coal, oil and gas are a geological stock formed over millions of years, and consumption depletes it once.',
         'Coal, oil and gas are a geological stock formed over millions of years, and consumption depletes it once. Renewables are a flow, not a stock: the sun rises every day and the wind blows every season, and using them today does not reduce what arrives tomorrow.'],
      ex:[
         'Simply: fossil fuel is a stock underground that runs out; renewables are a flow that renews. So the first is managed by reserves, the second by installed capacity.',
         'From the lesson: the sun rises daily and the wind blows every season, and using them today does not reduce what comes tomorrow.'] },

    { id:'con-u1-l1-3', q:'Conversion into electricity', k:['Conversion into electricity'],
      a:['Every renewable source ends in one of three paths: direct conversion of light to electricity in photovoltaic cells; mechanical conversion that drives a generator, as in wind, hydro and concentrated solar; or thermal conversion pro…',
         'Every renewable source ends in one of three paths: direct conversion of light to electricity in photovoltaic cells; mechanical conversion that drives a generator, as in wind, hydro and concentrated solar; or thermal conversion producing steam that drives a turbine, as in geothermal and biomass…'],
      ex:[
         'Three paths only: light turned straight into electricity, motion turning a generator, or heat raising steam that turns a turbine.',
         'Solar cells take the first, wind and hydro the second, geothermal and biomass the third.'] },

    { id:'con-u1-l1-4', q:'Limits of the definition', k:['Limits of the definition'],
      a:['Renewable is not the same as zero-impact.',
         'Renewable is not the same as zero-impact. Making panels and turbines consumes energy and minerals, biomass is burned and so emits carbon, and dams alter a river.'] },

    { id:'con-u1-l1-5', q:'Summary — renewables definition', k:['Summary — renewables definition'],
      a:['Renewables are defined by the source renewing at close to the consumption rate.',
         'Renewables are defined by the source renewing at close to the consumption rate. There are five classes, all ending in electricity through three conversion paths.'] },

    { id:'con-u1-l2-0', q:'Physics of the photovoltaic cell', k:['Physics of the photovoltaic cell','solar cell','photovoltaic cell','how does a solar cell work'],
      a:['A solar cell is a silicon wafer with layers of opposite charge.',
         'A solar cell is a silicon wafer with layers of opposite charge. When light strikes the surface, electrons are released and pushed in one direction by the internal field, producing direct current.'],
      ex:[
         'A silicon wafer: light hits it, electrons are released, and the internal field pushes them one way to give direct current.',
         'Not all light becomes electricity: part reflects and part becomes heat, and efficiency is the share that becomes electricity.'] },

    { id:'con-u1-l2-1', q:'The governing variable for solar', k:['The governing variable for solar'],
      a:['Panel output follows the intensity and angle of the radiation reaching it.',
         'Panel output follows the intensity and angle of the radiation reaching it. A site is therefore measured in effective sun hours per day, hours in which radiation equals the reference level used to rate panels, not in daylight hours.'],
      ex:[
         'What matters is not daylight hours but effective sun hours: the hours when radiation reaches the level panels are rated at.',
         'Example: a fourteen-hour day can have only five effective sun hours, and those five are what enters the calculation.'] },

    { id:'con-u1-l2-2', q:'How a wind turbine works', k:['How a wind turbine works'],
      a:['Wind turns the turbine blades, and the turbine turns an electrical generator.',
         'Wind turns the turbine blades, and the turbine turns an electrical generator. The power available from wind does not scale linearly with speed but with the cube of speed: doubling speed raises available power about eightfold.'],
      ex:[
         'Wind turns the blades, the blades turn a generator, and the generator makes electricity.',
         'Available power follows the cube of speed: double the speed and available power rises about eight times.'] },

    { id:'con-u1-l2-3', q:'Worked example — solar and wind', k:['Worked example — solar and wind'],
      a:['The first example takes total capacity and land area as reported by IFC for Benban; the second assumes five effective sun hours per day, an illustrative assumption rather than a measured figure.'] },

    { id:'con-u1-l2-4', q:'Limits of each technology', k:['Limits of each technology'],
      a:['Solar stops at night and falls under cloud and dust, and it needs large land area per megawatt as the example shows.',
         'Solar stops at night and falls under cloud and dust, and it needs large land area per megawatt as the example shows. Wind runs day and night whenever speed allows, but it needs a site with steady wind, emits noise, and needs more maintenance for moving parts than fixed panels.'] },

    { id:'con-u1-l2-5', q:'Why they complement each other', k:['Why they complement each other'],
      a:['Solar output peaks in daytime while wind output can continue at night, so having both on one grid reduces overall variability compared with relying on either alone.',
         'Solar output peaks in daytime while wind output can continue at night, so having both on one grid reduces overall variability compared with relying on either alone. That is what complementarity means: not that the technologies are alike, but that their production timing differs.'],
      ex:[
         'Solar produces by day and wind can produce at night, so having both cuts overall variability.',
         'They complement each other not because they are alike but because their production timing differs.'] },

    { id:'con-u1-l2-6', q:'Summary — solar and wind', k:['Summary — solar and wind'],
      a:['The photovoltaic cell converts part of the radiation, and efficiency measures that part.',
         'The photovoltaic cell converts part of the radiation, and efficiency measures that part. The governing variable is effective sun hours for solar and the cube of speed for wind.'] },

    { id:'con-u2-l1-0', q:'Institutional frame', k:['Institutional frame'],
      a:['The official figure for renewable capacity comes from the New and Renewable Energy Authority in its periodic bulletin, and a parallel international figure comes from the International Renewable Energy Agency.',
         'The official figure for renewable capacity comes from the New and Renewable Energy Authority in its periodic bulletin, and a parallel international figure comes from the International Renewable Energy Agency…'] },

    { id:'con-u2-l1-1', q:'Installed capacity at end of FY2024/2025', k:['Installed capacity at end of FY2024/2025'],
      a:['According to the Authority bulletin, installed renewable capacity reached about 8.6 GW by the end of FY2024/2025: 2.8 GW hydro, 3 GW wind, and 2.8 GW solar and biomass, with 3.1 GW under construction and 13.8 GW under development.'],
      ex:[
         'The official figure at end of FY2024/2025 is about 8.6 GW: 2.8 hydro, 3 wind, 2.8 solar and biomass.',
         'With 3.1 GW under construction and 13.8 GW under development, per the Authority bulletin.'] },

    { id:'con-u2-l1-2', q:'The international agency figures for 2025', k:['The international agency figures for 2025'],
      a:['Per IRENA statistics for 2025, the total reached 9,258 MW: 3,267 MW solar, 3,028 MW wind and 2,832 MW hydro, with renewables at 14.6% of electricity, and more than 1.5 GW added during 2025 driven by solar and wind.'] },

    { id:'con-u2-l1-3', q:'Reading the figures', k:['Reading the figures'],
      a:['Figures are not read in isolation.',
         'Figures are not read in isolation. The example below uses the international agency numbers as reported, adds their three largest components, and derives the solar share.'] },

    { id:'con-u2-l1-4', q:'Reference projects', k:['Reference projects'],
      a:['Benban in Aswan is the largest solar complex in Egypt: 32 plants totalling 1,650 MW over roughly 37 square kilometres, financed in part by institutions including the International Finance Corporation.',
         'Benban in Aswan is the largest solar complex in Egypt: 32 plants totalling 1,650 MW over roughly 37 square kilometres, financed in part by institutions including the International Finance Corporation…'],
      ex:[
         'Benban in Aswan: 32 plants, 1,650 MW, over about 37 square kilometres.',
         'On wind, the Gulf of Suez has operating farms, and the Ministry says the zone can host up to about 3,550 MW.'] },

    { id:'con-u2-l1-5', q:'Target and gap', k:['Target and gap'],
      a:['The Authority states a target of a 42% renewable share of electricity, against a reported 14.6% in the 2025 statistics.',
         'The Authority states a target of a 42% renewable share of electricity, against a reported 14.6% in the 2025 statistics. The two figures come from different documents and different dates, and one is not subtracted from the other to obtain a required annual rate.'] },

    { id:'con-u2-l1-6', q:'Summary — Egypt figures', k:['Summary — Egypt figures'],
      a:['Read each official figure with its date and scope.',
         'Read each official figure with its date and scope. Installed capacity at end of FY2024/2025 is about 8.6 GW per the Authority.'] },

    { id:'con-u2-l2-0', q:'The value chain', k:['The value chain'],
      a:['A renewable project is not a single event but a chain: site identification and measurement, design and sizing, finance and contracting, procurement and installation, operation and maintenance, then measurement and reporting.',
         'A renewable project is not a single event but a chain: site identification and measurement, design and sizing, finance and contracting, procurement and installation, operation and maintenance, then measurement and reporting…'] },

    { id:'con-u2-l2-1', q:'The roles', k:['The roles'],
      a:['The common roles in the sector, with the minimum each requires:',
         'The common roles in the sector, with the minimum each requires: Installation technician: reading drawings, measuring instruments, safety procedure.'] },

    { id:'con-u2-l2-2', q:'Core competencies', k:['Core competencies'],
      a:['A shared base across technical roles: electricity fundamentals (voltage, current, power), use of measuring instruments, calculation and percentages, reading a technical catalogue in English, and occupational safety.',
         'A shared base across technical roles: electricity fundamentals (voltage, current, power), use of measuring instruments, calculation and percentages, reading a technical catalogue in English, and occupational safety. Missing any element limits movement between roles; having them allows movement within the chain.'] },

    { id:'con-u2-l2-3', q:'Qualification routes', k:['Qualification routes'],
      a:['Three practical routes: short vocational training at a specialist centre, on-the-job training inside an installation or maintenance crew, and structured self-study from reliable technical sources applied to a real case.',
         'Three practical routes: short vocational training at a specialist centre, on-the-job training inside an installation or maintenance crew, and structured self-study from reliable technical sources applied to a real case…'] },

    { id:'con-u2-l2-4', q:'How progress is measured', k:['How progress is measured'],
      a:['Progress in this sector is measured by what a person can do unaided, not by the number of courses.',
         'Progress in this sector is measured by what a person can do unaided, not by the number of courses. The practical test: can you read a bill and establish consumption, then size a system that covers it, then explain the difference between power and energy to a client, then document the work with numbers.'] },

    { id:'con-u2-l2-5', q:'Summary — the job market', k:['Summary — the job market'],
      a:['A project is a six-link chain, each with its own roles.',
         'A project is a six-link chain, each with its own roles. Technical roles share one electrical, numerical and language base.'] },

    { id:'con-u3-l1-0', q:'Power versus energy', k:['Power versus energy'],
      a:['Power is the rate at which energy is produced or consumed at a moment, measured in watts.',
         'Power is the rate at which energy is produced or consumed at a moment, measured in watts. Energy is the total over time, measured in watt-hours.'],
      ex:[
         'Power is a rate at an instant; energy is the total over time. Energy equals power times time.',
         'Example: 5 kW of power for 5 hours gives 25 kWh of energy.'] },

    { id:'con-u3-l1-1', q:'Multiples', k:['Multiples'],
      a:['Units step in thousands, and knowing the multiples is a condition for reading any report:',
         'Units step in thousands, and knowing the multiples is a condition for reading any report: Kilowatt = 1,000 watts. Kilowatt-hour = one kilowatt running for one hour.'] },

    { id:'con-u3-l1-2', q:'Reading the bill', k:['Reading the bill'],
      a:['A bill carries three numbers that must be kept apart: the consumption quantity in kilowatt-hours, the contracted capacity or peak load, and the tier boundaries at which the unit price changes.',
         'A bill carries three numbers that must be kept apart: the consumption quantity in kilowatt-hours, the contracted capacity or peak load, and the tier boundaries at which the unit price changes…'],
      ex:[
         'Three figures on the bill: consumption in kWh, the contracted capacity or peak load, and the tariff tiers.',
         'Consumption drives the solar sizing, capacity drives inverter and protection choice, and neither replaces the other.'] },

    { id:'con-u3-l1-3', q:'The load profile', k:['The load profile'],
      a:['Monthly consumption is not enough on its own.',
         'Monthly consumption is not enough on its own. What is needed is the distribution of consumption across the hours of the day, because solar production falls in daylight while part of consumption may fall at night.'] },

    { id:'con-u3-l1-4', q:'Worked example — power and energy', k:['Worked example — power and energy'],
      a:['Assumptions: monthly consumption of 600 kWh, a 30-day month, and 40% of consumption in daylight hours.',
         'Assumptions: monthly consumption of 600 kWh, a 30-day month, and 40% of consumption in daylight hours. These are illustrative values for the calculation steps and are replaced with the actual bill figures in practice.'] },

    { id:'con-u3-l1-5', q:'Why the split matters', k:['Why the split matters'],
      a:['If all consumption were in daylight, solar output would be used at once with no storage.',
         'If all consumption were in daylight, solar output would be used at once with no storage. If most of it were at night, daytime output would either be exported to the grid or stored, and either changes the system design and cost.'] },

    { id:'con-u3-l1-6', q:'Summary — power and energy', k:['Summary — power and energy'],
      a:['Energy = power × time, and confusing them is the first source of sizing error.',
         'Energy = power × time, and confusing them is the first source of sizing error. Multiples step by a thousand: kilo, mega, giga.'] },

    { id:'con-u3-l2-0', q:'The sizing steps', k:['The sizing steps'],
      a:['Correct sizing follows a fixed order, and skipping any step corrupts what follows:',
         'Correct sizing follows a fixed order, and skipping any step corrupts what follows: Establish daily consumption in kilowatt-hours from the bill or from measurement.'],
      ex:[
         'Five steps in order: daily consumption, the daytime share, dividing by effective sun hours, adding losses, then choosing components and checking the area.',
         'Order matters: skipping a step breaks the next. Panel count is not set before consumption and sun hours are known.'] },

    { id:'con-u3-l2-1', q:'Example assumptions', k:['Example assumptions'],
      a:['The example uses declared assumptions, each replaceable by a measured figure: a daily need of 12 kWh, five effective sun hours, total losses of 20%, and a 550 W panel for illustration.',
         'The example uses declared assumptions, each replaceable by a measured figure: a daily need of 12 kWh, five effective sun hours, total losses of 20%, and a 550 W panel for illustration. Panel nameplate ratings vary between products and are read from the panel datasheet; the figure here only completes the calculation.'] },

    { id:'con-u3-l2-3', q:'Checking the constraints', k:['Checking the constraints'],
      a:['A calculated result is not a final decision.',
         'A calculated result is not a final decision. Available area is checked against panel count and datasheet dimensions, mounting feasibility, orientation and shading are examined, and grid connection capacity, protection and earthing are reviewed.'] },

    { id:'con-u3-l2-4', q:'Common sizing errors', k:['Common sizing errors'],
      a:['Four errors recur: sizing on total consumption without separating day from night; ignoring losses, which yields a capacity below the need; confusing inverter rating with array rating; and neglecting shading, which cuts the output…',
         'Four errors recur: sizing on total consumption without separating day from night; ignoring losses, which yields a capacity below the need; confusing inverter rating with array rating; and neglecting shading, which cuts the output of the affected panel by a large share, not a small one…'],
      ex:[
         'The most repeated error: sizing on total consumption without separating daytime from night.',
         'Night consumption is not covered by daytime output without storage or grid.'] },

    { id:'con-u3-l2-5', q:'From calculation to work', k:['From calculation to work'],
      a:['The example above is a unit of work that repeats on any real case.',
         'The example above is a unit of work that repeats on any real case. Whoever runs it three times on a real bill with different assumptions, then compares the result with an actual installation or a technical consultation, has built a base that can be shown to an employer.'] },

    { id:'con-u3-l2-6', q:'Final summary — solar sizing', k:['Final summary — solar sizing'],
      a:['Sizing is five steps in a fixed order, starting from daily consumption. Capacity = energy ÷ sun hours, then divided by (1 − losses).'] },

    { id:'sorry', q:'Sorry', k:['sorry','my bad','apologies'],
      a:['No problem, I am here if you need anything.',
         'That is fine. Want to ask something else?',
         'No worries at all, carry on.'],
      next:['help','about'] },

    { id:'okay', q:'Okay', k:['okay','ok','alright','fine'],
      a:['Good. Want to carry on with the course?',
         'Alright. Tell me where you want to start.',
         'Fine, I am here for any question.'],
      next:['courseoverview','courseenroll'] },

    { id:'yes', q:'Yes', k:['yes','yeah','yep','sure'],
      a:['Do you want to start with the course, signing up, or the community?',
         'Great, tell me what you would like to know.',
         'Sure, pick a topic and I will answer.'],
      next:['courseoverview','signup','community'] },

    { id:'no', q:'No', k:['no thanks','nope','not really'],
      a:['Alright, I am here if you need anything.',
         'Fine, have a good day.',
         'No problem, ask any time.'],
      next:['about','courseswhen'] },

    { id:'wait', q:'Wait', k:['wait','one moment','hold on','a second'],
      a:['Take your time.',
         'Sure, I am not going anywhere.',
         'Fine, I am here when you come back.'],
      next:['help','courseoverview'] },

    { id:'tired', q:'I am tired', k:['i am tired','exhausted','i cannot keep going','worn out'],
      a:['Take a breath. The course is not a race, start with one lesson.',
         'That is normal when there is a lot at once. One lesson is 7 minutes.',
         'Rest is part of the work. Start when you are ready.'],
      next:['lesson1','encourage'] },

    { id:'scared', q:'I am scared', k:['i am scared','i am nervous','i am worried','afraid'],
      a:['That is normal. Lesson 1 is 7 minutes, and I can explain anything that is unclear.',
         'Starting something new is scary. Start with the definition, the maths gets easier after.',
         'You do not need to know anything before you begin.'],
      next:['lesson1','encourage'] },

    { id:'newhere', q:'I am new here', k:['i am new here','first time here','just arrived','new here'],
      a:['Welcome. Start with an account, then the course, and ask me anything unclear.',
         'Welcome. Want the course explained, or signing up first?',
         'Good to have you. I can answer any detail.'],
      next:['signup','courseoverview'] },

    { id:'congrats', q:'Congratulations', k:['congratulations','congrats','well done'],
      a:['Thank you. Want to know anything about the initiative?',
         'Thank you, I am here for any question.',
         'Thanks! Keep going, I am with you.'],
      next:['about','courseswhen'] },

    { id:'goodluck', q:'Good luck', k:['good luck','best of luck'],
      a:['And to you, ask me anything you need.',
         'Thank you, good luck with the course.',
         'Thanks, I am here for any explanation.'],
      next:['lesson1','courseoverview'] },

    { id:'idk', q:'I do not know', k:['i do not know where to start','not sure where to start','i have no idea'],
      a:['No problem. Want to start with the course or with signing up?',
         'Let us start simple: what the course contains.',
         'You do not need to know, I will explain.'],
      next:['courseoverview','signup'] },

    { id:'thanksmore', q:'Thanks a lot', k:['thanks a lot','thank you so much','much appreciated'],
      a:['You are welcome, that is my job.',
         'Any time. If another question comes up I am here.',
         'Any time. Carry on with whatever you like.'],
      next:['courseoverview','contact'] }
  ]
};
