import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Component, 
  BarChart3, 
  Map, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  User,
  Settings,
  X
} from 'lucide-react';
import { DashboardTab } from '../types';

interface SidebarProps {
  currentTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  isOpenOnMobile: boolean;
  setIsOpenOnMobile: (isOpen: boolean) => void;
  activeSubSection?: string;
  onSubSectionChange?: (section: string) => void;
}

export default function Sidebar({
  currentTab,
  onTabChange,
  isOpenOnMobile,
  setIsOpenOnMobile,
  activeSubSection,
  onSubSectionChange
}: SidebarProps) {
  // Dropdown collapse states
  const [appsOpen, setAppsOpen] = useState(true);
  const [componentsOpen, setComponentsOpen] = useState(false);
  const [chartsOpen, setChartsOpen] = useState(false);
  const [extrasOpen, setExtrasOpen] = useState(false);

  const toggleTab = (tab: DashboardTab) => {
    onTabChange(tab);
    if (tab === 'apps') setAppsOpen(!appsOpen);
    if (tab === 'components') setComponentsOpen(!componentsOpen);
    if (tab === 'charts') setChartsOpen(!chartsOpen);
    if (tab === 'extras') setExtrasOpen(!extrasOpen);
  };

  const handleSubSelect = (tab: DashboardTab, subSectionName: string) => {
    onTabChange(tab);
    if (onSubSectionChange) {
      onSubSectionChange(subSectionName);
    }
    setIsOpenOnMobile(false);
  };

  const classesForTab = (tab: DashboardTab) => {
    const isActive = currentTab === tab;
    return `flex items-center justify-between px-5 py-3 mx-3 my-0.5 rounded-2xl transition-all duration-150 cursor-pointer ${
      isActive
        ? 'text-stone-900 font-bold bg-white/60 shadow-xs border border-stone-200'
        : 'text-sidebar-text hover:bg-white/30 hover:text-stone-900'
    }`;
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpenOnMobile && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs md:hidden"
          onClick={() => setIsOpenOnMobile(false)}
        />
      )}

      {/* Persistent left drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-[260px] bg-sidebar-bg border-r border-stone-200 transition-transform duration-300 md:translate-x-0 ${
          isOpenOnMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 py-8">
          <div 
            onClick={() => onTabChange('apps')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#83917F]/20 text-[#83917F] font-bold text-lg font-headline shadow-inner hover:scale-105 transition-transform duration-200">
              M
            </div>
            <h1 className="text-2xl font-bold font-headline text-stone-700 tracking-tight italic">
              Milestone.
            </h1>
          </div>
          <button
            onClick={() => setIsOpenOnMobile(false)}
            className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container-low md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar space-y-1">
          {/* APPS TAB */}
          <div>
            <div 
              onClick={() => toggleTab('apps')} 
              className={classesForTab('apps')}
            >
              <div className="flex items-center gap-3">
                <LayoutGrid size={18} className="text-[#83917F]" />
                <span className="font-sans text-sm font-medium">Apps</span>
              </div>
              {appsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
            {appsOpen && (
              <ul className="pl-12 pr-4 py-1.5 space-y-1 text-xs border-b border-stone-200/40 bg-white/20">
                {[
                  { name: 'Calendar Portal', id: 'calendar' },
                  { name: 'Media Library', id: 'media' },
                  { name: 'Direct Messages', id: 'messages' },
                  { name: 'Social Feed', id: 'social' },
                  { name: 'Client Directory', id: 'people' }
                ].map((item) => (
                  <li 
                    key={item.id}
                    onClick={() => handleSubSelect('apps', item.id)}
                    className={`py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
                      currentTab === 'apps' && activeSubSection === item.id
                        ? 'text-stone-900 font-bold bg-[#E7EBDD]/70'
                        : 'text-stone-500 hover:text-stone-900 hover:bg-white/40'
                    }`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* COMPONENTS TAB */}
          <div>
            <div 
              onClick={() => toggleTab('components')} 
              className={classesForTab('components')}
            >
              <div className="flex items-center gap-3">
                <Component size={18} className="text-[#83917F]" />
                <span className="font-sans text-sm font-medium">Components</span>
              </div>
              {componentsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
            {componentsOpen && (
              <ul className="pl-12 pr-4 py-1.5 space-y-1 text-xs border-b border-stone-200/40 bg-white/20">
                {[
                  { name: 'Buttons & Actions', id: 'buttons' },
                  { name: 'Alerts & Toasts', id: 'alerts' },
                  { name: 'Indicators & Controls', id: 'indicators' },
                  { name: 'Pagination Controls', id: 'pagination' }
                ].map((item) => (
                  <li 
                    key={item.id}
                    onClick={() => handleSubSelect('components', item.id)}
                    className={`py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
                      currentTab === 'components' && activeSubSection === item.id
                        ? 'text-stone-900 font-bold bg-[#E7EBDD]/70'
                        : 'text-stone-500 hover:text-stone-900 hover:bg-white/40'
                    }`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* CHARTS TAB */}
          <div>
            <div 
              onClick={() => toggleTab('charts')} 
              className={classesForTab('charts')}
            >
              <div className="flex items-center gap-3">
                <BarChart3 size={18} className="text-[#83917F]" />
                <span className="font-sans text-sm font-medium">Charts</span>
              </div>
              {chartsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
            {chartsOpen && (
              <ul className="pl-12 pr-4 py-1.5 space-y-1 text-xs border-b border-stone-200/40 bg-white/20">
                {[
                  { name: 'Revenue Forecast', id: 'flot' },
                  { name: 'Performance KPIs', id: 'easypie' },
                  { name: 'Departmental Distribution', id: 'chartjs' },
                  { name: 'System Latency', id: 'rickshaw' }
                ].map((item) => (
                  <li 
                    key={item.id}
                    onClick={() => handleSubSelect('charts', item.id)}
                    className={`py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
                      currentTab === 'charts' && activeSubSection === item.id
                        ? 'text-stone-900 font-bold bg-[#E7EBDD]/70'
                        : 'text-stone-500 hover:text-stone-900 hover:bg-white/40'
                    }`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* MAPS TAB */}
          <div 
            onClick={() => {
              onTabChange('maps');
              setIsOpenOnMobile(false);
            }} 
            className={classesForTab('maps')}
          >
            <div className="flex items-center gap-3">
              <Map size={18} className="text-[#83917F]" />
              <span className="font-sans text-sm font-medium">Maps Portal</span>
            </div>
          </div>

          {/* EXTRAS TAB */}
          <div>
            <div 
              onClick={() => toggleTab('extras')} 
              className={classesForTab('extras')}
            >
              <div className="flex items-center gap-3">
                <Sparkles size={18} className="text-[#83917F]" />
                <span className="font-sans text-sm font-medium">Extras</span>
              </div>
              {extrasOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
            {extrasOpen && (
              <ul className="pl-12 pr-4 py-1.5 space-y-1 text-xs border-b border-stone-200/40 bg-white/20">
                {[
                  { name: 'Session Lock Screen', id: 'sessionlock' },
                  { name: 'Subscription Pricing', id: 'pricing' },
                  { name: 'Lockscreen Access Control', id: 'authflow' },
                  { name: 'Earthy Invoice PDF Template', id: 'invoice' }
                ].map((item) => (
                  <li 
                    key={item.id}
                    onClick={() => handleSubSelect('extras', item.id)}
                    className={`py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
                      currentTab === 'extras' && activeSubSection === item.id
                        ? 'text-stone-900 font-bold bg-[#E7EBDD]/70'
                        : 'text-stone-500 hover:text-stone-900 hover:bg-white/40'
                    }`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        {/* Admin Bio footer */}
        <div className="p-4 border-t border-border-subtle bg-surface-container-low/50">
          <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-border-subtle shadow-xs hover:border-primary/40 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-full-full bg-primary-container flex items-center justify-center font-bold text-primary font-headline text-lg overflow-hidden shrink-0 shadow-inner">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7ExJCVnAsOqgb80b9xHIXEdhQ22v5a3R6-M99SbOoTvmc80IL5SIvILERDDDhplHLbMwVidT14yMFsruEKVfesRuyCesD8Ppk9Epq4NaR7oZQBXB2C7OtGNY5jxbU93E-H23MvwLSBageoqoC87ne5klR3P4u1sEdD7hDyWKFgo5yryGdWRuKqEht9BmHBLhzuHnxRWDuxyJ4fc7wAp7e77TW8lb3p5VtYyrjl_nNWfYzeGMQHN-6hiPmfnNi_PGQZYh_d0vBVt4" 
                alt="Alex Thorne avatar"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-body-sm text-on-surface font-bold leading-none truncate mb-1">
                Alex Thorne
              </p>
              <p className="text-[10px] text-on-surface-variant leading-none tracking-wide font-medium uppercase font-sans">
                Administrator
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
