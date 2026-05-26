import React, { useState } from 'react';
import { 
  Map as MapIcon, 
  Layers, 
  Maximize2, 
  MapPin, 
  Activity, 
  Eye,
  RefreshCw,
  Plus,
  Minus,
  CheckCircle,
  Clock,
  Radio,
  X
} from 'lucide-react';
import { MapStation } from '../types';

interface MapsViewProps {
  searchQuery: string;
}

export default function MapsView({ searchQuery }: MapsViewProps) {
  // MAP CONTROLS
  const [mapLayer, setMapLayer] = useState<'standard' | 'satellite'>('standard');
  const [zoomLevel, setZoomLevel] = useState<number>(3); // 1 to 5
  const [activeStationId, setActiveStationId] = useState<string>('sf-north');

  // MAP STATIONS DATA
  const [stations, setStations] = useState<MapStation[]>([
    {
      id: 'sf-north',
      name: 'North Hub Station',
      type: 'Main Logistics Terminal',
      location: 'San Francisco, CA',
      stability: 98.2,
      bandwidth: '1.2 Gbps',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATP1wnqAWQ3OF4K1bidj2q8e_syucGWnSRMymEexDVsKOejYoUNmilRrunUcA9DuKJ1uqEYzkn3h8DtgX-pR0ZoRXqLWeXBk33mYRUNs1hj5ofOI168sjU94XgxE73079BYDqDvrx2h3ZLRk8rg2TEC6zQmDzhU9OACPOV6Kbvun-7Gi8m3h5QNHG54UOXNT0EGU8jghW7EcK6d0zNoKu8uLRDJYE60wrBARQwIRGdL7HBvwqNK4afsDAfcAXP-O3Si-CpZX0Y-zc',
      nodes: [
        { id: 'n1', name: 'Node 04-A', status: 'Online', strength: 80 },
        { id: 'n2', name: 'Sentry Tower-C', status: 'Latency', strength: 40 },
        { id: 'n3', name: 'West-Relay-6', status: 'Online', strength: 95 }
      ]
    },
    {
      id: 'oakland-east',
      name: 'Oakland East Gateway',
      type: 'Auxiliary Storage Server',
      location: 'Oakland, CA',
      stability: 94.6,
      bandwidth: '840 Mbps',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDicCZM1-57Px7KkEDMMWkvGoBYdLXTe9xLVu5Abi9RIZt5n7rsAtUVaesQAPfZEwwn-d_1pMuGZs15GWnY2KowE6To-sJAeg6qDwcemh3bPI7lQdkhc3yQAYqiwbULVmKfmAZljhtD7lpu53mW2iLuxpMqdFDln2owAlw96OKWLLVo2NoOOKUR9YSjWKcCViygdKgI8OZcXEDS8Wkylk980XKjklHp02wJ3b5LXZvT26N74aBXazjB8PvwaQbrJqWiFLjspGzLP64',
      nodes: [
        { id: 'n4', name: 'East-Node-1', status: 'Online', strength: 75 },
        { id: 'n5', name: 'Harbor Gateway', status: 'Offline', strength: 0 }
      ]
    },
    {
      id: 'sj-south',
      name: 'Silicon Valley Sentry',
      type: 'Edge Cloud Cluster',
      location: 'San Jose, CA',
      stability: 99.7,
      bandwidth: '2.5 Gbps',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh_locDVq_hiDAS3zPpOovCwsLzaFwb8ClgeJNv1LNLyI_C7hgKqENyW2MfZXjNAtErPiagp5GkatqhlHRp5Q0tFA_HA8thrMB5X1SzJ_AtGfhNj_aQqTb_vkWR1Kk_5ynr16_7EXTnmVDfQy4erxH4_WBbboRhXPjsEeWsO9QAedgWvx8ISse53vH1MnGBjUdSEf-YZbsHkKEJRmx4SGz-2CKL21OdOjQ0cte2VLT3e9wi3p1ryaiL9OWK4oFa0yNbxYsekhUE10',
      nodes: [
        { id: 'n6', name: 'Core Pipeline A', status: 'Online', strength: 100 },
        { id: 'n7', name: 'Fiber Node Delta', status: 'Online', strength: 90 },
        { id: 'n8', name: 'Secondary Storage Ring', status: 'Online', strength: 85 }
      ]
    }
  ]);

  // ACTIVE INTERACTION STATES
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationSuccess, setOptimizationSuccess] = useState(false);
  const [showNodeLogsDialog, setShowNodeLogsDialog] = useState(false);

  const activeStation = stations.find(s => s.id === activeStationId) || stations[0];

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      // Simulate stability and node strength increases
      const optimizedStations = stations.map(s => {
        if (s.id === activeStationId) {
          return {
            ...s,
            stability: Math.min(100.0, +(s.stability + 1.5).toFixed(1)),
            nodes: s.nodes.map(node => ({
              ...node,
              status: 'Online' as const,
              strength: Math.min(100, node.strength + 15)
            }))
          };
        }
        return s;
      });
      setStations(optimizedStations);
      setIsOptimizing(false);
      setOptimizationSuccess(true);
      setTimeout(() => setOptimizationSuccess(false), 2000);
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Navigation & Info Headers */}
      <section>
        <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Active Node Telemetry Map</h3>
        <p className="text-on-surface-variant max-w-xl mt-1 text-sm">
          Interactive geographical coordinate overlay. Click map node points and toggle viewlayers to inspect server grid integrity.
        </p>
      </section>

      {/* Primary Layout Block: Split View Map + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Interactive SVG blueprint map (Col Span 8) */}
        <div className="lg:col-span-8 bg-surface-card border border-border-subtle rounded-xl overflow-hidden relative shadow-md min-h-[460px] flex flex-col justify-between">
          
          {/* Top Layer & Control float panel */}
          <div className="absolute top-4 left-4 z-20 flex gap-2">
            <button
              onClick={() => setMapLayer(mapLayer === 'standard' ? 'satellite' : 'standard')}
              className="px-3.5 py-2 bg-white/95 backdrop-blur-xs border border-border-subtle hover:bg-surface-container rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md text-on-surface select-none"
            >
              <Layers size={14} className="text-primary" />
              <span>Layer: {mapLayer === 'standard' ? 'Standard Blue' : 'Satellite Dark'}</span>
            </button>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/90 border rounded-lg text-xs font-bold shadow-md">
              <Radio size={14} className="text-status-success animate-pulse" /> Zoom Level {zoomLevel}x
            </span>
          </div>

          {/* Right Floating zoom controllers */}
          <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
            <button 
              onClick={() => setZoomLevel(Math.min(5, zoomLevel + 1))}
              className="w-8 h-8 rounded-lg bg-white/95 border border-border-subtle hover:bg-surface-container flex items-center justify-center font-black text-on-surface shadow-md"
            >
              <Plus size={16} />
            </button>
            <button 
              onClick={() => setZoomLevel(Math.max(1, zoomLevel - 1))}
              className="w-8 h-8 rounded-lg bg-white/95 border border-border-subtle hover:bg-surface-container flex items-center justify-center font-black text-on-surface shadow-md"
            >
              <Minus size={16} />
            </button>
          </div>

          {/* SVG Canvas Map Drawing representing San Francisco Bay Tech Nodes */}
          <div className={`flex-1 w-full relative overflow-hidden transition-colors duration-500 ${
            mapLayer === 'standard' ? 'bg-primary-container/10' : 'bg-[#0f1013]'
          }`}>
            <svg 
              className="absolute inset-0 w-full h-full p-6 transition-transform duration-500"
              style={{ transform: `scale(${1 + (zoomLevel - 3) * 0.15})` }}
              viewBox="0 0 800 400"
            >
              <g stroke={mapLayer === 'standard' ? '#bfc7d4' : '#232a35'} strokeWidth="1" fill="none">
                {/* Simulated topo-grid lines */}
                <line x1="50" y1="0" x2="50" y2="400" strokeDasharray="5,5" />
                <line x1="150" y1="0" x2="150" y2="400" strokeDasharray="5,5" />
                <line x1="250" y1="0" x2="250" y2="400" strokeDasharray="5,5" />
                <line x1="350" y1="0" x2="350" y2="400" strokeDasharray="5,5" />
                <line x1="450" y1="0" x2="450" y2="400" strokeDasharray="5,5" />
                <line x1="550" y1="0" x2="550" y2="400" strokeDasharray="5,5" />
                <line x1="650" y1="0" x2="650" y2="400" strokeDasharray="5,5" />
                
                <line x1="0" y1="100" x2="800" y2="100" strokeDasharray="5,5" />
                <line x1="0" y1="200" x2="800" y2="200" strokeDasharray="5,5" />
                <line x1="0" y1="300" x2="800" y2="300" strokeDasharray="5,5" />
              </g>

              {/* Bay bridge coordinates outline vector */}
              <path 
                d="M 120,320 C 220,280 340,240 460,200 C 580,160 680,120 740,100" 
                stroke={mapLayer === 'standard' ? '#2196f3' : '#143657'} 
                strokeWidth="3.5" 
                fill="none" 
                strokeDasharray="4,4"
              />
              <path 
                d="M 100,100 C 130,120 220,180 320,240 L 460,340" 
                stroke={mapLayer === 'standard' ? '#2196f3' : '#143657'} 
                strokeWidth="1.5" 
                fill="none" 
              />

              {/* Interactive Station Dot Anchors */}
              {/* Station 1: North Hub */}
              <g 
                onClick={() => setActiveStationId('sf-north')}
                className="cursor-pointer group"
              >
                <circle cx="280" cy="180" r="28" fill="rgb(33, 150, 243)" fillOpacity="0.1" />
                <circle 
                  cx="280" cy="180" r="14" 
                  fill={activeStationId === 'sf-north' ? '#0061a4' : '#2196f3'} 
                  className="animate-pulse transition-colors" 
                  stroke="white" strokeWidth="2.5" 
                />
                <circle cx="280" cy="180" r="5" fill="white" />
                
                {/* Hover bubble card */}
                <text 
                  x="280" y="152" 
                  textAnchor="middle" 
                  fill={mapLayer === 'standard' ? '#191c1e' : 'white'} 
                  fontSize="11" 
                  fontWeight="bold" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity font-headline"
                >
                  North Logistics Hub
                </text>
              </g>

              {/* Station 2: Oakland East */}
              <g 
                onClick={() => setActiveStationId('oakland-east')}
                className="cursor-pointer group"
              >
                <circle cx="580" cy="130" r="28" fill="rgb(76, 175, 80)" fillOpacity="0.1" />
                <circle 
                  cx="580" cy="130" r="14" 
                  fill={activeStationId === 'oakland-east' ? '#4CAF50' : '#4CAF50'} 
                  className="animate-pulse transition-colors" 
                  stroke="white" strokeWidth="2.5" 
                />
                <circle cx="580" cy="130" r="5" fill="white" />
                
                <text 
                  x="580" y="102" 
                  textAnchor="middle" 
                  fill={mapLayer === 'standard' ? '#191c1e' : 'white'} 
                  fontSize="11" 
                  fontWeight="bold" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity font-headline"
                >
                  Oakland Gateway Node
                </text>
              </g>

              {/* Station 3: Silicon Valley */}
              <g 
                onClick={() => setActiveStationId('sj-south')}
                className="cursor-pointer group"
              >
                <circle cx="480" cy="310" r="28" fill="rgb(255, 152, 0)" fillOpacity="0.1" />
                <circle 
                  cx="480" cy="310" r="14" 
                  fill={activeStationId === 'sj-south' ? '#FF9800' : '#FF9800'} 
                  className="animate-pulse transition-colors" 
                  stroke="white" strokeWidth="2.5" 
                />
                <circle cx="480" cy="310" r="5" fill="white" />
                
                <text 
                  x="480" y="282" 
                  textAnchor="middle" 
                  fill={mapLayer === 'standard' ? '#191c1e' : 'white'} 
                  fontSize="11" 
                  fontWeight="bold" 
                  className="opacity-0 group-hover:opacity-100 transition-opacity font-headline"
                >
                  S.Valley Cloud Cluster
                </text>
              </g>
            </svg>
          </div>

          {/* Bottom active status bar */}
          <div className="bg-surface-container-low px-6 py-4 border-t border-border-subtle flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-status-success animate-ping" />
              <span className="text-xs font-bold text-on-surface">3 Active Hub Locations Monitored</span>
            </div>
            <span className="text-[10px] font-black text-outline uppercase font-mono">
              Gateway Ping Integrity Check: PASS
            </span>
          </div>
        </div>

        {/* Floating details overlay card / sidebar (Col Span 4) */}
        <div className="lg:col-span-4 bg-surface-card border border-border-subtle rounded-xl p-6 shadow-md flex flex-col justify-between">
          <div className="space-y-6">
            
            {/* Main Station Header */}
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black text-primary bg-primary-container px-2.5 py-0.5 rounded-full uppercase tracking-wider font-headline">
                  {activeStation.type}
                </span>
                <span className="text-xs text-outline font-black font-mono">ID: {activeStation.id.toUpperCase()}</span>
              </div>
              <h3 className="text-2xl font-black font-headline text-on-surface mt-2 leading-none">{activeStation.name}</h3>
              <p className="text-xs text-on-surface-variant flex items-center gap-1.5 mt-2">
                <MapPin size={12} className="text-primary" /> {activeStation.location}
              </p>
            </div>

            {/* Micro snapshot details thumbnail of terminal */}
            <div className="h-32 rounded-lg overflow-hidden border border-border-subtle relative group shadow-inner">
              <img 
                src={activeStation.imageUrl} 
                alt={activeStation.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-slate-900/60 p-2 backdrop-blur-xs flex justify-between text-white text-[10px] font-bold">
                <span>Diagnostic Monitor Cam</span>
                <span>Live Feed</span>
              </div>
            </div>

            {/* Stability & Bandwidth readout info matching SF details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-3 rounded-lg border border-border-subtle">
                <p className="text-[10px] text-outline font-black uppercase">Stability Rating</p>
                <p className="text-2xl font-headline font-black text-on-background mt-1 leading-none">{activeStation.stability}%</p>
              </div>
              <div className="bg-surface-container-low p-3 rounded-lg border border-border-subtle">
                <p className="text-[10px] text-outline font-black uppercase">Edge Bandwidth</p>
                <p className="text-2xl font-headline font-black text-on-background mt-1 leading-none">{activeStation.bandwidth}</p>
              </div>
            </div>

            {/* active deployments nodes list */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-outline uppercase tracking-wider block font-sans">Active Target Deployments</span>
              <div className="space-y-2.5">
                {activeStation.nodes.map(n => (
                  <div key={n.id} className="flex justify-between items-center text-xs">
                    <span className="font-bold flex items-center gap-1.5 h-fit text-on-surface">
                      <span className={`w-2 h-2 rounded-full ${
                        n.status === 'Online' ? 'bg-status-success' : n.status === 'Latency' ? 'bg-status-warning' : 'bg-status-critical'
                      }`} />
                      {n.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-on-surface-variant">{n.strength}%</span>
                      <div className="w-14 bg-surface-container h-1.5 rounded-full overflow-hidden shrink-0">
                        <div className="bg-primary h-full rounded-full" style={{ width: `${n.strength}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Optimize actions */}
          <div className="pt-6 border-t border-border-subtle mt-6 space-y-3">
            <button 
              disabled={isOptimizing}
              onClick={handleOptimize}
              className="w-full py-2.5 bg-primary hover:bg-primary/95 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-xs active:scale-98"
            >
              <RefreshCw size={14} className={isOptimizing ? 'animate-spin' : ''} />
              {isOptimizing ? 'Calibrating signal vectors...' : 'Optimize Signal Gain'}
            </button>
            <button 
              onClick={() => setShowNodeLogsDialog(true)}
              className="w-full py-2.5 border border-border-subtle hover:bg-surface-container-low text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors text-on-surface"
            >
              <Eye size={14} /> Review Security Log
            </button>
          </div>

        </div>

      </div>

      {/* NODE SECURITY CHECK DIALOG */}
      {showNodeLogsDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-card rounded-xl border border-border-subtle shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface flex items-center gap-2">
                <Activity className="text-primary animate-pulse" size={18} /> SSH Node Terminal: {activeStation.name}
              </h3>
              <button onClick={() => setShowNodeLogsDialog(false)} className="text-outline hover:text-primary p-1">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-inverse-surface text-inverse-on-surface p-4 rounded-lg font-mono text-xs max-h-56 overflow-y-auto custom-scrollbar space-y-1.5 leading-relaxed">
                <p className="text-status-success font-black">[OK] Connection to core route established via port 22</p>
                <p className="text-zinc-400"># milestone-authd --ping-hubs</p>
                <p className="text-zinc-300">Pinging node 04A: RTT=12.5ms status=HEALTHY</p>
                {activeStation.nodes.map(n => (
                  <p key={n.id} className={n.status === 'Online' ? 'text-zinc-300' : 'text-status-warning'}>
                    Checking {n.name}: strength={n.strength}% integrity_idx={n.strength > 50 ? '0.94' : '0.24'}
                  </p>
                ))}
                <p className="text-status-success font-black">[SUCCESS] Security telemetry checks returned exit_code 0</p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowNodeLogsDialog(false)}
                  className="flex-1 bg-surface-container py-2.5 rounded-lg text-xs font-bold hover:bg-surface-container-high text-on-surface"
                >
                  Close Terminal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OPTIMIZE SUCCESS CHIP POPUP */}
      {optimizationSuccess && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-status-success text-white border border-status-success shadow-lg rounded-xl flex items-center gap-2 animate-in slide-in-from-bottom-2 duration-200">
          <CheckCircle size={16} />
          <span className="font-headline font-bold text-xs">Stability vectors optimized successfully to {activeStation.stability}%</span>
        </div>
      )}

    </div>
  );
}
