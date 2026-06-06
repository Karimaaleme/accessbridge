import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  User, 
  Code, 
  Briefcase, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Sparkles
} from 'lucide-react';

export type UserProfileType = 'end_user' | 'developer' | 'owner';

export const ProfileSelection: React.FC = () => {
  const { isRTL, language } = useLanguage();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<UserProfileType>('developer');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('accessbridge_user_profile') as UserProfileType;
    if (saved) {
      setSelected(saved);
    }
  }, []);

  const handleSelect = (profile: UserProfileType) => {
    setSelected(profile);
    localStorage.setItem('accessbridge_user_profile', profile);
  };

  const handleSaveAndContinue = () => {
    localStorage.setItem('accessbridge_user_profile', selected);
    // Redirect to the scanner page to launch the audit!
    navigate('/scanner');
  };

  // Profile-specific details dictionary
  const dict = {
    title: language === 'he' ? 'בחר פרופיל התאמת דוח' : language === 'ar' ? 'اختر ملف تعريف التقرير' : 'Select Report Personalization Profile',
    subtitle: language === 'he' 
      ? 'התאם אישית את מבנה הסריקה, הסברי השגיאות והמלצות התיקון לפי התפקיד המקצועי שלך.' 
      : 'Personalize the scan layouts, accessibility descriptions, and repair reports based on your operational domain.',
    btnSave: language === 'he' ? 'שמור והמשך לסורק הנגישות' : language === 'ar' ? 'حفظ ومتابعة לפס الماسح' : 'Save & Continue to Scanner',
    
    endUserTitle: language === 'he' ? 'משתמש קצה' : 'End User',
    endUserDesc: language === 'he' 
      ? 'הסברים פשוטים ואינטואיטיביים, ציון נגישות כללי והמלצות מעשיות לשיפור הגלישה האישית.' 
      : 'Simplistic high-level summaries, general accessibility rating scores, and basic usage helpers.',
    
    devTitle: language === 'he' ? 'מפתח אתרים' : 'Web Developer',
    devDesc: language === 'he' 
      ? 'דוח טכני מקיף הכולל מיקום בקוד (DOM), הצעות לתיקוני קוד (HTML/CSS), סוגי שגיאות ותגי תקן WCAG.' 
      : 'Granular technical logs containing selectors, DOM code previews, compliance HTML patches, and WCAG rules.',
      
    ownerTitle: language === 'he' ? 'בעל האתר / מנהל' : 'Website Owner',
    ownerDesc: language === 'he' 
      ? 'תקציר מנהלים, חלוקת שגיאות לפי קטגוריות, תעדוף משימות תיקון וניתוח סיכונים משפטיים ועסקיים.' 
      : 'Executive dashboard summaries, categorical error breakdowns, liability risk matrices, and prioritized remediation lists.'
  };

  const profiles = [
    {
      id: 'end_user' as UserProfileType,
      title: dict.endUserTitle,
      desc: dict.endUserDesc,
      icon: User,
      color: 'from-cyan-500/10 to-cyan-500/5 border-cyan-500/30 text-cyan-400'
    },
    {
      id: 'developer' as UserProfileType,
      title: dict.devTitle,
      desc: dict.devDesc,
      icon: Code,
      color: 'from-amber-500/10 to-amber-500/5 border-amber-500/30 text-amber-400'
    },
    {
      id: 'owner' as UserProfileType,
      title: dict.ownerTitle,
      desc: dict.ownerDesc,
      icon: Briefcase,
      color: 'from-indigo-500/10 to-indigo-500/5 border-indigo-500/30 text-indigo-400'
    }
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 space-y-8" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Academic Persona Matcher</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          {dict.title}
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">
          {dict.subtitle}
        </p>
      </div>

      {/* Cards list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {profiles.map((p) => {
          const Icon = p.icon;
          const isSelected = selected === p.id;

          return (
            <button
              key={p.id}
              onClick={() => handleSelect(p.id)}
              className={`bg-slate-900/40 border rounded-3xl p-6 text-start flex flex-col justify-between group transition-all duration-300 relative overflow-hidden min-h-[220px] ${
                isSelected 
                  ? 'border-cyan-500 ring-2 ring-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] bg-slate-900/80 scale-[1.02]' 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-4">
                <div className={`p-3 rounded-2xl border w-fit ${
                  isSelected ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400' : 'bg-slate-950/60 border-slate-850 text-slate-400'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="absolute top-4 right-4 bg-cyan-500 text-darkblue-950 p-1 rounded-full">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer trigger */}
      <div className="flex justify-center pt-6">
        <button
          onClick={handleSaveAndContinue}
          className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-black px-8 py-4 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all flex items-center gap-3 text-sm hover:-translate-y-0.5"
        >
          <span>{dict.btnSave}</span>
          {isRTL ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
        </button>
      </div>

    </div>
  );
};
export default ProfileSelection;
