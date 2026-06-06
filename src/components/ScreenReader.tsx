import React, { useEffect, useState, useRef } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLanguage } from '../context/LanguageContext';
import { Volume2 } from 'lucide-react';

export const ScreenReader: React.FC = () => {
  const { screenReaderEnabled } = useAccessibility();
  const { language } = useLanguage();
  const [spokenText, setSpokenText] = useState<string>('');
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const lastSpokenRef = useRef<string>('');

  // 1. Asynchronously pre-warm the voice list on mount to handle browser loading delays
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      const handleVoices = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.addEventListener('voiceschanged', handleVoices);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoices);
      };
    }
  }, []);

  // 2. Main Screen Reader Speech loop
  useEffect(() => {
    if (!screenReaderEnabled) {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      setSpokenText('');
      return;
    }

    const speak = (text: string) => {
      if (!window.speechSynthesis || !text.trim()) return;
      if (text === lastSpokenRef.current) return; // Prevent loop repeat triggers

      window.speechSynthesis.cancel(); // Cancel any ongoing speech instantly
      lastSpokenRef.current = text;
      setSpokenText(text);

      // Delay invocation to avoid Chrome/Safari bug where cancel() instantly destroys the newly queued utterance
      setTimeout(() => {
        if (!window.speechSynthesis) return;
        
        // Resume synthesis just in case the browser engine was left in a paused state
        window.speechSynthesis.resume();

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Determine language and universal codes
        const langCode = language; // 'he' | 'ar' | 'en'
        if (langCode === 'he') {
          utterance.lang = 'he-IL';
        } else if (langCode === 'ar') {
          utterance.lang = 'ar-SA';
        } else {
          utterance.lang = 'en-US';
        }

        // Find suitable local voice matching case-insensitive 2-letter language prefix
        const voices = window.speechSynthesis.getVoices();
        const matchedVoice = voices.find(v => {
          const lowerLang = v.lang.toLowerCase().replace('_', '-');
          return lowerLang.startsWith(langCode);
        });
        
        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }

        utterance.rate = 1.05; // Slightly faster for responsiveness
        utterance.pitch = 1.0;

        utterance.onend = () => {
          setTimeout(() => {
            setSpokenText((prev) => (prev === text ? '' : prev));
            lastSpokenRef.current = '';
          }, 1200);
        };

        utterance.onerror = (e) => {
          console.error("SpeechSynthesis error:", e);
        };

        activeUtteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      }, 60);
    };

    const getElementText = (el: HTMLElement): string => {
      // 4. Custom aria-label overrides first
      const ariaLabel = el.getAttribute('aria-label');
      if (ariaLabel) return ariaLabel;

      // Image tags description
      if (el.tagName === 'IMG') {
        const alt = el.getAttribute('alt');
        return alt ? alt : (language === 'he' ? 'תמונה ללא תיאור' : language === 'ar' ? 'صورة بدون وصف' : 'Image without alt text');
      }

      // Form input elements
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
        const label = el.getAttribute('placeholder') || '';
        const name = el.getAttribute('name') || '';
        return label ? label : name;
      }

      // Standard semantic content text extraction
      const text = el.innerText || el.textContent || '';
      return text.trim();
    };

    // 5. Handle Focus event using closest mapping (resolves active children bugs)
    const handleFocus = (e: FocusEvent) => {
      const target = (e.target as HTMLElement).closest('a, button, input, textarea, select, h1, h2, h3, h4, h5, h6, label, p, [role="button"]') as HTMLElement;
      if (target) {
        const text = getElementText(target);
        if (text) {
          speak(text);
        }
      }
    };

    // 6. Handle Hover event using closest mapping (resolves hover children/icons bugs)
    const handleHover = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a, button, input, textarea, select, h1, h2, h3, h4, h5, h6, label, p, [role="button"]') as HTMLElement;
      if (target) {
        const text = getElementText(target);
        if (text) {
          speak(text);
        }
      }
    };

    // Attach listeners to document scope
    document.addEventListener('focusin', handleFocus);
    document.addEventListener('mouseover', handleHover);

    // Initial activation notification
    const initText = language === 'he' 
      ? 'סימולטור קורא מסך הופעל בהצלחה.' 
      : language === 'ar' 
        ? 'تم تفعيل محاكي قارئ الشاشة بنجاح.' 
        : 'Screen Reader Simulator Activated Successfully.';
    speak(initText);

    return () => {
      document.removeEventListener('focusin', handleFocus);
      document.removeEventListener('mouseover', handleHover);
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [screenReaderEnabled, language]);

  if (!screenReaderEnabled || !spokenText) return null;

  return (
    <div
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:right-6 sm:max-w-md bg-darkblue-900 border-2 border-cyan-500 rounded-xl p-4 shadow-2xl flex items-center gap-3 z-[999999] backdrop-blur-md animate-fadeIn"
      role="status"
      aria-live="assertive"
    >
      <div className="bg-cyan-500/20 p-2 rounded-lg text-cyan-400">
        <Volume2 className="h-6 w-6 animate-pulse" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-1">
          {language === 'he' ? 'קורא מסך פעיל' : language === 'ar' ? 'قارئ الشاشة نشط' : 'Screen Reader Audio'}
        </div>
        <p className="text-sm font-medium text-slate-100 truncate">
          "{spokenText}"
        </p>
      </div>
    </div>
  );
};
export default ScreenReader;
