import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  Settings,
  Scale
} from 'lucide-react';

export const CriticalAnalysis: React.FC = () => {
  const { isRTL, language } = useLanguage();

  const dict = {
    title: language === 'he' ? 'ניתוח ביקורתי והערכת יעילות' : language === 'ar' ? 'التحليل النقدي وتقييم الفعالية' : 'Critical Analysis & Tool Limitations',
    desc: language === 'he' 
      ? 'סקירה אקדמית של יכולות הסורק האוטומטי, מגבלותיו, אחוז הדיוק בהשוואה לביקורת ידנית והצעות לשיפור.'
      : 'An academic analysis of the automated scanner limitations, detection accuracy, manual audit comparisons, and future scope.',
    
    sec1Title: language === 'he' ? 'מה הכלי מזהה בצורה מעולה?' : 'What does the tool detect well?',
    sec1Text: language === 'he'
      ? 'הסורק מצטיין בזיהוי בעיות נגישות מבניות וטכניות הניתנות למדידה ישירה ב-DOM: ניגודיות צבעים נמוכה של טקסטים, תמונות חסרות תיאור אלטרנטיבי (alt), כפתורים ללא שם נגיש (aria-label), אלמנטים של טפסים ללא תוויות label, וסדר היררכי לא תקין של כותרות H1-H6.'
      : 'The tool excels at detecting programmatic structural issues: color contrast ratios, missing alternative texts, unlabeled forms/inputs, and broken heading hierarchies.',

    sec2Title: language === 'he' ? 'מה הכלי נכשל לזהות / מגבלות?' : 'What does the tool fail to detect?',
    sec2Text: language === 'he'
      ? 'הסורק אינו מסוגל לזהות בעיות לוגיות וסמנטיות מורכבות הדורשות שיקול דעת אנושי: האם התיאור האלטרנטיבי של תמונה הוא אכן בעל משמעות (למשל, תמונה של עץ עם alt="תמונה"), סדר ניווט מקלדת לוגי שאינו תואם למיקום הפיזי ב-DOM, תקלות מלכודת פוקוס (Focus Trap) ברכיבים דינמיים, או קלות הקריאה והבנת הטקסט למשתמשי קשב וריכוז.'
      : 'Automated crawlers cannot audit cognitive readability, the semantic accuracy of alt parameters (e.g. alt="image" instead of details), logical tab sequences, or dynamic focus traps inside modals.',

    sec3Title: language === 'he' ? 'רמת דיוק הכלי בהשוואה לבדיקה ידנית' : 'Accuracy and Technical Boundaries',
    sec3Text: language === 'he'
      ? 'לפי מחקרים בתעשיית הנגישות, בדיקות אוטומטיות (כולל axe-core ו-Lighthouse) מזהות בין 30% ל-45% מכלל בעיות הנגישות הקיימות באתר. דיוק הזיהוי של הבעיות שדווחו הוא כמעט 98% (ללא התרעות שווא), אך בדיקה ידנית על ידי מורשה נגישות ומשתמשי קצה עם טכנולוגיות מסייעות היא הכרחית לחלוטין לעמידה מלאה בתקן 5568.'
      : 'Automated testing tools reliably capture roughly 30% to 45% of total accessibility failures. The reported issues are highly accurate (98% precision), but a manual audit remains mandatory to claim full legal compliance.',

    sec4Title: language === 'he' ? 'כיצד ניתן לשפר את הכלי בעתיד?' : 'How can the platform be improved?',
    sec4Text: language === 'he'
      ? 'שילוב מודלים של בינה מלאכותית (Computer Vision) לניתוח ויזואלי של תמונות והפקת אלט תיאורי מדויק, פיתוח סימולטור פוקוס אוטומטי המנווט במקלדת ומזהה קשיים במעברים, והטמעת תוספי בדיקה ייעודיים לבדיקת רכיבי iFrames מורכבים וספריות צד שלישי.'
      : 'Integrating Computer Vision models to verify image descriptions, deploying custom virtual keyboard simulators to flag key locks, and scanning cross-domain iframes.',

    tableHeader: language === 'he' ? 'טבלת מדדי יעילות והערכה (1-5)' : 'Platform Efficiency & Evaluation (1-5 Rating)',
    colMetric: language === 'he' ? 'מדד הערכה' : 'Evaluation Metric',
    colScore: language === 'he' ? 'ציון' : 'Score',
    colExplain: language === 'he' ? 'הסבר אקדמי' : 'Academic Justification'
  };

  const metrics = [
    {
      name: language === 'he' ? 'דיוק זיהוי בעיות (Accuracy)' : 'Accuracy of Issue Detection',
      score: '4.5 / 5',
      explain: language === 'he' 
        ? 'דיוק מצוין של 98% במניעת התרעות שווא (False Positives) הודות לשימוש במנוע הבדיקה התקני axe-core.'
        : 'High precision rates exceeding 98%. Prevented false positive alerts using the golden standard axe-core parser.'
    },
    {
      name: language === 'he' ? 'כיסוי הבדיקות (Test Coverage)' : 'Test Coverage',
      score: '3.5 / 5',
      explain: language === 'he' 
        ? 'מזהה היטב שגיאות קוד ו-DOM, אך מוגבל לזיהוי בעיות סמנטיות, לוגיקת מקלדת ושיקול דעת אנושי.'
        : 'Captures programmatic rules effectively, but requires manual intervention for physical keyboard traps and readability.'
    },
    {
      name: language === 'he' ? 'איכות הסברי השגיאות (Explanation Quality)' : 'Explanation Quality',
      score: '5.0 / 5',
      explain: language === 'he' 
        ? 'הסברים מותאמים אישית לשלושה פרופילים (מפתח, מנהל, משתמש) ומציע קוד תיקון מוכן לשימוש (HTML).'
        : 'Premium custom explanations tailored across three profiles with copy-paste code remediations.'
    },
    {
      name: language === 'he' ? 'חווית משתמש ונגישות (Usability)' : 'Usability & Accessibility Tooling',
      score: '5.0 / 5',
      explain: language === 'he' 
        ? 'ממשק בעל רצועת עזרים נגישים (Contrast, Dyslexia, Speech) פעילים לשיפור גלישת המשתמש עצמו.'
        : 'Fully functional overlays toolbar (speech, layout rules, high-contrast states) supporting actual accessible viewing.'
    }
  ];

  return (
    <div className="py-8 max-w-5xl mx-auto px-4 space-y-10" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
            <Scale className="h-3.5 w-3.5" />
            <span>Applied Accessibility Research</span>
          </span>
          <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
            {dict.title}
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl font-medium leading-relaxed">
            {dict.desc}
          </p>
        </div>
      </div>

      {/* Analysis Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Card 1: What it detects well */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-700/80 transition-all backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/15 border border-emerald-500/30 p-2.5 rounded-xl text-emerald-400 shrink-0">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">{dict.sec1Title}</h2>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed font-semibold">
            {dict.sec1Text}
          </p>
        </div>

        {/* Card 2: What it fails to detect */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-700/80 transition-all backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/15 border border-amber-500/30 p-2.5 rounded-xl text-amber-400 shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">{dict.sec2Title}</h2>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed font-semibold">
            {dict.sec2Text}
          </p>
        </div>

        {/* Card 3: Accuracy vs Manual Audits */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-700/80 transition-all backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500/15 border border-cyan-500/30 p-2.5 rounded-xl text-cyan-400 shrink-0">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">{dict.sec3Title}</h2>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed font-semibold">
            {dict.sec3Text}
          </p>
        </div>

        {/* Card 4: Improvement Scope */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-700/80 transition-all backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500/15 border border-indigo-500/30 p-2.5 rounded-xl text-indigo-400 shrink-0">
              <Settings className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">{dict.sec4Title}</h2>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed font-semibold">
            {dict.sec4Text}
          </p>
        </div>

      </div>

      {/* Efficiency Evaluation Table Section */}
      <section className="space-y-4 pt-4">
        <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
          <FileText className="h-5.5 w-5.5 text-cyan-400" />
          <span>{dict.tableHeader}</span>
        </h2>

        <div className="bg-slate-900/30 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-850 text-slate-300 font-extrabold">
                  <th className="py-4 px-6 text-start">{dict.colMetric}</th>
                  <th className="py-4 px-6 text-center w-32">{dict.colScore}</th>
                  <th className="py-4 px-6 text-start">{dict.colExplain}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/60 font-semibold text-slate-400">
                {metrics.map((m, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/20 transition-all">
                    <td className="py-4 px-6 text-slate-200 font-black">{m.name}</td>
                    <td className="py-4 px-6 text-center">
                      <span className="inline-block bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 px-3 py-1 rounded-full text-xs font-black">
                        {m.score}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs sm:text-sm leading-relaxed">{m.explain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};
export default CriticalAnalysis;
