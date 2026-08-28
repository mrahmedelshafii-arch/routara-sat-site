const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("#mobile-menu");
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  });
});

const translations = {
  en: {
    skip: "Skip to main content", topline: "Egypt-first Digital SAT preparation · Opening soon", navProgramme: "Programme", navPreview: "Course preview", navApproach: "Approach", navInterest: "Parent interest", opening: "Opening soon", openMenu: "Open menu", eyebrowHero: "ROUTARA SAT / EGYPT", heroTitle: "Preparation with <em>a route,</em><br />not more noise.", heroLede: "A 12-week live Digital SAT programme that helps students build a usable method in Reading and Writing and Math, then practise it with purpose.", heroCta: "Request parent information", heroExplore: "See the course route", heroMicro: "Independent programme · Original learning materials · No score guarantees", routeLabel: "THE ROUTARA ROUTE", routeWeeks: "12 WEEKS", panelTitle: "Understand<br />the method.", phaseFoundation: "FOUNDATION", phaseWeeksOne: "Weeks 1—4", phaseFoundationCopy: "Build the habits that make later practice useful.", phaseApplication: "APPLICATION", phaseWeeksTwo: "Weeks 5—8", phaseApplicationCopy: "Use the method across fresh question types.", phaseIntegration: "INTEGRATION", phaseWeeksThree: "Weeks 9—12", phaseIntegrationCopy: "Make informed choices under time and leave with a plan.", rwShort: "READING & WRITING", mathShort: "MATH", statWeeks: "guided weeks", statLessons: "live lessons", statCohort: "learners per first cohort", statHours: "live teaching time", programmeEyebrow: "THE PROGRAMME", programmeTitle: "Small live cohorts.<br /><em>Clear weekly direction.</em>", programmeCopy: "Every week pairs one Reading and Writing lesson with one Math lesson. Students do not just complete practice; they learn a repeatable way to approach it, correct it, and use it again.", timelineOneTitle: "Foundation", timelineOneCopy: "Evidence, linear modelling, revision choices, conventions, and the first useful error log.", timelineTwoTitle: "Apply", timelineTwoCopy: "Graphics, claims, statistics, context, geometric reasoning, and pacing.", timelineThreeTitle: "Integrate", timelineThreeCopy: "Mixed decisions, targeted clinics, original timed rehearsal, and an independent plan.", rwTitle: "Read closer.<br />Choose with proof.", rwOne: "Central ideas, details, and evidence", rwTwo: "Words in context and rhetorical choices", rwThree: "Conventions inside real sentences", mathTitle: "Translate first.<br />Then solve.", mathOne: "Algebra, functions, and linear models", mathTwo: "Data, geometry, and trigonometry", mathThree: "Verification and student-produced responses", previewEyebrow: "THE WHOLE ROUTE", previewTitle: "A real look inside<br /><em>the 12-week work.</em>", previewCopy: "Choose a phase to see the original Reading and Writing and Math topics a student works through. This is a course map, not a public download or official test content.", filterAll: "All 12 weeks", filterFoundation: "Foundation · 1–4", filterApplication: "Application · 5–8", filterIntegration: "Integration · 9–12", sampleLabel: "ORIGINAL LESSON ROUTE", sampleTitle: "One 120-minute lesson is built for practice with purpose.", sampleOneTitle: "Retrieve", sampleOneCopy: "Bring back a useful method.", sampleTwoTitle: "Model", sampleTwoCopy: "See it used in an original example.", sampleThreeTitle: "Practise", sampleThreeCopy: "Work with support, then independently.", sampleFourTitle: "Repair", sampleFourCopy: "Find the first break and write a repair rule.", previewBoundary: "Routara previews original methods and course topics only. Editable files, full lesson decks, private feedback, and official College Board materials are not public.", approachEyebrow: "THE ROUTARA APPROACH", approachTitle: "A repeatable route<br /><em>for real learning.</em>", approachCopy: "Routara uses the same learning route throughout the programme. The aim is to make the student’s next decision clearer—not to create a bigger stack of worksheets.", approachOneTitle: "Retrieve", approachOneCopy: "Bring back the method before the model appears.", approachTwoTitle: "Model", approachTwoCopy: "See a route that can be explained and reused.", approachThreeTitle: "Guided", approachThreeCopy: "Practise while support steadily reduces.", approachFourTitle: "Independent", approachFourCopy: "Use the method under realistic time.", approachFiveTitle: "Correct", approachFiveCopy: "Find the first failure and write a repair rule.", approachSixTitle: "Transfer", approachSixCopy: "Apply the same move in a fresh context.", familyEyebrow: "FOR FAMILIES", familyTitle: "Purposeful preparation,<br />without a promise we cannot make.", familyCopy: "First cohorts are intentionally small and meet live twice each week. Families receive clear, consented programme updates; private student work and feedback stay inside the future learning portal.", whenLabel: "WHEN", whenValue: "Tuesday + Friday<br />19:00–21:00 Cairo time", howLabel: "HOW", howValue: "Live online<br />Original Routara materials", quote: "A clear route, original materials, and thoughtful feedback—not a score prediction.", quoteLabel: "THE ROUTARA PROMISE", boundaryEyebrow: "INDEPENDENT BY DESIGN", boundaryTitle: "Honest about what<br /><em>we are and are not.</em>", boundaryCopy: "Routara SAT is an independent preparation programme using teacher-created learning materials. It is not affiliated with or endorsed by College Board, does not use official assessment items as its own, and does not predict or guarantee scores.", officialLink: "Official practice resources", faqTitle: "Questions before<br /><em>the first step.</em>", faqOneQ: "Is Routara SAT an official College Board programme?", faqOneA: "No. Routara SAT is an independent programme using original teacher-created materials. Official practice remains available directly through College Board.", faqTwoQ: "Does Routara guarantee an SAT score?", faqTwoA: "No. The programme offers methods, original practice, correction routines, and clear next steps. It does not promise, predict, or guarantee a score.", faqThreeQ: "Will students have their own portal?", faqThreeA: "Yes. A future private student portal is planned for assigned materials and teacher-released feedback. It will not be publicly accessible.", faqFourQ: "Can I send a parent enquiry now?", faqFourA: "The interest form is being prepared with privacy and parent consent in mind. It will be activated only after the protected private intake route is live.", interestEyebrow: "PARENT INTEREST", interestTitle: "Start with the right<br /><em>next conversation.</em>", interestCopy: "This short form is designed for a parent or guardian. It asks only for the details needed to understand course fit. Secure submission will open after the private intake route is activated.", interestNoteTitle: "Preview form — secure intake is not active yet.", interestNoteCopy: "Do not enter personal information at this stage. Nothing typed here is sent, stored, or shared.", formParentName: "Parent/guardian name", formParentPlaceholder: "Your first name", formContact: "Preferred contact method", formEmail: "Email address", formEmailPlaceholder: "you@example.com", formWhatsApp: "WhatsApp number", formWhatsAppPlaceholder: "+20 ...", formGrade: "Student’s current grade", formTarget: "Student’s target SAT score", formTargetHint: "This is only a starting discussion point, not a predicted or guaranteed outcome.", formWindow: "Likely SAT test month", formSelect: "Select one", grade10: "Grade 10", grade11: "Grade 11", grade12: "Grade 12", gradeOther: "Other / not sure", scoreNotSure: "Not sure yet", december2026: "December 2026", spring2027: "Spring 2027", later: "Later / not decided", formGuardian: "I am the parent or guardian making this enquiry.", formConsent: "I understand that Routara may contact me only about this requested course consultation when secure intake is active.", formSubmit: "Submit interest request", formInactive: "Secure intake is not active yet. No details were sent or stored.", formSubmitting: "Sending securely…", formSuccess: "Thank you. Your interest request was received securely.", formErrorParentName: "Please enter the parent or guardian name.", formErrorContact: "Choose a contact method and provide the matching email or WhatsApp number.", formErrorGrade: "Choose the student’s current grade.", formErrorTarget: "Choose a target-score band, or select Not sure yet.", formErrorGuardian: "Please confirm that you are the parent or guardian.", formErrorConsent: "Please confirm that you consent to a course consultation.", formErrorChallenge: "Please complete the anti-spam verification.", formErrorGeneric: "We could not send the request. Please try again later.", interestActiveNoteTitle: "Secure intake is active.", interestActiveNoteCopy: "Your details are sent only to the protected Routara intake service after verification.", faqFiveQ: "How many live lessons are in the programme?", faqFiveA: "The planned route has 12 weeks and 24 live lessons, with one Reading and Writing lesson and one Math lesson each week.", faqSixQ: "Is this suitable if my child is not sure of a target score?", faqSixA: "Yes. The target-score field is only a starting discussion point. Routara begins with current needs and learning habits rather than promising a particular result.", faqSevenQ: "What happens after a parent submits an enquiry?", faqSevenA: "When secure intake is active, a permitted team member can review the enquiry and contact the parent only about the requested course conversation.", faqEightQ: "Are official SAT questions included on the public website?", faqEightA: "No. The public page shows original Routara methods and topics. Official practice remains available through College Board’s own resources.", footerCopy: "Independent Digital SAT preparation for Egypt-based learners.", backTop: "Back to top ↑", footerLegal: "Routara SAT. Working public brand pending availability clearance."
  },
  ar: {
    skip: "انتقل إلى المحتوى الرئيسي", topline: "تحضير رقمي لاختبار SAT للطلاب في مصر · الافتتاح قريباً", navProgramme: "البرنامج", navPreview: "نظرة على البرنامج", navApproach: "المنهج", navInterest: "اهتمام أولياء الأمور", opening: "قريباً", openMenu: "فتح القائمة", eyebrowHero: "ROUTARA SAT / EGYPT", heroTitle: "تحضير بخطة<br /><em>واضحة،</em> لا بمزيد من التشتت.", heroLede: "برنامج مباشر لمدة 12 أسبوعاً لاختبار Digital SAT يساعد الطلاب على بناء طريقة عملية في القراءة والكتابة والرياضيات ثم تطبيقها بوعي.", heroCta: "اطلب معلومات لولي الأمر", heroExplore: "تعرّف على مسار البرنامج", heroMicro: "برنامج مستقل · مواد تعليمية أصلية · لا توجد ضمانات للدرجات", routeLabel: "مسار ROUTARA", routeWeeks: "12 أسبوعاً", panelTitle: "افهم<br />الطريقة.", phaseFoundation: "الأساس", phaseWeeksOne: "الأسابيع 1–4", phaseFoundationCopy: "بناء العادات التي تجعل التدريب اللاحق مفيداً.", phaseApplication: "التطبيق", phaseWeeksTwo: "الأسابيع 5–8", phaseApplicationCopy: "استخدام الطريقة مع أنماط جديدة من الأسئلة.", phaseIntegration: "الدمج", phaseWeeksThree: "الأسابيع 9–12", phaseIntegrationCopy: "اتخاذ قرارات واعية تحت الوقت والخروج بخطة مستقلة.", rwShort: "القراءة والكتابة", mathShort: "الرياضيات", statWeeks: "أسبوعاً منظماً", statLessons: "درساً مباشراً", statCohort: "طلاب في أول مجموعة", statHours: "ساعة تدريس مباشر", programmeEyebrow: "البرنامج", programmeTitle: "مجموعات مباشرة صغيرة.<br /><em>اتجاه أسبوعي واضح.</em>", programmeCopy: "يجمع كل أسبوع بين درس للقراءة والكتابة ودرس للرياضيات. لا يكتفي الطالب بحل التدريب، بل يتعلم طريقة متكررة للتعامل معه وتصحيحه واستخدامها من جديد.", timelineOneTitle: "الأساس", timelineOneCopy: "الأدلة، النمذجة الخطية، قرارات المراجعة، القواعد، وأول سجل أخطاء مفيد.", timelineTwoTitle: "التطبيق", timelineTwoCopy: "الرسوم والادعاءات والإحصاء والسياق والهندسة وإدارة الوقت.", timelineThreeTitle: "الدمج", timelineThreeCopy: "قرارات متنوعة وعيادات مهارية وتدريب أصلي تحت الوقت وخطة مستقلة.", rwTitle: "اقرأ بدقة.<br />اختر بالدليل.", rwOne: "الأفكار الأساسية والتفاصيل والأدلة", rwTwo: "الكلمات في السياق والاختيارات البلاغية", rwThree: "القواعد داخل جمل واقعية", mathTitle: "ترجم أولاً.<br />ثم حل.", mathOne: "الجبر والدوال والنماذج الخطية", mathTwo: "البيانات والهندسة وعلم المثلثات", mathThree: "التحقق والإجابات التي ينتجها الطالب", previewEyebrow: "المسار الكامل", previewTitle: "نظرة حقيقية داخل<br /><em>عمل 12 أسبوعاً.</em>", previewCopy: "اختر مرحلة لرؤية موضوعات القراءة والكتابة والرياضيات الأصلية التي يتدرّب عليها الطالب. هذا خريطة للبرنامج، وليس تحميلاً عاماً أو محتوى رسمياً للاختبار.", filterAll: "كل الأسابيع الـ12", filterFoundation: "الأساس · 1–4", filterApplication: "التطبيق · 5–8", filterIntegration: "الدمج · 9–12", sampleLabel: "مسار الدرس الأصلي", sampleTitle: "كل درس مدته 120 دقيقة مبني لتدريب له هدف واضح.", sampleOneTitle: "استرجع", sampleOneCopy: "تذكر طريقة مفيدة.", sampleTwoTitle: "نمذج", sampleTwoCopy: "شاهدها في مثال أصلي.", sampleThreeTitle: "تدرّب", sampleThreeCopy: "اعمل بدعم ثم باستقلالية.", sampleFourTitle: "أصلح", sampleFourCopy: "حدّد أول نقطة تعثّر واكتب قاعدة للإصلاح.", previewBoundary: "تعرض Routara الطرق والموضوعات الأصلية فقط. الملفات القابلة للتعديل والدروس الكاملة والتغذية الراجعة الخاصة ومواد College Board الرسمية ليست عامة.", approachEyebrow: "منهج ROUTARA", approachTitle: "مسار متكرر<br /><em>لتعلم حقيقي.</em>", approachCopy: "تستخدم Routara نفس مسار التعلم خلال البرنامج. الهدف هو جعل قرار الطالب التالي أوضح، وليس تكوين مجموعة أوراق أكبر.", approachOneTitle: "استرجع", approachOneCopy: "تذكر الطريقة قبل ظهور النموذج.", approachTwoTitle: "نمذج", approachTwoCopy: "شاهد مساراً يمكن شرحه وإعادة استخدامه.", approachThreeTitle: "موجّه", approachThreeCopy: "تدرّب بينما يقل الدعم تدريجياً.", approachFourTitle: "مستقل", approachFourCopy: "استخدم الطريقة تحت وقت واقعي.", approachFiveTitle: "صحّح", approachFiveCopy: "ابحث عن أول خطأ واكتب قاعدة إصلاح.", approachSixTitle: "انقل", approachSixCopy: "طبّق الخطوة نفسها في سياق جديد.", familyEyebrow: "للعائلات", familyTitle: "تحضير هادف،<br />دون وعد لا يمكننا تقديمه.", familyCopy: "المجموعات الأولى صغيرة عمداً وتلتقي مباشرة مرتين أسبوعياً. تحصل العائلات على تحديثات واضحة بموافقتها، بينما تبقى أعمال الطالب وتغذيته الراجعة داخل البوابة التعليمية الخاصة مستقبلاً.", whenLabel: "الموعد", whenValue: "الثلاثاء والجمعة<br />19:00–21:00 بتوقيت القاهرة", howLabel: "الطريقة", howValue: "مباشر عبر الإنترنت<br />مواد Routara أصلية", quote: "مسار واضح ومواد أصلية وتغذية راجعة مدروسة، لا توقع لدرجة.", quoteLabel: "وعد ROUTARA", boundaryEyebrow: "استقلالية مقصودة", boundaryTitle: "وضوح فيما<br /><em>نقدمه وما لا نقدمه.</em>", boundaryCopy: "Routara SAT برنامج تحضير مستقل يستخدم مواد تعليمية من إعداد المعلمين. لا يرتبط بـ College Board أو يحصل على تأييد منها، ولا يستخدم مواد الاختبار الرسمية كمادة خاصة به، ولا يتوقع أو يضمن الدرجات.", officialLink: "مصادر التدريب الرسمية", faqTitle: "أسئلة قبل<br /><em>الخطوة الأولى.</em>", faqOneQ: "هل Routara SAT برنامج رسمي من College Board؟", faqOneA: "لا. Routara SAT برنامج مستقل يستخدم مواد أصلية من إعداد المعلمين. تظل التدريبات الرسمية متاحة مباشرة من College Board.", faqTwoQ: "هل تضمن Routara درجة في SAT؟", faqTwoA: "لا. يقدم البرنامج طرقاً وتدريباً أصلياً وروتيناً للتصحيح وخطوات تالية واضحة. لا يعد بدرجة أو يتوقعها أو يضمنها.", faqThreeQ: "هل سيكون للطلاب بوابة خاصة؟", faqThreeA: "نعم. نخطط لبوابة طالب خاصة للمواد المخصصة والتغذية الراجعة التي يصدرها المعلم. لن تكون متاحة للعامة.", faqFourQ: "هل يمكنني إرسال استفسار كولي أمر الآن؟", faqFourA: "نجهز نموذج الاهتمام مع مراعاة الخصوصية وموافقة ولي الأمر. سيتم تفعيله فقط بعد تشغيل مسار الاستقبال الخاص والمحمي.", interestEyebrow: "اهتمام أولياء الأمور", interestTitle: "ابدأ بالمحادثة<br /><em>التالية المناسبة.</em>", interestCopy: "هذا النموذج القصير مصمم لولي الأمر. يطلب فقط التفاصيل اللازمة لفهم مدى ملاءمة البرنامج. سيتم فتح الإرسال الآمن بعد تشغيل مسار الاستقبال الخاص.", interestNoteTitle: "نموذج معاينة — الاستقبال الآمن غير نشط بعد.", interestNoteCopy: "يرجى عدم إدخال معلومات شخصية في هذه المرحلة. لن يتم إرسال أو حفظ أو مشاركة أي شيء تكتبه هنا.", formParentName: "اسم ولي الأمر", formParentPlaceholder: "اسمك الأول", formContact: "وسيلة التواصل المفضلة", formGrade: "الصف الدراسي الحالي للطالب", formTarget: "الدرجة المستهدفة في SAT", formTargetHint: "هذه نقطة بداية للنقاش فقط وليست نتيجة متوقعة أو مضمونة.", formWindow: "شهر اختبار SAT المتوقع", formSelect: "اختر واحداً", grade10: "الصف العاشر", grade11: "الصف الحادي عشر", grade12: "الصف الثاني عشر", gradeOther: "أخرى / غير متأكد", scoreNotSure: "لست متأكداً بعد", december2026: "ديسمبر 2026", spring2027: "ربيع 2027", later: "لاحقاً / غير محدد", formGuardian: "أنا ولي الأمر الذي يرسل هذا الاستفسار.", formConsent: "أفهم أن Routara يمكنها التواصل معي فقط بخصوص استشارة البرنامج المطلوبة عندما يكون الاستقبال الآمن نشطاً.", formSubmit: "إرسال طلب الاهتمام", formInactive: "الاستقبال الآمن غير نشط بعد. لم يتم إرسال أو حفظ أي تفاصيل.", formSubmitting: "جارٍ الإرسال بشكل آمن…", formSuccess: "شكراً لك. تم استلام طلب الاهتمام بشكل آمن.", formErrorParentName: "يرجى إدخال اسم ولي الأمر.", formErrorContact: "اختر وسيلة تواصل وأدخل البريد الإلكتروني أو رقم واتساب المناسب.", formErrorGrade: "اختر الصف الدراسي الحالي للطالب.", formErrorTarget: "اختر نطاق الدرجة المستهدفة أو اختر لست متأكداً بعد.", formErrorGuardian: "يرجى تأكيد أنك ولي الأمر.", formErrorConsent: "يرجى تأكيد موافقتك على التواصل بخصوص استشارة البرنامج.", formErrorChallenge: "يرجى إكمال التحقق ضد الرسائل المزعجة.", formErrorGeneric: "تعذر إرسال الطلب. يرجى المحاولة لاحقاً.", interestActiveNoteTitle: "الاستقبال الآمن نشط.", interestActiveNoteCopy: "تُرسل بياناتك فقط إلى خدمة الاستقبال المحمية في Routara بعد التحقق.", faqFiveQ: "كم عدد الدروس المباشرة في البرنامج؟", faqFiveA: "يمتد المسار المخطط إلى 12 أسبوعاً و24 درساً مباشراً، بدرس للقراءة والكتابة ودرس للرياضيات كل أسبوع.", faqSixQ: "هل يناسب البرنامج الطالب الذي لم يحدد الدرجة المستهدفة؟", faqSixA: "نعم. خانة الدرجة المستهدفة مجرد نقطة بداية للنقاش. تبدأ Routara من احتياجات الطالب وعاداته التعليمية دون وعد بنتيجة معينة.", faqSevenQ: "ماذا يحدث بعد إرسال استفسار ولي الأمر؟", faqSevenA: "عند تفعيل الاستقبال الآمن، يمكن لعضو مصرح له مراجعة الاستفسار والتواصل مع ولي الأمر فقط بخصوص المحادثة المطلوبة عن البرنامج.", faqEightQ: "هل توجد أسئلة رسمية من SAT على الموقع العام؟", faqEightA: "لا. تعرض الصفحة طرق وموضوعات Routara الأصلية فقط. تظل التدريبات الرسمية متاحة من خلال موارد College Board نفسها.", footerCopy: "تحضير مستقل لاختبار Digital SAT للطلاب في مصر.", backTop: "العودة إلى الأعلى ↑", footerLegal: "Routara SAT. علامة عامة قيد التحقق من التوافر."
  }
};

