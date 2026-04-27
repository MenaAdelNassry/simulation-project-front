import React from 'react';
import { Activity } from 'lucide-react';

const DoctorStation = ({ name, results, currentTime, isPlaying }) => {
  const isBusy = isPlaying && results.some(p => 
    p.assignedServer === name && 
    currentTime >= p.startTime && 
    currentTime < p.endTime
  );

  return (
    <div className={`
      w-32 p-3 rounded-xl border-2 transition-all duration-300 flex flex-col items-center
      ${isBusy ? 'bg-red-50 border-red-200 shadow-inner' : 'bg-green-50 border-green-200'}
    `}>
      <div className={`p-2 rounded-lg mb-1 ${isBusy ? 'text-red-500 animate-pulse' : 'text-green-500'}`}>
        <Activity size={20} />
      </div>
      <span className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">{name}</span>
      <span className="text-[9px] font-bold text-slate-400">{isBusy ? 'BUSY' : 'FREE'}</span>
    </div>
  );
};

export default DoctorStation;