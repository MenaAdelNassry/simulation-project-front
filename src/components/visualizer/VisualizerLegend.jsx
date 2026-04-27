import React from 'react';
import { Flame } from 'lucide-react';

const VisualizerLegend = () => {
  const items = [
    { label: 'Currently available', color: 'bg-blue-500', icon: null },
    { label: 'Waiting', color: 'bg-amber-400', icon: null },
    { label: 'In-Service', color: 'bg-red-500', icon: null },
    { label: 'long standing', color: 'bg-orange-600', icon: <Flame size={10} className="text-white" /> },
  ];

  return (
    <div className="absolute bottom-8 left-2 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200 shadow-sm z-30 flex flex-col gap-2">
      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Symbols guide</span>
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${item.color} flex items-center justify-center`}>
            {item.icon}
          </div>
          <span className="text-[10px] font-bold text-slate-600">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default VisualizerLegend;