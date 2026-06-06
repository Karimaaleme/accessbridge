import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  User, 
  Terminal,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  codeSnippet?: string;
}

export const AIAssistant: React.FC = () => {
  const { t, language, isRTL } = useLanguage();
  const { pauseAnimationsEnabled } = useAccessibility();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Set initial greeting
  useEffect(() => {
    const greetingText = t.aiTitle === 'צ\'אט עוזר הנגישות AI'
      ? 'שלום! אני עוזר הנגישות החכם של AccessBridge. כיצד אוכל לסייע לך לתקן שגיאות נגישות, להבין את תקן 5568 או לכתוב קוד העומד בדרישות WCAG 2.1 AA?'
      : 'Hello! I am the AccessBridge AI accessibility assistant. How can I help you fix compliance issues, understand Israeli Standard 5568, or write WCAG 2.1 AA compliant components today?';
    
    setMessages([
      {
        id: 'greet',
        sender: 'ai',
        text: greetingText
      }
    ]);
  }, [t]);

  // Auto scroll to chat end
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: pauseAnimationsEnabled ? 'auto' : 'smooth' });
  }, [messages, isTyping, pauseAnimationsEnabled]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // User Message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      let aiResponseText = '';
      let codeSnippet = '';

      const query = text.toLowerCase();

      if (query.includes('contrast') || query.includes('ניגודיות') || query.includes('צבע')) {
        aiResponseText = language === 'he'
          ? 'כדי לעמוד בדרישות תקן WCAG 2.1 ברמת AA, על ניגודיות הצבעים של טקסט רגיל להיות לפחות 4.5:1 ביחס לרקע. עבור טקסט גדול (מעל 18pt או מודגש מעל 14pt) נדרש יחס של 3:1. הנה דוגמה לפתרון תיקון בעזרת משתני CSS ו-Tailwind CSS:'
          : 'To achieve WCAG 2.1 AA compliance, normal text must maintain a color contrast ratio of at least 4.5:1 against its background. Large text (above 18pt or bold above 14pt) requires 3:1 contrast. Here is a CSS variables and Tailwind contrast solution:';
        codeSnippet = `/* CSS Core accessible styling */
.accessible-button {
  background-color: #0c4a6e; /* Dark Blue - high depth */
  color: #f0f9ff;            /* Near white - extreme contrast */
  border: 2.5px solid #06b6d4; /* Glowing focus ring visual target */
}

/* Tailwind implementation */
<button className="bg-darkblue-900 text-slate-100 hover:bg-darkblue-950 px-4 py-2 border-2 border-cyan-500 rounded-xl">
  Accessible Button
</button>`;
      } 
      else if (query.includes('alt') || query.includes('תמונה') || query.includes('תמונות') || query.includes('image')) {
        aiResponseText = language === 'he'
          ? 'תמונות ללא תיאור אלטרנטיבי (Alt Text) מונעות ממשתמשים עיוורים המסתייעים בקורא מסך להבין את התוכן. בהתאם להנחיות ת"י 5568 ו-WCAG 1.1.1, חובה להוסיף תכונת alt תיאורית לכל תמונה בעלת ערך תוכני. הנה דוגמת התיקון בקוד:'
          : 'Images lacking alternative descriptions (Alt Text) isolate screen reader users. Following WCAG 1.1.1, you must supply descriptive alt tag attributes for all content-bearing images:';
        codeSnippet = `<!-- 1. Content image with descriptive text alt -->
<img src="example.jpg" alt="Descriptive explanation of the image" />

<!-- 2. Decorative background image (speech reader will bypass) -->
<img src="decorative-banner.png" alt="" />`;
      }
      else if (query.includes('dialog') || query.includes('modal') || query.includes('דיאלוג') || query.includes('מודל')) {
        aiResponseText = language === 'he'
          ? 'בניית תיבת דיאלוג (Modal) נגישה דורשת מספר שלבים: הוספת תגי ARIA מתאימים (role="dialog"), נעילת פוקוס (Focus Trap) בתוך התיבה כך שהמשתמש לא ייצא עם מקש Tab, החזרת פוקוס לכפתור הפותח עם סגירת התיבה, ואפשרות סגירה באמצעות מקש Escape.'
          : 'Building an accessible dialog (Modal) requires critical steps: declaring ARIA attributes (role="dialog"), trapping keyboard Tab cycles inside the modal panel, restoring focus back to the triggering element upon closure, and listening to the Escape key event.';
        codeSnippet = `// React Keyboard Dialog Listener Example
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose(); // Triggers modal closure on Escape
    }
  };
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);

// Semantic HTML markup
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Accessible Header</h2>
  <button aria-label="Close dialog" onClick={onClose}>X</button>
</div>`;
      } 
      else if (query.includes('5568') || query.includes('תקן') || query.includes('israeli') || query.includes('חוק')) {
        aiResponseText = language === 'he'
          ? 'תקן ישראלי 5568 הוא אימוץ של הנחיות הנגישות הבינלאומיות WCAG 2.1 ברמת AA. החוק בישראל מחייב את כל אתרי האינטרנט של גופים ציבוריים, ועסקים בעלי מחזור מסוים, להיות נגישים. תנאי סף לקבלת אישור מורשה נגישות הם: ניווט מקלדת מלא, חלופות טקסט לתמונות (alt), תמיכה בקוראי מסך, אפשרות לעצור הבהובים/תנועות, וציון ברור של הצהרת הנגישות של האתר.'
          : 'Israeli Standard 5568 is a statutory adoption of the WCAG 2.1 Level AA recommendations. The local legislation mandates that digital portals for public services and high-turnover companies must be fully accessible. Core checklist requirements include: full keyboard navigation, structural alt tags, screen reader support, options to pause motion layouts, and a dedicated Accessibility Statement page.';
        codeSnippet = `<!-- Israeli accessibility compliance template -->
<main id="main-content" tabIndex="-1">
  <section aria-label="Accessibility Statement Card">
    <h2>הצהרת נגישות / Accessibility Statement</h2>
    <p>אתר זה עומד בדרישות תקן ישראלי ת"י 5568 ברמת AA...</p>
  </section>
</main>`;
      } 
      else {
        aiResponseText = language === 'he'
          ? 'שאלה מעולה! כדי להנגיש רכיב זה בהתאם ל-WCAG 2.1 AA, מומלץ לוודא שימוש בתגי HTML5 סמנטיים (כמו button במקום div), להגדיר תגי aria-label לתאר פעולות למשתמשי קורא מסך, ולשמור על מחוון פוקוס (focus indicator) בולט עבור משתמשי מקלדת.'
          : 'Excellent question! To make this layout WCAG 2.1 AA compliant, ensure you implement semantic HTML5 tags (e.g. <button> rather than <div>), define explicit aria-labels, and maintain sharp focus rings for keyboard travelers.';
        codeSnippet = `<!-- Accessible semantic layout example -->
<button aria-label="Submit detailed audit request" className="focus-visible:ring-4 focus-visible:ring-cyan-500">
  Submit Audit
</button>`;
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiResponseText,
        codeSnippet
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="py-8 max-w-4xl mx-auto space-y-6 flex flex-col h-[calc(100vh-140px)]" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
          <MessageSquare className="h-8 w-8 text-cyan-400" />
          <span>{t.aiTitle}</span>
        </h1>
        <p className="text-slate-400 text-sm font-semibold mt-1">
          {t.aiSubtitle}
        </p>
      </div>

      {/* Chat panel */}
      <div className="flex-1 bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden flex flex-col backdrop-blur-md">
        
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {messages.map((msg) => {
            const isAI = msg.sender === 'ai';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-4 max-w-3xl ${isAI ? '' : 'flex-row-reverse ms-auto'}`}
              >
                {/* Avatar */}
                <div className={`p-2.5 rounded-2xl h-10 w-10 shrink-0 flex items-center justify-center border ${
                  isAI 
                    ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' 
                    : 'bg-slate-950/60 border-slate-800 text-slate-300'
                }`}>
                  {isAI ? <Sparkles className="h-5 w-5" /> : <User className="h-5 w-5" />}
                </div>

                {/* Bubble content */}
                <div className="space-y-3 flex-1 min-w-0">
                  <div className={`p-4 sm:p-5 rounded-3xl text-sm sm:text-base leading-relaxed font-medium ${
                    isAI 
                      ? 'bg-slate-950/50 text-slate-100 border border-slate-850 rounded-ss-none' 
                      : 'bg-cyan-500 text-darkblue-950 rounded-se-none font-bold'
                  }`}>
                    {msg.text}
                  </div>

                  {/* Code snippet block */}
                  {msg.codeSnippet && (
                    <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 space-y-2.5 font-mono text-[11px] sm:text-xs text-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-500 pb-2 border-b border-slate-900/60 font-sans font-bold text-[10px] uppercase tracking-wider">
                        <Terminal className="h-4 w-4 text-cyan-500" />
                        <span>Code Reference Snippet</span>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre">{msg.codeSnippet}</pre>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing simulation */}
          {isTyping && (
            <div className="flex gap-4">
              <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 p-2.5 rounded-2xl h-10 w-10 shrink-0 flex items-center justify-center">
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <div className="bg-slate-950/50 border border-slate-850 p-4 rounded-3xl rounded-ss-none text-xs text-slate-400 font-semibold flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span>{t.aiResponseTyping}</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Suggested Chips */}
        {messages.length === 1 && !isTyping && (
          <div className="px-5 pb-3 pt-2 border-t border-slate-900/50 flex flex-wrap gap-2 justify-center">
            {[
              { text: t.aiSuggestedPrompt1 },
              { text: t.aiSuggestedPrompt2 },
              { text: t.aiSuggestedPrompt3 }
            ].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip.text)}
                className="bg-slate-950/80 hover:bg-slate-800 text-slate-300 border border-slate-850 hover:border-slate-700 py-2 px-3.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
              >
                <span>{chip.text}</span>
                {isRTL ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>
        )}

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputVal);
          }}
          className="p-4 border-t border-slate-800 bg-darkblue-950/40 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={t.aiPlaceholder}
            className="flex-1 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 placeholder-slate-500"
            aria-label="Ask accessibility AI"
          />
          <button
            type="submit"
            disabled={!inputVal.trim() || isTyping}
            className="bg-cyan-500 hover:bg-cyan-600 disabled:opacity-40 text-darkblue-950 font-bold p-3 rounded-xl transition-all shadow-[0_0_12px_rgba(6,182,212,0.2)] focus:ring-2 focus:ring-cyan-400"
            aria-label="Send query"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>

      </div>

    </div>
  );
};
export default AIAssistant;
