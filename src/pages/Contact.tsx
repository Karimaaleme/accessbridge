import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, CheckCircle2, AlertTriangle, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const { t, language, isRTL } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [speakAnnouncement, setSpeakAnnouncement] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = language === 'he' ? 'שדה שם מלא הינו חובה.' : 'Full name field is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = language === 'he' ? 'שדה כתובת אימייל הינו חובה.' : 'Email address field is required.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = language === 'he' ? 'כתובת אימייל אינה תקינה.' : 'Invalid email format.';
    }
    if (!formData.message.trim()) {
      newErrors.message = language === 'he' ? 'שדה פנייה מפורטת הינו חובה.' : 'Detailed message is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitted(false);
      
      // Accessibility: Assertive announcement for screen readers
      const alertMsg = t.contactError + " " + Object.values(newErrors).join(' ');
      setSpeakAnnouncement(alertMsg);

      // Accessibility: Focus first erroneous input element
      const firstErrKey = Object.keys(newErrors)[0];
      const el = document.getElementById(`contact-${firstErrKey}`);
      el?.focus();

      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setTimeout(() => {
          if (window.speechSynthesis) {
            window.speechSynthesis.resume();
            window.speechSynthesis.speak(new SpeechSynthesisUtterance(alertMsg));
          }
        }, 60);
      }
    } else {
      setErrors({});
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      // Accessibility: Dynamic speech announcement
      const successMsg = t.contactSuccess;
      setSpeakAnnouncement(successMsg);

      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setTimeout(() => {
          if (window.speechSynthesis) {
            window.speechSynthesis.resume();
            window.speechSynthesis.speak(new SpeechSynthesisUtterance(successMsg));
          }
        }, 60);
      }
    }
  };

  return (
    <div className="py-8 max-w-2xl mx-auto space-y-8" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
          <Mail className="h-8 w-8 text-cyan-400" />
          <span>{t.contactTitle}</span>
        </h1>
        <p className="text-slate-400 text-sm font-semibold mt-1">
          {t.contactSubtitle}
        </p>
      </div>

      {/* Screen Reader Live Announcement (Aria Live Zone) */}
      <div 
        className="sr-only" 
        role="status" 
        aria-live="assertive"
      >
        {speakAnnouncement}
      </div>

      {/* Main Form Box */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
        
        {/* Success Alert Banner */}
        {isSubmitted && (
          <div className="mb-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 flex items-start gap-3 animate-fadeIn">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="text-sm font-bold leading-relaxed">
              {t.contactSuccess}
            </div>
          </div>
        )}

        {/* Global Errors Alert Banner */}
        {Object.keys(errors).length > 0 && (
          <div className="mb-6 p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 flex items-start gap-3 animate-fadeIn">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="text-sm font-bold leading-relaxed">
              {t.contactError}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <fieldset className="space-y-5">
            <legend className="sr-only">Contact Details Inquiry Group</legend>

            {/* Name Input */}
            <div className="space-y-1.5">
              <label 
                htmlFor="contact-name" 
                className="block text-sm font-extrabold text-slate-300"
              >
                {t.contactName} <span className="text-rose-500" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={`w-full bg-slate-950 border text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all ${
                  errors.name 
                    ? 'border-rose-500 focus:border-rose-500' 
                    : 'border-slate-800 focus:border-cyan-500'
                }`}
                placeholder="e.g. Karima Aleme"
              />
              {errors.name && (
                <p id="name-error" className="text-xs font-bold text-rose-400 flex items-center gap-1">
                  <span aria-hidden="true">⚠️</span> {errors.name}
                </p>
              )}
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label 
                htmlFor="contact-email" 
                className="block text-sm font-extrabold text-slate-300"
              >
                {t.contactEmail} <span className="text-rose-500" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : "email-helper"}
                className={`w-full bg-slate-950 border text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all ${
                  errors.email 
                    ? 'border-rose-500 focus:border-rose-500' 
                    : 'border-slate-800 focus:border-cyan-500'
                }`}
                placeholder="e.g. karima@example.com"
              />
              <p id="email-helper" className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                We will never share your email address.
              </p>
              {errors.email && (
                <p id="email-error" className="text-xs font-bold text-rose-400 flex items-center gap-1">
                  <span aria-hidden="true">⚠️</span> {errors.email}
                </p>
              )}
            </div>

            {/* Message Input */}
            <div className="space-y-1.5">
              <label 
                htmlFor="contact-message" 
                className="block text-sm font-extrabold text-slate-300"
              >
                {t.contactMessage} <span className="text-rose-500" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`w-full bg-slate-950 border text-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all resize-none ${
                  errors.message 
                    ? 'border-rose-500 focus:border-rose-500' 
                    : 'border-slate-800 focus:border-cyan-500'
                }`}
                placeholder="Please describe how we can assist you with your compliance questions..."
              />
              {errors.message && (
                <p id="message-error" className="text-xs font-bold text-rose-400 flex items-center gap-1">
                  <span aria-hidden="true">⚠️</span> {errors.message}
                </p>
              )}
            </div>

          </fieldset>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-extrabold py-4 px-6 rounded-2xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
          >
            <Send className="h-5 w-5" />
            <span>{t.contactSubmit}</span>
          </button>
        </form>

      </div>

    </div>
  );
};
export default Contact;