const courseWeeks = [
  { phase: "foundation", week: "01", title: "Evidence and linear models", rw: "Evidence before opinion", math: "Translate, then solve", arTitle: "الأدلة والنماذج الخطية", arRw: "الدليل قبل الرأي", arMath: "ترجم ثم حل" },
  { phase: "foundation", week: "02", title: "Transitions and systems", rw: "Transitions and synthesis", math: "Lines, systems, and inequalities", arTitle: "الانتقالات والأنظمة", arRw: "الانتقالات والربط", arMath: "الخطوط والأنظمة والمتباينات" },
  { phase: "foundation", week: "03", title: "Revision and algebra", rw: "Revision for a goal", math: "Algebraic structure", arTitle: "المراجعة والجبر", arRw: "المراجعة لهدف", arMath: "البنية الجبرية" },
  { phase: "foundation", week: "04", title: "Conventions and functions", rw: "Conventions in context", math: "Nonlinear functions", arTitle: "القواعد والدوال", arRw: "القواعد في السياق", arMath: "الدوال غير الخطية" },
  { phase: "application", week: "05", title: "Graphics and quantities", rw: "Evidence in graphics", math: "Rates, units, and percentages", arTitle: "الرسوم والكميات", arRw: "الأدلة في الرسوم", arMath: "المعدلات والوحدات والنسب المئوية" },
  { phase: "application", week: "06", title: "Purpose and data claims", rw: "Rhetorical purpose under time", math: "Statistics, probability, and claims", arTitle: "الغرض وادعاءات البيانات", arRw: "الغرض البلاغي تحت الوقت", arMath: "الإحصاء والاحتمال والادعاءات" },
  { phase: "application", week: "07", title: "Precision and geometry", rw: "Conventions in context", math: "Geometric reasoning", arTitle: "الدقة والهندسة", arRw: "القواعد في السياق", arMath: "التفكير الهندسي" },
  { phase: "application", week: "08", title: "Module routine and trigonometry", rw: "Reading and Writing module routine", math: "Trigonometry and circles", arTitle: "روتين الوحدة والمثلثات", arRw: "روتين وحدة القراءة والكتابة", arMath: "المثلثات والدوائر" },
  { phase: "integration", week: "09", title: "Mixed decisions", rw: "Mixed Reading and Writing tasks", math: "Mixed Math responses", arTitle: "قرارات متنوعة", arRw: "مهام متنوعة للقراءة والكتابة", arMath: "إجابات رياضيات متنوعة" },
  { phase: "integration", week: "10", title: "Skill clinics", rw: "Reading and Writing skill clinics", math: "Math clinics and verification", arTitle: "عيادات مهارية", arRw: "عيادات القراءة والكتابة", arMath: "عيادات الرياضيات والتحقق" },
  { phase: "integration", week: "11", title: "Timed rehearsal", rw: "Timed Reading and Writing rehearsal", math: "Original Math full-count rehearsal", arTitle: "تدريب تحت الوقت", arRw: "تدريب قراءة وكتابة تحت الوقت", arMath: "تدريب رياضيات أصلي كامل العدد" },
  { phase: "integration", week: "12", title: "Final readiness", rw: "Reading and Writing consolidation", math: "Math consolidation and test-day readiness", arTitle: "الجاهزية النهائية", arRw: "تثبيت القراءة والكتابة", arMath: "تثبيت الرياضيات والاستعداد ليوم الاختبار" }
];

