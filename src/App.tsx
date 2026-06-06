import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import Navbar from './components/Navbar';
import AccessibilityToolbar from './components/AccessibilityToolbar';
import ReadingGuide from './components/ReadingGuide';
import ScreenReader from './components/ScreenReader';
import Home from './pages/Home';
import AccessibilityScanner from './pages/AccessibilityScanner';
import Dashboard from './pages/Dashboard';
import AIAssistant from './pages/AIAssistant';
import LearningCenter from './pages/LearningCenter';
import Contact from './pages/Contact';
import AccessibilityProfileSettings from './pages/AccessibilityProfileSettings';
import ProfileSelection from './pages/ProfileSelection';
import ScanResults from './pages/ScanResults';
import Reports from './pages/Reports';
import CriticalAnalysis from './pages/CriticalAnalysis';
import { ShieldAlert, Accessibility } from 'lucide-react';

export const MainAppContent: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen relative">
      
      {/* WCAG Skip-to-content Anchor */}
      <a href="#main-content" className="skip-link">
        דלג לתוכן המרכזי / Skip to Main Content
      </a>
      
      {/* Dynamic Navbar */}
      <Navbar />

      {/* Main Semantic Accessibility Landmarked Content */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full outline-none">
        <div className="py-6 animate-fadeIn">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<ProfileSelection />} />
            <Route path="/profile-selection" element={<Navigate to="/profile" replace />} />
            <Route path="/scanner" element={<AccessibilityScanner />} />
            <Route path="/results" element={<ScanResults />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/critical-analysis" element={<CriticalAnalysis />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/assistant" element={<AIAssistant />} />
            <Route path="/ai-assistant" element={<Navigate to="/assistant" replace />} />
            <Route path="/learning" element={<LearningCenter />} />
            <Route path="/learning-center" element={<Navigate to="/learning" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/settings" element={<AccessibilityProfileSettings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/40 py-8 px-4 mt-12 text-center" role="contentinfo">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-500">
          <div className="flex items-center gap-2">
            <Accessibility className="h-4 w-4 text-cyan-400" />
            <span>&copy; {new Date().getFullYear()} AccessBridge AI. Academic final project.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldAlert className="h-4 w-4 text-emerald-400" />
              Israeli Standard 5568 Compliant
            </span>
            <span>|</span>
            <span>WCAG 2.1 AA Checklist Achieved</span>
          </div>
        </div>
      </footer>

      {/* Assistive Overlay Tools */}
      <AccessibilityToolbar />
      <ReadingGuide />
      <ScreenReader />

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AccessibilityProvider>
        <Router>
          <MainAppContent />
        </Router>
      </AccessibilityProvider>
    </LanguageProvider>
  );
};

export default App;
