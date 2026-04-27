import React from 'react';
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react';

const PlaybackControls = ({ timer }) => {
  const { currentTime, isPlaying, speed, setSpeed, togglePlay, reset } = timer;

  return (
    <div className="flex items-center justify-between mb-6 bg-slate-100 p-4 rounded-2xl">
      <div className="flex items-center gap-4">
        <button 
          onClick={togglePlay}
          className={`p-3 rounded-full transition-all ${isPlaying ? 'bg-amber-500 text-white' : 'bg-blue-600 text-white shadow-lg shadow-blue-200'}`}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} fill="currentColor" />}
        </button>
        <button onClick={reset} className="p-2 text-slate-500 hover:text-slate-800 transition-colors">
          <RotateCcw size={20} />
        </button>
      </div>

      {/* Time clock */}
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Simulation Clock</span>
        <span className="text-2xl font-black text-slate-800 font-mono">
          {String(Math.floor(currentTime / 60)).padStart(2, '0')}:
          {String(currentTime % 60).padStart(2, '0')}
        </span>
      </div>

      {/* Speed ​​control */}
      <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200">
        {[1, 2, 4, 8].map((s) => (
          <button
            key={s}
            onClick={() => setSpeed(s)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${speed === s ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-50'}`}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
};

export default PlaybackControls;