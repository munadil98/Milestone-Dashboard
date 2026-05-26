import React, { useState } from 'react';
import { Menu, Search, Bell, Settings, Eye, CheckCircle, Info, RefreshCw } from 'lucide-react';
import { DashboardTab } from '../types';

interface HeaderProps {
  currentTab: DashboardTab;
  onHamburgerClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onTabChange: (tab: DashboardTab) => void;
  unreadCount?: number;
  onClearNotifications?: () => void;
}

export default function Header({
  currentTab,
  onHamburgerClick,
  searchQuery,
  onSearchChange,
  onTabChange,
  unreadCount = 3,
  onClearNotifications
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const getBreadcrumbs = () => {
    switch (currentTab) {
      case 'apps':
        return { parent: 'Dashboard', child: 'Apps' };
      case 'components':
        return { parent: 'Dashboard', child: 'Components' };
      case 'charts':
        return { parent: 'Dashboard', child: 'Charts' };
      case 'maps':
        return { parent: 'Dashboard', child: 'Maps' };
      case 'extras':
        return { parent: 'Dashboard', child: 'Extras' };
      default:
        return { parent: 'Dashboard', child: 'Analytics' };
    }
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-header-height sticky top-0 w-full bg-white/85 backdrop-blur-md border-b border-stone-200/80 flex items-center justify-between px-6 md:px-8 z-30">
      {/* Off-canvas Trigger & Breadcrumb Navigation Link */}
      <div className="flex items-center gap-4">
        <button
          onClick={onHamburgerClick}
          className="p-1 rounded-full text-[#83917F] hover:bg-stone-200/50 md:hidden"
        >
          <Menu size={24} />
        </button>
        <div className="flex items-center text-sm md:text-md gap-1">
          <span 
            onClick={() => onTabChange('apps')}
            className="text-stone-500 font-medium cursor-pointer hover:underline hover:text-stone-800 transition-all font-sans"
          >
            {breadcrumbs.parent}
          </span>
          <span className="text-stone-300">/</span>
          <span className="text-stone-800 font-bold font-headline">
            {breadcrumbs.child}
          </span>
        </div>
      </div>

      {/* Utilities Grouping */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Dynamic Search Box */}
        <div className="relative hidden md:flex items-center bg-[#F2EDE4]/50 px-4 py-1.5 rounded-full border border-stone-200/70 focus-within:border-[#83917F] focus-within:ring-2 focus-within:ring-[#83917F]/15 transition-all w-60 lg:w-80">
          <Search size={16} className="text-stone-400 shrink-0" />
          <input
            type="text"
            placeholder="Search your indoor garden details..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent border-none focus:outline-hidden text-sm w-full ml-2 text-stone-800 placeholder:text-stone-400 focus:ring-0"
          />
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          {/* Mobile search indicator */}
          <button 
            className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-low md:hidden"
            onClick={() => onTabChange('apps')}
          >
            <Search size={20} />
          </button>

          {/* Notifications Icon (Dropdown) */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-primary relative transition-colors"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-status-critical text-white rounded-full text-[9px] font-black flex items-center justify-center animate-pulse border border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Menu Card */}
            {showNotifications && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowNotifications(false)} 
                />
                <div className="absolute right-0 mt-2 w-80 bg-surface-card border border-border-subtle shadow-xl rounded-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-3 border-b border-border-subtle bg-surface-container-low flex justify-between items-center">
                    <span className="font-headline font-bold text-on-background text-sm">
                      Recent System Notifications
                    </span>
                    <span className="text-[10px] font-bold text-primary uppercase">
                      Live Gateway
                    </span>
                  </div>
                  <div className="divide-y divide-border-subtle max-h-64 overflow-y-auto custom-scrollbar">
                    {unreadCount > 0 ? (
                      <>
                        <div className="p-3 hover:bg-surface-container-low flex gap-3 cursor-pointer">
                          <div className="p-1.5 bg-status-success/15 rounded-lg text-status-success h-fit">
                            <CheckCircle size={16} />
                          </div>
                          <div>
                            <p className="font-bold text-xs text-on-surface">Data export completed</p>
                            <p className="text-[10px] text-on-surface-variant mt-0.5">Report #9842 successfully rendered as PDF</p>
                          </div>
                        </div>
                        <div className="p-3 hover:bg-surface-container-low flex gap-3 cursor-pointer">
                          <div className="p-1.5 bg-status-info/15 rounded-lg text-status-info h-fit">
                            <Info size={16} />
                          </div>
                          <div>
                            <p className="font-bold text-xs text-on-surface">Scheduled upgrade</p>
                            <p className="text-[10px] text-on-surface-variant mt-0.5">Database scaling active in 4h</p>
                          </div>
                        </div>
                        <div className="p-3 hover:bg-surface-container-low flex gap-3 cursor-pointer">
                          <div className="p-1.5 bg-status-warning/15 rounded-lg text-status-warning h-fit">
                            <RefreshCw size={16} />
                          </div>
                          <div>
                            <p className="font-bold text-xs text-on-surface">Edge connection warning</p>
                            <p className="text-[10px] text-on-surface-variant mt-0.5">Sentry tower ping latency exceeded 120ms</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="p-4 text-center text-xs text-outline">
                        No unread alert telemetry logs.
                      </div>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <div className="px-4 py-2 border-t border-border-subtle text-center bg-surface-container-lowest">
                      <button
                        onClick={() => {
                          if (onClearNotifications) onClearNotifications();
                          setShowNotifications(false);
                        }}
                        className="text-[11px] font-bold text-primary hover:underline"
                      >
                        Clear System Alerts
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <button 
            onClick={() => onTabChange('extras')}
            className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors"
          >
            <Settings size={20} />
          </button>
        </div>

        {/* User shortcut */}
        <div 
          onClick={() => onTabChange('extras')}
          className="w-8 h-8 rounded-full bg-primary-container text-white font-bold text-xs flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all shadow-inner"
        >
          JD
        </div>
      </div>
    </header>
  );
}
