import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  ShieldCheck, 
  MessageSquare, 
  Settings, 
  ArrowLeft, 
  ArrowRight,
  TrendingUp, 
  CheckCircle2, 
  Users, 
  SearchCode 
} from 'lucide-react';

export const Home: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  const handleStartScan = () => {
    navigate('/scanner');
  };

  return (
    <div className="space-y-20 py-12" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Hero Section */}
      <section className="relative overflow-hidden text-center max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
        
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-extrabold uppercase tracking-widest animate-pulse">
            <TrendingUp className="h-4 w-4" />
            <span>Israeli Standard 5568 & WCAG 2.1 AA Compliant</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            <span className="block text-slate-100">{t.heroTitle}</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-primary-500 to-indigo-400 bg-clip-text text-transparent mt-2">
              AccessBridge AI
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-400 font-medium leading-relaxed">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={handleStartScan}
              className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-bold px-8 py-4 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-base"
            >
              <span>{t.btnStartScan}</span>
              {isRTL ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
            </button>
            <button
              onClick={() => navigate('/learning')}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 font-bold px-8 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-base"
            >
              <span>{t.btnLearnMore}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              label: t.statsUsers,
              value: t.statsUsersVal,
              icon: Users,
              color: 'from-cyan-500/20 to-cyan-500/5',
              border: 'border-cyan-500/20'
            },
            {
              label: t.statsChecks,
              value: t.statsChecksVal,
              icon: SearchCode,
              color: 'from-primary-500/20 to-primary-500/5',
              border: 'border-primary-500/20'
            },
            {
              label: t.statsRate,
              value: t.statsRateVal,
              icon: CheckCircle2,
              color: 'from-indigo-500/20 to-indigo-500/5',
              border: 'border-indigo-500/20'
            }
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`bg-gradient-to-br ${stat.color} border ${stat.border} rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[180px] group transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
                  <Icon className="h-24 w-24 text-slate-100" />
                </div>
                <div className="flex justify-between items-start">
                  <div className="bg-slate-950/40 p-3 rounded-2xl border border-slate-800/80">
                    <Icon className="h-6 w-6 text-cyan-400" />
                  </div>
                </div>
                <div className="mt-6">
                  <div className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
                    {stat.value}
                  </div>
                  <p className="text-sm font-semibold text-slate-400 mt-1.5 leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-sm font-extrabold text-cyan-400 uppercase tracking-widest">
            {t.whyChooseUs}
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            {t.featuresTitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: t.feature1Title,
              desc: t.feature1Desc,
              icon: ShieldCheck,
              badge: 'Automated',
              path: '/scanner'
            },
            {
              title: t.feature2Title,
              desc: t.feature2Desc,
              icon: MessageSquare,
              badge: 'AI Powered',
              path: '/assistant'
            },
            {
              title: t.feature3Title,
              desc: t.feature3Desc,
              icon: Settings,
              badge: 'Interactive',
              path: '/profile'
            }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                onClick={() => navigate(feat.path)}
                className="bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-3xl p-8 relative overflow-hidden group transition-all duration-300 backdrop-blur-md flex flex-col justify-between h-full cursor-pointer"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="bg-cyan-500/10 p-3 rounded-2xl border border-cyan-500/20 text-cyan-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="bg-slate-950 text-slate-400 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border border-slate-800">
                      {feat.badge}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">
                      {feat.desc}
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:underline">
                  <span>{t.btnLearnMore}</span>
                  {isRTL ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Evaluation Meta Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-darkblue-900 to-indigo-950/40 border-2 border-cyan-500/20 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-3 text-center md:text-start max-w-2xl">
            <span className="bg-cyan-500 text-darkblue-950 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              Academic Project Excellence
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              AccessBridge AI Academic Evaluation Sandbox
            </h3>
            <p className="text-slate-400 text-sm sm:text-base font-medium leading-relaxed">
              This system fully implements Israeli Standard 5568, and maps to WCAG 2.1 Level AA criteria. Use the floating Accessibility Toolbar (press <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-cyan-400 font-bold text-xs">Alt + A</kbd> or click the blue widget) to trigger direct keyboard navigators, contrast overrides, visual rulers, and custom profiles.
            </p>
          </div>
          <button
            onClick={() => navigate('/learning')}
            className="whitespace-nowrap bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 font-extrabold px-6 py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)] text-sm"
          >
            Explore WCAG principles
          </button>
        </div>
      </section>

    </div>
  );
};
export default Home;
