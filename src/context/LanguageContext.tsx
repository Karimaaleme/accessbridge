import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'he' | 'ar';

export interface Translations {
  // Common Navigation
  navHome: string;
  navDashboard: string;
  navScanner: string;
  navAI: string;
  navLearn: string;
  navContact: string;
  brandName: string;
  skipToContent: string;

  // Home Page
  heroTitle: string;
  heroSubtitle: string;
  btnStartScan: string;
  btnLearnMore: string;
  statsUsers: string;
  statsChecks: string;
  statsRate: string;
  statsUsersVal: string;
  statsChecksVal: string;
  statsRateVal: string;
  whyChooseUs: string;
  featuresTitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;

  // Toolbar
  toolbarTitle: string;
  profilesTitle: string;
  profileVision: string;
  profileCognitive: string;
  profileMotor: string;
  profileBlind: string;
  profileDefault: string;
  adjustText: string;
  increaseText: string;
  decreaseText: string;
  resetText: string;
  themeTitle: string;
  themeDark: string;
  themeLight: string;
  themeHighDark: string;
  themeHighLight: string;
  themeMono: string;
  assistTitle: string;
  toggleSpeech: string;
  toggleSpeechDesc: string;
  toggleGuide: string;
  toggleGuideDesc: string;
  toggleLinks: string;
  toggleHeadings: string;
  toggleKeyboard: string;
  toggleAnimations: string;
  savePrefs: string;
  resetAll: string;

  // Scanner Page
  scannerTitle: string;
  scannerDesc: string;
  btnScanNow: string;
  scanningText: string;
  scanComplete: string;
  scoreLabel: string;
  scoreText: string;
  issuesTitle: string;
  errLabel: string;
  warnLabel: string;
  passLabel: string;
  issueSeverity: string;
  issueFix: string;
  downloadReport: string;
  mockSiteScan: string;

  // AI Assistant Page
  aiTitle: string;
  aiSubtitle: string;
  aiPlaceholder: string;
  aiSend: string;
  aiSuggestedPrompt1: string;
  aiSuggestedPrompt2: string;
  aiSuggestedPrompt3: string;
  aiResponseTyping: string;

  // Learning Center Page
  learnTitle: string;
  learnSubtitle: string;
  pourP: string;
  pourO: string;
  pourU: string;
  pourR: string;
  pourPDesc: string;
  pourODesc: string;
  pourUDesc: string;
  pourRDesc: string;
  pourExampleBad: string;
  pourExampleGood: string;
  pourTryInteractive: string;

  // Contact Page
  contactTitle: string;
  contactSubtitle: string;
  contactName: string;
  contactEmail: string;
  contactMessage: string;
  contactSubmit: string;
  contactSuccess: string;
  contactError: string;
}

