import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import type { AccessibilityProfile } from '../context/AccessibilityContext';
import { 
  Accessibility, 
  Languages, 
  ChevronDown, 
  Home, 
  BarChart3, 
  ShieldCheck, 
  MessageSquare, 
  Menu,
  X,
  User,
  FileText,
  Scale
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { t, language, setLanguage, isRTL } = useLanguage();
  const { activeProfile, applyProfile } = useAccessibility();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const activePath = location.pathname;

  const navigationItems = [
    { path: '/', label: t.navHome, icon: Home },
    { path: '/profile', label: language === 'he' ? 'בחירת קהל' : 'Auditor Profile', icon: User },
    { path: '/scanner', label: t.navScanner, icon: ShieldCheck },
    { path: '/results', label: language === 'he' ? 'תוצאות' : 'Results', icon: ShieldCheck },
    { path: '/reports', label: language === 'he' ? 'דוחות' : 'Reports', icon: FileText },
    { path: '/critical-analysis', label: language === 'he' ? 'ניתוח ביקורתי' : 'Critical Analysis', icon: Scale },
    { path: '/dashboard', label: t.navDashboard, icon: BarChart3 },
    { path: '/assistant', label: t.navAI, icon: MessageSquare },
  ];

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
    setLangMenuOpen(false);
  };

  const handleProfileChange = (profile: AccessibilityProfile) => {
    applyProfile(profile);
    setProfileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 bg-darkblue-950/80 backdrop-blur-md border-b border-slate-800 z-[999] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-cyan-500/10 p-2.5 rounded-xl border border-cyan-500/30">
            <Accessibility className="h-6 w-6 text-cyan-400" />
          </div>
          <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-cyan-400 to-primary-400 bg-clip-text text-transparent">
            {t.brandName}
          </span>
          <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md hidden sm:inline-block">
            {language === 'he' ? 'פלטפורמת נגישות' : 'Real Platform'}
          </span>
        </Link>

        {/* Desktop Main Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePath === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive 
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                    : 'text-slate-400 hover:text-slate-100 border border-transparent'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Action Widgets */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Quick-Preset Profiles Trigger */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileMenuOpen(!profileMenuOpen);
                setLangMenuOpen(false);
              }}
              className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-slate-300 px-3.5 py-2 rounded-xl text-xs font-bold hover:border-slate-700 transition-all focus:outline-none"
              aria-haspopup="true"
              aria-expanded={profileMenuOpen}
            >
              <Accessibility className="h-4 w-4 text-cyan-400" />
              <span className="max-w-[120px] truncate">
                {activeProfile === 'default' ? t.profilesTitle : activeProfile}
              </span>
              <ChevronDown className="h-3 w-3 text-slate-500" />
            </button>

            {profileMenuOpen && (
              <div 
                className={`absolute mt-2 ${isRTL ? 'left-0' : 'right-0'} w-56 rounded-xl bg-darkblue-900 border border-slate-800 shadow-2xl p-1.5 space-y-0.5 z-[1000]`}
                role="menu"
              >
                {[
                  { id: 'default', label: t.profileDefault },
                  { id: 'vision', label: t.profileVision },
                  { id: 'cognitive', label: t.profileCognitive },
                  { id: 'motor', label: t.profileMotor },
                  { id: 'blind', label: t.profileBlind }
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleProfileChange(p.id as AccessibilityProfile)}
                    className={`w-full text-start px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                      activeProfile === p.id 
                        ? 'bg-cyan-500/10 text-cyan-400' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                    }`}
                    role="menuitem"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setLangMenuOpen(!langMenuOpen);
                setProfileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 text-slate-300 px-3.5 py-2 rounded-xl text-xs font-bold hover:border-slate-700 transition-all focus:outline-none"
              aria-haspopup="true"
              aria-expanded={langMenuOpen}
              aria-label="Switch language"
            >
              <Languages className="h-4 w-4 text-cyan-400" />
              <span>{language === 'he' ? 'עברית' : language === 'ar' ? 'العربية' : 'English'}</span>
              <ChevronDown className="h-3 w-3 text-slate-500" />
            </button>

            {langMenuOpen && (
              <div 
                className={`absolute mt-2 ${isRTL ? 'left-0' : 'right-0'} w-36 rounded-xl bg-darkblue-900 border border-slate-800 shadow-2xl p-1.5 space-y-0.5 z-[1000]`}
                role="menu"
              >
                {[
                  { id: 'he', label: 'עברית (Hebrew)' },
                  { id: 'en', label: 'English (US)' },
                  { id: 'ar', label: 'العربية (Arabic)' }
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => handleLangChange(l.id as Language)}
                    className={`w-full text-start px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                      language === l.id 
                        ? 'bg-cyan-500/10 text-cyan-400' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                    }`}
                    role="menuitem"
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Mobile Toggle Drawer Trigger */}
        <div className="flex items-center gap-2 xl:hidden">
          {/* Quick Lang Switcher for mobile directly */}
          <button
            onClick={() => setLanguage(language === 'he' ? 'en' : language === 'en' ? 'ar' : 'he')}
            className="p-2 rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-100"
            aria-label="Cycle language"
          >
            <Languages className="h-5 w-5" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-100 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden pb-6 border-t border-slate-800 pt-4 space-y-4 animate-fadeIn" dir={isRTL ? 'rtl' : 'ltr'}>
          <nav className="flex flex-col gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePath === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-start ${
                    isActive 
                      ? 'bg-cyan-500/10 text-cyan-400' 
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          
          <div className="grid grid-cols-2 gap-3 px-4 pt-2">
            {/* Quick Profile Mobile */}
            <button
              onClick={() => {
                applyProfile(activeProfile === 'default' ? 'vision' : 'default');
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 text-slate-300 py-2.5 rounded-xl text-xs font-bold"
            >
              <Accessibility className="h-4 w-4 text-cyan-400" />
              <span>{activeProfile === 'default' ? 'Presets' : 'Default'}</span>
            </button>

            {/* Quick Language Cycle Mobile */}
            <button
              onClick={() => {
                setLanguage(language === 'he' ? 'en' : language === 'en' ? 'ar' : 'he');
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 text-slate-300 py-2.5 rounded-xl text-xs font-bold"
            >
              <Languages className="h-4 w-4 text-cyan-400" />
              <span>{language === 'he' ? 'English' : language === 'en' ? 'العربية' : 'עברית'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
export default Navbar;
