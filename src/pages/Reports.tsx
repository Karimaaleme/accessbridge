import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  FileText, 
  Download, 
  Printer, 
  Code, 
  User, 
  Briefcase, 
  ShieldCheck, 
  AlertTriangle,
  Play
} from 'lucide-react';
import type { UserProfileType } from './ProfileSelection';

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

export const Reports: React.FC = () => {
  const { isRTL, language } = useLanguage();
  const navigate = useNavigate();
  
  const [latestScan, setLatestScan] = useState<ScanData | null>(null);
  const [activeProfile, setActiveProfile] = useState<UserProfileType>('developer');

  // Load latest scan and default profile on mount
  useEffect(() => {
    const history = localStorage.getItem('accessbridge_scan_history');
    if (history) {
      try {
        const parsed = JSON.parse(history);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLatestScan(parsed[0]); // Get the most recent scan
        }
      } catch (err) {
        console.error("Failed to parse history:", err);
      }
    }

    const savedProfile = localStorage.getItem('accessbridge_user_profile') as UserProfileType;
    if (savedProfile) {
      setActiveProfile(savedProfile);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    if (!latestScan) return;

    let content = `========================================================\n`;
    content += `         ACCESSBRIDGE AI AUDIT EXECUTIVE REPORT\n`;
    content += `========================================================\n\n`;
    content += `Target URL: ${latestScan.url}\n`;
    content += `Scan Date: ${new Date(latestScan.timestamp).toLocaleString()}\n`;
    content += `Compliance Grade Score: ${latestScan.score}/100\n`;
    content += `Role Context: ${activeProfile.toUpperCase()}\n`;
    content += `--------------------------------------------------------\n\n`;

    if (activeProfile === 'end_user') {
      content += `SUMMARY REPORT FOR VISITOR:\n`;
      content += `- The scanned website achieved a score of ${latestScan.score} out of 100.\n`;
      content += `- Image Alt texts & Contrast indicators checked successfully.\n\n`;
      content += `General Recommendations:\n`;
      content += `1. Use the AccessBridge AI Assistive Toolbar to adjust text sizes if fonts are too small.\n`;
      content += `2. Activate Grayscale or Contrast modes to read low-visibility items.\n`;
      content += `3. Enable Screen Speech Synthesizer feedback to hear element labels.\n`;
    } 
    else if (activeProfile === 'developer') {
      content += `TECHNICAL COMPLIANCE LOGS FOR DEVELOPERS:\n`;
      latestScan.findings.forEach((f, idx) => {
        if (f.category !== 'pass') {
          content += `Issue #${idx + 1}: ${f.code} [${f.severity.toUpperCase()}]\n`;
          content += `- Category: ${f.wcag}\n`;
          content += `- Description: ${f.desc}\n`;
          content += `- Target Selector: ${f.target?.join(', ') || 'N/A'}\n`;
          content += `- Offending HTML: ${f.html || 'N/A'}\n`;
          content += `- Remedy Fix: ${f.fix}\n\n`;
        }
      });
    } 
    else {
      content += `BUSINESS MANAGEMENT REPORT FOR OWNERS:\n`;
      content += `Liability Risk Level: ${latestScan.score < 80 ? 'HIGH LEGAL RISK' : 'LOW RISK'}\n\n`;
      content += `Action Plan Priority List:\n`;
      const criticals = latestScan.findings.filter(f => f.category === 'error' && f.severity === 'Critical');
      criticals.forEach((c, idx) => {
        content += `${idx + 1}. [CRITICAL] Fix ${c.code} - Affects visual / screen reader users. Risk: Israeli Standard 5568 lawsuits.\n`;
      });
      content += `General Priority: Fix color contrast and missing images alt attributes first to capture 80% of compliance gaps.\n`;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `accessbridge-report-${activeProfile}-${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const dict = {
    title: language === 'he' ? 'מרכז דוחות ביקורת נגישות' : language === 'ar' ? 'مركز تقارير تدقيق إمكانية الوصول' : 'Customized Accessibility Reports',
    desc: language === 'he' 
      ? 'הפק דוחות מותאמים אישית לפי תפקידך: דוח פשוט למשתמש קצה, דוח קוד למפתחים, או דוח סיכונים עסקיים לבעלי אתרים.'
      : 'Compile specialized audits customized for End Users, Web Developers, or Business Management Owners.',
    noData: language === 'he' ? 'אין דוחות זמינים. אנא בצע סריקת נגישות ראשית בסורק.' : 'No audit reports available. Please perform a scan to generate compliance lists.',
    btnScan: language === 'he' ? 'הפעל סורק כעת' : 'Go to Scanner',
    
    tabEndUser: language === 'he' ? 'דוח משתמש קצה' : 'End User Report',
    tabDev: language === 'he' ? 'דוח מפתח' : 'Developer Report',
    tabOwner: language === 'he' ? 'דוח בעל אתר' : 'Owner Report',

    btnPrint: language === 'he' ? 'הדפס דוח / שמור כ-PDF' : 'Print / Export to PDF',
    btnDownload: language === 'he' ? 'הורד קובץ דוח טקסט' : 'Download TXT Report',

    riskHigh: language === 'he' ? 'סיכון משפטי גבוה מאוד' : 'HIGH LEGAL COMPLIANCE RISK',
    riskLow: language === 'he' ? 'סיכון משפטי נמוך' : 'LOW COMPLIANCE RISK',
    priorityList: language === 'he' ? 'רשימת תעדוף לתיקון מהיר' : 'Priority Action Checklist',
    businessInsight: language === 'he' ? 'תובנה עסקית ומשפטית' : 'Business & Statutory Insights'
  };

  return (
    <div className="py-8 max-w-5xl mx-auto px-4 space-y-8" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              <FileText className="h-3.5 w-3.5" />
              <span>Compliant Executive Reports</span>
            </span>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
              {dict.title}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl font-medium leading-relaxed">
              {dict.desc}
            </p>
          </div>
        </div>
      </div>

      {!latestScan ? (
        /* Empty state */
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center space-y-6 backdrop-blur-md">
          <div className="bg-slate-950/60 p-4 rounded-full border border-slate-850 w-fit mx-auto text-slate-500">
            <FileText className="h-10 w-10" />
          </div>
          <div className="space-y-1">
            <p className="text-base font-bold text-slate-350">{dict.noData}</p>
          </div>
          <button
            onClick={() => navigate('/scanner')}
            className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-black px-6 py-3 rounded-xl transition-all flex items-center gap-2 mx-auto text-sm"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>{dict.btnScan}</span>
          </button>
        </div>
      ) : (
        /* Active report container */
        <div className="space-y-6">
          
          {/* Tab Selection */}
          <div className="bg-slate-950/60 border border-slate-850 p-1.5 rounded-2xl flex flex-wrap gap-2">
            {[
              { id: 'end_user' as UserProfileType, label: dict.tabEndUser, icon: User },
              { id: 'developer' as UserProfileType, label: dict.tabDev, icon: Code },
              { id: 'owner' as UserProfileType, label: dict.tabOwner, icon: Briefcase }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeProfile === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveProfile(tab.id);
                    localStorage.setItem('accessbridge_user_profile', tab.id);
                  }}
                  className={`py-2.5 px-4 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${
                    isActive 
                      ? 'bg-cyan-500 text-darkblue-950 shadow-md' 
                      : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap gap-3 justify-end">
            <button
              onClick={handlePrint}
              className="bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-xs"
            >
              <Printer className="h-4 w-4 text-cyan-400" />
              <span>{dict.btnPrint}</span>
            </button>
            <button
              onClick={handleDownloadText}
              className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-black px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-xs"
            >
              <Download className="h-4 w-4" />
              <span>{dict.btnDownload}</span>
            </button>
          </div>

          {/* Printable Report Document Card */}
          <div id="printable-report" className="bg-slate-900/40 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 backdrop-blur-md">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-800 pb-6">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400">Target Address</span>
                <h2 className="text-xl font-bold text-slate-100 break-all">{latestScan.url}</h2>
                <div className="text-xs text-slate-500 font-semibold">
                  Audited on: {new Date(latestScan.timestamp).toLocaleString()}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl px-4 py-3 text-center min-w-[100px]">
                  <div className="text-2xl font-black text-cyan-400">{latestScan.score}</div>
                  <div className="text-[9px] uppercase font-black text-slate-500">Score Rating</div>
                </div>
              </div>
            </div>

            {/* PROFILE SPECIFIC REPORT DATA */}

            {/* 1. END USER PROFILE SUMMARY */}
            {activeProfile === 'end_user' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                    <span>סיכום נגישות פשוט לגולש</span>
                  </h3>
                  <p className="text-sm text-slate-450 leading-relaxed font-semibold">
                    האתר {latestScan.url} נסרק בהצלחה. האתר קיבל ציון נגישות של **{latestScan.score} מתוך 100**. פירוש הדבר הוא שישנם מספר עזרים שיוכלו להקל עליך את הגלישה בו בעזרת סרגל הנגישות הראשי שלנו.
                  </p>
                </div>

                <div className="bg-slate-950/50 border border-slate-850 p-5 rounded-2xl space-y-3">
                  <h4 className="text-sm font-black uppercase text-cyan-400 tracking-wider">המלצות אישיות לשיפור הגלישה:</h4>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-slate-405 space-y-2 font-semibold">
                    <li>אם הטקסטים קטנים מדי לקריאה, השתמש בכפתור **הגדלת גופן** שבסרגל העזרים.</li>
                    <li>לקשיים בקריאת אותיות צפופות, הפעל את ה-**גופן דיסלקציה** המרווח.</li>
                    <li>החלף למצב **ניגודיות כהה** או **ניגודיות בהירה** כדי לשפר את החדות של התכנים.</li>
                    <li>הפעל את **סרגל קריאה מונחה** כדי לשמור על מיקוד השורה בזמן הגלישה.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* 2. DEVELOPER PROFILE DETAILED CODE REMEDIATION */}
            {activeProfile === 'developer' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                  <Code className="h-5 w-5 text-amber-400" />
                  <span>Technical Code Remediation Log (WCAG 2.1 AA)</span>
                </h3>

                <div className="space-y-6">
                  {latestScan.findings.filter(f => f.category !== 'pass').map((f, idx) => (
                    <div key={f.id} className="bg-slate-950/80 border border-slate-850 rounded-2xl p-5 space-y-4">
                      
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-900/60">
                        <div className="flex items-center gap-2">
                          <span className="bg-slate-900 text-slate-400 w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center border border-slate-800">
                            {idx + 1}
                          </span>
                          <span className="text-sm font-black text-slate-100 uppercase tracking-wide">{f.code}</span>
                        </div>
                        <div className="flex gap-2">
                          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                            {f.wcag}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                            f.severity === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {f.severity}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-slate-400">
                        <div className="space-y-1">
                          <div className="text-[10px] text-slate-500 uppercase font-black">Rule Issue Description</div>
                          <p className="text-slate-300 leading-relaxed font-bold">{f.desc}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="text-[10px] text-slate-500 uppercase font-black">Suggested Fix / Remediation</div>
                          <p className="text-emerald-400 leading-relaxed font-bold">{f.fix}</p>
                        </div>
                      </div>

                      {f.target && f.target.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-[10px] text-slate-500 uppercase font-black">Selector Target</div>
                          <code className="block bg-slate-900 px-3 py-1.5 rounded-lg text-[10px] text-amber-400 break-all font-mono">
                            {f.target.join(', ')}
                          </code>
                        </div>
                      )}

                      {f.html && (
                        <div className="space-y-1.5">
                          <div className="text-[10px] text-slate-500 uppercase font-black">Offending Markup Preview</div>
                          <pre className="bg-slate-900 border border-slate-850 p-3 rounded-lg overflow-x-auto text-[10px] text-cyan-400 font-mono">
                            {f.html}
                          </pre>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. WEBSITE OWNER COMPLIANCE RISK AND PRIORITIES */}
            {activeProfile === 'owner' && (
              <div className="space-y-8">
                
                {/* Insights and Legal Liability */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-indigo-400" />
                    <span>{dict.businessInsight}</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-slate-950/60 border border-slate-850 p-5 rounded-2xl space-y-2">
                      <div className="text-xs text-slate-500 font-black uppercase">סטטוס חשיפה משפטית (ת"י 5568)</div>
                      <div className="text-lg font-black flex items-center gap-2">
                        {latestScan.score < 80 ? (
                          <>
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                            <span className="text-red-400">{dict.riskHigh}</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-5 w-5 text-emerald-400" />
                            <span className="text-emerald-400">{dict.riskLow}</span>
                          </>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                        אתר בעל ציון נגישות הנמוך מ-80 עלול להיות חשוף לתביעות ייצוגיות בישראל לפי חוק שוויון זכויות לאנשים עם מוגבלות. מומלץ לתקן את שגיאות הנגישות הקריטיות בהקדם האפשרי.
                      </p>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-850 p-5 rounded-2xl space-y-2">
                      <div className="text-xs text-slate-500 font-black uppercase">חלוקת שגיאות מנהלים</div>
                      <div className="grid grid-cols-3 gap-2 text-center pt-2">
                        <div className="bg-red-500/10 border border-red-500/20 py-2 rounded-xl">
                          <div className="text-xl font-black text-red-400">
                            {latestScan.findings.filter(f => f.category === 'error' && f.severity === 'Critical').length}
                          </div>
                          <div className="text-[8px] text-slate-500 uppercase font-black">Critical</div>
                        </div>
                        <div className="bg-amber-500/10 border border-amber-500/20 py-2 rounded-xl">
                          <div className="text-xl font-black text-amber-400">{latestScan.errorCount}</div>
                          <div className="text-[8px] text-slate-500 uppercase font-black">Total Errors</div>
                        </div>
                        <div className="bg-emerald-500/10 border border-emerald-500/20 py-2 rounded-xl">
                          <div className="text-xl font-black text-emerald-400">{latestScan.passCount}</div>
                          <div className="text-[8px] text-slate-500 uppercase font-black">Passed</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Priority Checklist */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-cyan-400" />
                    <span>{dict.priorityList}</span>
                  </h3>

                  <div className="bg-slate-950/60 border border-slate-850 p-5 rounded-2xl space-y-4">
                    {latestScan.findings.filter(f => f.category === 'error' && f.severity === 'Critical').length === 0 ? (
                      <p className="text-xs text-emerald-400 font-bold">לא נמצאו שגיאות קריטיות מיידיות! מומלץ להמשיך לשיפור שגיאות ניגודיות וכלליות.</p>
                    ) : (
                      <div className="space-y-3">
                        {latestScan.findings.filter(f => f.category === 'error' && f.severity === 'Critical').slice(0, 5).map((f, idx) => (
                          <div key={f.id} className="flex items-start gap-3 p-3 bg-slate-900/40 border border-slate-850 rounded-xl">
                            <span className="bg-red-500 text-darkblue-950 px-2 py-0.5 rounded text-[8px] font-black uppercase shrink-0 mt-0.5">PRIORITY {idx + 1}</span>
                            <div className="space-y-0.5 text-start">
                              <div className="text-xs font-black text-slate-200">{f.code}</div>
                              <div className="text-[10px] text-slate-500 font-semibold leading-relaxed">השפעה: מונע ממשתמשים לקויי ראייה או עיוורים להשתמש באלמנט זה באתר. סיכון תביעה: גבוה.</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
export default Reports;
