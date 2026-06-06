import React, { useState, useEffect, useRef } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  Accessibility, 
  X, 
  RotateCcw, 
  Check, 
  Type, 
  Eye, 
  HelpCircle, 
  Volume2, 
  Keyboard, 
  Sun,
  Moon,
  Sparkles,
  Smartphone,
  EyeOff
} from 'lucide-react';

export const AccessibilityToolbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, isRTL } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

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

  // Keyboard shortcut Alt + A to toggle open/close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'a' || e.key === 'ש' || e.key === 'A')) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Trap focus inside modal when open for compliance
  useEffect(() => {
    if (!isOpen) return;
    
    const focusableElements = panelRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusableElements || focusableElements.length === 0) return;

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    // Set initial focus
    firstElement.focus();

    window.addEventListener('keydown', handleTabTrap);
    return () => window.removeEventListener('keydown', handleTabTrap);
  }, [isOpen]);

  const togglePanel = () => {
    setIsOpen(!isOpen);
  };

  const handleSave = () => {
    setIsOpen(false);
    // Announcement for screen readers
    const alertMsg = t.savePrefs;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setTimeout(() => {
        if (window.speechSynthesis) {
          window.speechSynthesis.resume();
          window.speechSynthesis.speak(new SpeechSynthesisUtterance(alertMsg));
        }
      }, 60);
    }
  };

  return (
    <>
      {/* Floating Accessibility Trigger Button */}
      <button
        ref={toggleBtnRef}
        onClick={togglePanel}
        className={`fixed bottom-6 ${isRTL ? 'left-6' : 'right-6'} bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 p-4 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all hover:scale-110 z-[99999] group`}
        aria-label={t.toolbarTitle}
        aria-expanded={isOpen}
        title={`${t.toolbarTitle} (Alt + A)`}
      >
        <Accessibility className="h-7 w-7 animate-pulse group-hover:rotate-12" />
        <span className="sr-only">{t.toolbarTitle}</span>
      </button>

      {/* Backdrop Panel Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999997]" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Main Accessibility Panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 bottom-0 ${isOpen ? 'translate-x-0' : isRTL ? '-translate-x-full' : 'translate-x-full'} ${isRTL ? 'left-0 border-r' : 'right-0 border-l'} w-full sm:w-[420px] bg-darkblue-900/95 text-slate-100 border-cyan-500/20 shadow-2xl flex flex-col z-[999998] transition-transform duration-300 ease-in-out backdrop-blur-md`}
        role="dialog"
        aria-labelledby="accessibility-title"
        aria-modal="true"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        {/* Panel Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-darkblue-950/50">
          <div className="flex items-center gap-2">
            <Accessibility className="h-6 w-6 text-cyan-400" />
            <h2 id="accessibility-title" className="text-xl font-bold text-slate-100">
              {t.toolbarTitle}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={resetAll}
              className="text-slate-400 hover:text-cyan-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title={t.resetAll}
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">{t.resetText}</span>
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Close panel"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Panel Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* Quick-Select Accessibility Profiles */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              {t.profilesTitle}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'default', label: t.profileDefault, icon: RotateCcw, desc: 'Normal viewing settings' },
                { id: 'vision', label: t.profileVision, icon: Eye, desc: 'High contrast & large fonts' },
                { id: 'cognitive', label: t.profileCognitive, icon: HelpCircle, desc: 'Ruler, dyslexia font & stop motion' },
                { id: 'motor', label: t.profileMotor, icon: Keyboard, desc: 'Enhanced tabs visualizer' },
                { id: 'blind', label: t.profileBlind, icon: Volume2, desc: 'Speech generator activated' }
              ].map((p) => {
                const Icon = p.icon;
                const isSelected = activeProfile === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => applyProfile(p.id as any)}
                    className={`w-full text-start p-3 rounded-xl border flex items-start gap-3 transition-all ${
                      isSelected 
                        ? 'border-cyan-500 bg-cyan-950/20 text-cyan-200' 
                        : 'border-slate-800 hover:border-slate-700 bg-slate-950/30'
                    }`}
                    aria-pressed={isSelected}
                  >
                    <div className={`p-1.5 rounded-lg mt-0.5 ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-400'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm flex items-center justify-between">
                        {p.label}
                        {isSelected && <Check className="h-4 w-4 text-cyan-400" />}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{p.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Text Resizer */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Type className="h-4 w-4" />
              {t.adjustText}
            </h3>
            <div className="flex items-center justify-between gap-3 bg-slate-950/30 p-2.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setFontSizeLevel(Math.max(0, fontSizeLevel - 1))}
                disabled={fontSizeLevel === 0}
                className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 py-2 px-3 rounded-lg font-bold transition-colors disabled:cursor-not-allowed text-sm"
              >
                A-
              </button>
              <div className="text-sm font-bold text-slate-300 px-2 min-w-[70px] text-center">
                {['100%', '115%', '130%', '145%', '160%'][fontSizeLevel]}
              </div>
              <button
                onClick={() => setFontSizeLevel(Math.min(4, fontSizeLevel + 1))}
                disabled={fontSizeLevel === 4}
                className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-100 py-2 px-3 rounded-lg font-bold transition-colors disabled:cursor-not-allowed text-sm"
              >
                A+
              </button>
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Contrast & Visual Themes */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Eye className="h-4 w-4" />
              {t.themeTitle}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'default', label: 'Default Theme', icon: Sparkles },
                { id: 'dark', label: t.themeDark, icon: Moon },
                { id: 'light', label: t.themeLight, icon: Sun },
                { id: 'high-contrast-dark', label: t.themeHighDark, icon: EyeOff },
                { id: 'high-contrast-light', label: t.themeHighLight, icon: Eye },
                { id: 'monochrome', label: t.themeMono, icon: Smartphone }
              ].map((theme) => {
                const Icon = theme.icon;
                const isSelected = contrastTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => setContrastTheme(theme.id as any)}
                    className={`p-2.5 rounded-lg border text-xs font-bold flex items-center gap-2 transition-all ${
                      isSelected 
                        ? 'border-cyan-500 bg-cyan-950/20 text-cyan-300' 
                        : 'border-slate-800 hover:border-slate-700 bg-slate-950/30'
                    }`}
                    aria-pressed={isSelected}
                  >
                    <Icon className="h-4 w-4 text-cyan-400" />
                    <span>{theme.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Assistive Aids Toggles */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="h-4 w-4" />
              {t.assistTitle}
            </h3>
            <div className="space-y-3.5">
              
              {/* Screen Reader */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {t.toggleSpeech}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{t.toggleSpeechDesc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={screenReaderEnabled}
                  onChange={(e) => setScreenReaderEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

              {/* Reading Guide */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {t.toggleGuide}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{t.toggleGuideDesc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={readingGuideEnabled}
                  onChange={(e) => setReadingGuideEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

              {/* Dyslexic Font */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    Dyslexia Friendly Font
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Applies easy-to-read open spaced typographic layout</div>
                </div>
                <input
                  type="checkbox"
                  checked={dyslexicFontEnabled}
                  onChange={(e) => setDyslexicFontEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

              {/* Highlight Links */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {t.toggleLinks}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Surrounds clickable hyper-references with yellow backdrop</div>
                </div>
                <input
                  type="checkbox"
                  checked={highlightLinksEnabled}
                  onChange={(e) => setHighlightLinksEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

              {/* Highlight Headings */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {t.toggleHeadings}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Highlights structure-level headings in solid neon cyan</div>
                </div>
                <input
                  type="checkbox"
                  checked={highlightHeadingsEnabled}
                  onChange={(e) => setHighlightHeadingsEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

              {/* Keyboard visual guide */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {t.toggleKeyboard}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Enlarges and rings current element under focused states</div>
                </div>
                <input
                  type="checkbox"
                  checked={keyboardFocusEnabled}
                  onChange={(e) => setKeyboardFocusEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

              {/* Stop Animations */}
              <label className="flex items-start justify-between gap-4 cursor-pointer group">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {t.toggleAnimations}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Stops flashing widgets and dynamic page movements</div>
                </div>
                <input
                  type="checkbox"
                  checked={pauseAnimationsEnabled}
                  onChange={(e) => setPauseAnimationsEnabled(e.target.checked)}
                  className="w-5 h-5 accent-cyan-500 rounded border-slate-700 bg-slate-850 mt-1 cursor-pointer focus:ring-cyan-500"
                />
              </label>

            </div>
          </div>

        </div>

        {/* Panel Footer */}
        <div className="p-4 border-t border-slate-800 bg-darkblue-950 flex items-center justify-between gap-3">
          <button
            onClick={resetAll}
            className="flex-1 border border-slate-800 hover:border-slate-700 text-slate-300 py-3 px-4 rounded-xl text-sm font-bold transition-all"
          >
            {t.resetAll}
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 py-3 px-4 rounded-xl text-sm font-bold shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all"
          >
            {t.savePrefs}
          </button>
        </div>
      </div>
    </>
  );
};
export default AccessibilityToolbar;
