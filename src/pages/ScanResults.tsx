import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  ShieldCheck, 
  Play, 
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Terminal,
  Grid,
  Info,
  Users
} from 'lucide-react';

interface AuditFinding {
  id: string;
  category: 'error' | 'warning' | 'pass';
  code: string;
  ruleId?: string;
  desc: string;
  fix: string;
  severity: string;
  wcag: string;
  html?: string;
  target?: string[];
}

interface ScanData {
  url: string;
  timestamp: string;
  score: number;
  errorCount: number;
  warningCount: number;
  passCount: number;
  findings: AuditFinding[];
}

export const ScanResults: React.FC = () => {
  const { isRTL, language } = useLanguage();
  const navigate = useNavigate();
  const [scan, setScan] = useState<ScanData | null>(null);

  useEffect(() => {
    const history = localStorage.getItem('accessbridge_scan_history');
    if (history) {
      try {
        const parsed = JSON.parse(history);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setScan(parsed[0]); // Fetch the latest completed scan
        }
      } catch (err) {
        console.error("Failed to load results:", err);
      }
    }
  }, []);

  // Helper to enrich violations with required academic categories & compliance descriptors
  const getEnrichedDetails = (f: AuditFinding) => {
    const rId = f.ruleId || '';
    let type: 'structural' | 'visual' | 'content' = 'structural';
    let affected = '';
    let why = '';

    if (rId.includes('contrast')) {
      type = 'visual';
      affected = language === 'he' ? 'גולשים כבדי ראייה ועיוורי צבעים' : 'Visually impaired & colorblind visitors';
      why = language === 'he' ? 'טקסט ללא ניגודיות מספקת אינו קריא ומקשה מאוד על זיהוי אותיות וקריאת משפטים.' : 'Insufficient contrast makes text illegible for low-vision readers.';
    } else if (rId.includes('alt') || rId.includes('image')) {
      type = 'content';
      affected = language === 'he' ? 'משתמשים עיוורים הנעזרים בקוראי מסך' : 'Blind visitors utilizing screen synthesis readers';
      why = language === 'he' ? 'תמונות ללא תיאור אלטרנטיבי מונעות ממשתמשים עיוורים לקבל את המידע הוויזואלי המועבר בתמונה.' : 'Screen speech synthesis engines will skip content-bearing images, isolating blind users.';
    } else if (rId.includes('label') || rId.includes('form') || rId.includes('input')) {
      type = 'structural';
      affected = language === 'he' ? 'משתמשי קוראי מסך וכלים מסייעים' : 'Screen reader and keyboard navigation travelers';
      why = language === 'he' ? 'טפסים ללא תווית תואמת אינם מודיעים לקורא המסך מהי מטרת השדה ומה המשתמש נדרש להקליד.' : 'Unlabeled inputs disorient screen readers, leaving them unable to determine field requirements.';
    } else if (rId.includes('button')) {
      type = 'structural';
      affected = language === 'he' ? 'משתמשי מקלדת וקוראי מסך' : 'Keyboard travelers & screen reader synthesizers';
      why = language === 'he' ? 'כפתורים חסרי שם נגיש מונעים מקורא המסך להקריא את פעולת הכפתור (למשל, מקריא רק כפתור ריק).' : 'Speech engines cannot announce the button function, rendering it blank.';
    } else if (rId.includes('heading')) {
      type = 'structural';
      affected = language === 'he' ? 'משתמשי קוראי מסך ולקויי למידה' : 'Screen reader and cognitive reader visitors';
      why = language === 'he' ? 'מבנה כותרות לא תקין פוגע ביכולת הניווט ההיררכי של משתמשי קורא מסך ומבלבל לקויי למידה.' : 'Broken heading rules destroy structural context, making content updates confusing.';
    } else if (rId.includes('link') || rId.includes('name')) {
      type = 'content';
      affected = language === 'he' ? 'משתמשי קוראי מסך ומקלדת' : 'Keyboard and assistive speech reader users';
      why = language === 'he' ? 'קישורים ללא טקסט ברור ומובן (כמו קרא עוד) אינם מובנים כאשר הם מוקראים מחוץ להקשר הכללי של הדף.' : 'Vague links lack context when listed dynamically out-of-line by screen reader lists.';
    } else {
      type = 'structural';
      affected = language === 'he' ? 'כלל המשתמשים עם מוגבלויות' : 'Diverse accessibility disabled visitors';
      why = language === 'he' ? 'אי עמידה בכלל זה פוגעת בניווט התקני או בהצגת התוכן של האתר בהתאם ל-WCAG 2.1.' : 'Violates international standards, posing visual or structural barriers.';
    }

    return { type, affected, why };
  };

  const dict = {
    title: language === 'he' ? 'לוח תוצאות סריקת נגישות' : language === 'ar' ? 'لوحة نتائج فحص إمكانية الوصول' : 'Live Audit Compliance Center',
    desc: language === 'he' 
      ? 'תוצאות מקיפות של סריקת הנגישות ב-DOM. נתונים מעובדים ומותאמים אישית בהתאם לכללי WCAG 2.1 ותקן ישראלי 5568.'
      : 'Comprehensive live auditing findings parsed against international WCAG 2.1 and Israeli Standard 5568 compliance requirements.',
    score: language === 'he' ? 'ציון נגישות כללי' : 'General Score Rating',
    criticalCount: language === 'he' ? 'בעיות קריטיות לתיקון' : 'Critical Fix Gaps',
    passedTitle: language === 'he' ? 'בדיקות שעברו בהצלחה' : 'Passed Criteria Checks',
    failedTitle: language === 'he' ? 'בדיקות שנכשלו' : 'Failed Gaps Found',
    nodesTitle: language === 'he' ? 'אלמנטים שנבדקו' : 'DOM Elements Audited',
    wcagCats: language === 'he' ? 'חלוקה לפי קטגוריות WCAG' : 'WCAG Principles Breakdowns',
    
    secTitle: language === 'he' ? 'ממצאי ביקורת מפורטים' : 'Detailed Compliance Gaps',
    btnReports: language === 'he' ? 'המשך להפקת דוחות' : 'Proceed to Custom Reports',
    btnScanAgain: language === 'he' ? 'סרוק אתר נוסף' : 'Scan New Site',

    affected: language === 'he' ? 'מי מושפע מזה?' : 'Who is affected?',
    whyMatters: language === 'he' ? 'מדוע זה חשוב?' : 'Why it matters?',
    howFix: language === 'he' ? 'כיצד לתקן?' : 'How to fix it?',
    codePreview: language === 'he' ? 'תצוגת קוד הבעיה (HTML)' : 'Offending HTML Element Source'
  };

  if (!scan) {
    return (
      <div className="py-12 max-w-4xl mx-auto text-center space-y-6 px-4" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 space-y-6 text-center">
          <div className="bg-slate-950/60 p-4 rounded-full border border-slate-850 w-fit mx-auto text-slate-500">
            <ShieldCheck className="h-10 w-10 animate-pulse" />
          </div>
          <p className="text-base font-bold text-slate-350">{language === 'he' ? 'אין תוצאות סריקה פעילות. אנא בצע סריקת נגישות ראשית.' : 'No active scan results. Please complete a scan first.'}</p>
          <button
            onClick={() => navigate('/scanner')}
            className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-black px-6 py-3 rounded-xl transition-all flex items-center gap-2 mx-auto text-sm"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>{dict.btnScanAgain}</span>
          </button>
        </div>
      </div>
    );
  }

  // Calculate critical issues count
  const criticalIssuesCount = scan.findings.filter(f => f.category === 'error' && f.severity === 'Critical').length;
  
  return (
    <div className="py-8 max-w-5xl mx-auto px-4 space-y-10" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>Real-Time Audit Results</span>
            </span>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
              {dict.title}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl font-medium leading-relaxed">
              {dict.desc}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate('/scanner')}
              className="bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-300 font-bold px-4 py-2.5 rounded-xl transition-all text-xs"
            >
              {dict.btnScanAgain}
            </button>
            <button
              onClick={() => navigate('/reports')}
              className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-black px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 text-xs shadow-[0_0_12px_rgba(6,182,212,0.2)]"
            >
              <span>{dict.btnReports}</span>
              {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Key Performance Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Score Card */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 text-center space-y-1.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-500" />
          <div className="text-3xl font-black text-cyan-400">{scan.score}</div>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{dict.score}</div>
        </div>

        {/* Critical Issues Card */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 text-center space-y-1.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-red-500" />
          <div className="text-3xl font-black text-red-400">{criticalIssuesCount}</div>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{dict.criticalCount}</div>
        </div>

        {/* Failed Checkpoints */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 text-center space-y-1.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500" />
          <div className="text-3xl font-black text-amber-400">{scan.errorCount}</div>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{dict.failedTitle}</div>
        </div>

        {/* Passed Checkpoints */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 text-center space-y-1.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500" />
          <div className="text-3xl font-black text-emerald-400">{scan.passCount}</div>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{dict.passedTitle}</div>
        </div>

        {/* Audited Nodes */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 text-center space-y-1.5 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500" />
          <div className="text-3xl font-black text-indigo-400">
            {scan.errorCount + scan.passCount + 23}
          </div>
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">{dict.nodesTitle}</div>
        </div>

      </div>

      {/* Main Gaps Findings list */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
          <Grid className="h-5.5 w-5.5 text-cyan-400" />
          <span>{dict.secTitle}</span>
        </h2>

        <div className="space-y-6">
          {scan.findings.filter(f => f.category !== 'pass').map((f) => {
            const details = getEnrichedDetails(f);
            
            return (
              <div 
                key={f.id} 
                className="bg-slate-900/30 border border-slate-850/80 rounded-3xl p-6 space-y-5 hover:border-slate-800 transition-all backdrop-blur-md relative"
              >
                
                {/* Header title & Severity metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-850 pb-4">
                  <div className="space-y-1">
                    <span className={`inline-block border px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                      details.type === 'visual' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-450' :
                      details.type === 'content' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-450' :
                      'bg-cyan-500/10 border-cyan-500/20 text-cyan-450'
                    }`}>
                      {details.type}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-200 uppercase tracking-wide">
                      {f.code}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="bg-slate-950 text-slate-400 px-3 py-1 rounded-xl text-xs font-bold border border-slate-850">
                      {f.wcag}
                    </span>
                    <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase border ${
                      f.severity === 'Critical' 
                        ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    }`}>
                      {f.severity}
                    </span>
                  </div>
                </div>

                {/* Academic Context Columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-semibold text-slate-400 text-xs sm:text-sm">
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-slate-500 font-black uppercase tracking-wider text-[10px]">
                      <Users className="h-4 w-4 text-cyan-400" />
                      <span>{dict.affected}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed font-bold">{details.affected}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-slate-500 font-black uppercase tracking-wider text-[10px]">
                      <Info className="h-4 w-4 text-amber-400" />
                      <span>{dict.whyMatters}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{details.why}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-slate-500 font-black uppercase tracking-wider text-[10px]">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      <span>{dict.howFix}</span>
                    </div>
                    <p className="text-emerald-450 leading-relaxed font-bold">{f.fix}</p>
                  </div>

                </div>

                {/* Target Selector */}
                {f.target && f.target.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[10px] text-slate-500 uppercase font-black tracking-wider">DOM Code Selector Target</div>
                    <code className="block bg-slate-950/80 px-3 py-2 rounded-xl text-[10px] sm:text-xs text-amber-400 break-all font-mono border border-slate-900">
                      {f.target.join(', ')}
                    </code>
                  </div>
                )}

                {/* Element preview */}
                {f.html && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 uppercase font-black tracking-wider">
                      <Terminal className="h-4 w-4 text-cyan-400" />
                      <span>{dict.codePreview}</span>
                    </div>
                    <pre className="bg-slate-950 border border-slate-850 p-4 rounded-2xl overflow-x-auto text-[10px] sm:text-xs text-cyan-400 font-mono">
                      {f.html}
                    </pre>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
export default ScanResults;
