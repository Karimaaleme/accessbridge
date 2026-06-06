import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import type { AccessibilityProfile, ContrastTheme } from '../context/AccessibilityContext';
import { 
  Settings, 
  Eye, 
  Check, 
  HelpCircle, 
  Activity, 
  MousePointer, 
  Volume2, 
  RefreshCcw,
  Sparkles,
  Sunset
} from 'lucide-react';

export const AccessibilityProfileSettings: React.FC = () => {
  const { t, isRTL, language } = useLanguage();
  const { 
    fontSizeLevel,
    contrastTheme,
    readingGuideEnabled,
    dyslexicFontEnabled,
    highlightLinksEnabled,
    highlightHeadingsEnabled,
    keyboardFocusEnabled,
    screenReaderEnabled,
    pauseAnimationsEnabled,
    activeProfile,
    setFontSizeLevel,
    setContrastTheme,
    setReadingGuideEnabled,
    setDyslexicFontEnabled,
    setHighlightLinksEnabled,
    setHighlightHeadingsEnabled,
    setKeyboardFocusEnabled,
    setScreenReaderEnabled,
    setPauseAnimationsEnabled,
    applyProfile,
    resetAll
  } = useAccessibility();

  // Dynamic Translations for custom settings page (academic quality requirement)
  const dict = {
    title: language === 'he' ? 'מרכז הגדרות פרופילי נגישות' : language === 'ar' ? 'مركز إعدادات ملفات تعريف إمكانية الوصول' : 'Accessibility Profile Settings Center',
    desc: language === 'he' ? 'התאם אישית את התצוגה, הניווט ומנגנון ההקראה של פלטפורמת AccessBridge כדי להתאים בצורה מושלמת לצרכים הייחודיים שלך.' : language === 'ar' ? 'قم بتخصيص العرض والتنقل وميكانيكية القراءة لمنصة AccessBridge لتناسب احتياجاتك الفريدة تمامًا.' : 'Customize the display, navigation, and auditory engines of AccessBridge to align perfectly with your individual operational preferences.',
    presetHeader: language === 'he' ? 'בחר פרופיל נגישות מוגדר מראש' : language === 'ar' ? 'اختر ملف تعريف إمكانية الوصول المجهز مسبقًا' : 'Choose a Pre-Configured Preset Profile',
    manualHeader: language === 'he' ? 'הגדרות נגישות מותאמות אישית' : language === 'ar' ? 'إعدادات إمكانية الوصول المخصصة' : 'Manual / Granular Customizations',
    activeTag: language === 'he' ? 'פעיל כעת' : language === 'ar' ? 'نشط الآن' : 'Active Now',
    btnApply: language === 'he' ? 'החל פרופיל' : language === 'ar' ? 'تطبيق الملف' : 'Apply Profile',
    resetBtn: language === 'he' ? 'אפס את כל ההגדרות לברירת מחדל' : language === 'ar' ? 'إعادة تعيين كافة الإعدادات الافتراضية' : 'Reset All Settings to Factory Default',
    alertMsg: language === 'he' ? 'שים לב: בחירת הגדרות ידניות תעביר אותך למצב פרופיל מותאם אישית.' : language === 'ar' ? 'انتباه: سيؤدي اختيار الإعدادات اليدوية إلى نقلك إلى وضع ملف التعريف المخصص.' : 'Note: Adjusting individual options will dynamically set your profile type to custom.',
  };

  const profiles: { id: AccessibilityProfile; name: string; desc: string; icon: any; color: string }[] = [
    {
      id: 'vision',
      name: t.profileVision,
      desc: language === 'he' ? 'מתאים ללקויי ראייה: מגדיל את הגופן, מדגיש קישורים וכותרות ומפעיל ניגודיות גבוהה.' : 'Tailored for low-vision visitors: increases typography, highlights anchors, and enables high-contrast light colors.',
      icon: Eye,
      color: 'from-amber-500/20 to-amber-600/5 border-amber-500/30 text-amber-400'
    },
    {
      id: 'cognitive',
      name: t.profileCognitive,
      desc: language === 'he' ? 'פרופיל קשב וריכוז (ADHD) ודיסלקציה: מפעיל סרגל קריאה מנחה, גופן מותאם ועוצר אנימציות.' : 'ADHD & dyslexia assistance: triggers readable Comic-based typography, guide ruler overlay, and pauses animations.',
      icon: Activity,
      color: 'from-cyan-500/20 to-cyan-600/5 border-cyan-500/30 text-cyan-400'
    },
    {
      id: 'motor',
      name: t.profileMotor,
      desc: language === 'he' ? 'מתאים למוגבלות מוטורית: מדגיש פוקוס מקלדת, מגדיל כפתורי לחיצה ומבליט קישורים.' : 'Keyboard travelers helper: magnifies active clickable target bounds and outlines focal elements.',
      icon: MousePointer,
      color: 'from-indigo-500/20 to-indigo-600/5 border-indigo-500/30 text-indigo-400'
    },
    {
      id: 'blind',
      name: t.profileBlind,
      desc: language === 'he' ? 'פרופיל עיוורון מלא: מפעיל סימולטור קורא מסך קולי ומעביר למצב ניגודיות כהה מוחלטת.' : 'Complete screen speech audit: triggers full speech synthesizer feedback on hover and high-contrast dark theme.',
      icon: Volume2,
      color: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/30 text-emerald-400'
    },
    {
      id: 'default',
      name: t.profileDefault,
      desc: language === 'he' ? 'פרופיל רגיל ללא התאמות: מאפס את כל כלי העזר למצב המקורי.' : 'Standard branding view: resets assistive elements to default application stylesheets.',
      icon: RefreshCcw,
      color: 'from-slate-800/20 to-slate-900/5 border-slate-700/30 text-slate-300'
    }
  ];

  return (
    <div className="space-y-10 py-8 max-w-5xl mx-auto px-4" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2 text-center md:text-start">
            <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              <Settings className="h-3.5 w-3.5" />
              <span>System Preferences</span>
            </span>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
              {dict.title}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl font-medium leading-relaxed">
              {dict.desc}
            </p>
          </div>
          
          <button
            onClick={resetAll}
            className="whitespace-nowrap bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-850 hover:border-slate-800 font-bold px-6 py-3.5 rounded-2xl transition-all flex items-center gap-2 text-sm"
          >
            <RefreshCcw className="h-4.5 w-4.5 text-cyan-400" />
            <span>{dict.resetBtn}</span>
          </button>
        </div>
      </div>

      {/* Preset Profiles Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-100 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cyan-400" />
          <span>{dict.presetHeader}</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((p) => {
            const Icon = p.icon;
            const isActive = activeProfile === p.id;
            
            return (
              <button
                key={p.id}
                onClick={() => applyProfile(p.id)}
                className={`bg-gradient-to-br ${p.color} border rounded-3xl p-6 text-start relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between h-full ${
                  isActive ? 'ring-2 ring-cyan-400/80 shadow-lg' : ''
                }`}
              >
                <div className="space-y-4 w-full">
                  <div className="flex items-center justify-between w-full">
                    <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80">
                      <Icon className="h-5 w-5" />
                    </div>
                    {isActive && (
                      <span className="bg-cyan-500 text-darkblue-950 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider flex items-center gap-1">
                        <Check className="h-3 w-3" />
                        <span>{dict.activeTag}</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                      {p.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/50 w-full text-xs font-bold flex justify-between items-center text-cyan-400 group-hover:underline">
                  <span>{dict.btnApply}</span>
                  <Check className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Manual Settings Grid */}
      <section className="space-y-4">
        <h2 className="text-lg font-black text-slate-100 flex items-center gap-2">
          <Sunset className="h-5 w-5 text-cyan-400" />
          <span>{dict.manualHeader}</span>
        </h2>

        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md space-y-8">
          
          <p className="text-xs text-amber-400 bg-amber-500/5 border border-amber-500/20 p-3.5 rounded-xl font-bold flex items-center gap-2">
            <HelpCircle className="h-4.5 w-4.5 shrink-0" />
            <span>{dict.alertMsg}</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Column 1: Typography & Contrast */}
            <div className="space-y-6">
              <h3 className="text-sm font-black uppercase text-cyan-400 tracking-wider pb-2 border-b border-slate-850">
                {t.adjustText} &amp; {t.themeTitle}
              </h3>

              {/* Font Size Level Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  {language === 'he' ? 'גודל הגופן המותאם' : 'System Typography Scaling'}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <button
                      key={level}
                      onClick={() => setFontSizeLevel(level)}
                      className={`py-2 text-xs font-black rounded-xl transition-all border ${
                        fontSizeLevel === level 
                          ? 'bg-cyan-500 text-darkblue-950 border-cyan-500' 
                          : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      +{level * 15}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Contrast Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  {language === 'he' ? 'ערכת צבעים וניגודיות' : 'Visual Contrast Palette'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'default', label: 'Default' },
                    { id: 'dark', label: t.themeDark },
                    { id: 'light', label: t.themeLight },
                    { id: 'high-contrast-dark', label: 'Contrast (Dark)' },
                    { id: 'high-contrast-light', label: 'Contrast (Light)' },
                    { id: 'monochrome', label: t.themeMono },
                  ].map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setContrastTheme(theme.id as ContrastTheme)}
                      className={`py-2.5 px-3 text-xs font-extrabold rounded-xl transition-all border text-center truncate ${
                        contrastTheme === theme.id 
                          ? 'bg-cyan-500 text-darkblue-950 border-cyan-500' 
                          : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Assistive Aids & Toggles */}
            <div className="space-y-6">
              <h3 className="text-sm font-black uppercase text-cyan-400 tracking-wider pb-2 border-b border-slate-850">
                {t.assistTitle}
              </h3>

              <div className="space-y-4">
                
                {/* Skip link helper */}
                {[
                  { 
                    label: t.toggleSpeech, 
                    desc: t.toggleSpeechDesc, 
                    checked: screenReaderEnabled, 
                    onChange: setScreenReaderEnabled 
                  },
                  { 
                    label: t.toggleGuide, 
                    desc: t.toggleGuideDesc, 
                    checked: readingGuideEnabled, 
                    onChange: setReadingGuideEnabled 
                  },
                  { 
                    label: t.toggleLinks, 
                    desc: language === 'he' ? 'מוסיף מסגרות צבעוניות ורקע צהוב לכל הקישורים' : 'Outlines links in neon focus filters', 
                    checked: highlightLinksEnabled, 
                    onChange: setHighlightLinksEnabled 
                  },
                  { 
                    label: t.toggleHeadings, 
                    desc: language === 'he' ? 'מוסיף הדגשות כחולות לכותרות H1-H6' : 'Outlines headers in neon boundaries', 
                    checked: highlightHeadingsEnabled, 
                    onChange: setHighlightHeadingsEnabled 
                  },
                  { 
                    label: t.toggleKeyboard, 
                    desc: t.toggleKeyboard, 
                    checked: keyboardFocusEnabled, 
                    onChange: setKeyboardFocusEnabled 
                  },
                  { 
                    label: language === 'he' ? 'גופן דיסלקציה קריא' : 'Dyslexia Readable Typography', 
                    desc: language === 'he' ? 'משנה את גופני האתר לפונט Comic Sans קריא ומרווח' : 'Transforms letter patterns to Comic style', 
                    checked: dyslexicFontEnabled, 
                    onChange: setDyslexicFontEnabled 
                  },
                  { 
                    label: t.toggleAnimations, 
                    desc: language === 'he' ? 'עוצר הבהובים ותנועות מסיחות דעת' : 'Suspends distracting visual animations', 
                    checked: pauseAnimationsEnabled, 
                    onChange: setPauseAnimationsEnabled 
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start justify-between gap-4 p-3 bg-slate-950/40 border border-slate-850/60 rounded-xl hover:border-slate-800 transition-all">
                    <div className="space-y-0.5">
                      <div className="text-xs font-extrabold text-slate-200">{item.label}</div>
                      <div className="text-[10px] text-slate-500 font-semibold leading-relaxed">{item.desc}</div>
                    </div>
                    <button
                      onClick={() => item.onChange(!item.checked)}
                      className={`w-10 h-5.5 rounded-full p-0.5 shrink-0 transition-all ${
                        item.checked ? 'bg-cyan-500' : 'bg-slate-800'
                      }`}
                    >
                      <div className={`w-4.5 h-4.5 rounded-full bg-slate-950 transition-all ${
                        item.checked 
                          ? isRTL ? '-translate-x-4.5' : 'translate-x-4.5' 
                          : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                ))}

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
export default AccessibilityProfileSettings;
