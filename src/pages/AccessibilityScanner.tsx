import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  ShieldCheck, 
  Play, 
  AlertOctagon, 
  Terminal,
  Globe,
  Loader2,
  Settings,
  User,
  Code,
  Briefcase,
  Sliders
} from 'lucide-react';
import type { UserProfileType } from './ProfileSelection';

export const AccessibilityScanner: React.FC = () => {
  const { t, isRTL, language } = useLanguage();
  const { pauseAnimationsEnabled } = useAccessibility();
  const navigate = useNavigate();

  // 1. Multistep Scanner States
  const [profile, setProfile] = useState<UserProfileType>('developer');
  const [prefContrast, setPrefContrast] = useState(true);
  const [prefKeyboard, setPrefKeyboard] = useState(true);
  const [prefImages, setPrefImages] = useState(true);
  const [scanType, setScanType] = useState<'wcag' | 'is5568' | 'rapid'>('is5568');
  
  const [url, setUrl] = useState('');
  const [scanState, setScanState] = useState<'idle' | 'scanning'>('idle');
  const [scanStep, setScanStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Sync profile choice from localStorage on mount if present
  useEffect(() => {
    const savedProfile = localStorage.getItem('accessbridge_user_profile') as UserProfileType;
    if (savedProfile) {
      setProfile(savedProfile);
    }
  }, []);

  const handleLaunchScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError(language === 'he' ? 'אנא הזן כתובת אתר תקינה לביצוע הסריקה' : 'Please enter a valid website URL to trigger scan.');
      return;
    }

    setScanState('scanning');
    setError(null);

    // 2. Strict checklist loading progress states requested by user
    const steps = [
      language === 'he' ? 'מאתחל דפדפן Puppeteer מאובטח...' : 'Initializing Puppeteer Sandbox...',
      language === 'he' ? 'בודק תמונות ותכונות אלט (Checking images...)' : 'Checking images...',
      language === 'he' ? 'בודק כפתורים ושמות נגישים (Checking buttons...)' : 'Checking buttons...',
      language === 'he' ? 'בודק טפסים ותוויות שדות (Checking forms...)' : 'Checking forms...',
      language === 'he' ? 'בודק ניגודיות וצבעי תצוגה (Checking contrast...)' : 'Checking contrast...',
      language === 'he' ? 'בודק מבנה היררכי וכותרות (Checking headings...)' : 'Checking headings...',
      language === 'he' ? 'בודק ניווט מקלדת ותגי פוקוס (Checking keyboard navigation...)' : 'Checking keyboard navigation...',
      language === 'he' ? 'מכין דוח ביקורת מותאם אישית...' : 'Compiling customized executive report...'
    ];

    let currentStep = 0;
    setScanStep(steps[0]);

    // Animate scanning progress text
    const stepInterval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setScanStep(steps[currentStep]);
      }
    }, pauseAnimationsEnabled ? 100 : 1400);

    try {
      // Save chosen profile to local storage so other pages sync
      localStorage.setItem('accessbridge_user_profile', profile);

      const response = await fetch('http://localhost:3001/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: url.trim() })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server returned an error.');
      }

      // Complete simulation and redirect to customized results page
      setTimeout(() => {
        clearInterval(stepInterval);
        
        // Save scan history
        localStorage.setItem('accessbridge_last_scan', JSON.stringify(data));
        try {
          const historySaved = localStorage.getItem('accessbridge_scan_history');
          const historyList = historySaved ? JSON.parse(historySaved) : [];
          historyList.unshift(data);
          if (historyList.length > 10) historyList.pop();
          localStorage.setItem('accessbridge_scan_history', JSON.stringify(historyList));
        } catch (historyErr) {
          console.error("Failed to append to history:", historyErr);
        }

        setScanState('idle');
        navigate('/dashboard');
      }, pauseAnimationsEnabled ? 100 : 11000); // Allow sufficient time for scanning step announcements

    } catch (err: any) {
      clearInterval(stepInterval);
      console.error("Scan failed:", err);
      setError(err.message || 'Failed to connect to the AccessBridge live scan service. Please make sure the backend is running.');
      setScanState('idle');
    }
  };

  const dict = {
    title: language === 'he' ? 'סורק נגישות מקצועי' : language === 'ar' ? 'فاحص إمكانية الوصول' : 'Browser Testing Extension Scanner',
    desc: language === 'he' 
      ? 'ביצוע בדיקות נגישות אוטומטיות מלאות לקוראי מסך, מקלדת וניגודיות צבעים בהתאם לחוק הישראלי ותקן 5568.'
      : 'Launch comprehensive automated scans styled exactly like a browser testing compliance extension tool.',
    
    step1Title: language === 'he' ? '1. בחר את פרופיל הביקורת שלך' : '1. Choose Active Profile Persona',
    step2Title: language === 'he' ? '2. העדפות בדיקה' : '2. Scan Preference Filters',
    step3Title: language === 'he' ? '3. בחר סוג סריקה' : '3. Choose Scan Standard',
    step4Title: language === 'he' ? '4. הזן כתובת אתר והפעל' : '4. Audit Target URL Address',

    optWCAG: language === 'he' ? 'תקן בינלאומי WCAG 2.1 AA' : 'International WCAG 2.1 AA',
    optIS5568: language === 'he' ? 'תקן ישראלי ת"י 5568' : 'Israeli Standard 5568',
    optRapid: language === 'he' ? 'בדיקת אלמנטים מהירה' : 'Rapid Elements Check',

    placeholderUrl: 'e.g. google.com or https://example.com',
    btnLaunch: language === 'he' ? 'הפעל סריקה אוטומטית כעת' : 'Launch Accessibility Scan Now'
  };

  return (
    <div className="py-8 max-w-4xl mx-auto px-4 space-y-8" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-cyan-400" />
          <span>{dict.title}</span>
        </h1>
        <p className="text-slate-400 text-sm font-semibold mt-1">
          {dict.desc}
        </p>
      </div>

      {/* Error Alert Display */}
      {error && (
        <div className="p-4 rounded-2xl border border-rose-500/20 bg-rose-500/5 text-rose-400 flex items-start gap-3 max-w-3xl mx-auto animate-fadeIn">
          <AlertOctagon className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="text-sm font-bold leading-relaxed">{error}</div>
        </div>
      )}

      {/* Idle Configuration Panel */}
      {scanState === 'idle' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 backdrop-blur-md">
          
          {/* STEP 1: USER PROFILE SELECTOR */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
              <User className="h-4 w-4" />
              <span>{dict.step1Title}</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'end_user' as UserProfileType, label: language === 'he' ? 'משתמש קצה' : 'End User', icon: User },
                { id: 'developer' as UserProfileType, label: language === 'he' ? 'מפתח אתרים' : 'Developer', icon: Code },
                { id: 'owner' as UserProfileType, label: language === 'he' ? 'בעל האתר / מנהל' : 'Website Owner', icon: Briefcase }
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = profile === item.id;
                
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProfile(item.id)}
                    className={`py-3 px-4 rounded-xl border font-bold text-xs flex items-center gap-2 transition-all ${
                      isSelected 
                        ? 'bg-cyan-500 text-darkblue-950 border-cyan-500 shadow-md' 
                        : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: PREFERENCES CHECKBOX FILTERS */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
              <Sliders className="h-4 w-4" />
              <span>{dict.step2Title}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <button
                type="button"
                onClick={() => setPrefContrast(!prefContrast)}
                className={`py-3 px-4 rounded-xl border text-start text-xs font-bold transition-all ${
                  prefContrast ? 'bg-slate-950 text-emerald-450 border-emerald-500/20' : 'bg-slate-950/40 text-slate-500 border-slate-850'
                }`}
              >
                [ {prefContrast ? '✓' : ' '} ] {language === 'he' ? 'בדיקות ניגודיות צבעים' : 'Color Contrast Audits'}
              </button>

              <button
                type="button"
                onClick={() => setPrefKeyboard(!prefKeyboard)}
                className={`py-3 px-4 rounded-xl border text-start text-xs font-bold transition-all ${
                  prefKeyboard ? 'bg-slate-950 text-emerald-450 border-emerald-500/20' : 'bg-slate-950/40 text-slate-500 border-slate-850'
                }`}
              >
                [ {prefKeyboard ? '✓' : ' '} ] {language === 'he' ? 'ניווט מקלדת ופוקוס' : 'Keyboard Focal Audits'}
              </button>

              <button
                type="button"
                onClick={() => setPrefImages(!prefImages)}
                className={`py-3 px-4 rounded-xl border text-start text-xs font-bold transition-all ${
                  prefImages ? 'bg-slate-950 text-emerald-450 border-emerald-500/20' : 'bg-slate-950/40 text-slate-500 border-slate-850'
                }`}
              >
                [ {prefImages ? '✓' : ' '} ] {language === 'he' ? 'בדיקת אלט ותמונות' : 'Image Alt Attributes'}
              </button>

            </div>
          </div>

          {/* STEP 3: SCAN TYPE */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
              <Settings className="h-4 w-4" />
              <span>{dict.step3Title}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'wcag' as const, label: dict.optWCAG },
                { id: 'is5568' as const, label: dict.optIS5568 },
                { id: 'rapid' as const, label: dict.optRapid }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScanType(item.id)}
                  className={`py-3 px-4 rounded-xl border font-bold text-xs transition-all ${
                    scanType === item.id 
                      ? 'bg-cyan-500 text-darkblue-950 border-cyan-500 shadow-md' 
                      : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 4: URL AND START TRIGGER */}
          <div className="space-y-4 pt-2 border-t border-slate-850/50">
            <h3 className="text-sm font-black uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
              <Globe className="h-4 w-4" />
              <span>{dict.step4Title}</span>
            </h3>

            <form onSubmit={handleLaunchScan} className="space-y-4">
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={dict.placeholderUrl}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-cyan-500 transition-all font-semibold"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-black py-4 px-6 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <Play className="h-4.5 w-4.5 fill-current animate-pulse" />
                <span>{dict.btnLaunch}</span>
              </button>
            </form>
          </div>

        </div>
      )}

      {/* Loading Scanning State displaying required diagnostic progress checkers */}
      {scanState === 'scanning' && (
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 max-w-3xl mx-auto text-center space-y-8 backdrop-blur-md">
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-slate-850" />
            <div className="absolute inset-0 rounded-full border-4 border-t-cyan-500 animate-spin" />
            <Loader2 className="h-8 w-8 text-cyan-400 animate-pulse" />
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-slate-100">{t.scanningText || 'Auditing Compliance...'}</h3>
              <p className="text-xs font-bold text-cyan-400 tracking-wider uppercase animate-pulse">
                {language === 'he' ? 'מנתח כעת...' : 'Executing live Puppeteer crawler...'}
              </p>
            </div>
            
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 font-mono text-xs text-slate-350 flex items-center gap-2.5 max-w-md mx-auto">
              <Terminal className="h-4.5 w-4.5 shrink-0 text-cyan-500" />
              <span className="truncate text-start flex-1 font-semibold">{scanStep}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
export default AccessibilityScanner;
