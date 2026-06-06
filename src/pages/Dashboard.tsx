import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  BarChart3, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle, 
  Layers, 
  FileCheck,
  TrendingUp,
  RotateCw,
  Globe,
  Play,
  Terminal,
  Grid,
  Info,
  Users
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Finding {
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
  findings: Finding[];
}

export const Dashboard: React.FC = () => {
  const { t, isRTL, language } = useLanguage();
  const { contrastTheme } = useAccessibility();
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [scanHistory, setScanHistory] = useState<ScanData[]>([]);

  // Load scanned history from storage
  useEffect(() => {
    try {
      const cached = localStorage.getItem('accessbridge_scan_history');
      if (cached) {
        setScanHistory(JSON.parse(cached));
      }
    } catch (err) {
      console.error("Failed to load cached scan history in dashboard:", err);
    }
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    try {
      const cached = localStorage.getItem('accessbridge_scan_history');
      if (cached) {
        setScanHistory(JSON.parse(cached));
      }
    } catch (err) {
      console.error(err);
    }
    setTimeout(() => setRefreshing(false), 800);
  };

  const isDarkTheme = contrastTheme === 'high-contrast-dark' || contrastTheme === 'dark' || contrastTheme === 'default';

  // Styles for charts
  const textColor = isDarkTheme ? '#cbd5e1' : '#1e293b';
  const gridColor = isDarkTheme ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';

  const latestScan = scanHistory.length > 0 ? scanHistory[0] : null;

  // Helper to enrich violations with required academic categories & compliance descriptors
  const getEnrichedDetails = (f: Finding) => {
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

  // Cumulative calculations for stats cards
  const totalScans = scanHistory.length > 0 ? scanHistory.length : 3842;
  
  const activeScore = latestScan ? latestScan.score : 98.7;
  const averageScore = scanHistory.length > 0 
    ? Math.round(scanHistory.reduce((acc, curr) => acc + curr.score, 0) / scanHistory.length) 
    : 95;

  const criticalCount = latestScan 
    ? latestScan.findings.filter(f => f.category === 'error' && f.severity === 'Critical').length 
    : 43;

  const resolvedCount = scanHistory.length > 0
    ? scanHistory.reduce((acc, curr) => acc + curr.passCount, 0)
    : 1492;

  // Chart 1: Historical Compliance Trend (Line Chart)
  // Dynamic line data reflecting active live score or historical trend
  let lineLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  let lineDataPoints = [78, 82, 85, 91, 95, 98.7];

  if (scanHistory.length > 0) {
    const reversed = [...scanHistory].reverse();
    lineLabels = reversed.map((h) => {
      try {
        const host = new URL(h.url).hostname;
        return host.length > 12 ? host.substring(0, 12) + '..' : host;
      } catch {
        return h.url.substring(0, 10);
      }
    });
    lineDataPoints = reversed.map(h => h.score);

    // Pad if less than 3 scans for aesthetic excellence
    if (lineDataPoints.length === 1) {
      lineLabels = ['Baseline', ...lineLabels];
      lineDataPoints = [75, ...lineDataPoints];
    }
  }

  const lineData = {
    labels: lineLabels,
    datasets: [
      {
        label: 'Accessibility Score %',
        data: lineDataPoints,
        borderColor: '#06b6d4',
        backgroundColor: 'rgba(6, 182, 212, 0.15)',
        tension: 0.4,
        fill: true,
        borderWidth: 3,
        pointBackgroundColor: '#06b6d4',
        pointBorderColor: isDarkTheme ? '#020617' : '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        padding: 12,
        backgroundColor: '#0f172a',
        titleFont: { size: 13, weight: 'bold' as const },
        bodyFont: { size: 12 },
        borderColor: 'rgba(6, 182, 212, 0.3)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Outfit' } },
        min: 40,
        max: 100,
      },
      x: {
        grid: { display: false },
        ticks: { color: textColor, font: { family: 'Outfit' } },
      },
    },
  };

  // Chart 2: POUR Category mapping based on latest findings
  let pCount = 42;
  let oCount = 28;
  let uCount = 18;
  let rCount = 12;

  if (latestScan) {
    pCount = 0;
    oCount = 0;
    uCount = 0;
    rCount = 0;

    latestScan.findings.forEach(f => {
      const code = f.code.toUpperCase();
      if (code.includes('CONTRAST') || code.includes('ALT') || code.includes('COLOR') || code.includes('IMAGE') || code.includes('MEDIA')) {
        pCount++;
      } else if (code.includes('TABINDEX') || code.includes('FOCUS') || code.includes('KEYBOARD') || code.includes('SKIP') || code.includes('BYPASS') || code.includes('LINK')) {
        oCount++;
      } else if (code.includes('LABEL') || code.includes('FORM') || code.includes('INPUT') || code.includes('LANG') || code.includes('TEXT') || code.includes('SELECT')) {
        uCount++;
      } else {
        rCount++;
      }
    });

    if (pCount + oCount + uCount + rCount === 0) {
      pCount = 5;
      oCount = 5;
      uCount = 5;
      rCount = 5;
    }
  }

  const doughnutData = {
    labels: [
      t.pourP || 'Perceivable', 
      t.pourO || 'Operable', 
      t.pourU || 'Understandable', 
      t.pourR || 'Robust'
    ],
    datasets: [
      {
        data: [pCount, oCount, uCount, rCount],
        backgroundColor: [
          'rgba(6, 182, 212, 0.85)',  // Cyan
          'rgba(14, 165, 233, 0.85)',  // Primary Blue
          'rgba(79, 70, 229, 0.85)',   // Indigo
          'rgba(244, 63, 94, 0.85)',   // Rose
        ],
        borderWidth: 2,
        borderColor: isDarkTheme ? '#0f172a' : '#ffffff',
        hoverOffset: 6,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: textColor,
          font: { family: 'Outfit', size: 11, weight: 'bold' as const },
          padding: 15,
        },
      },
    },
  };

  // Chart 3: Issues found vs Resolved (Bar Chart)
  let barLabels = ['Contrast', 'Alt Text', 'Focus Trap', 'Aria Tags', 'Nav Labels', 'Tab Index'];
  let barResolved = [120, 85, 45, 95, 70, 30];
  let barOpen = [15, 8, 2, 12, 5, 1];

  if (scanHistory.length > 0) {
    const reversed = [...scanHistory].reverse();
    barLabels = reversed.map(h => {
      try {
        const host = new URL(h.url).hostname;
        return host.length > 10 ? host.substring(0, 10) + '..' : host;
      } catch {
        return h.url.substring(0, 8);
      }
    });
    barResolved = reversed.map(h => h.passCount);
    barOpen = reversed.map(h => h.errorCount);
  }

  const barData = {
    labels: barLabels,
    datasets: [
      {
        label: t.passLabel || 'Passed Checks',
        data: barResolved,
        backgroundColor: 'rgba(6, 182, 212, 0.75)',
        borderRadius: 6,
      },
      {
        label: t.errLabel || 'Critical Errors',
        data: barOpen,
        backgroundColor: 'rgba(244, 63, 94, 0.75)',
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: textColor,
          font: { family: 'Outfit', size: 11, weight: 'bold' as const },
        },
      },
    },
    scales: {
      y: {
        stacked: true,
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Outfit' } },
      },
      x: {
        stacked: true,
        grid: { display: false },
        ticks: { color: textColor, font: { family: 'Outfit' } },
      },
    },
  };

  return (
    <div className="space-y-8 py-8" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-cyan-400" />
            <span>{t.navDashboard}</span>
          </h1>
          <p className="text-slate-400 text-sm font-semibold mt-1">
            {language === 'he'
              ? 'ניטור חזותי בזמן אמת של רמת הנגישות ופרמטרי תאימות לתקן 5568 בכל אתרי האינטרנט הפעילים.'
              : 'Real-time visual monitoring of WCAG 2.1 compliance parameters across active digital assets.'}
          </p>
        </div>
        <button
          onClick={handleRefresh}
          className={`self-start sm:self-auto bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-2 ${refreshing ? 'opacity-70' : ''}`}
        >
          <RotateCw className={`h-4 w-4 text-cyan-400 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? (language === 'he' ? 'מרענן...' : 'Refreshing...') : (language === 'he' ? 'רענן יומנים' : 'Refresh Logs')}</span>
        </button>
      </div>

      {/* Scanned website info card at top if available */}
      {latestScan && (
        <div className="bg-slate-900/40 border border-cyan-500/20 rounded-3xl p-5 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-cyan-500/10 p-3 rounded-2xl border border-cyan-500/25 text-cyan-400">
              <Globe className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-cyan-400 tracking-wider">
                {language === 'he' ? 'אתר פעיל נסרק לאחרונה' : 'Last Live Scanned Web Target'}
              </span>
              <h4 className="text-lg font-black text-slate-100 mt-0.5">{latestScan.url}</h4>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                {language === 'he' ? 'נסרק ב-' : 'Scan completed at '} {new Date(latestScan.timestamp).toLocaleString()}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/scanner')}
            className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 font-bold px-5 py-2.5 rounded-xl transition-all text-xs"
          >
            {language === 'he' ? 'צפה בדוח הסריקה המלא' : 'View Full Report'}
          </button>
        </div>
      )}

      {/* Fallback layout for unused scanner to prompt users */}
      {!latestScan && (
        <div className="bg-gradient-to-r from-darkblue-900 to-indigo-950/40 border-2 border-dashed border-slate-800 rounded-3xl p-8 text-center space-y-4 max-w-4xl mx-auto">
          <Globe className="h-10 w-10 text-cyan-400 mx-auto animate-bounce" />
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-200">
              {language === 'he' ? 'אין נתוני סריקה חיה זמינים' : 'No Live Audit Scan Performed Yet'}
            </h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto font-medium">
              {language === 'he' 
                ? 'המערכת מציגה נתוני דמו כברירת מחדל. לחץ על כפתור הסריקה כדי לבצע בדיקה אמיתית לכל אתר ברשת!'
                : 'The dashboard currently renders default baseline reports. Run a live accessibility audit to capture real website data!'}
            </p>
          </div>
          <button
            onClick={() => navigate('/scanner')}
            className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-bold px-6 py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] inline-flex items-center gap-2 text-xs"
          >
            <Play className="h-4 w-4" />
            <span>{language === 'he' ? 'פתח בדיקת נגישות חיה' : 'Open Live Accessibility Scanner'}</span>
          </button>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Total Scans Executed', value: `${totalScans}`, icon: FileCheck, trend: '+12% this week', trendColor: 'text-emerald-400' },
          { label: 'Average Compliance Score', value: `${averageScore}%`, icon: ShieldCheck, trend: latestScan ? `Latest: ${activeScore}/100` : 'Grade: Excellent (AA)', trendColor: 'text-cyan-400' },
          { label: 'Critical Open Vulnerabilities', value: `${criticalCount}`, icon: AlertTriangle, trend: latestScan ? `${latestScan.warningCount} manual warnings` : '-18% from last month', trendColor: 'text-amber-400' },
          { label: 'Resolved Violations', value: `${resolvedCount}`, icon: CheckCircle, trend: '100% automated remediations', trendColor: 'text-indigo-400' },
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex items-center justify-between gap-4 group hover:border-slate-700/80 transition-colors">
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest truncate">{card.label}</div>
                <div className="text-2xl font-black text-slate-100 tracking-tight">{card.value}</div>
                <div className={`text-[11px] font-bold ${card.trendColor}`}>{card.trend}</div>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-cyan-400">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Compliance Trend Line Chart */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm sm:text-base">
              <TrendingUp className="h-4.5 w-4.5 text-cyan-400" />
              <span>Historical Accessibility Compliance Index</span>
            </h3>
            <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide">
              Level AA Target
            </span>
          </div>
          <div className="h-72 w-full relative">
            <Line data={lineData} options={lineOptions} />
          </div>
        </div>

        {/* Violations by Category Doughnut Chart */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between">
          <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm sm:text-base">
            <Layers className="h-4.5 w-4.5 text-cyan-400" />
            <span>Violations Breakdown by POUR Principle</span>
          </h3>
          <div className="h-64 w-full relative">
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>

      </div>

      {/* Bar Chart Section */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 space-y-6">
        <h3 className="font-bold text-slate-100 flex items-center gap-2 text-sm sm:text-base">
          <FileCheck className="h-4.5 w-4.5 text-cyan-400" />
          <span>Detailed Violations Remediation Standings (Passed vs Errors)</span>
        </h3>
        <div className="h-72 w-full relative">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      {/* Detailed findings list if a live scan is present */}
      {latestScan && (
        <section className="space-y-4 pt-4">
          <h2 className="text-xl font-black text-slate-100 flex items-center gap-2">
            <Grid className="h-5.5 w-5.5 text-cyan-400" />
            <span>{language === 'he' ? 'ממצאי ביקורת מפורטים' : 'Detailed Compliance Gaps'}</span>
          </h2>

          <div className="space-y-6">
            {latestScan.findings.filter(f => f.category !== 'pass').map((f) => {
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
                        <span>{language === 'he' ? 'מי מושפע מזה?' : 'Who is affected?'}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed font-bold">{details.affected}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-slate-500 font-black uppercase tracking-wider text-[10px]">
                        <Info className="h-4 w-4 text-amber-400" />
                        <span>{language === 'he' ? 'מדוע זה חשוב?' : 'Why it matters?'}</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{details.why}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-slate-500 font-black uppercase tracking-wider text-[10px]">
                        <ShieldCheck className="h-4 w-4 text-emerald-400" />
                        <span>{language === 'he' ? 'כיצד לתקן?' : 'How to fix it?'}</span>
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
                        <span>{language === 'he' ? 'תצוגת קוד הבעיה (HTML)' : 'Offending HTML Element Source'}</span>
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
      )}

    </div>
  );
};
export default Dashboard;