let activeLanguage = "en";
let activePreviewFilter = "all";
const previewContainer = document.querySelector("[data-course-preview]");

function renderCoursePreview() {
  if (!previewContainer) return;
  const visibleWeeks = courseWeeks.filter((week) => activePreviewFilter === "all" || week.phase === activePreviewFilter);
  const text = activeLanguage === "ar" ? { week: "الأسبوع", rw: "القراءة والكتابة", math: "الرياضيات" } : { week: "Week", rw: "Reading & Writing", math: "Math" };
  previewContainer.innerHTML = visibleWeeks.map((item) => `
    <article class="preview-week-card" data-phase="${item.phase}">
      <div class="preview-week-top"><span>${text.week} ${item.week}</span><i aria-hidden="true"></i></div>
      <h3>${activeLanguage === "ar" ? item.arTitle : item.title}</h3>
      <dl><div><dt>${text.rw}</dt><dd>${activeLanguage === "ar" ? item.arRw : item.rw}</dd></div><div><dt>${text.math}</dt><dd>${activeLanguage === "ar" ? item.arMath : item.math}</dd></div></dl>
    </article>
  `).join("");
}

function setLanguage(language) {
  activeLanguage = language;
  const nextLanguage = language === "en" ? "ar" : "en";
  document.documentElement.lang = language === "ar" ? "ar" : "en";
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", language === "ar");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) element.placeholder = translations[language][key];
  });
  const toggle = document.querySelector("[data-language-toggle]");
  const label = document.querySelector("[data-language-label]");
  if (toggle && label) {
    label.textContent = language === "en" ? "العربية" : "English";
    toggle.setAttribute("aria-label", language === "en" ? "Switch language to Arabic" : "تغيير اللغة إلى الإنجليزية");
  }
    renderCoursePreview();
  updateIntakeNotice();
}
document.querySelector("[data-language-toggle]")?.addEventListener("click", () => {
  setLanguage(activeLanguage === "en" ? "ar" : "en");
});

