import React from 'react';
import { Flame } from 'lucide-react';

const PatientEntity = ({ patient, status, x, y, currentTime }) => {
  const { id, arrivalClock, waitTime } = patient;

  const configs = {
    ARRIVING: { color: "bg-blue-500 scale-110", animation: "animate-pulse" },
    WAITING: { color: "bg-amber-400", animation: "" },
    SERVING: { color: "bg-red-500 shadow-lg shadow-red-200 scale-110", animation: "" }
  };

  const currentWait = status === "SERVING" ? waitTime : (currentTime - arrivalClock);
  const isStressed = status === "WAITING" && currentWait >= 7;
  
  const activeConfig = configs[status];

  return (
    <div
      className={`absolute transition-all duration-700 ease-in-out flex flex-col items-center z-20`}
      style={{ left: x, top: y }}
    >
      {isStressed && (
        <div className="absolute -top-6 text-orange-500 animate-bounce">
           <Flame size={14} />
        </div>
      )}

      <div className={`
        w-7 h-7 rounded-full flex items-center justify-center
        text-[10px] font-black text-white border-2 border-white
        ${activeConfig.color} ${activeConfig.animation}
        ${isStressed ? 'bg-orange-600' : ''}
      `}>
        {id}
      </div>
    </div>
  );
};

export default PatientEntity;