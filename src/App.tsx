import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AppsView from './components/AppsView';
import ComponentsView from './components/ComponentsView';
import ChartsView from './components/ChartsView';
import MapsView from './components/MapsView';
import ExtrasView from './components/ExtrasView';
import { DashboardTab } from './types';
import { Lock, Undo2 } from 'lucide-react';

export default function App() {
  // Navigation & UI States
  const [currentTab, setCurrentTab] = useState<DashboardTab>('apps');
  const [activeSubSection, setActiveSubSection] = useState<string>('calendar');
  const [isOpenOnMobile, setIsOpenOnMobile] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Immersive Global Passcode Screen Lock
  const [isSessionLocked, setIsSessionLocked] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<boolean>(false);

  // Dynamic notification tracker
  const [unreadNotifications, setUnreadNotifications] = useState<number>(3);

  const handleClearNotifications = () => {
    setUnreadNotifications(0);
  };

  const handleTabChange = (tab: DashboardTab) => {
    setCurrentTab(tab);
    // Auto sync default sub-sections for visual coherence
    if (tab === 'apps') setActiveSubSection('calendar');
    if (tab === 'components') setActiveSubSection('buttons');
    if (tab === 'charts') setActiveSubSection('flot');
    if (tab === 'extras') setActiveSubSection('sessionlock');
  };

  const handleSubSectionChange = (section: string) => {
    setActiveSubSection(section);
  };

  // Lockscreen passcode unlock check
  const handleUnlockSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin') {
      setIsSessionLocked(false);
      setPasswordError(false);
      setPasswordInput('');
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 2000);
    }
  };

  return (
    <div id="dashboard_root_container" className="min-h-screen bg-background text-on-background font-sans transition-all duration-300">
      
      {/* Immersive Lockscreen state overlay blocks the entire application terminal */}
      {isSessionLocked ? (
        <main className="fixed inset-0 z-100 flex flex-col items-center justify-center p-6 bg-radial from-stone-900 via-stone-950 to-neutral-950 select-none">
          {/* Animated light particles and cybernetic background widgets in locks */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(131,145,127,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(131,145,127,0.06)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50" />
          
          <div className="relative w-full max-w-md bg-stone-900 border border-stone-800 text-stone-100 p-8 rounded-3xl shadow-[0_0_50px_rgba(131,145,127,0.15)] space-y-8 animate-in zoom-in-95 duration-200">
            {/* Pulsating Lock emblem */}
            <div className="w-20 h-20 rounded-full bg-primary/20 text-[#E7EBDD] border border-stone-700 flex items-center justify-center mx-auto shadow-inner group cursor-pointer hover:rotate-6 transition-all animate-pulse duration-2000">
              <Lock size={32} />
            </div>

            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold font-headline text-stone-100 tracking-tight italic">Milestone Secure.</h2>
              <p className="text-xs text-stone-400 max-w-xs mx-auto leading-relaxed">
                Security protocols initiated automatically. Enter password <span className="font-mono font-bold text-[#E7EBDD] bg-[#83917F]/25 px-1.5 py-0.5 rounded select-all">admin</span> to resume telemetry monitors.
              </p>
            </div>

            <form onSubmit={handleUnlockSession} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold tracking-widest text-stone-500 uppercase block text-left font-sans">
                  Access Password
                </label>
                <input 
                  type="password"
                  required
                  autoFocus
                  placeholder="• • • • • • • •"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className={`w-full bg-stone-950 border ${
                    passwordError 
                      ? 'border-status-critical focus:ring-status-critical/20' 
                      : 'border-stone-800 focus:border-primary/50 focus:ring-primary/20'
                  } text-white focus:outline-hidden rounded-xl px-4 py-3 text-center text-sm font-semibold tracking-widest focus:ring-4`}
                />
              </div>

              {passwordError && (
                <p className="text-[10px] text-status-critical font-bold uppercase tracking-widest pt-1 flex items-center justify-center gap-1.5 animate-bounce">
                  Verification Code Denied - Retry Lock
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-primary hover:bg-[#9BB096] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-98"
              >
                Access System Console
              </button>
            </form>
          </div>
        </main>
      ) : (
        <>
          {/* Navigation Drawer */}
          <Sidebar
            currentTab={currentTab}
            onTabChange={handleTabChange}
            isOpenOnMobile={isOpenOnMobile}
            setIsOpenOnMobile={setIsOpenOnMobile}
            activeSubSection={activeSubSection}
            onSubSectionChange={handleSubSectionChange}
          />

          {/* Sub Content Containers */}
          <div className="md:pl-[260px] flex flex-col min-h-screen">
            {/* Top Bar Header */}
            <Header
              currentTab={currentTab}
              onHamburgerClick={() => setIsOpenOnMobile(true)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onTabChange={handleTabChange}
              unreadCount={unreadNotifications}
              onClearNotifications={handleClearNotifications}
            />

            {/* Active Rendered Views */}
            <main id="main_content_area" className="flex-grow p-6 md:p-8 max-w-7xl w-full mx-auto space-y-8">
              {currentTab === 'apps' && (
                <AppsView 
                  searchQuery={searchQuery} 
                  activeSubSection={activeSubSection} 
                />
              )}
              {currentTab === 'components' && (
                <ComponentsView 
                  searchQuery={searchQuery} 
                  activeSubSection={activeSubSection} 
                />
              )}
              {currentTab === 'charts' && (
                <ChartsView 
                  searchQuery={searchQuery} 
                  activeSubSection={activeSubSection} 
                />
              )}
              {currentTab === 'maps' && (
                <MapsView 
                  searchQuery={searchQuery} 
                />
              )}
              {currentTab === 'extras' && (
                <ExtrasView 
                  isSessionLocked={isSessionLocked} 
                  onSessionLockChange={setIsSessionLocked} 
                />
              )}
            </main>
            
            {/* Humble Administrative Footer details */}
            <footer className="py-6 border-t bg-surface-container-low/10 text-center text-[10px] text-on-surface-variant/50 font-medium tracking-wide border-border-subtle select-none uppercase font-mono">
              Milestone Workspace Diagnostic Systems // Live Secure SSL Port Connected
            </footer>
          </div>
        </>
      )}

    </div>
  );
}