const translations: Record<Language, Translations> = {
  en: {
    navHome: "Home",
    navDashboard: "Audit Dashboard",
    navScanner: "Accessibility Scanner",
    navAI: "AI Assistant",
    navLearn: "Learning Center",
    navContact: "Contact Us",
    brandName: "AccessBridge AI",
    skipToContent: "Skip to main content",

    heroTitle: "Accessibility Without Limits",
    heroSubtitle: "An AI-powered accessibility platform ensuring websites are fully compliant, accessible, and inclusive for everyone.",
    btnStartScan: "Start Accessibility Scan",
    btnLearnMore: "Learn More",
    statsUsers: "Active Disabled Users Supported",
    statsChecks: "Accessibility Audits Completed",
    statsRate: "WCAG Compliance Rate Achieved",
    statsUsersVal: "1.4M+",
    statsChecksVal: "850K+",
    statsRateVal: "98.7%",
    whyChooseUs: "Why Choose AccessBridge?",
    featuresTitle: "Pioneering Features for True Compliance",
    feature1Title: "Real-Time Scan Simulator",
    feature1Desc: "Instantly crawls pages to detect keyboard trap errors, poor color contrast, and invalid ARIA roles.",
    feature2Title: "AI Remediation Assistant",
    feature2Desc: "Interactive chat assistant that provides WCAG-aligned accessibility solutions for developers.",
    feature3Title: "Robust Dynamic Toolbar",
    feature3Desc: "Client-side floating suite accommodating visually impaired, ADHD, dyslexic, and motor-disabled users.",

    toolbarTitle: "Accessibility Panel",
    profilesTitle: "Pre-Configured Profiles",
    profileVision: "Visually Impaired Profile",
    profileCognitive: "Cognitive / ADHD Profile",
    profileMotor: "Motor Impaired Profile",
    profileBlind: "Blind Profile (Speech Reader)",
    profileDefault: "Standard / Default Profile",
    adjustText: "Text Adjustment",
    increaseText: "Increase Font Size",
    decreaseText: "Decrease Font Size",
    resetText: "Default Size",
    themeTitle: "Visual Themes & Contrast",
    themeDark: "Dark Mode",
    themeLight: "Light Mode",
    themeHighDark: "High Contrast (Dark)",
    themeHighLight: "High Contrast (Light)",
    themeMono: "Monochrome (Grayscale)",
    assistTitle: "Assistive Aids",
    toggleSpeech: "Screen Reader Simulator",
    toggleSpeechDesc: "Speaks aloud element text under cursor hover/focus",
    toggleGuide: "Reading Ruler Mode",
    toggleGuideDesc: "Displays a horizontal guide following the cursor",
    toggleLinks: "Highlight Interactive Links",
    toggleHeadings: "Highlight Document Headings",
    toggleKeyboard: "Keyboard Focus Visualizer",
    toggleAnimations: "Block / Stop Motion Animations",
    savePrefs: "Save Preferences",
    resetAll: "Reset All Adjustments",

    scannerTitle: "AccessBridge AI Scanner",
    scannerDesc: "Scan your web nodes against WCAG 2.1 AA & Israeli Standard 5568 requirements.",
    btnScanNow: "Launch Automated Scan",
    scanningText: "Analyzing DOM Structure and CSS Contrast Ratios...",
    scanComplete: "Scan Report Completed!",
    scoreLabel: "Accessibility Score",
    scoreText: "Excellent accessibility standing. A few warning markers detected.",
    issuesTitle: "Audited Markers & Findings",
    errLabel: "Critical Errors",
    warnLabel: "User Warnings",
    passLabel: "Passed Audits",
    issueSeverity: "Severity",
    issueFix: "Recommended Remedy",
    downloadReport: "Download Signed PDF Audit",
    mockSiteScan: "Scan Simulation Site",

    aiTitle: "AccessBridge AI Assistant",
    aiSubtitle: "Ask our expert AI model any WCAG compliance or accessibility engineering questions.",
    aiPlaceholder: "e.g., How do I make a custom dropdown keyboard-accessible?",
    aiSend: "Ask AI",
    aiSuggestedPrompt1: "How to fix poor color contrast for text?",
    aiSuggestedPrompt2: "Show me an accessible ARIA dialog markup.",
    aiSuggestedPrompt3: "Explain Israeli Standard 5568 guidelines.",
    aiResponseTyping: "AccessBridge AI is analyzing requirements...",

    learnTitle: "WCAG Accessibility Academy",
    learnSubtitle: "Master the 4 Core Principles of Web Content Accessibility Guidelines (WCAG 2.1)",
    pourP: "Perceivable",
    pourO: "Operable",
    pourU: "Understandable",
    pourR: "Robust",
    pourPDesc: "Information and user interface components must be presentable to users in ways they can perceive (e.g., text alternatives, contrast).",
    pourODesc: "User interface components and navigation must be operable (e.g., keyboard-only navigation, skipping links, no keyboard traps).",
    pourUDesc: "Information and the operation of the user interface must be understandable (e.g., clear forms, error instructions, readable content).",
    pourRDesc: "Content must be robust enough that it can be interpreted reliably by a wide variety of user agents, including assistive technologies.",
    pourExampleBad: "Inaccessible Code Example",
    pourExampleGood: "Accessible Compliant Solution",
    pourTryInteractive: "Try Interactive Demonstration",

    contactTitle: "Accessible Feedback Platform",
    contactSubtitle: "Get in touch with us. This form is designed to be 100% accessible for keyboards and screen readers.",
    contactName: "Full Name",
    contactEmail: "Email Address",
    contactMessage: "Detailed Inquiry",
    contactSubmit: "Send Accessible Message",
    contactSuccess: "Message successfully validated and dispatched. Thank you for your feedback!",
    contactError: "Form contains validation errors. Please review and fix highlighted fields."
  },
  he: {
    navHome: "דף הבית",
    navDashboard: "לוח בקרת ביקורת",
    navScanner: "סורק נגישות",
    navAI: "עוזר נגישות AI",
    navLearn: "מרכז למידה",
    navContact: "צור קשר",
    brandName: "AccessBridge AI",
    skipToContent: "דלג לתוכן המרכזי",

    heroTitle: "נגישות ללא גבולות",
    heroSubtitle: "פלטפורמת נגישות מבוססת בינה מלאכותית המבטיחה כי אתרי אינטרנט יהיו תואמים לחלוטין לחוק, נגישים ומכילים לכולם.",
    btnStartScan: "התחל סריקת נגישות",
    btnLearnMore: "למידה נוספת",
    statsUsers: "משתמשים עם מוגבלות פעילים",
    statsChecks: "ביקורות נגישות שהושלמו",
    statsRate: "שיעור עמידה בתקן WCAG",
    statsUsersVal: "1.4 מיליון+",
    statsChecksVal: "850 אלף+",
    statsRateVal: "98.7%",
    whyChooseUs: "למה לבחור ב-AccessBridge?",
    featuresTitle: "תכונות חלוציות לעמידה אמיתית בתקן",
    feature1Title: "סימולטור סריקה בזמן אמת",
    feature1Desc: "סורק באופן מיידי רכיבים לאיתור מלכודות מקלדת, ניגודיות צבעים נמוכה ותגי ARIA שגויים.",
    feature2Title: "עוזר תיקון מבוסס AI",
    feature2Desc: "צ'אט אינטראקטיבי המספק פתרונות נגישות מותאמי WCAG עבור מפתחים.",
    feature3Title: "סרגל נגישות דינמי ועוצמתי",
    feature3Desc: "סוויטה צפה בצד הלקוח המותאמת למשתמשים עם לקויות ראייה, קשב וריכוז (ADHD), דיסלקציה ומוגבלויות מוטוריות.",

    toolbarTitle: "תפריט נגישות",
    profilesTitle: "פרופילים מוגדרים מראש",
    profileVision: "פרופיל לקויי ראייה",
    profileCognitive: "פרופיל קוגניטיבי / ADHD",
    profileMotor: "פרופיל מוגבלות מוטורית",
    profileBlind: "פרופיל עיוורון (הקראת קול)",
    profileDefault: "פרופיל ברירת מחדל רגיל",
    adjustText: "התאמת טקסט",
    increaseText: "הגדל גופן",
    decreaseText: "הקטן גופן",
    resetText: "גודל ברירת מחדל",
    themeTitle: "ערכות עיצוב וניגודיות",
    themeDark: "מצב כהה",
    themeLight: "מצב בהיר",
    themeHighDark: "ניגודיות גבוהה (כהה)",
    themeHighLight: "ניגודיות גבוהה (בהיר)",
    themeMono: "מונוכרום (גווני אפור)",
    assistTitle: "כלי עזר נוספים",
    toggleSpeech: "סימולטור קורא מסך",
    toggleSpeechDesc: "מקריא בקול רם את הטקסט של הרכיב שעליו עומד העכבר או הפוקוס",
    toggleGuide: "מצב סרגל קריאה",
    toggleGuideDesc: "מציג קו מנחה אופקי שעוקב אחרי סמן העכבר",
    toggleLinks: "הדגש קישורים אינטראקטיביים",
    toggleHeadings: "הדגש כותרות במסמך",
    toggleKeyboard: "מדגיש פוקוס מקלדת ויזואלי",
    toggleAnimations: "עצור אנימציות ותנועה",
    savePrefs: "שמור העדפות",
    resetAll: "איפוס כל ההתאמות",

    scannerTitle: "סורק הנגישות של AccessBridge AI",
    scannerDesc: "סרוק את הרכיבים של האתר בהתאם לדרישות WCAG 2.1 AA ותקן ישראלי 5568.",
    btnScanNow: "הפעל סריקה אוטומטית",
    scanningText: "מנתח את מבנה ה-DOM ויחסי ניגודיות הצבעים של ה-CSS...",
    scanComplete: "דוח הסריקה הושלם בהצלחה!",
    scoreLabel: "ציון נגישות",
    scoreText: "רמת נגישות מצוינת. זוהו מספר רכיבים הדורשים תשומת לב (אזהרות).",
    issuesTitle: "ממצאים ובדיקות נגישות",
    errLabel: "שגיאות קריטיות",
    warnLabel: "אזהרות למשתמש",
    passLabel: "בדיקות שעברו בהצלחה",
    issueSeverity: "חומרה",
    issueFix: "תיקון מומלץ",
    downloadReport: "הורד דוח PDF חתום",
    mockSiteScan: "אתר סימולציה לסריקה",

    aiTitle: "צ'אט עוזר הנגישות AI",
    aiSubtitle: "שאל את מודל ה-AI המומחה שלנו כל שאלה בנושא עמידה בתקני נגישות והנדסת תוכנה נגישה.",
    aiPlaceholder: "לדוגמה: כיצד להנגיש תפריט נפתח מותאם אישית לשימוש במקלדת?",
    aiSend: "שאל את ה-AI",
    aiSuggestedPrompt1: "כיצד לתקן ניגודיות צבעים נמוכה בטקסט?",
    aiSuggestedPrompt2: "הצג לי קוד נגיש לתיבת דיאלוג (ARIA modal).",
    aiSuggestedPrompt3: "הסבר לי את תקן ישראלי 5568.",
    aiResponseTyping: "ה-AI של AccessBridge מנתח את הדרישות...",

    learnTitle: "האקדמיה לנגישות של WCAG",
    learnSubtitle: "הבן ושלוט בארבעת עקרונות הליבה של הנחיות נגישות לתוכן אינטרנט (WCAG 2.1)",
    pourP: "ניתן לתפיסה (Perceivable)",
    pourO: "ניתן להפעלה (Operable)",
    pourU: "מובן (Understandable)",
    pourR: "יציב (Robust)",
    pourPDesc: "מידע ורכיבי ממשק משתמש חייבים להיות מוצגים למשתמשים בדרכים שיוכלו לקלוט בחושיהם (למשל, חלופות טקסט, ניגודיות צבעים).",
    pourODesc: "רכיבי ממשק המשתמש והניווט חייבים להיות ניתנים להפעלה (למשל, ניווט באמצעות המקלדת בלבד, הימנעות ממלכודות מקלדת).",
    pourUDesc: "המידע והפעולה של ממשק המשתמש חייבים להיות מובנים וברורים (למשל, טפסים ברורים, הוראות שגיאה ברורות).",
    pourRDesc: "התוכן חייב להיות יציב וחזק מספיק כדי שיוכל להתפרש בצורה מהימנה על ידי מגוון רחב של דפדפנים וטכנולוגיות מסייעות.",
    pourExampleBad: "דוגמת קוד לא נגיש",
    pourExampleGood: "פתרון תקני נגיש ומותאם",
    pourTryInteractive: "נסה את ההדגמה האינטראקטיבית",

    contactTitle: "פלטפורמת משוב נגישה",
    contactSubtitle: "צור איתנו קשר. טופס זה מתוכנן להיות נגיש ב-100% למקלדת ולקוראי מסך.",
    contactName: "שם מלא",
    contactEmail: "כתובת אימייל",
    contactMessage: "פנייה מפורטת",
    contactSubmit: "שלח הודעה נגישה",
    contactSuccess: "ההודעה אומתה ונשלחה בהצלחה. תודה רבה על המשוב שלך!",
    contactError: "הטופס מכיל שגיאות קלט. אנא עברו על השדות המודגשים ותקנו אותם."
  },
  ar: {
    navHome: "الرئيسية",
    navDashboard: "لوحة تحكم التدقيق",
    navScanner: "فاحص إمكانية الوصول",
    navAI: "مساعد الذكاء الاصطناعي",
    navLearn: "مركز التعلم",
    navContact: "اتصل بنا",
    brandName: "AccessBridge AI",
    skipToContent: "انتقل إلى المحتوى الرئيسي",

    heroTitle: "إمكانية الوصول بلا حدود",
    heroSubtitle: "منصة إمكانية وصول مدعومة بالذكاء الاصطناعي تضمن أن تكون مواقع الويب متوافقة تمامًا، وسهلة الاستخدام، وشاملة للجميع.",
    btnStartScan: "ابدأ فحص إمكانية الوصول",
    btnLearnMore: "تعرف على المزيد",
    statsUsers: "المستخدمون ذوو الإعاقة النشطون",
    statsChecks: "عمليات تدقيق إمكانية الوصول",
    statsRate: "معدل الامتثال لمعايير WCAG",
    statsUsersVal: "1.4M+",
    statsChecksVal: "850K+",
    statsRateVal: "98.7%",
    whyChooseUs: "لماذا تختار AccessBridge؟",
    featuresTitle: "ميزات رائدة لامتثال حقيقي وشامل",
    feature1Title: "محاكي الفحص الفوري",
    feature1Desc: "يزحف على الفور للكشف عن أخطاء فخاخ لوحة المفاتيح، وتباين الألوان الضعيف، وأدوار ARIA غير الصالحة.",
    feature2Title: "مساعد العلاج بالذكاء الاصطناعي",
    feature2Desc: "مساعد محادثة تفاعلي يقدم حلول إمكانية الوصول المتوافقة مع WCAG للمطورين.",
    feature3Title: "شريط أدوات ديناميكي وقوي",
    feature3Desc: "مجموعة عائمة على جانب العميل تلبي احتياجات ضعاف البصر، ومصابي تشتت الانتباه، وعسر القراءة، والإعاقات الحركية.",

    toolbarTitle: "لوحة إمكانية الوصول",
    profilesTitle: "ملفات التعريف المجهزة مسبقًا",
    profileVision: "ملف تعريف ضعاف البصر",
    profileCognitive: "ملف التعريف المعرفي / ADHD",
    profileMotor: "ملف تعريف الإعاقة الحركية",
    profileBlind: "ملف تعريف المكفوفين (قارئ الصوت)",
    profileDefault: "الملف التعريفي الافتراضي القياسي",
    adjustText: "تعديل حجم النص",
    increaseText: "تكبير الخط",
    decreaseText: "تصغير الخط",
    resetText: "الحجم الافتراضي",
    themeTitle: "سمات المظهر والتباين",
    themeDark: "الوضع الداكن",
    themeLight: "الوضع الفاتح",
    themeHighDark: "تباين عالٍ (داكن)",
    themeHighLight: "تباين عالٍ (فاتح)",
    themeMono: "أحادية اللون (تدرج رمادي)",
    assistTitle: "الأدوات المساعدة",
    toggleSpeech: "محاكي قارئ الشاشة",
    toggleSpeechDesc: "ينطق بصوت عالٍ نص العنصر عند وقوف مؤشر الماوس أو التركيز عليه",
    toggleGuide: "وضع مسطرة القراءة",
    toggleGuideDesc: "يعرض دليلاً أفقيًا يتبع مؤشر الماوس",
    toggleLinks: "تمييز الروابط التفاعلية",
    toggleHeadings: "تمييز عناوين المستند",
    toggleKeyboard: "مؤشر تركيز لوحة المفاتيح المرئي",
    toggleAnimations: "إيقاف الرسوم المتحركة والحركة",
    savePrefs: "حفظ الإعدادات",
    resetAll: "إعادة تعيين كافة التعديلات",

    scannerTitle: "فاحص AccessBridge المدعوم بالذكاء الاصطناعي",
    scannerDesc: "افحص موقع الويب الخاص بك مقابل متطلبات WCAG 2.1 AA والمعيار الإسرائيلي 5568.",
    btnScanNow: "إطلاق الفحص التلقائي",
    scanningText: "تحليل هيكل DOM ونسب تباين ألوان CSS...",
    scanComplete: "تم اكتمال تقرير الفحص بنجاح!",
    scoreLabel: "درجة إمكانية الوصول",
    scoreText: "حالة إمكانية وصول ممتازة. تم اكتشاف بعض التنبيهات البسيطة.",
    issuesTitle: "النتائج وعمليات تدقيق إمكانية الوصول",
    errLabel: "أخطاء حرجة",
    warnLabel: "تنبيهات للمستخدم",
    passLabel: "عمليات التدقيق الناجحة",
    issueSeverity: "الخطورة",
    issueFix: "الإصلاح الموصى به",
    downloadReport: "تحميل تقرير PDF موقع",
    mockSiteScan: "موقع محاكاة الفحص",

    aiTitle: "مساعد الذكاء الاصطناعي للوصول",
    aiSubtitle: "اسأل نموذج الذكاء الاصطناعي الخبير لدينا أي سؤال حول الامتثال لمعايير WCAG وهندسة الوصول.",
    aiPlaceholder: "مثال: كيف أجعل القائمة المنسدلة المخصصة قابلة للوصول عبر لوحة المفاتيح؟",
    aiSend: "اسأل الذكاء الاصطناعي",
    aiSuggestedPrompt1: "كيفية إصلاح تباين الألوان الضعيف للنصوص؟",
    aiSuggestedPrompt2: "أظهر لي كودًا متوافقًا لعلبة حوار (ARIA modal).",
    aiSuggestedPrompt3: "اشرح لي خطوط المعيار الإسرائيلي 5568.",
    aiResponseTyping: "يقوم الذكاء الاصطناعي لـ AccessBridge بتحليل المتطلبات...",

    learnTitle: "أكاديمية إمكانية الوصول لـ WCAG",
    learnSubtitle: "افهم وتغلّب على المبادئ الأربعة الأساسية لإرشادات إمكانية الوصول إلى محتوى الويب (WCAG 2.1)",
    pourP: "قابل للإدراك (Perceivable)",
    pourO: "قابل للتشغيل (Operable)",
    pourU: "مفهوم (Understandable)",
    pourR: "متين (Robust)",
    pourPDesc: "يجب تقديم المعلومات وعناصر واجهة المستخدم للمستخدمين بطرق يمكنهم إدراكها (مثل البدائل النصية، تباين الألوان).",
    pourODesc: "يجب أن تكون عناصر واجهة المستخدم والتنقل قابلة للتشغيل (مثل التنقل عبر لوحة المفاتيح فقط، وتجنب فخاخ لوحة المفاتيح).",
    pourUDesc: "يجب أن تكون المعلومات وعمليات واجهة المستخدم مفهومة وواضحة (مثل النماذج الواضحة، وإرشادات الأخطاء الواضحة).",
    pourRDesc: "يجب أن يكون المحتوى متينًا بما يكفي ليتم تفسيره بشكل موثوق بواسطة مجموعة واسعة من المتصفحات والتقنيات المساعدة.",
    pourExampleBad: "مثال على كود غير قابل للوصول",
    pourExampleGood: "الحل المتوافق وقابل للوصول",
    pourTryInteractive: "جرب العرض التفاعلي",

    contactTitle: "منصة الملاحظات والآراء الميسرة",
    contactSubtitle: "تواصل معنا. تم تصميم هذا النموذج ليكون سهلاً وقابلاً للوصول بنسبة 100٪ للوحة المفاتيح وقارئات الشاشة.",
    contactName: "الاسم الكامل",
    contactEmail: "البريد الإلكتروني",
    contactMessage: "الاستفسار التفصيلي",
    contactSubmit: "إرسال رسالة ميسرة",
    contactSuccess: "تم التحقق من الرسالة وإرسالها بنجاح. شكرا لآرائكم!",
    contactError: "النموذج يحتوي على أخطاء في المدخلات. يرجى مراجعة الحقول المميزة وتصحيحها."
  }
};

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('accessbridge_lang');
    return (saved as Language) || 'he'; // Default to Hebrew as requested!
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('accessbridge_lang', lang);
  };

  const isRTL = language === 'he' || language === 'ar';

  useEffect(() => {
    // Dynamic document properties setting for accessibility standard
    const html = document.documentElement;
    html.dir = isRTL ? 'rtl' : 'ltr';
    html.lang = language;
  }, [language, isRTL]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
