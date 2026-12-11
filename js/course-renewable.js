/* هي طاقة — كورس «أساسيات الطاقة المتجددة»: المحتوى (عربي وإنجليزي) + الاختبارات + المصادر.
   كل رقم في الكورس جاي من مصدر مكتوب في آخر الدرس. */
(function () {
  var SRC = {
    nrea: { label: 'هيئة الطاقة الجديدة والمتجددة (NREA) — نشرة NREAmeter، الربع الرابع ٢٠٢٤/٢٠٢٥', labelEn: 'NREA — NREAmeter bulletin, Q4 FY2024/2025', url: 'https://nrea.gov.eg/test/en/Media/New/2999' },
    irena: { label: 'IRENA — إحصاءات القدرات المتجددة ٢٠٢٦ (تقرير Zawya عن الأرقام)', labelEn: 'IRENA — Renewable Capacity Statistics 2026 (as reported by Zawya)', url: 'https://www.zawya.com/en/projects/utilities/egypt-adds-over-1.5gw-renewable-capacity-in-2025-driven-by-solar-and-wind-349924' },
    ifc: { label: 'IFC — بنبان، أكبر محطة شمسية في مصر', labelEn: 'IFC — Benban Solar Park, Egypt', url: 'https://www.ifc.org/en/stories/2010/benban-solar-park-egypt' },
    target: { label: 'NREA — مستهدف مشاركة الطاقة المتجددة ٤٢٪', labelEn: 'NREA — the 42% renewable share target', url: 'https://nrea.gov.eg/Ar/Media/New/2549' },
    moee: { label: 'وزارة الكهرباء — مصر والتحول الطاقي (إمكانات الشمس والرياح)', labelEn: 'Ministry of Electricity — Egypt Energy Transition (solar and wind potential)', url: 'http://www.moee.gov.eg/english_new/Presentations/EGYPT_Energy_Transition.pdf' }
  };
  function L(ar, en) { return { ar: ar, en: en }; }

  var lessons = [
    {
      id: 'u1-l1', minutes: 3,
      title: L('الطاقة المتجددة يعني إيه؟', 'What renewable energy actually means'),
      will: { ar: ['تعرفي يعني إيه طاقة متجددة وليه اسمها كده', 'تفرقي بينها وبين الوقود اللي بنحرقه', 'تفهمي ليه الموضوع مش رفاهية'], en: ['What "renewable" means and why the name fits', 'The difference between it and fuel we burn', 'Why this is not a luxury topic'] },
      blocks: [
        { h: L('الفكرة في سطر', 'The idea in one line'), p: L('الطاقة المتجددة هي طاقة بناخدها من حاجة الطبيعة بتعيد إنتاجها بنفسها: الشمس، الرياح، الماية، حرارة الأرض، والكتلة الحيوية. مش بنستهلكها لدرجة إنها تخلص.', 'Renewable energy comes from something nature keeps producing on its own: the sun, wind, water, heat from the ground, and biomass. We do not use it up.') },
        { h: L('الفرق عن اللي بنحرقه', 'The difference from what we burn'), p: L('الغاز والبترول والفحم مخزون جوه الأرض اتعمل على ملايين السنين. أول ما تحرقه، خلاص راح، وبيطلع دخان وكربون. الشمس والرياح مختلفة: النهاردة فيه شمس، وبكرة فيه شمس تاني. الفرق مش في «نظافة» بس، الفرق إن المصدر موجود كل يوم من غير ما نستناه يتكوّن من جديد.', 'Gas, oil and coal took millions of years to form. Once you burn them they are gone, and they release smoke and carbon. The sun and wind are different: the sun is here today, and it comes back tomorrow. The point is not only that it is cleaner, it is that the source shows up every day without waiting to be made again.') },
        { h: L('إزاي بتتحول لكهربا', 'How it turns into electricity'), p: L('الشمس بتتحول لكهربا بطريقتين: خلايا شمسية (ألواح) بتحول الضوء لكهربا على طول، أو محطات حرارية بتركز الحرارة وتستخدمها في تسخين ماية وتشغيل توربينة. الرياح بتلف توربينة، والتوربينة بتلف مولد، والمولد بيطلع كهربا. الماية في السدود بتعمل نفس الحكاية بالجاذبية.', 'Sunlight becomes electricity in two ways: solar panels turn light straight into electricity, or thermal plants concentrate the heat to make steam and spin a turbine. Wind spins a turbine, the turbine spins a generator, and the generator makes electricity. Water in a dam does the same thing with gravity.') },
        { h: L('ليه ده يهمك', 'Why it matters to you'), p: L('كل مرة بنولّد كهربا من الشمس أو الرياح، بنقلل الغاز اللي بيتحرق، وبنقلل الفاتورة اللي الدولة بتدفعها بالعملة الصعبة. والقطاع ده بقى فيه شغل حقيقي في مصر: تركيب، صيانة، تصميم، بيع، وتدريب. الدرس الجاي هنتكلم عن الشمس والرياح بالتفصيل.', 'Every unit of electricity from sun or wind means less gas burned and less hard currency spent on fuel. And the sector now has real jobs in Egypt: installation, maintenance, design, sales and training. The next lesson goes into solar and wind in detail.') }
      ],
      quiz: [
        { q: L('إيه اللي بيخلي الطاقة «متجددة»؟', 'What makes energy "renewable"?'), options: { ar: ['إنها رخيصة', 'إن المصدر بيتجدد لوحده في الطبيعة', 'إنها بتتخزن في بطاريات'], en: ['It is cheap', 'The source renews itself in nature', 'It is stored in batteries'] }, correct: 1, why: L('المتجددة معناها إن المصدر مش بيخلص، زي الشمس والرياح.', 'Renewable means the source does not run out, like sun and wind.') },
        { q: L('الفحم والغاز بيختلفوا عن الشمس في إيه؟', 'How do coal and gas differ from the sun?'), options: { ar: ['إنهم بيتجددوا أسرع', 'إنهم مخزون بيخلص أول ما نحرقه', 'إنهم أنضف'], en: ['They renew faster', 'They are a stock that is used up when burned', 'They are cleaner'] }, correct: 1, why: L('الوقود الحفري مخزون اتكوّن على ملايين السنين وبينتهي بالحرق.', 'Fossil fuel is a stock formed over millions of years and ends when burned.') },
        { q: L('توربينة الرياح بتطلع كهربا إزاي؟', 'How does a wind turbine make electricity?'), options: { ar: ['بتحول الضوء لكهربا', 'بتحرق الهوا', 'بتلف مولد بيدور وينتج كهربا'], en: ['It turns light into electricity', 'It burns air', 'It spins a generator that produces electricity'] }, correct: 2, why: L('الرياح بتلف التوربينة، والتوربينة بتلف المولد.', 'Wind turns the turbine, and the turbine turns the generator.') }
      ],
      sources: ['nrea']
    },
    {
      id: 'u1-l2', minutes: 3,
      title: L('الشمس والرياح: إزاي بيشتغلوا والفرق بينهم', 'Solar and wind: how each works, and the difference'),
      will: { ar: ['تعرفي الفرق بين الطاقة الشمسية والرياح في التشغيل', 'تعرفي ميزة وعيب كل واحدة', 'تفهمي ليه مصر عندها الاتنين'], en: ['How solar and wind differ in operation', 'One advantage and one limit of each', 'Why Egypt has both'] },
      blocks: [
        { h: L('الشمس', 'Solar'), p: L('اللوح الشمسي فيه خلايا من السيليكون بتحول ضوء الشمس لكهربا على طول، من غير حركة ولا صوت. أقوى إنتاج بيبقى في نص النهار، وبيقل في الغيوم وبالليل. عشان كده لما بنتكلم عن الشمس بنتكلم عن «ساعات الشمس» في اليوم، مش عن الجو عمومًا.', 'A solar panel holds silicon cells that turn sunlight straight into electricity, with no moving parts and no noise. Output peaks around midday and drops with clouds and at night. That is why solar is about "sun hours" per day, not the weather in general.') },
        { h: L('الرياح', 'Wind'), p: L('توربينة الرياح بتشتغل بأي وقت فيه رياح كفاية، حتى بالليل. الإنتاج بيزيد مع سرعة الرياح بشكل كبير، فالمكان اللي رياحه أقوى بيفرق جدًا. عيبها إنها صوت ومساحة، ومحتاجة مكان رياحه ثابتة، وصيانتها أكتر من اللوحات.', 'A wind turbine runs whenever there is enough wind, including at night. Output rises steeply with wind speed, so a site with stronger wind matters a lot. Its downsides are noise, land, the need for a steady wind site, and more maintenance than panels.') },
        { h: L('ليه بنحتاج الاتنين', 'Why we need both'), p: L('الشمس قوية في النهار والرياح ممكن تشتغل بالليل، فالاتنين بيكملوا بعض في نفس الشبكة. وفي مصر تحديدًا في ميزة: الشمس موجودة في أغلب أيام السنة، وخليج السويس من أفضل أماكن الرياح في المنطقة. حسب وزارة الكهرباء، منطقة خليج السويس وحدها تتسع لمشاريع رياح بقدرة تصل لنحو ٣٥٥٠ ميجاوات.', 'Solar is strong in the day and wind can run at night, so the two fill gaps for the same grid. Egypt has a specific advantage: sun most days of the year, and the Gulf of Suez is one of the region\'s best wind areas. According to the Ministry of Electricity, the Gulf of Suez zone alone can host wind projects up to about 3,550 MW.') },
        { h: L('اللي بيتقال غلط', 'A common wrong idea'), p: L('مش صح إن الطاقة الشمسية «مش بتنفع غير في الصحرا» أو إن الرياح «بس في البحر». اللي بيفرق فعلًا هو القياس: عدد ساعات الشمس، ومتوسط سرعة الرياح، وتقلبهم على مدار السنة. وده اللي بيتقاس بأدوات قبل ما يتبني أي مشروع.', 'It is not true that solar only works in the desert or wind only at sea. What decides is measurement: sun hours, average wind speed, and how steady each is across the year. That is measured with instruments before any project is built.') }
      ],
      quiz: [
        { q: L('إنتاج اللوح الشمسي بيبقى أقوى إمتى؟', 'When is a solar panel\'s output highest?'), options: { ar: ['بالليل', 'في نص النهار', 'وقت المطر'], en: ['At night', 'Around midday', 'In the rain'] }, correct: 1, why: L('الإنتاج بيتبع ضوء الشمس، فأقواه في نص النهار.', 'Output follows sunlight, so it peaks around midday.') },
        { q: L('إيه ميزة الرياح عن الشمس؟', 'What does wind have that solar does not?'), options: { ar: ['بتشتغل بالليل لو فيه رياح', 'مش محتاجة مكان', 'مش محتاجة صيانة'], en: ['It can run at night if there is wind', 'It needs no space', 'It needs no maintenance'] }, correct: 0, why: L('الرياح مش مرتبطة بضوء النهار.', 'Wind is not tied to daylight.') },
        { q: L('إيه أهم حاجة بتتحدد قبل بناء مشروع؟', 'What matters most before building a project?'), options: { ar: ['لون المكان', 'قياس الشمس أو الرياح على مدار السنة', 'عدد السكان جنبه'], en: ['The colour of the site', 'Measuring sun or wind across the year', 'How many people live nearby'] }, correct: 1, why: L('القياس هو اللي بيقول المشروع ينفع ولا لأ.', 'Measurement decides whether a project makes sense.') }
      ],
      sources: ['moee']
    },
    {
      id: 'u2-l1', minutes: 4,
      title: L('مصر داخلة المجال ده ليه؟', 'Why Egypt is in this field'),
      will: { ar: ['تشوفي أرقام مصر الحقيقية من مصادر رسمية', 'تعرفي أهم المشروعات القائمة', 'تفهمي المستهدف الرسمي'], en: ['Egypt\'s real numbers from official sources', 'The main projects already running', 'The official target'] },
      blocks: [
        { h: L('الحاجة مش اختيار', 'Not really a choice'), p: L('مصر بتستهلك كهربا أكتر كل سنة، وبتستورد جزء من الوقود اللي بتشغله. كل جيجاوات بتتولد من شمس أو رياح بتقلل الحاجة للاستيراد، وبتخلي فاتورة الكهرباء أقل عرضة لتقلب أسعار الوقود في العالم.', 'Egypt uses more electricity every year and imports part of the fuel it burns. Every gigawatt from sun or wind cuts the need for imports and makes the power bill less exposed to world fuel prices.') },
        { h: L('الأرقام الرسمية', 'The official numbers'), p: L('حسب هيئة الطاقة الجديدة والمتجددة، القدرة المركبة من الطاقة المتجددة وصلت لنحو ٨.٦ جيجاوات بنهاية السنة المالية ٢٠٢٤/٢٠٢٥، موزعة على ٢.٨ جيجاوات ماية و٣ جيجاوات رياح و٢.٨ جيجاوات شمسي وكتلة حيوية، وفيه ٣.١ جيجاوات تحت الإنشاء و١٣.٨ جيجاوات تحت التطوير. وحسب إحصاءات IRENA لسنة ٢٠٢٥، الإجمالي بقى ٩٢٥٨ ميجاوات، منها ٣٢٦٧ شمسي و٣٠٢٨ رياح و٢٨٣٢ ماية، ونسبة المتجددة من الكهرباء وصلت ١٤.٦٪.', 'According to NREA, installed renewable capacity reached about 8.6 GW by the end of FY2024/2025: 2.8 GW hydro, 3 GW wind, and 2.8 GW solar and biomass, with 3.1 GW under construction and 13.8 GW under development. IRENA\'s 2025 statistics put the total at 9,258 MW: 3,267 MW solar, 3,028 MW wind and 2,832 MW hydro, with renewables at 14.6% of electricity.') },
        { h: L('مشروعات بتشوفيها على الأرض', 'Projects you can point at'), p: L('بنبان في أسوان أكبر تجمع لمحطات شمسية في مصر: ٣٢ محطة بقدرة إجمالية ١٦٥٠ ميجاوات على مساحة حوالي ٣٧ كيلومتر مربع، وبيموّل جزء منها مؤسسات زي IFC. وفي الرياح، خليج السويس فيه مزارع رياح كبيرة على الأرض. دي مش أبحاث، دي مشروعات بتصب في الشبكة فعلًا.', 'Benban in Aswan is Egypt\'s largest solar complex: 32 plants totalling 1,650 MW over roughly 37 square kilometres, partly financed by institutions such as IFC. On the wind side, the Gulf of Suez already hosts large wind farms. These are not studies, they feed the grid.') },
        { h: L('المستهدف', 'The target'), p: L('الهيئة بتتكلم عن مستهدف إن نسبة مشاركة الطاقة المتجددة في الكهرباء توصل ٤٢٪. الوصول للمستهدف ده معناه سنين من التركيب والصيانة والتصميم والتدريب، وده بالظبط اللي بيفتح شغل جديد.', 'NREA states a target of 42% renewable share in electricity. Reaching it means years of installation, maintenance, design and training, which is exactly where the new jobs come from.') }
      ],
      quiz: [
        { q: L('حسب IRENA، نسبة المتجددة من كهرباء مصر سنة ٢٠٢٥ كانت حوالي؟', 'According to IRENA, renewables were about what share of Egypt\'s electricity in 2025?'), options: { ar: ['٤.٦٪', '١٤.٦٪', '٤٦٪'], en: ['4.6%', '14.6%', '46%'] }, correct: 1, why: L('الرقم ١٤.٦٪ جاي من إحصاءات IRENA لسنة ٢٠٢٥.', 'The figure is 14.6% from IRENA\'s 2025 statistics.') },
        { q: L('بنبان موجودة فين وبقدرة كام؟', 'Where is Benban, and how big is it?'), options: { ar: ['في أسوان، ١٦٥٠ ميجاوات', 'في السويس، ٥٨٠ ميجاوات', 'في الإسكندرية، ٢٠٠ ميجاوات'], en: ['Aswan, 1,650 MW', 'Suez, 580 MW', 'Alexandria, 200 MW'] }, correct: 0, why: L('بنبان في أسوان، ٣٢ محطة بإجمالي ١٦٥٠ ميجاوات.', 'Benban is in Aswan: 32 plants totalling 1,650 MW.') },
        { q: L('المستهدف الرسمي لمشاركة المتجددة في الكهرباء؟', 'The official target for the renewable share of electricity?'), options: { ar: ['١٠٪', '٤٢٪', '٩٠٪'], en: ['10%', '42%', '90%'] }, correct: 1, why: L('هيئة الطاقة الجديدة والمتجددة بتذكر مستهدف ٤٢٪.', 'NREA states a 42% target.') }
      ],
      sources: ['nrea', 'irena', 'ifc', 'target']
    },
    {
      id: 'u2-l2', minutes: 3,
      title: L('الشغل اللي موجود في المجال ده', 'The jobs that exist in this field'),
      will: { ar: ['تعرفي الوظائف الحقيقية في القطاع', 'تفهمي كل وظيفة محتاجة إيه', 'تعرفي فين البداية الأسهل'], en: ['The real roles in the sector', 'What each role actually needs', 'Where the easiest entry point is'] },
      blocks: [
        { h: L('القطاع مش مهندسين بس', 'It is not only engineers'), p: L('أغلب الناس فاكرة إن الشغل كله تصميم أنظمة. الحقيقة إن المشروع محتاج فريق كامل: اللي بيقيس الموقع، واللي بيركب، واللي بيصون، واللي بيتابع الإنتاج من الشاشة، واللي بيبيع للعميل، واللي بيشتري المعدات، واللي بيدرّب.', 'Most people assume the work is all system design. In practice a project needs a whole team: the one who measures the site, the one who installs, the one who maintains, the one who watches output on a screen, the one who sells to the client, the one who buys equipment, and the one who trains.') },
        { h: L('الوظائف الأساسية', 'The core roles'), p: L('تركيب وصيانة: أهم وظيفة من ناحية عدد الفرص، ومحتاجة تدريب عملي وسلامة مهنية. تشغيل ومتابعة: قراءة أرقام الإنتاج واكتشاف إن لوح أو سترنج واقع. تصميم وتقدير: حساب احتياج المكان وعدد الألواح والعواكس. بيع واستشارة: فهم فاتورة العميل وتقديم حل مناسب. جودة وسلامة: مراجعة الشغل قبل التسليم. وأخيرًا إدارة المشروعات والتقارير.', 'Installation and maintenance: the largest number of openings, and it needs hands-on training and safety practice. Operations and monitoring: reading production numbers and spotting a failed panel or string. Design and sizing: working out a site\'s need, panels and inverters. Sales and advice: understanding the client\'s bill and offering a fit. Quality and safety: checking work before handover. Finally project management and reporting.') },
        { h: L('المهارات اللي بتفرق', 'Skills that make the difference'), p: L('قراءة الفاتورة وحساب الاستهلاك. أساسيات الكهرباء: فولت، أمبير، قدرة. استخدام أدوات القياس. إكسل لتنظيم الأرقام. الإنجليزي الفني لأن أغلب كتالوجات المعدات إنجليزي. والسلامة: القفاز، النظارة، والتأريض مش رفاهية.', 'Reading a bill and working out consumption. Electricity basics: volts, amps, power. Using measuring tools. Excel for keeping numbers straight. Technical English, because most equipment catalogues are in English. And safety: gloves, goggles and earthing are not optional.') },
        { h: L('البداية الواقعية', 'A realistic start'), p: L('أقرب مدخل مش شهادة كبيرة، هو تدريب قصير + شغل تحت إشراف فريق. كتير من فرق التركيب بتدرّب المبتدئين على الشغل الفعلي في أول شهرين. اللي بيفرق بعد كده هو الالتزام والدقة في التسجيل، لأن كل مشروع بيتقاس بالأرقام.', 'The nearest entry point is not a big degree; it is a short training plus work under an experienced team. Many installation crews train beginners on the actual job in the first two months. What separates people after that is reliability and careful record-keeping, because every project is judged on numbers.') }
      ],
      quiz: [
        { q: L('أنسب وظيفة لو عايزة تبدأي بأقل خبرة؟', 'Which role suits starting with the least experience?'), options: { ar: ['تصميم الأنظمة', 'تركيب وصيانة تحت إشراف', 'إدارة المشروعات'], en: ['System design', 'Installation and maintenance under supervision', 'Project management'] }, correct: 1, why: L('التركيب والصيانة أكتر وظيفة بتقبل مبتدئين بتدريب عملي.', 'Installation and maintenance take beginners most often, with hands-on training.') },
        { q: L('ليه الإنجليزي الفني مهم؟', 'Why does technical English matter?'), options: { ar: ['لأن كتالوجات المعدات إنجليزي', 'لأن الشغل كله بره مصر', 'مش مهم'], en: ['Because equipment catalogues are in English', 'Because all the work is abroad', 'It does not matter'] }, correct: 0, why: L('أغلب بيانات المعدات والمواصفات مكتوبة بالإنجليزي.', 'Most equipment data and specifications are written in English.') },
        { q: L('إيه اللي بيفرق بعد أول شهور؟', 'What separates people after the first months?'), options: { ar: ['الالتزام ودقة التسجيل', 'طول الشهادة', 'اللبس'], en: ['Reliability and careful records', 'How long the certificate is', 'What they wear'] }, correct: 0, why: L('المشروعات بتتقاس بالأرقام والدقة.', 'Projects are judged on numbers and precision.') }
      ],
      sources: ['nrea']
    },
    {
      id: 'u3-l1', minutes: 3,
      title: L('إزاي تبدأي من النهاردة', 'How to start, from today'),
      will: { ar: ['تعملي خطة قصيرة قابلة للتنفيذ', 'تعرفي أول حاجة تتعلميها', 'تعرفي إزاي تتابعي إنك بتتقدمي'], en: ['A short, doable plan', 'The first thing to learn', 'How to see your own progress'] },
      blocks: [
        { h: L('أول أسبوع', 'First week'), p: L('اقعدي مع فاتورة كهربا حقيقية وافهميها: الكيلوواط ساعة، الشرائح، وإيه اللي بيرفع الرقم. ده هيديك إحساس بالوحدات اللي هتشتغلي بيها. وفي نفس الوقت اتفرجي على لوح شمسي على سطح قريب وسألي صاحبه عن القدرة والاستخدام.', 'Sit with a real electricity bill and read it: the kilowatt-hour, the tiers, what pushes the number up. That gives you a feel for the units you will work with. At the same time, look at a solar panel on a nearby roof and ask the owner about its size and what it runs.') },
        { h: L('أول شهر', 'First month'), p: L('اتعلمي أساسيات الكهرباء: الفولت والأمبير والقدرة والفرق بين التيار المستمر والمتردد. اتدربي على إكسل في جدول بسيط لاستهلاك شهر. وابحثي عن مركز تدريب أو شركة تركيب في محافظتك بتقبل متدربين، وقدّمي بنفسك بمكالمة مش بإيميل بس.', 'Learn electricity basics: volts, amps, power, and the difference between DC and AC. Practise Excel on a simple monthly consumption sheet. Find a training centre or installer in your governorate that takes trainees, and apply by phone, not only by email.') },
        { h: L('أول ٣ شهور', 'First three months'), p: L('اختاري مسار واحد وامشي فيه: تركيب وصيانة، أو تصميم وتقدير، أو بيع واستشارة. اعتبري كل مشروع صغير مشروع حقيقي: قياس، حساب، تركيب، تسجيل النتيجة. اعملي ملف فيه شغلك بالأرقام، لأن ده اللي هتعرضيه على أي حد بعد كده.', 'Pick one track and stay on it: installation and maintenance, design and sizing, or sales and advice. Treat every small job as a real one: measure, calculate, install, record the result. Keep a file of your work with the numbers, because that is what you will show anyone later.') },
        { h: L('إزاي تعرفي إنك بتتقدمي', 'How to know you are moving'), p: L('مش بعدد الكورسات، بإنك تقدري تحلّي مشكلة كانت صعبة عليكي قبل شهر. لو بقيتي تقدري تقولي لعميل «احتياجك كذا والسبب كذا» بالأرقام، فإنتي اتحركِتي فعلًا.', 'Not by counting courses, but by solving a problem that was hard for you a month ago. When you can tell a client "your need is this, and here is why" with numbers, you have moved.') }
      ],
      quiz: [
        { q: L('أول حاجة تعمليها؟', 'The first thing to do?'), options: { ar: ['تشوفي فاتورة كهربا حقيقية وتفهميها', 'تشتري لوح شمسي', 'تقدمي على وظيفة إدارة'], en: ['Read a real electricity bill properly', 'Buy a solar panel', 'Apply for a management job'] }, correct: 0, why: L('الفاتورة بتعرّفك على الوحدات اللي هتشتغلي بيها.', 'The bill teaches you the units you will work with.') },
        { q: L('أحسن طريقة تقدمي بيها لنفسك؟', 'The best way to present yourself?'), options: { ar: ['بمكالمة ومتابعة شخصية', 'بإيميل وبس', 'بسيرة ذاتية طويلة'], en: ['A call and personal follow-up', 'Email only', 'A long CV'] }, correct: 0, why: L('المكالمة والمتابعة بتفرقوا مع شركات التركيب الصغيرة.', 'A call and follow-up make the difference with small installers.') },
        { q: L('إيه دليل إنك بتتقدمي؟', 'What shows you are progressing?'), options: { ar: ['عدد الكورسات', 'إنك تحلّي مشكلة كانت صعبة عليكي', 'عدد الشهادات'], en: ['The number of courses', 'Solving a problem that used to be hard', 'The number of certificates'] }, correct: 1, why: L('القدرة على الحل هي المقياس الحقيقي.', 'The ability to solve is the real measure.') }
      ],
      sources: ['nrea']
    }    ,
    {
      id: 'u3-l2', minutes: 3,
      title: L('مصطلحات وأرقام هتسمعيها', 'The terms and units you will hear'),
      will: { ar: ['تفهمي الكيلوواط والكيلوواط ساعة', 'تفرقي بين الأنظمة المتصلة بالشبكة والمنفصلة', 'تعرفي يعني إيه عاكس (إنفرتر)'], en: ['Kilowatts and kilowatt-hours', 'On-grid versus off-grid systems', 'What an inverter does'] },
      blocks: [
        { h: L('القدرة مش الطاقة', 'Power is not energy'), p: L('الكيلوواط (kW) وحدة قدرة: يعني إيه السرعة اللي بتتولد بيها الكهربا في لحظة. الكيلوواط ساعة (kWh) وحدة طاقة: يعني إيه كمية الكهربا اللي اتولدت أو اتحرقت على مدار وقت. لوح بقدرة ٥ كيلوواط بيشتغل ساعة في الشمس بيدي ٥ كيلوواط ساعة. نفس اللوح في ساعتين بيدي ١٠. الحكاية كلها ضرب في الزمن.', 'The kilowatt (kW) is a unit of power: how fast electricity is produced at a moment. The kilowatt-hour (kWh) is a unit of energy: how much electricity was produced or used over time. A 5 kW array running for one hour in the sun gives 5 kWh. The same array over two hours gives 10. It is all a multiplication by time.') },
        { h: L('الميجا والجيجا', 'Mega and giga'), p: L('ألف كيلوواط = ميجاوات (MW). ألف ميجاوات = جيجاوات (GW). لما تقرأي إن محطة بقدرة ١٦٥٠ ميجاوات، يعني ١.٦٥ جيجاوات، يعني ١٦٥٠٠٠٠ كيلوواط. الأرقام الكبيرة دي بتتقال في المشروعات الكبيرة، وفاتورة بيتك بتتحسب بالكيلوواط ساعة.', 'A thousand kilowatts is a megawatt (MW). A thousand megawatts is a gigawatt (GW). When you read that a plant is 1,650 MW, that is 1.65 GW, or 1,650,000 kW. Those big numbers belong to utility projects; your home bill is counted in kilowatt-hours.') },
        { h: L('متصل بالشبكة ولا منفصل', 'On-grid or off-grid'), p: L('نظام متصل بالشبكة بياخد من الشبكة لما الشمس تقل، وبيبعت زيادة الإنتاج للشبكة. نظام منفصل (أوف جريد) بيعتمد على بطاريات، ومحتاج حساب أدق للاستهلاك. في المدن أغلب الأنظمة متصلة، وفي الأماكن البعيدة عن الشبكة المنفصل هو الحل.', 'An on-grid system draws from the grid when solar drops and can send surplus back. An off-grid system relies on batteries and needs a tighter calculation of consumption. In cities most systems are on-grid; where there is no grid, off-grid is the answer.') },
        { h: L('العاكس (الإنفرتر)', 'The inverter'), p: L('الألواح بتطلع كهربا بتيار مستمر (DC)، والشبكة والأجهزة البيتية بتشتغل بتيار متردد (AC). العاكس هو اللي بيحول بين الاتنين، وده أهم جهاز بعد الألواح في أي نظام. لو العاكس وقع، النظام كله بيقف حتى لو الشمس موجودة.', 'Panels produce direct current (DC); the grid and home appliances run on alternating current (AC). The inverter converts between them, and it is the most important device after the panels. If the inverter fails, the whole system stops even with full sun.') }
      ],
      quiz: [
        { q: L('لوح ٥ كيلوواط شغال ٣ ساعات في الشمس بيدي كام كيلوواط ساعة؟', 'A 5 kW array running 3 hours in the sun gives how many kWh?'), options: { ar: ['٥', '٨', '١٥'], en: ['5', '8', '15'] }, correct: 2, why: L('القدرة × الزمن: ٥ × ٣ = ١٥ كيلوواط ساعة.', 'Power × time: 5 × 3 = 15 kWh.') },
        { q: L('الإنفرتر بيعمل إيه؟', 'What does the inverter do?'), options: { ar: ['بيحول التيار المستمر لمتردد', 'بيخزن الكهربا', 'بيبرد الألواح'], en: ['Converts DC to AC', 'Stores electricity', 'Cools the panels'] }, correct: 0, why: L('الألواح بتطلع DC والشبكة AC، والإنفرتر هو اللي بيحول.', 'Panels make DC, the grid is AC, and the inverter converts.') },
        { q: L('أي نظام محتاج بطاريات أكتر؟', 'Which system needs more batteries?'), options: { ar: ['المتصل بالشبكة', 'المنفصل عن الشبكة', 'الاتنين زي بعض'], en: ['On-grid', 'Off-grid', 'Both the same'] }, correct: 1, why: L('المنفصل بيعتمد على البطاريات لأنه مش موصول بالشبكة.', 'Off-grid relies on batteries because there is no grid to fall back on.') }
      ],
      sources: ['nrea', 'irena']
    }
  ];


  var Q = function (ar, en, optsAr, optsEn, correct, whyAr, whyEn) {
    return { q: L(ar, en), options: { ar: optsAr, en: optsEn }, correct: correct, why: L(whyAr, whyEn) };
  };
  var quizzes = {
    u1: [
      Q('الطاقة المتجددة بتختلف عن الوقود الحفري في إيه؟', 'How does renewable energy differ from fossil fuel?', ['المصدر بيتجدد لوحده', 'إنها أغلى دايمًا', 'إنها مش بتتحول لكهربا'], ['The source renews itself', 'It is always more expensive', 'It cannot become electricity'], 0, 'المتجددة مصدرها بيتجدد، والحفري مخزون بيخلص.', 'Renewable sources renew; fossil is a stock that runs out.'),
      Q('إنتاج اللوح الشمسي بيبقى أقوى إمتى؟', 'When is solar output highest?', ['في نص النهار', 'بالليل', 'وقت الشبورة'], ['Around midday', 'At night', 'In fog'], 0, 'الإنتاج بيتبع ضوء الشمس.', 'Output follows sunlight.'),
      Q('إيه اللي بيميز الرياح عن الشمس؟', 'What sets wind apart from solar?', ['بتشتغل بالليل لو فيه رياح', 'مش محتاجة قياس', 'مفيهاش أجزاء متحركة'], ['It can run at night if there is wind', 'It needs no measurement', 'It has no moving parts'], 0, 'الرياح مش مرتبطة بضوء النهار.', 'Wind is not tied to daylight.'),
      Q('قبل بناء أي مشروع، أهم خطوة إيه؟', 'Before building any project, what matters most?', ['قياس الشمس أو الرياح على مدار السنة', 'اختيار لون الألواح', 'تحديد عدد الزوار'], ['Measuring sun or wind across the year', 'Picking the panel colour', 'Counting visitors'], 0, 'القياس هو اللي بيحدد جدوى المشروع.', 'Measurement decides whether it makes sense.')
    ],
    u2: [
      Q('حسب IRENA، إجمالي قدرة المتجددة في مصر سنة ٢٠٢٥ كان حوالي؟', 'Per IRENA, Egypt total renewable capacity in 2025 was about?', ['٩٢٥٨ ميجاوات', '٩٢٥ ميجاوات', '٩٢٥٨ جيجاوات'], ['9,258 MW', '925 MW', '9,258 GW'], 0, 'الرقم من إحصاءات IRENA لسنة ٢٠٢٥.', 'The figure is from IRENA 2025 statistics.'),
      Q('بنبان في أسوان قدرتها الإجمالية؟', 'Benban in Aswan totals?', ['١٦٥٠ ميجاوات', '١٦٥ ميجاوات', '١٦٥٠ جيجاوات'], ['1,650 MW', '165 MW', '1,650 GW'], 0, '٣٢ محطة بإجمالي ١٦٥٠ ميجاوات.', '32 plants totalling 1,650 MW.'),
      Q('المستهدف الرسمي لمشاركة المتجددة في الكهرباء؟', 'The official renewable share target?', ['٤٢٪', '١٢٪', '٧٢٪'], ['42%', '12%', '72%'], 0, 'هيئة الطاقة الجديدة والمتجددة بتذكر ٤٢٪.', 'NREA states 42%.'),
      Q('أنسب مدخل لوظيفة في المجال بأقل خبرة؟', 'The easiest entry-level job in the sector?', ['تركيب وصيانة تحت إشراف', 'إدارة مشروعات', 'تصميم أنظمة معقدة'], ['Installation and maintenance under supervision', 'Project management', 'Complex system design'], 0, 'التركيب والصيانة بيقبلوا مبتدئين بتدريب عملي.', 'Installation and maintenance take beginners with hands-on training.')
    ],
    u3: [
      Q('الكيلوواط ساعة بيقيس إيه؟', 'What does the kilowatt-hour measure?', ['الطاقة على مدار وقت', 'القدرة في لحظة', 'الجهد الكهربي'], ['Energy over time', 'Power at an instant', 'Voltage'], 0, 'kWh كمية طاقة، kW قدرة لحظية.', 'kWh is energy; kW is instantaneous power.'),
      Q('ألف ميجاوات تساوي كام جيجاوات؟', 'A thousand megawatts equals how many gigawatts?', ['واحد', 'عشرة', 'مية'], ['One', 'Ten', 'A hundred'], 0, '١٠٠٠ ميجاوات = ١ جيجاوات.', '1,000 MW = 1 GW.'),
      Q('أول حاجة تعمليها لو عايزة تبدأي؟', 'The first step if you want to start?', ['تفهمي فاتورة كهربا حقيقية', 'تشتري بطاريات', 'تقدمي على وظيفة إدارة'], ['Read a real electricity bill properly', 'Buy batteries', 'Apply for a management job'], 0, 'الفاتورة بتعرّفك على الوحدات والاستهلاك.', 'The bill teaches you units and consumption.'),
      Q('إيه دليل التقدم الحقيقي؟', 'What shows real progress?', ['إنك تحلّي مشكلة كانت صعبة', 'عدد الكورسات', 'عدد الشهادات'], ['Solving a problem that used to be hard', 'The number of courses', 'The number of certificates'], 0, 'القدرة على الحل هي المقياس.', 'The ability to solve is the measure.')
    ],
    final: [
      Q('الطاقة المتجددة معناها إن المصدر؟', 'Renewable energy means the source?', ['بيتجدد في الطبيعة', 'بيخلص بعد سنة', 'بيتصنع في مصنع'], ['Renews in nature', 'Runs out after a year', 'Is made in a factory'], 0, 'زي الشمس والرياح والماية.', 'Like sun, wind and water.'),
      Q('الألواح الشمسية بتحول الضوء لكهربا عن طريق؟', 'Solar panels turn light into electricity through?', ['خلايا من السيليكون', 'توربينة', 'بطارية'], ['Silicon cells', 'A turbine', 'A battery'], 0, 'الخلايا بتحول الضوء مباشرة.', 'Cells convert light directly.'),
      Q('ميزة الرياح الأساسية عن الشمس؟', 'Wind main advantage over solar?', ['ممكن تشتغل بالليل', 'أرخص دايمًا', 'مش محتاجة مكان'], ['It can run at night', 'It is always cheaper', 'It needs no land'], 0, 'لو فيه رياح، الإنتاج مستمر بالليل.', 'With wind, output continues at night.'),
      Q('حسب NREA، القدرة المركبة من المتجددة بنهاية ٢٠٢٤/٢٠٢٥ كانت حوالي؟', 'Per NREA, installed renewables by end FY2024/2025 were about?', ['٨.٦ جيجاوات', '٨٦ جيجاوات', '٠.٨٦ جيجاوات'], ['8.6 GW', '86 GW', '0.86 GW'], 0, 'نشرة NREAmeter ذكرت ٨.٦ جيجاوات.', 'The NREAmeter bulletin states 8.6 GW.'),
      Q('نسبة المتجددة من كهرباء مصر سنة ٢٠٢٥ حسب IRENA؟', 'Renewables share of Egypt electricity in 2025 per IRENA?', ['١٤.٦٪', '٤.٦٪', '٤٤.٦٪'], ['14.6%', '4.6%', '44.6%'], 0, 'الرقم من إحصاءات IRENA ٢٠٢٦.', 'From IRENA 2026 statistics.'),
      Q('بنبان موجودة فين؟', 'Where is Benban?', ['أسوان', 'السويس', 'مرسى مطروح'], ['Aswan', 'Suez', 'Marsa Matruh'], 0, 'في الصحرا الغربية قرب أسوان.', 'In the Western Desert near Aswan.'),
      Q('العاكس (الإنفرتر) وظيفته؟', 'The inverter converts?', ['تيار مستمر لمتردد', 'حرارة لكهربا', 'رياح لماية'], ['DC to AC', 'Heat to electricity', 'Wind to water'], 0, 'الألواح DC والشبكة AC.', 'Panels are DC, the grid is AC.'),
      Q('النظام المنفصل عن الشبكة بيعتمد على؟', 'An off-grid system relies on?', ['بطاريات', 'الشبكة', 'غاز'], ['Batteries', 'The grid', 'Gas'], 0, 'مفيش شبكة يرجع لها، فالبطاريات أساسية.', 'There is no grid to fall back on, so batteries are essential.')
    ]
  };

  var units = [
    { n: 1, title: L('الأساسيات', 'The basics'), intro: L('الطاقة المتجددة يعني إيه، والفرق بين الشمس والرياح.', 'What renewable energy means, and how solar and wind differ.'), lessons: [lessons[0], lessons[1]] },
    { n: 2, title: L('مصر والمجال', 'Egypt and the field'), intro: L('أرقام مصر الرسمية، وأهم المشروعات، والشغل الموجود.', 'Egypt\'s official numbers, the main projects, and the jobs.'), lessons: [lessons[2], lessons[3]] },
    { n: 3, title: L('البداية', 'Getting started'), intro: L('خطة قصيرة تبدأي بيها من النهاردة.', 'A short plan you can start today.'), lessons: [lessons[4], lessons[5]] }
  ];

  window.SIE_COURSE_RENEWABLE = {
    slug: 'renewable-basics',
    open: true,
    kicker: L('الكورس الأول', 'First course'),
    title: L('أساسيات الطاقة المتجددة', 'Renewable energy basics'),
    desc: L('ستة دروس في ثلاث وحدات: يعني إيه طاقة متجددة، الفرق بين الشمس والرياح، أرقام مصر الرسمية في المجال، الشغل الموجود، وإزاي تبدأي. مع اختبار بعد كل وحدة واختبار نهائي على الكورس كله.', 'Six lessons in three units: what renewable energy is, how solar and wind differ, Egypt\'s official numbers in the field, the jobs that exist, and how to start. With a quiz after each unit and a final quiz across the whole course.'),
    level: L('مبتدئ', 'Beginner'),
    units: units,
    quizzes: quizzes,
    passMark: 70,
    sources: SRC
  };
})();
