import React, { useState } from 'react';
import { 
  Lock, 
  Key, 
  Unlock, 
  Info, 
  Check, 
  Printer, 
  Clock, 
  CheckCircle, 
  Mail, 
  AlertCircle, 
  LogIn, 
  UserPlus, 
  Sparkles,
  RefreshCw,
  X
} from 'lucide-react';

interface ExtrasViewProps {
  onSessionLockChange?: (isLocked: boolean) => void;
  isSessionLocked?: boolean;
}

export default function ExtrasView({ onSessionLockChange, isSessionLocked = false }: ExtrasViewProps) {
  // LOCK SCREEN PASSWORD PERSISTENCE
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  // PRICING MATRIX STATE
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');

  // AUTH STATE MOCKS
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [mockEmail, setMockEmail] = useState('');
  const [mockPass, setMockPass] = useState('');
  const [authSuccessToast, setAuthSuccessToast] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSuccessToast(true);
    setTimeout(() => {
      setAuthSuccessToast(false);
      setMockEmail('');
      setMockPass('');
    }, 2500);
  };

  const verifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin') {
      setPasswordError(false);
      setPasswordInput('');
      if (onSessionLockChange) onSessionLockChange(false);
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 2000);
    }
  };

  const triggerLocalLock = () => {
    if (onSessionLockChange) {
      onSessionLockChange(true);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* If global session lock is active, render the full immersive lockscreen block */}
      {isSessionLocked ? (
        <div className="bg-surface-card border border-border-subtle rounded-xl max-w-md mx-auto p-8 shadow-2xl text-center space-y-6 mt-12 animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 bg-primary-container text-primary rounded-full flex items-center justify-center mx-auto shadow-inner relative group cursor-pointer hover:rotate-12 transition-transform">
            <Lock size={28} />
          </div>
          <div>
            <h4 className="font-headline font-black text-2xl text-on-surface">Admin Session Locked</h4>
            <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-2 leading-relaxed">
              Security protocols require you to input the administrator password. Enter <span className="font-mono font-black text-primary bg-primary/15 px-1 rounded">admin</span> to unlock.
            </p>
          </div>

          <form onSubmit={verifyPassword} className="space-y-4">
            <div className="relative">
              <Key className="absolute left-3.5 top-2.5 text-outline" size={16} />
              <input 
                type="password"
                required
                placeholder="Enter password..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`w-full bg-white border ${
                  passwordError ? 'border-status-critical focus:border-status-critical animate-shake' : 'border-border-subtle focus:border-primary'
                } rounded-lg pl-10 pr-4 py-2 text-xs focus:outline-hidden text-center text-on-background font-sans`}
              />
            </div>
            
            {passwordError && (
              <p className="text-[10px] text-status-critical font-bold uppercase tracking-wider animate-pulse flex items-center justify-center gap-1">
                <AlertCircle size={12} /> Verification Code Declined
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md text-center"
            >
              <Unlock size={14} /> Unlock Dashboard Session
            </button>
          </form>
        </div>
      ) : (
        <>
          {/* Welcome Header */}
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Extended Functionality</h3>
              <p className="text-on-surface-variant max-w-xl mt-1 text-sm">
                Custom utility components, password lockscreen triggers, dynamic packaging grids, and transactional invoice templates.
              </p>
            </div>
            <button
              onClick={triggerLocalLock}
              className="px-4 py-2 bg-inverse-surface text-inverse-on-surface rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all hover:scale-103 shadow-md border-none"
            >
              <Lock size={14} /> Lock Dashboard Now
            </button>
          </section>

          {/* Interactive elements GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Pricing Matrix Table card (Col Span 8) */}
            <div className="lg:col-span-8 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-xs flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border-subtle pb-4 mb-6 gap-2">
                <div>
                  <h4 className="font-headline font-bold text-md text-[#1a1c1e]">Admin Infrastructure Plans</h4>
                  <p className="text-xs text-on-surface-variant">Toggle billing frequency to inspect proportional quotes</p>
                </div>

                {/* Monthly / Yearly cycle check */}
                <div className="inline-flex gap-1 p-0.5 bg-surface-container rounded-lg border text-[10px] font-black uppercase tracking-wider select-none shrink-0">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-3 py-1 rounded-md transition-colors ${billingCycle === 'monthly' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant'}`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('yearly')}
                    className={`px-3 py-1 rounded-md transition-colors ${billingCycle === 'yearly' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant'}`}
                  >
                    Yearly (Save 20%)
                  </button>
                </div>
              </div>

              {/* Three items grids */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Plan 1 */}
                <div 
                  onClick={() => setSelectedPlan('dev')}
                  className={`p-5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                    selectedPlan === 'dev' 
                      ? 'border-primary bg-primary-container/10' 
                      : 'border-border-subtle hover:border-border-subtle/80 hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-4">
                    <span className="text-[10px] font-black tracking-widest text-[#0061a4] uppercase block">Developer Core</span>
                    <h3 className="text-3xl font-black font-headline text-on-background mt-2 leading-none">
                      ${billingCycle === 'monthly' ? '29' : '23'}
                      <span className="text-xs text-on-surface-variant font-medium">/mo</span>
                    </h3>
                    <p className="text-[10px] text-on-surface-variant leading-relaxed">Excellent suite for staging node setups and single developers.</p>
                  </div>
                  <ul className="text-[10px] mt-6 gap-2 flex flex-col font-sans">
                    <li className="flex items-center gap-1.5 text-on-surface-variant font-medium"><Check size={12} className="text-primary font-bold" /> 5 Dedicated Nodes</li>
                    <li className="flex items-center gap-1.5 text-on-surface-variant font-medium"><Check size={12} className="text-primary font-bold" /> Standard Charts</li>
                    <li className="flex items-center gap-1.5 text-on-surface-variant font-medium text-on-surface-variant/40 line-through"><Check size={12} /> Secure Tunnel Server</li>
                  </ul>
                </div>

                {/* Plan 2 */}
                <div 
                  onClick={() => setSelectedPlan('pro')}
                  className={`p-5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                    selectedPlan === 'pro' 
                      ? 'border-primary bg-primary-container/10 scale-102 ring-2 ring-primary/20 shadow-lg' 
                      : 'border-border-subtle hover:border-border-subtle/80 hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black tracking-widest text-[#0061a4] uppercase block">Professional</span>
                      <span className="px-2 py-0.5 bg-primary text-white rounded text-[8px] font-black uppercase">Popular</span>
                    </div>
                    <h3 className="text-3xl font-black font-headline text-on-background mt-2 leading-none">
                      ${billingCycle === 'monthly' ? '79' : '63'}
                      <span className="text-xs text-on-surface-variant font-medium">/mo</span>
                    </h3>
                    <p className="text-[10px] text-on-surface-variant leading-relaxed">Perfect cluster coverage for scaling multi-node stations.</p>
                  </div>
                  <ul className="text-[10px] mt-6 gap-2 flex flex-col font-sans">
                    <li className="flex items-center gap-1.5 text-on-surface-active font-bold"><Check size={12} className="text-primary font-bold" /> 25 Active Nodes</li>
                    <li className="flex items-center gap-1.5 text-on-surface-active font-bold"><Check size={12} className="text-primary font-bold" /> EasyPie Circles</li>
                    <li className="flex items-center gap-1.5 text-on-surface-active font-bold"><Check size={12} className="text-primary font-bold" /> Full SSH Port Tunnels</li>
                  </ul>
                </div>

                {/* Plan 3 */}
                <div 
                  onClick={() => setSelectedPlan('biz')}
                  className={`p-5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                    selectedPlan === 'biz' 
                      ? 'border-primary bg-primary-container/10' 
                      : 'border-border-subtle hover:border-border-subtle/80 hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-4">
                    <span className="text-[10px] font-black tracking-widest text-[#0061a4] uppercase block">Enterprise Hub</span>
                    <h3 className="text-3xl font-black font-headline text-on-background mt-2 leading-none">
                      ${billingCycle === 'monthly' ? '199' : '159'}
                      <span className="text-xs text-on-surface-variant font-medium">/mo</span>
                    </h3>
                    <p className="text-[10px] text-on-surface-variant leading-relaxed">Bespoke integrations customized for high throughput.</p>
                  </div>
                  <ul className="text-[10px] mt-6 gap-2 flex flex-col font-sans">
                    <li className="flex items-center gap-1.5 text-on-surface-variant font-medium"><Check size={12} className="text-primary font-bold" /> Infinite Nodes</li>
                    <li className="flex items-center gap-1.5 text-on-surface-variant font-medium"><Check size={12} className="text-primary font-bold" /> Real-time MAP APIs</li>
                    <li className="flex items-center gap-1.5 text-on-surface-variant font-medium"><Check size={12} className="text-primary font-bold" /> SLA Speed Latency</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Simulated Auth Flow interface (Col Span 4) */}
            <div className="lg:col-span-4 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4 mb-4">
                  <h4 className="font-headline font-bold text-md text-[#191c1e]">Security Credentials Code</h4>
                  <div className="flex bg-surface-container rounded-lg p-0.5 border text-[9px] font-black uppercase tracking-wider select-none shrink-0">
                    <button
                      onClick={() => setAuthMode('login')}
                      className={`px-2 py-0.5 rounded ${authMode === 'login' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant'}`}
                    >
                      Login
                    </button>
                    <button
                      onClick={() => setAuthMode('signup')}
                      className={`px-2 py-0.5 rounded ${authMode === 'signup' ? 'bg-white text-primary shadow-xs' : 'text-on-surface-variant'}`}
                    >
                      Signup
                    </button>
                  </div>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-outline block mb-1">EMAIL ADRESS</label>
                    <input 
                      type="email" 
                      required
                      value={mockEmail}
                      onChange={(e) => setMockEmail(e.target.value)}
                      placeholder="e.g. alex.thorne@milestone.co"
                      className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-outline block mb-1">SECRET KEY (PASSWORD)</label>
                    <input 
                      type="password" 
                      required
                      value={mockPass}
                      onChange={(e) => setMockPass(e.target.value)}
                      placeholder="• • • • • • • •"
                      className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-primary hover:bg-primary/95 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                  >
                    {authMode === 'login' ? <LogIn size={14} /> : <UserPlus size={14} />}
                    {authMode === 'login' ? 'Access Console Area' : 'Register Admin ID'}
                  </button>
                </form>
              </div>

              <div className="bg-primary-container/10 p-3.5 border border-primary/10 rounded-lg mt-6 text-[10px] text-on-surface-variant leading-relaxed">
                <span className="font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider mb-1"><Info size={12} /> SSO Identity Security</span>
                Authorized login accesses the staging SSH gateways in seconds. Sign in checks are purely local.
              </div>
            </div>

            {/* Printable Invoice PDF Sheet template design (Col Span 12) */}
            <div className="lg:col-span-12 bg-white border border-border-subtle rounded-xl p-8 shadow-xs space-y-8 max-w-4xl mx-auto">
              {/* Header of Invoice */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-border-subtle pb-6">
                <div>
                  <h3 className="text-3xl font-black font-headline text-primary tracking-tight leading-none mb-1">MILESTONE CORP</h3>
                  <p className="text-[10px] text-outline font-black font-mono">FINANCIAL STATEMENT LOGS</p>
                  <p className="text-xs text-on-surface-variant mt-2">124 Main Technical Blvd, Suite 24-B<br />San Francisco, CA 94107</p>
                </div>
                <div className="text-left sm:text-right">
                  <h3 className="text-2xl font-black font-headline text-[#191c1e] tracking-tight">Invoice #ML-2026-98</h3>
                  <p className="text-xs text-on-surface-variant mt-1">Date: June 01, 2026</p>
                  <p className="text-xs text-on-surface-variant font-bold mt-1 text-primary">Status: PAID / SETTLED</p>
                </div>
              </div>

              {/* Bill To Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h5 className="text-[10px] font-black text-outline block mb-1 uppercase tracking-wider">Bill Recipient</h5>
                  <p className="text-xs text-on-surface font-semibold">Alex Thorne / Administrator</p>
                  <p className="text-xs text-on-surface-variant mt-1">Acme Edge Dynamics LLC</p>
                  <p className="text-xs text-on-surface-variant">alex.thorne@acmedynamics.org</p>
                </div>
                <div>
                  <h5 className="text-[10px] font-black text-outline block mb-1 uppercase tracking-wider">Payment Protocol</h5>
                  <p className="text-xs text-on-surface font-semibold">Automatic Corporate Subscription Route</p>
                  <p className="text-xs text-on-surface-variant mt-1">Visa Ending in *4984</p>
                  <p className="text-xs text-on-surface-variant">Cleared Date: May 28, 2026</p>
                </div>
              </div>

              {/* Particulars billing details table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-surface-container text-on-surface-variant uppercase text-[10px] font-black tracking-wider border-b border-border-subtle">
                      <th className="px-4 py-3 font-black">Item Particulars</th>
                      <th className="px-4 py-3 font-black text-center">Qty / Vol</th>
                      <th className="px-4 py-3 font-black text-right">Unit Rate</th>
                      <th className="px-4 py-3 font-black text-right">Yield Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    <tr>
                      <td className="px-4 py-3.5 font-bold text-on-surface">Pro License Node Billing Suite</td>
                      <td className="px-4 py-3.5 text-center text-on-surface font-semibold">12 Mo</td>
                      <td className="px-4 py-3.5 text-right font-mono text-on-surface font-semibold">$63.00</td>
                      <td className="px-4 py-3.5 text-right font-mono text-on-surface font-semibold">$756.00</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 font-bold text-on-surface">Edge Sentry Latency Ground-Link Mapping</td>
                      <td className="px-4 py-3.5 text-center text-on-surface font-semibold">1 unit</td>
                      <td className="px-4 py-3.5 text-right font-mono text-on-surface font-semibold">$120.00</td>
                      <td className="px-4 py-3.5 text-right font-mono text-on-surface font-semibold">$120.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Subtotals & Math computations */}
              <div className="flex flex-col items-end pt-4 border-t border-border-subtle">
                <div className="w-64 space-y-2 text-xs">
                  <div className="flex justify-between text-on-surface-variant font-medium">
                    <span>Invoice Subtotal:</span>
                    <span className="font-mono font-semibold">$876.00</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant font-medium">
                    <span>Tax Surcharges (8%):</span>
                    <span className="font-mono font-semibold">$70.08</span>
                  </div>
                  <div className="flex justify-between text-[#191c1e] text-lg border-t border-border-subtle pt-2">
                    <span className="font-headline font-black">Total Charges:</span>
                    <span className="font-headline font-black text-primary">$946.08</span>
                  </div>
                </div>
              </div>

              {/* Printing PDF controls */}
              <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-center bg-surface-container-low p-4 rounded-xl gap-2">
                <span className="text-[10px] text-outline font-black uppercase font-mono">
                  Receipt generated digitally inside secure SSL sandbox environment
                </span>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-primary hover:bg-primary/95 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md active:scale-97 transition-all"
                >
                  <Printer size={14} /> Print Statement Receipt
                </button>
              </div>

            </div>

          </div>
        </>
      )}

      {/* SUCCESS CONFIRMATION MODAL FOR MOCK AUTH */}
      {authSuccessToast && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-xl border p-8 shadow-2xl text-center space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-status-success/15 text-status-success rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle size={24} />
            </div>
            <h4 className="font-headline font-bold text-md text-on-surface">SSO Identification Confirmed</h4>
            <p className="text-xs text-on-surface-variant max-w-xs leading-normal">
              Credential tokens successfully exchanged inside sandbox memory. Tunnels are ready for deployment logs.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
