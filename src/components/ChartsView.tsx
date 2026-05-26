import React, { useState, useEffect, useRef } from 'react';
import { 
  Download, 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  CircleDot, 
  RefreshCw,
  Search,
  CheckCircle,
  Clock,
  X
} from 'lucide-react';
import { ActivityLog } from '../types';

interface ChartsViewProps {
  searchQuery: string;
  activeSubSection?: string;
}

export default function ChartsView({ searchQuery, activeSubSection }: ChartsViewProps) {
  // References for scrolling
  const flotRef = useRef<HTMLDivElement>(null);
  const easypieRef = useRef<HTMLDivElement>(null);
  const chartjsRef = useRef<HTMLDivElement>(null);
  const rickshawRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSubSection) {
      let targetRef: React.RefObject<HTMLDivElement | null> | null = null;
      if (activeSubSection === 'flot') targetRef = flotRef;
      if (activeSubSection === 'easypie') targetRef = easypieRef;
      if (activeSubSection === 'chartjs') targetRef = chartjsRef;
      if (activeSubSection === 'rickshaw') targetRef = rickshawRef;

      if (targetRef && targetRef.current) {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeSubSection]);

  // ANIMATED RICKSHAW HEARTBEA DATA
  const [latencyVal, setLatencyVal] = useState<number>(124);
  const [latencyStatus, setLatencyStatus] = useState<'normal' | 'warn'>('normal');
  const [waveOffset, setWaveOffset] = useState<number>(0);

  useEffect(() => {
    const statusInterval = setInterval(() => {
      // Simulate real-time streaming ping jitter
      const nextPing = Math.floor(118 + Math.random() * 25);
      setLatencyVal(nextPing);
      setLatencyStatus(nextPing > 135 ? 'warn' : 'normal');
    }, 1500);

    const waveInterval = setInterval(() => {
      // Offset wave dynamically for floating background curves
      setWaveOffset(prev => (prev + 5) % 1000);
    }, 45);

    return () => {
      clearInterval(statusInterval);
      clearInterval(waveInterval);
    };
  }, []);

  // INTERACTIVE REVENUE BAR CHART
  const [selectedMonth, setSelectedMonth] = useState<string | null>('May');
  const monthlyRevenue: Record<string, { actual: number; target: number }> = {
    'Jan': { actual: 42, target: 40 },
    'Feb': { actual: 38, target: 45 },
    'Mar': { actual: 55, target: 50 },
    'Apr': { actual: 48, target: 50 },
    'May': { actual: 62, target: 55 },
    'Jun': { actual: 58, target: 60 }
  };

  // EASYPIE KPI METRICS HOVER/MUTATOR ACTIONS
  const [kpiLoad, setKpiLoad] = useState(75);
  const [kpiConv, setKpiConv] = useState(40);
  const [kpiBounce, setKpiBounce] = useState(20);
  const [kpiRetention, setKpiRetention] = useState(92);

  const mutateKPI = (selector: string) => {
    if (selector === 'load') setKpiLoad(Math.floor(65 + Math.random() * 25));
    if (selector === 'conv') setKpiConv(Math.floor(30 + Math.random() * 20));
    if (selector === 'bounce') setKpiBounce(Math.floor(15 + Math.random() * 15));
    if (selector === 'retention') setKpiRetention(Math.floor(85 + Math.random() * 12));
  };

  // LOGS TABLE FILTER & LIVE ROW MUTATION
  const [logs, setLogs] = useState<ActivityLog[]>([
    { id: '1', source: 'Edge-Gateway-01', status: 'ACTIVE', timeLabel: '2 mins ago', volume: '1.4 GB' },
    { id: '2', source: 'Cloud-Storage-B', status: 'PENDING', timeLabel: '12 mins ago', volume: '842 MB' },
    { id: '3', source: 'User-Auth-Micro', status: 'ACTIVE', timeLabel: '45 mins ago', volume: '2.1 GB' },
    { id: '4', source: 'Main-DB-Cluster', status: 'FAILED', timeLabel: '1 hr ago', volume: '0.0 GB' }
  ]);
  const [activeStatusFilter, setActiveStatusFilter] = useState<'ALL' | 'ACTIVE' | 'PENDING' | 'FAILED'>('ALL');

  // REPORT EXPORT OVERLAYS
  const [exportingState, setExportingState] = useState<'idle' | 'rendering' | 'downloaded'>('idle');

  const triggerExport = () => {
    setExportingState('rendering');
    setTimeout(() => {
      setExportingState('downloaded');
      setTimeout(() => {
        setExportingState('idle');
      }, 1500);
    }, 2000);
  };

  // NEW REPORT OVERLAY
  const [showConfigReportModal, setShowConfigReportModal] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportKPI, setReportKPI] = useState('load');

  const addTelemetryLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle) return;
    const added: ActivityLog = {
      id: Math.random().toString(),
      source: reportTitle,
      status: 'ACTIVE',
      timeLabel: 'Just now',
      volume: '1.0 GB'
    };
    setLogs([added, ...logs]);
    setReportTitle('');
    setShowConfigReportModal(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Visual Analytics Welcome Header with Actions */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Visual Analytics Suite</h3>
          <p className="text-on-surface-variant max-w-xl mt-1 text-sm">
            Comprehensive business intelligence telemetry matching industry-standard rickshaw, chartjs, and flot specifications.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button 
            disabled={exportingState !== 'idle'}
            onClick={triggerExport}
            className="px-4 py-2 border border-border-subtle hover:bg-surface-container rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all bg-white disabled:opacity-50 disabled:cursor-not-allowed text-on-surface"
          >
            <Download size={14} /> 
            {exportingState === 'idle' ? 'Export PDF' : exportingState === 'rendering' ? 'Generating Report...' : 'PDF Saved!'}
          </button>
          <button 
            onClick={() => setShowConfigReportModal(true)}
            className="px-4 py-2 bg-primary hover:bg-primary/95 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
          >
            <Plus size={14} /> New Node Logger
          </button>
        </div>
      </section>

      {/* Grid of chart modules */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Flot interactive Revenue Forecase (Large Area Block) */}
        <div 
          ref={flotRef}
          className={`md:col-span-8 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-xs flex flex-col justify-between transition-colors duration-300 ${activeSubSection === 'flot' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-border-subtle mb-6">
            <div>
              <h4 className="font-headline font-bold text-md text-on-surface">Revenue Forecast (Flot Engine)</h4>
              <p className="text-xs text-on-surface-variant">Hover columns below to review actual vs target variables</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold text-on-surface-variant select-none">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" /> Actual 
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary" /> Target
              </span>
            </div>
          </div>

          {/* Interactive Bar Chart using direct layout properties */}
          <div className="h-64 flex items-end justify-between gap-3 relative pt-10">
            {/* Grid background lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8 pt-10">
              <div className="border-t border-dashed border-border-subtle/80 w-full" />
              <div className="border-t border-dashed border-border-subtle/80 w-full" />
              <div className="border-t border-dashed border-border-subtle/80 w-full" />
              <div className="border-t border-border-subtle w-full" />
            </div>

            {/* Simulated bar columns */}
            {Object.entries(monthlyRevenue).map(([month, val]) => {
              const isSelected = selectedMonth === month;
              const actualPct = (val.actual / 70) * 100;
              const targetPct = (val.target / 70) * 100;
              return (
                <div 
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end z-10"
                >
                  <div className="w-full flex items-end gap-1.5 justify-center h-full">
                    {/* Actual Bar */}
                    <div 
                      style={{ height: `${actualPct}%` }}
                      className={`w-4/12 rounded-t-xs transition-all duration-300 ${
                        isSelected 
                          ? 'bg-primary shadow-lg saturate-120' 
                          : 'bg-primary/45 group-hover:bg-primary/70'
                      }`}
                    />
                    {/* Target Bar */}
                    <div 
                      style={{ height: `${targetPct}%` }}
                      className={`w-4/12 rounded-t-xs transition-all duration-300 ${
                        isSelected 
                          ? 'bg-secondary shadow-lg saturate-120' 
                          : 'bg-secondary/40 group-hover:bg-secondary/60'
                      }`}
                    />
                  </div>
                  <span className={`text-[10px] font-black tracking-widest mt-2 uppercase ${isSelected ? 'text-primary' : 'text-outline'}`}>
                    {month}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Detailed readout of active selection */}
          {selectedMonth && (
            <div className="bg-surface-container-low p-4 rounded-lg border border-border-subtle flex justify-between items-center mt-6 animate-in slide-in-from-top-1 duration-150">
              <div>
                <p className="text-[10px] font-black text-outline uppercase">METRIC READOUT: {selectedMonth.toUpperCase()} 2026</p>
                <div className="flex gap-4 mt-2">
                  <p className="text-sm font-bold text-on-background">Actual Total: <span className="text-primary font-headline font-black">${monthlyRevenue[selectedMonth].actual}k</span></p>
                  <p className="text-sm font-bold text-on-surface-variant">Target Cap: <span className="text-secondary font-headline font-black">${monthlyRevenue[selectedMonth].target}k</span></p>
                </div>
              </div>
              <span className="flex items-center gap-1 text-xs font-bold text-status-success bg-status-success/10 px-2 py-1 rounded">
                <TrendingUp size={14} /> +12.5% Target Variance
              </span>
            </div>
          )}
        </div>

        {/* Performance EasyPie circular KPI charts */}
        <div 
          ref={easypieRef}
          className={`md:col-span-4 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-xs flex flex-col justify-between transition-colors duration-300 ${activeSubSection === 'easypie' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="border-b border-border-subtle pb-4 mb-6">
            <h4 className="font-headline font-bold text-md text-on-surface">Performance KPIs (EasyPie)</h4>
            <p className="text-xs text-on-surface-variant">Click each circular gauge below to simulate system data changes</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* KPI 1 */}
            <div 
              onClick={() => mutateKPI('load')}
              className="flex flex-col items-center p-3 bg-surface-container-low/30 rounded-xl hover:bg-surface-container-low cursor-pointer transition-colors group"
            >
              <div className="relative w-20 h-20 mb-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="transparent" stroke="#eceef0" strokeWidth="6" />
                  <circle 
                    cx="40" cy="40" r="32" 
                    fill="transparent" 
                    stroke="#0061a4" 
                    strokeWidth="6"
                    strokeDasharray={201}
                    strokeDashoffset={201 - (201 * kpiLoad) / 100}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-headline font-black text-sm text-on-surface">
                  {kpiLoad}%
                </div>
              </div>
              <span className="text-[10px] font-black text-outline uppercase tracking-wider group-hover:text-primary transition-colors">Server Load</span>
            </div>

            {/* KPI 2 */}
            <div 
              onClick={() => mutateKPI('conv')}
              className="flex flex-col items-center p-3 bg-surface-container-low/30 rounded-xl hover:bg-surface-container-low cursor-pointer transition-colors group"
            >
              <div className="relative w-20 h-20 mb-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="transparent" stroke="#eceef0" strokeWidth="6" />
                  <circle 
                    cx="40" cy="40" r="32" 
                    fill="transparent" 
                    stroke="#4CAF50" 
                    strokeWidth="6"
                    strokeDasharray={201}
                    strokeDashoffset={201 - (201 * kpiConv) / 100}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-headline font-black text-sm text-on-surface">
                  {kpiConv}%
                </div>
              </div>
              <span className="text-[10px] font-black text-outline uppercase tracking-wider group-hover:text-status-success transition-colors">Conversion</span>
            </div>

            {/* KPI 3 */}
            <div 
              onClick={() => mutateKPI('bounce')}
              className="flex flex-col items-center p-3 bg-surface-container-low/30 rounded-xl hover:bg-surface-container-low cursor-pointer transition-colors group"
            >
              <div className="relative w-20 h-20 mb-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="transparent" stroke="#eceef0" strokeWidth="6" />
                  <circle 
                    cx="40" cy="40" r="32" 
                    fill="transparent" 
                    stroke="#F44336" 
                    strokeWidth="6"
                    strokeDasharray={201}
                    strokeDashoffset={201 - (201 * kpiBounce) / 100}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-headline font-black text-sm text-on-surface">
                  {kpiBounce}%
                </div>
              </div>
              <span className="text-[10px] font-black text-outline uppercase tracking-wider group-hover:text-status-critical transition-colors">Bounce Rate</span>
            </div>

            {/* KPI 4 */}
            <div 
              onClick={() => mutateKPI('retention')}
              className="flex flex-col items-center p-3 bg-surface-container-low/30 rounded-xl hover:bg-surface-container-low cursor-pointer transition-colors group"
            >
              <div className="relative w-20 h-20 mb-2">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" fill="transparent" stroke="#eceef0" strokeWidth="6" />
                  <circle 
                    cx="40" cy="40" r="32" 
                    fill="transparent" 
                    stroke="#FF9800" 
                    strokeWidth="6"
                    strokeDasharray={201}
                    strokeDashoffset={201 - (201 * kpiRetention) / 100}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-headline font-black text-sm text-on-surface">
                  {kpiRetention}%
                </div>
              </div>
              <span className="text-[10px] font-black text-outline uppercase tracking-wider group-hover:text-status-warning transition-colors">Retention</span>
            </div>
          </div>
        </div>

        {/* Rickshaw Real-time area streaming */}
        <div 
          ref={rickshawRef}
          className={`col-span-12 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-xs flex flex-col transition-colors duration-300 ${activeSubSection === 'rickshaw' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <div>
              <h4 className="font-headline font-bold text-md text-on-surface">Network Throughput (Rickshaw Stacked area)</h4>
              <p className="text-xs text-on-surface-variant">Heartbeat network latency logs rendered on pulsing canvas flow</p>
            </div>
            <div className="flex items-center gap-3 text-xs select-none">
              <span className="flex items-center gap-1 text-on-surface font-bold">
                <span className="w-3 h-3 rounded bg-primary-light" /> Internal
              </span>
              <span className="flex items-center gap-1 text-on-surface font-bold">
                <span className="w-3 h-3 rounded bg-secondary" /> External
              </span>
            </div>
          </div>

          {/* Animated SVG Stream Curve */}
          <div className="h-44 w-full bg-surface-container-low rounded-lg overflow-hidden relative border border-border-subtle">
            <svg 
              className="absolute inset-0 w-full h-full" 
              preserveAspectRatio="none" 
              viewBox="0 0 1000 200"
            >
              {/* Internal path simulated */}
              <path 
                d={`M 0,200 L 0,150 
                    Q 150,${120 + Math.sin(waveOffset / 10) * 15} 300,${160 + Math.cos(waveOffset / 20) * 10} 
                    T 600,${170 + Math.sin(waveOffset / 15) * 8} 
                    T 800,${130 + Math.cos(waveOffset / 12) * 15} 
                    T 1000,165 
                    L 1000,200 Z`} 
                fill="#2196f3" 
                fillOpacity="0.15" 
                className="transition-all duration-300"
              />
              {/* External paths */}
              <path 
                d={`M 0,200 L 0,175 
                    Q 200,${140 + Math.cos(waveOffset / 15) * 12} 350,${180 + Math.sin(waveOffset / 10) * 10} 
                    T 700,${160 + Math.cos(waveOffset / 22) * 12} 
                    T 900,${185 + Math.sin(waveOffset / 8) * 6} 
                    T 1000,175 
                    L 1000,200 Z`} 
                fill="#466270" 
                fillOpacity="0.30" 
                className="transition-all duration-300"
              />
            </svg>
            
            {/* Live readout tooltip overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className={`px-4 py-1.5 rounded-full text-xs font-black border tracking-wider transition-all duration-300 shadow-md ${
                latencyStatus === 'warn' 
                  ? 'bg-status-warning text-white border-status-warning' 
                  : 'bg-white text-on-surface border-border-subtle'
              }`}>
                LIVE TELEMETRY: {latencyVal} ms
              </span>
            </div>
          </div>
        </div>

        {/* Chart.js Department Allocation (Concentric Polar loop) */}
        <div 
          ref={chartjsRef}
          className={`col-span-12 md:col-span-6 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-xs flex flex-col justify-between transition-colors duration-300 ${activeSubSection === 'chartjs' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="border-b border-border-subtle pb-4 mb-6">
            <h4 className="font-headline font-bold text-md text-[#191c1e]">Department Allocation (Chart.js Engine)</h4>
            <p className="text-xs text-on-surface-variant">Concentric telemetry alignment across divisions</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-44 h-44 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Ring 1 - Engineering 42% */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#eceef0" strokeWidth="6" />
                <circle 
                  cx="50" cy="50" r="40" 
                  fill="none" 
                  stroke="#2196f3" 
                  strokeWidth="6" 
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 * (1 - 0.42)}
                  className="transition-all duration-1000"
                />

                {/* Ring 2 - Marketing 28% */}
                <circle cx="50" cy="50" r="30" fill="none" stroke="#eceef0" strokeWidth="6" />
                <circle 
                  cx="50" cy="50" r="30" 
                  fill="none" 
                  stroke="#4CAF50" 
                  strokeWidth="6" 
                  strokeDasharray="188.4"
                  strokeDashoffset={188.4 * (1 - 0.28)}
                  className="transition-all duration-1000"
                />

                {/* Ring 3 - Research 30% */}
                <circle cx="50" cy="50" r="20" fill="none" stroke="#eceef0" strokeWidth="6" />
                <circle 
                  cx="50" cy="50" r="20" 
                  fill="none" 
                  stroke="#FF9800" 
                  strokeWidth="6" 
                  strokeDasharray="125.6"
                  strokeDashoffset={125.6 * (1 - 0.30)}
                  className="transition-all duration-1000"
                />
              </svg>
            </div>

            <div className="flex-1 w-full space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2 font-bold"><span className="w-2.5 h-2.5 rounded bg-primary-light" /> Engineering</span>
                  <span className="font-mono font-black">42%</span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-light h-full rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2 font-bold"><span className="w-2.5 h-2.5 rounded bg-status-success" /> Marketing Team</span>
                  <span className="font-mono font-black">28%</span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div className="bg-status-success h-full rounded-full" style={{ width: '28%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2 font-bold"><span className="w-2.5 h-2.5 rounded bg-status-warning" /> Research Labs</span>
                  <span className="font-mono font-black">30%</span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div className="bg-status-warning h-full rounded-full" style={{ width: '30%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live filtered table Activity Logs */}
        <div className="col-span-12 md:col-span-6 bg-surface-card border border-border-subtle rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
          <div className="p-6 border-b border-border-subtle bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-headline font-bold text-md text-on-surface">Recent Activity Logs</h4>
              <p className="text-xs text-on-surface-variant">Live cluster logging metrics</p>
            </div>
            
            {/* Table status selector filter */}
            <div className="flex flex-wrap gap-1 bg-surface-container rounded-lg p-0.5 border text-[10px] font-black uppercase tracking-wider">
              {['ALL', 'ACTIVE', 'PENDING', 'FAILED'].map(fl => (
                <button
                  key={fl}
                  onClick={() => setActiveStatusFilter(fl as any)}
                  className={`px-2.5 py-1 rounded-md transition-all ${
                    activeStatusFilter === fl 
                      ? 'bg-white text-primary shadow-xs' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {fl}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-bold border-b border-border-subtle uppercase tracking-wider text-[10px]">
                  <th className="px-6 py-3 font-bold">Source Node</th>
                  <th className="px-6 py-3 font-bold">Health Status</th>
                  <th className="px-6 py-3 font-bold">Timestamp</th>
                  <th className="px-6 py-3 font-bold text-right">Yield Volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {logs
                  .filter(l => activeStatusFilter === 'ALL' || l.status === activeStatusFilter)
                  .filter(l => searchQuery === '' || l.source.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((log) => (
                    <tr 
                      key={log.id} 
                      className="hover:bg-surface-container-low transition-colors"
                    >
                      <td className="px-6 py-3.5 font-bold text-on-surface">
                        {log.source}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase ${
                          log.status === 'ACTIVE' 
                            ? 'bg-status-success/10 text-status-success' 
                            : log.status === 'PENDING' 
                              ? 'bg-status-warning/10 text-status-warning' 
                              : 'bg-status-critical/10 text-status-critical'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-on-surface-variant">
                        {log.timeLabel}
                      </td>
                      <td className="px-6 py-3.5 text-right font-mono text-xs font-medium text-on-surface">
                        {log.volume}
                      </td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 bg-surface-container-lowest text-center border-t border-border-subtle">
            <button className="text-primary font-bold text-xs hover:underline uppercase tracking-wide">
              Secure SSH Port Tunnel Open
            </button>
          </div>
        </div>

      </div>

      {/* NEW REPORT MODULE BACKEND */}
      {showConfigReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-card rounded-xl border border-border-subtle shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface flex items-center gap-2">
                <Plus className="text-primary" size={20} /> Register Logger Node
              </h3>
              <button onClick={() => setShowConfigReportModal(false)} className="text-outline hover:text-primary p-1">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={addTelemetryLog} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-outline block mb-1">NODE SOURCE IDENTIFIER</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. AWS-Billing-Micro-02"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-outline block mb-1 font-sans">CORRELATION FACTOR</label>
                <select 
                  value={reportKPI}
                  onChange={(e) => setReportKPI(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs"
                >
                  <option value="load">Server CPU Load percentage</option>
                  <option value="conv">Organic Conversion metrics</option>
                  <option value="bounce">User Bounce rate tracker</option>
                </select>
              </div>
              <div className="pt-2 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowConfigReportModal(false)}
                  className="flex-1 bg-surface-container py-2.5 rounded-lg text-xs font-bold hover:bg-surface-container-high text-on-surface"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary text-white py-2.5 rounded-lg text-xs font-bold hover:brightness-110 shadow-md"
                >
                  Add Active Node
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPORTING ANIMATION LIGHTBOX */}
      {exportingState === 'rendering' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-xl border p-8 shadow-2xl text-center space-y-4 animate-in zoom-in-95 duration-200">
            <RefreshCw className="animate-spin text-primary mx-auto" size={32} />
            <h4 className="font-headline font-bold text-md text-on-surface">Compiling Analytic Vectors</h4>
            <p className="text-xs text-on-surface-variant max-w-xs leading-normal">
              Running math pipelines to aggregate easyPie circular KPIs, flot bar indexes, and department allocations into custom PDF buffers.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
