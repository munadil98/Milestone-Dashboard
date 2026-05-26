import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Info, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight, 
  Grid, 
  List, 
  Sparkles,
  Smile,
  XCircle,
  X
} from 'lucide-react';

interface ToastAlert {
  id: string;
  type: 'info' | 'success' | 'warn' | 'critical';
  title: string;
  body: string;
}

interface ComponentsViewProps {
  searchQuery: string;
  activeSubSection?: string;
}

export default function ComponentsView({ searchQuery, activeSubSection }: ComponentsViewProps) {
  // Navigation Refs
  const buttonsRef = useRef<HTMLDivElement>(null);
  const alertsRef = useRef<HTMLDivElement>(null);
  const indicatorsRef = useRef<HTMLDivElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSubSection) {
      let targetRef: React.RefObject<HTMLDivElement | null> | null = null;
      if (activeSubSection === 'buttons') targetRef = buttonsRef;
      if (activeSubSection === 'alerts') targetRef = alertsRef;
      if (activeSubSection === 'indicators') targetRef = indicatorsRef;
      if (activeSubSection === 'pagination') targetRef = paginationRef;

      if (targetRef && targetRef.current) {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeSubSection]);

  // LIVE INTERACTIVE STATE
  const [sliderValue, setSliderValue] = useState<number>(60);
  const [activePage, setActivePage] = useState<number>(1);
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  
  // Custom Toasts for interactive feedback
  const [toasts, setToasts] = useState<ToastAlert[]>([]);
  const triggerToast = (type: 'info' | 'success' | 'warn' | 'critical', text: string) => {
    const fresh: ToastAlert = {
      id: Math.random().toString(),
      type,
      title: type === 'info' ? 'System Notification' : type === 'success' ? 'Success Trigger' : type === 'warn' ? 'Gateway Warning' : 'Critical Action',
      body: text
    };
    setToasts([fresh, ...toasts]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== fresh.id));
    }, 3000);
  };

  // Dynamic alert list
  const [systemAlerts, setSystemAlerts] = useState([
    { id: '1', type: 'info', title: 'System Update Alert', body: 'Scheduled maintenance block active at 2:00 AM EST.' },
    { id: '2', type: 'success', title: 'Data Transmission Success', body: 'Milestone PDF analytical documents exported successfully.' },
    { id: '3', type: 'critical', title: 'Access Check Denied', body: 'Insufficient node administrator permissions to alter latency rates.' }
  ]);

  const [badgeHighlights, setBadgeHighlights] = useState<Record<string, boolean>>({
    'NEW FEATURE': false,
    'URGENT': false,
    'VERIFIED': false,
    'PENDING': false
  });

  const toggleBadge = (bg: string) => {
    setBadgeHighlights({
      ...badgeHighlights,
      [bg]: !badgeHighlights[bg]
    });
    triggerToast('info', `Toggled indicator active state for: ${bg}`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Toast Overlay Container */}
      <div className="fixed bottom-6 right-6 z-50 space-y-2 pointer-events-none">
        {toasts.map(t => (
          <div 
            key={t.id}
            className="pointer-events-auto w-72 bg-white rounded-lg border border-border-subtle p-3 shadow-lg flex gap-3 animate-in slide-in-from-bottom-4 duration-200"
          >
            <div className={`p-1 shrink-0 rounded-full h-fit text-white ${
              t.type === 'success' ? 'bg-status-success' : t.type === 'critical' ? 'bg-status-critical' : t.type === 'warn' ? 'bg-status-warning' : 'bg-primary'
            }`}>
              {t.type === 'success' ? <CheckCircle size={14} /> : t.type === 'critical' ? <XCircle size={14} /> : <Info size={14} />}
            </div>
            <div>
              <p className="font-headline font-bold text-xs text-on-surface leading-tight">{t.title}</p>
              <p className="text-[10px] text-on-surface-variant mt-1 leading-normal">{t.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Intro Header Section */}
      <section>
        <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Milestone Interface Library</h3>
        <p className="text-on-surface-variant max-w-2xl mt-1 text-sm">
          Standardized interactive UI components. Click buttons, slide values, and trigger toasts to observe immediate visual state feedback.
        </p>
      </section>

      {/* Bento Layout Grid for components */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Buttons and Actions Card */}
        <div 
          ref={buttonsRef}
          className={`md:col-span-8 bg-surface-card border border-border-subtle rounded-xl p-8 space-y-8 shadow-xs transition-colors duration-300 ${activeSubSection === 'buttons' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div>
              <h4 className="font-headline font-bold text-lg text-on-surface">Buttons &amp; Actions</h4>
              <p className="text-xs text-on-surface-variant">Hover and click trigger micro-toast confirmations</p>
            </div>
            <span className="text-[10px] font-bold text-primary bg-primary-container px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Interactive
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Brand styles */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider font-sans">Brand Styles</span>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => triggerToast('info', 'Invoked Primary Blue Action Block')}
                  className="px-5 py-2 bg-primary hover:bg-primary/95 text-white rounded-lg font-bold text-xs transition-all shadow-xs active:scale-95"
                >
                  Primary Blue
                </button>
                <button 
                  onClick={() => triggerToast('success', 'Secondary administrative state selected')}
                  className="px-5 py-2 bg-secondary hover:bg-secondary/95 text-white rounded-lg font-bold text-xs transition-all active:scale-95"
                >
                  Secondary Core
                </button>
                <button 
                  onClick={() => triggerToast('info', 'Outline button activated')}
                  className="px-5 py-2 border border-primary text-primary hover:bg-primary/5 rounded-lg font-bold text-xs transition-all active:scale-95"
                >
                  Outline Thin
                </button>
              </div>
            </div>

            {/* Status indicators actions */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Semantic Status Actions</span>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => triggerToast('critical', 'Critical status override action trigged')}
                  className="px-5 py-2 bg-status-critical text-white rounded-lg font-bold text-xs hover:brightness-110 active:scale-95 transition-all"
                >
                  Critical Override
                </button>
                <button 
                  onClick={() => triggerToast('success', 'Affirmative Success state registered')}
                  className="px-5 py-2 bg-status-success text-white rounded-lg font-bold text-xs hover:brightness-110 active:scale-95 transition-all"
                >
                  Success Confirm
                </button>
                <button 
                  onClick={() => triggerToast('warn', 'Gateway Warning parameters verified')}
                  className="px-5 py-2 bg-status-warning text-white rounded-lg font-bold text-xs hover:brightness-110 active:scale-95 transition-all"
                >
                  Warning Query
                </button>
              </div>
            </div>
          </div>

          {/* Social icons integrations matching the exact specs in components specs */}
          <div className="space-y-3 pt-4 border-t border-border-subtle/50">
            <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Social Integrations</span>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => triggerToast('info', 'Connected Facebook client logs')}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#1877F2] text-white rounded-lg text-xs font-bold hover:brightness-110 active:scale-95 transition-all"
              >
                <span className="font-extrabold tracking-tighter">f</span>
                <span>Facebook Log</span>
              </button>
              <button 
                onClick={() => triggerToast('success', 'Synchronized Google profile coordinates')}
                className="flex items-center gap-2.5 px-5 py-2.5 bg-white border border-border-subtle text-on-surface rounded-lg text-xs font-bold hover:bg-surface-container-low active:scale-95 transition-all shadow-xs"
              >
                <img 
                  alt="Google icon" 
                  className="w-4 h-4 shrink-0" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfVEpjU64knfyaRiWfmI0lJPiaaC0I6nZU_FSN2rhdtBqCSWqH56Q-gNnV1BIjLr5tpsgOgBTpMuNf5qDwTSVXdb_emBOBIt6ko2EKJDGe9U7c1wBiYki_r8LPpgqDRnkE0IJdzCE9HO2HrXgEsoJkTEbXhqBa6hxhgvnPuL_miHKZJWe-r90gH2bozPhhAS53uuPa15j1bQwMlFpZFdSy05yILC3vccNyA1wlExSgDVge8DMC1mjB6K4WN5jSjnAsc2Z8sGvqNEE" 
                />
                <span>Google Account</span>
              </button>
              <button 
                onClick={() => triggerToast('critical', 'Bound Twitter/X identity terminal')}
                className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg text-xs font-bold hover:brightness-110 active:scale-95 transition-colors"
              >
                <span className="font-headline font-black">X</span>
                <span>Twitter / X</span>
              </button>
            </div>
          </div>
        </div>

        {/* System Alerts Feedback Panel */}
        <div 
          ref={alertsRef}
          className={`md:col-span-4 bg-surface-card border border-border-subtle rounded-xl p-8 space-y-6 shadow-xs transition-colors duration-300 ${activeSubSection === 'alerts' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div>
              <h4 className="font-headline font-bold text-lg text-on-surface">Dismissible Alerts</h4>
              <p className="text-xs text-on-surface-variant">Tap "X" to dismiss any system code alert</p>
            </div>
          </div>

          <div className="space-y-3">
            {systemAlerts.map(alert => (
              <div 
                key={alert.id}
                className={`p-4 rounded-r-lg border-l-4 flex gap-3 relative transition-all group hover:bg-slate-50 ${
                  alert.type === 'info' 
                    ? 'bg-primary-container/10 border-primary text-on-primary-container' 
                    : alert.type === 'success' 
                      ? 'bg-status-success/5 border-status-success text-zinc-950 font-medium' 
                      : 'bg-status-critical/5 border-status-critical text-zinc-950 font-medium'
                }`}
              >
                <div className={`shrink-0 ${alert.type === 'info' ? 'text-primary' : alert.type === 'success' ? 'text-status-success' : 'text-status-critical'}`}>
                  {alert.type === 'info' ? <Info size={16} /> : alert.type === 'success' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                </div>
                <div className="pr-6">
                  <p className="font-bold text-xs leading-none">{alert.title}</p>
                  <p className="text-[10px] text-on-surface-variant/80 mt-1 lines-2 leading-normal">{alert.body}</p>
                </div>
                {/* Dismiss Action Button */}
                <button
                  onClick={() => {
                    setSystemAlerts(prev => prev.filter(sa => sa.id !== alert.id));
                    triggerToast('success', `Dismissed alert: ${alert.title}`);
                  }}
                  className="absolute top-2 right-2 p-1 rounded-full text-outline-variant hover:text-on-surface hover:bg-surface-container opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {systemAlerts.length === 0 && (
              <div className="py-12 text-center text-xs text-outline italic select-none">
                No active system alerts.
                <button 
                  onClick={() => {
                    setSystemAlerts([
                      { id: '1', type: 'info', title: 'System Warning Reset', body: 'Database sync registers clean diagnostics.' },
                      { id: '2', type: 'success', title: 'Backup Pipeline Active', body: 'Automatic backup snapshots saved successfully.' },
                      { id: '3', type: 'critical', title: 'Edge Hub Reset Link', body: 'Gateway 3 connection speed initialized.' }
                    ]);
                    triggerToast('info', 'Refreshed system diagnostic alerts list');
                  }}
                  className="block mx-auto mt-2 text-primary font-bold text-xs underline"
                >
                  Reset Checklist Cards
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bars & Interactive Sliders */}
        <div 
          ref={indicatorsRef}
          className={`md:col-span-6 bg-surface-card border border-border-subtle rounded-xl p-8 space-y-8 shadow-xs transition-colors duration-300 ${activeSubSection === 'indicators' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div>
              <h4 className="font-headline font-bold text-lg text-on-surface">Indicators &amp; Controls</h4>
              <p className="text-xs text-on-surface-variant">Standard telemetry gauge monitoring progress</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Storage bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-on-surface font-headline uppercase tracking-wider">Cloud Storage Capacity</span>
                <span className="text-xs font-bold text-primary">75% (7.5 TB / 10 TB)</span>
              </div>
              <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-primary rounded-full w-[75%] transition-all duration-500" />
              </div>
            </div>

            {/* Project complete bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-on-surface font-headline uppercase tracking-wider">System KPI Integration</span>
                <span className="text-xs font-bold text-status-success">42% Complete</span>
              </div>
              <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-status-success rounded-full w-[42%] transition-all duration-500" />
              </div>
            </div>

            {/* Interactive Sliders matching image 5 layout */}
            <div className="space-y-4 pt-4 border-t border-border-subtle">
              <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">
                Telemetry Sliders: {sliderValue}%
              </span>
              <div className="relative w-full py-4 flex flex-col gap-2">
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                  className="w-full h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-primary border-none focus:outline-hidden"
                />
                
                {/* Visual annotations matching 0%, 60%, 100% */}
                <div className="flex justify-between text-[10px] text-outline font-black uppercase font-mono tracking-widest mt-1">
                  <span>0% (Min)</span>
                  <span className={sliderValue >= 55 && sliderValue <= 65 ? 'text-primary font-black scale-110' : ''}>60% (Limit)</span>
                  <span>100% (Saturated)</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Standard Pagination / Toggle View Selection selection card */}
        <div 
          ref={paginationRef}
          className={`md:col-span-6 bg-surface-card border border-border-subtle rounded-xl p-8 space-y-8 shadow-xs transition-colors duration-300 ${activeSubSection === 'pagination' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div>
              <h4 className="font-headline font-bold text-lg text-on-surface">Pagination &amp; Sorting Selection</h4>
              <p className="text-xs text-on-surface-variant">Page indexes and display switches</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* Standard Pagination matching page selector strictly from layout */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Active Table Index Paging</span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    if (activePage > 1) {
                      setActivePage(activePage - 1);
                      triggerToast('info', `Index back paged to: ${activePage - 1}`);
                    }
                  }}
                  disabled={activePage === 1}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-subtle hover:bg-surface-container transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-on-surface"
                >
                  <ChevronLeft size={16} />
                </button>
                {[1, 2, 3].map(item => (
                  <button
                    key={item}
                    onClick={() => {
                      setActivePage(item);
                      triggerToast('info', `Page view locked to index: ${item}`);
                    }}
                    className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition-all text-xs ${
                      activePage === item
                        ? 'bg-primary text-white shadow-md'
                        : 'border border-border-subtle hover:bg-surface-container-low text-on-surface'
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <span className="px-2 text-outline text-xs">...</span>
                <button
                  onClick={() => {
                    setActivePage(12);
                    triggerToast('info', 'Page view locked to end-terminal page: 12');
                  }}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold border ${
                    activePage === 12 
                      ? 'bg-primary text-white' 
                      : 'border-border-subtle hover:bg-surface-container-low text-on-surface text-xs'
                  }`}
                >
                  12
                </button>
                <button
                  onClick={() => {
                    if (activePage < 12) {
                      setActivePage(activePage + 1);
                      triggerToast('info', `Index forward paged to: ${activePage + 1}`);
                    }
                  }}
                  disabled={activePage === 12}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-border-subtle hover:bg-surface-container transition-colors disabled:opacity-30"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Badge & Chip Indicators */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Badge &amp; Chip Indicators</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'NEW FEATURE', color: 'bg-primary-container/20 text-primary border-primary/20' },
                  { label: 'URGENT', color: 'bg-status-critical/15 text-status-critical border-status-critical/20' },
                  { label: 'VERIFIED', color: 'bg-status-success/15 text-status-success border-status-success/20' },
                  { label: 'PENDING', color: 'bg-status-warning/15 text-status-warning border-status-warning/20' }
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={() => toggleBadge(item.label)}
                    className={`px-3 py-1 border rounded-full text-[10px] font-black tracking-wider transition-all select-none flex items-center gap-1.5 ${item.color} ${
                      badgeHighlights[item.label] 
                        ? 'ring-2 ring-primary scale-105 saturate-150 shadow-xs font-headline' 
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    {badgeHighlights[item.label] && (
                      <span className="w-1.5 h-1.5 bg-current rounded-full" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle view selections */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-on-surface-variant block uppercase tracking-wider">Layout View Selection</span>
              <div className="inline-flex p-1 bg-surface-container rounded-xl border border-border-subtle">
                <button
                  onClick={() => {
                    setViewType('grid');
                    triggerToast('success', 'Layout state configured: Grid layout');
                  }}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                    viewType === 'grid'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <Grid size={14} /> Grid View
                </button>
                <button
                  onClick={() => {
                    setViewType('list');
                    triggerToast('success', 'Layout state configured: Linear List layout');
                  }}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                    viewType === 'list'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <List size={14} /> List View
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