document.querySelectorAll("[data-preview-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activePreviewFilter = button.dataset.previewFilter;
    document.querySelectorAll("[data-preview-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderCoursePreview();
  });
});

const interestForm = document.querySelector("[data-interest-form]");
const formStatus = document.querySelector("[data-form-status]");
const submitButton = interestForm?.querySelector("button[type=submit]");
let turnstileToken = "";

function setFormStatus(message, kind = "error") {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.dataset.state = kind;
}

function loadTurnstile() {
  if (!interestForm?.dataset.turnstileSiteKey || !interestForm.dataset.inquiryEndpoint) return;
  const container = interestForm.querySelector("[data-turnstile-container]");
  if (!container || window.turnstile) return;
  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.async = true;
  script.defer = true;
  script.onload = () => {
    if (!window.turnstile || !container.isConnected) return;
    window.turnstile.render(container, {
      sitekey: interestForm.dataset.turnstileSiteKey,
      callback: (token) => { turnstileToken = token; },
      "expired-callback": () => { turnstileToken = ""; },
      "error-callback": () => { turnstileToken = ""; setFormStatus(translations[activeLanguage].formErrorChallenge); },
    });
  };
  document.head.appendChild(script);
}

function updateIntakeNotice() {
  if (!interestForm?.dataset.inquiryEndpoint || !interestForm.dataset.turnstileSiteKey) return;
  const title = document.querySelector('[data-i18n="interestNoteTitle"]');
  const copy = document.querySelector('[data-i18n="interestNoteCopy"]');
  if (title) title.textContent = translations[activeLanguage].interestActiveNoteTitle;
  if (copy) copy.textContent = translations[activeLanguage].interestActiveNoteCopy;
  loadTurnstile();
}

