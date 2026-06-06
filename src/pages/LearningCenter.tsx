import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  GraduationCap, 
  Eye, 
  Pointer, 
  HelpCircle, 
  Cpu, 
  Check, 
  X,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface PrincipleItem {
  id: string;
  title: string;
  desc: string;
  icon: any;
  badCode: string;
  goodCode: string;
  badUiText: string;
  goodUiText: string;
}

export const LearningCenter: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>('pour-p');
  const [interactiveBad, setInteractiveBad] = useState<Record<string, boolean>>({});

  const principles: PrincipleItem[] = [
    {
      id: 'pour-p',
      title: t.pourP,
      desc: t.pourPDesc,
      icon: Eye,
      badCode: `<!-- INACCESSIBLE: No alternative context provided -->\n<img src="/logo.png" />\n<button className="bg-slate-800 p-2">\n  <svg>...</svg>\n</button>`,
      goodCode: `<!-- COMPLIANT: Full alternative description included -->\n<img src="/logo.png" alt="AccessBridge AI Corporate Logo" />\n<button className="bg-slate-800 p-2" aria-label="Search records database">\n  <svg>...</svg>\n</button>`,
      badUiText: 'Decorative elements and graphics render completely blank on screen-readers, leaving auditory-dependent users with zero spatial contexts.',
      goodUiText: 'Every graphic element possesses explicit alt text. Buttons contain concise aria-labels informing screen-readers exactly what action is targeted.'
    },
    {
      id: 'pour-o',
      title: t.pourO,
      desc: t.pourODesc,
      icon: Pointer,
      badCode: `<!-- INACCESSIBLE: Mouse only triggers, locked from Tab traverse -->\n<div onClick={handleOpen} className="cursor-pointer">\n  Open Settings Menu\n</div>`,
      goodCode: `<!-- COMPLIANT: Semantic controls with key event bindings -->\n<button \n  onClick={handleOpen} \n  className="focus:outline-none focus:ring-4 focus:ring-cyan-500"\n>\n  Open Settings Menu\n</button>`,
      badUiText: 'Custom interactive containers utilizing standard divs cannot receive keyboard focus (Tab index bypass), creating a complete barrier for keyboard-dependent individuals.',
      goodUiText: 'Utilizing native buttons guarantees standard keyboard access. Applying sharp focus outlines ensures travelers visually track active locations.'
    },
    {
      id: 'pour-u',
      title: t.pourU,
      desc: t.pourUDesc,
      icon: HelpCircle,
      badCode: `<!-- INACCESSIBLE: No validation instructions or labels -->\n<input type="text" placeholder="Enter age" />\n<span className="text-red-500">Invalid!</span>`,
      goodCode: `<!-- COMPLIANT: Explanatory indicators and validation announcements -->\n<label htmlFor="user-age">Age requirement</label>\n<input \n  id="user-age" \n  type="text" \n  aria-describedby="age-err" \n/>\n<span id="age-err" aria-live="polite" className="text-red-500">\n  Error: Age must be a number between 18 and 99.\n</span>`,
      badUiText: 'Forms lack semantic labels and screen readers announce text updates as raw strings, failing to direct users through complex verification flows.',
      goodUiText: 'Explicit label tags align to forms. Error fields are flagged with aria-live and descriptive criteria, ensuring users instantly understand corrected ranges.'
    },
    {
      id: 'pour-r',
      title: t.pourR,
      desc: t.pourRDesc,
      icon: Cpu,
      badCode: `<!-- INACCESSIBLE: Broken markup, invalid tag nests -->\n<button>\n  <a>Link nested inside a button</a>\n</button>`,
      goodCode: `<!-- COMPLIANT: Semantic nesting adhering to W3C standards -->\n<a href="/dashboard" className="button-style">\n  <span>Route to Dashboard</span>\n</a>`,
      badUiText: 'Irregular nested structures crash parse engines on advanced assistive technologies, breaking dynamic screen reader indexing.',
      goodUiText: 'Valid semantic hierarchies allow screen readers and custom browser controllers to parse document maps cleanly and consistently.'
    }
  ];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleInteractiveDemo = (id: string) => {
    setInteractiveBad(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-8 py-8" dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight flex items-center gap-3">
          <GraduationCap className="h-8 w-8 text-cyan-400" />
          <span>{t.learnTitle}</span>
        </h1>
        <p className="text-slate-400 text-sm font-semibold mt-1">
          {t.learnSubtitle}
        </p>
      </div>

      {/* Accordion Principles Section */}
      <div className="space-y-4">
        {principles.map((pr) => {
          const Icon = pr.icon;
          const isExpanded = expandedId === pr.id;
          const isBadDemo = !!interactiveBad[pr.id];

          return (
            <div 
              key={pr.id}
              className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-md transition-all duration-300"
            >
              {/* Accordion Trigger */}
              <button
                onClick={() => toggleExpand(pr.id)}
                className="w-full flex items-center justify-between p-6 hover:bg-slate-850/50 transition-colors text-start focus:outline-none"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-500/10 p-3 rounded-2xl border border-cyan-500/20 text-cyan-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">{pr.title}</h3>
                    <p className="text-xs text-slate-400 font-semibold mt-0.5">POUR Architecture Principal Checkpoint</p>
                  </div>
                </div>
                {isExpanded ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
              </button>

              {/* Accordion Expand Area */}
              {isExpanded && (
                <div className="px-6 pb-8 pt-2 border-t border-slate-800/60 space-y-6 animate-fadeIn">
                  
                  {/* Explanation */}
                  <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed max-w-4xl">
                    {pr.desc}
                  </p>

                  {/* Interactive Sandbox Simulator */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                        <span>Interactive Compliance Demonstration</span>
                      </h4>
                      <button
                        onClick={() => toggleInteractiveDemo(pr.id)}
                        className={`text-xs font-extrabold px-3 py-1.5 rounded-lg border transition-all ${
                          isBadDemo 
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' 
                            : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        }`}
                      >
                        {isBadDemo ? 'Simulated: Bad Design' : 'Simulated: Compliant Design'}
                      </button>
                    </div>

                    <div className={`border rounded-2xl p-5 ${isBadDemo ? 'border-rose-500/20 bg-rose-500/[0.02]' : 'border-emerald-500/20 bg-emerald-500/[0.02]'}`}>
                      
                      {/* Visual representation */}
                      <div className="flex flex-col md:flex-row items-center gap-5 justify-between">
                        <div className="space-y-1 max-w-xl">
                          <div className="flex items-center gap-2">
                            {isBadDemo ? (
                              <span className="flex items-center gap-1 text-xs font-black text-rose-400 uppercase tracking-wider">
                                <X className="h-4 w-4" /> Non-Compliant
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-xs font-black text-emerald-400 uppercase tracking-wider">
                                <Check className="h-4 w-4" /> Fully Accessible
                              </span>
                            )}
                          </div>
                          <p className="text-slate-400 text-xs sm:text-sm font-semibold leading-relaxed">
                            {isBadDemo ? pr.badUiText : pr.goodUiText}
                          </p>
                        </div>

                        {/* Interactive UI Demo Widget */}
                        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl shrink-0 min-w-[200px] flex items-center justify-center">
                          {pr.id === 'pour-p' && (
                            isBadDemo ? (
                              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" className="h-10 w-32 bg-slate-800/50 border border-dashed border-slate-700 rounded flex items-center justify-center text-[10px] text-slate-500" />
                            ) : (
                              <div className="flex items-center gap-2 border border-slate-800 px-3 py-1.5 rounded-lg bg-slate-900/60">
                                <GraduationCap className="h-6 w-6 text-cyan-400" />
                                <span className="text-xs font-bold text-slate-200">Academy Logo</span>
                              </div>
                            )
                          )}

                          {pr.id === 'pour-o' && (
                            isBadDemo ? (
                              <div className="text-xs font-bold text-slate-400 hover:text-cyan-400 cursor-pointer underline">
                                Clickable Div element
                              </div>
                            ) : (
                              <button className="bg-cyan-500 hover:bg-cyan-600 text-darkblue-950 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md focus:ring-4 focus:ring-cyan-500">
                                Focusable Button
                              </button>
                            )
                          )}

                          {pr.id === 'pour-u' && (
                            isBadDemo ? (
                              <div className="space-y-1">
                                <input type="text" placeholder="Age" className="w-24 bg-slate-900 border border-slate-800 text-xs p-1 rounded" />
                                <div className="text-[10px] text-rose-500">Invalid!</div>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <label htmlFor="sample-age" className="block text-[10px] font-bold text-slate-400">Enter age</label>
                                <input id="sample-age" type="text" placeholder="e.g. 24" className="w-24 bg-slate-900 border border-slate-800 text-xs p-1 rounded focus:border-cyan-500" />
                                <div className="text-[10px] text-emerald-400">Age complies correctly</div>
                              </div>
                            )
                          )}

                          {pr.id === 'pour-r' && (
                            isBadDemo ? (
                              <div className="bg-rose-500/10 text-rose-400 text-[10px] font-bold border border-rose-500/20 px-2 py-1 rounded">
                                Custom &lt;button&gt;&lt;a&gt; Nesting
                              </div>
                            ) : (
                              <a href="#" onClick={(e) => e.preventDefault()} className="bg-slate-900 border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                                <span>Compliant Route anchor</span>
                              </a>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Code Examples Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Bad code */}
                    <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-3 font-mono text-xs text-rose-400">
                      <div className="flex items-center gap-2 pb-2.5 border-b border-slate-900 font-sans font-bold text-[10px] uppercase tracking-wider text-rose-500">
                        <X className="h-4 w-4" />
                        <span>{t.pourExampleBad}</span>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre">{pr.badCode}</pre>
                    </div>

                    {/* Good code */}
                    <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-3 font-mono text-xs text-emerald-400">
                      <div className="flex items-center gap-2 pb-2.5 border-b border-slate-900 font-sans font-bold text-[10px] uppercase tracking-wider text-emerald-500">
                        <Check className="h-4 w-4" />
                        <span>{t.pourExampleGood}</span>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre">{pr.goodCode}</pre>
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
export default LearningCenter;