function validateInterestForm(formData) {
  const value = (name) => String(formData.get(name) ?? "").trim();
  if (value("parentName").length < 2) return "formErrorParentName";
  const method = value("contactMethod");
  const email = value("email");
  const whatsapp = value("whatsapp");
  if (!method || (method === "email" && !/^\S+@\S+\.\S+$/.test(email)) || (method === "whatsapp" && whatsapp.length < 7)) return "formErrorContact";
  if (!value("grade")) return "formErrorGrade";
  if (!value("targetScore")) return "formErrorTarget";
  if (!formData.get("guardian")) return "formErrorGuardian";
  if (!formData.get("consent")) return "formErrorConsent";
  if (interestForm?.dataset.inquiryEndpoint && !turnstileToken) return "formErrorChallenge";
  return null;
}

interestForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const errorKey = validateInterestForm(data);
  if (errorKey) {
    setFormStatus(translations[activeLanguage][errorKey]);
    return;
  }
  const endpoint = form.dataset.inquiryEndpoint;
  if (!endpoint || !form.dataset.turnstileSiteKey) {
    setFormStatus(translations[activeLanguage].formInactive);
    return;
  }
  submitButton?.setAttribute("disabled", "disabled");
  setFormStatus(translations[activeLanguage].formSubmitting, "pending");
  const payload = {
    parentName: String(data.get("parentName") ?? "").trim(),
    email: String(data.get("email") ?? "").trim() || undefined,
    whatsapp: String(data.get("whatsapp") ?? "").trim() || undefined,
    preferredContactMethod: data.get("contactMethod"),
    studentGrade: data.get("grade"),
    targetScoreBand: data.get("targetScore"),
    intendedTestWindow: data.get("testWindow") || undefined,
    consentToContact: true,
    privacyNoticeVersion: form.dataset.privacyNoticeVersion || "2026-08",
    turnstileToken,
  };
  try {
    const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.accepted !== true) throw new Error(result.error || "request-failed");
    setFormStatus(translations[activeLanguage].formSuccess, "success");
    form.reset();
    turnstileToken = "";
    if (window.turnstile && interestForm.querySelector("[data-turnstile-container]")) window.turnstile.reset();
  } catch {
    setFormStatus(translations[activeLanguage].formErrorGeneric);
  } finally {
    submitButton?.removeAttribute("disabled");
  }
});

updateIntakeNotice();
renderCoursePreview();
