import React from "react";
import { useSimulationTimer } from "../../hooks/useSimulationTimer";
import DoctorStation from "./DoctorStation";
import PatientEntity from "./PatientEntity";
import PlaybackControls from "./PlaybackControls";
import VisualizerLegend from "./VisualizerLegend";

const SimulationVisualizer = ({ results, servers, timer, servingPatients }) => {
  const { currentTime, isPlaying } = timer;
  // 1. Patient filteration based on current condition
  const arrivingPatients = isPlaying
    ? results.filter((p) => currentTime === p.arrivalClock)
    : [];

  const waitingPatients = results.filter(
    (p) => currentTime > p.arrivalClock && currentTime < p.startTime,
  );

  // 2. Waiting Grid logic (3 rows)
  const MAX_DISPLAYED_WAITING = 15;
  const displayedWaiting = waitingPatients.slice(0, MAX_DISPLAYED_WAITING);
  const overflowCount = waitingPatients.length - MAX_DISPLAYED_WAITING;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8">
      <PlaybackControls timer={timer} />

      {/* The stage is clearly divided into zones. */}
      <div className="relative h-72 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 overflow-hidden">
        {/* Arrival Zone (0% - 20%) */}
        <div className="absolute left-0 top-0 bottom-0 w-[20%] border-r border-slate-200 border-dotted flex items-center justify-center">
          {arrivingPatients.map((p) => (
            <PatientEntity
              key={p.id}
              patient={p}
              status="ARRIVING"
              x="40%"
              y="10%"
            />
          ))}
        </div>

        {/* Waiting Zone (20% - 75%) */}
        <div className="absolute left-[20%] right-[25%] top-0 bottom-0 px-4 py-8">
          <div className="relative w-full h-full">
            {displayedWaiting.map((p, index) => {
              const row = index % 3;
              const col = Math.floor(index / 3);
              const xPos = `${70 - col * 12}%`;
              const yPos = `${20 + row * 30}%`;

              return (
                <PatientEntity
                  key={p.id}
                  patient={p}
                  status="WAITING"
                  x={xPos}
                  y={yPos}
                  currentTime={currentTime}
                />
              );
            })}

            {/* Overflow (+...) */}
            {overflowCount > 0 && (
              <div
                className="absolute w-7 h-7 bg-slate-300 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-600 border-2 border-white transition-all duration-500"
                style={{ left: `${70 - 5 * 12}%`, top: "50%" }}
              >
                +{overflowCount}
              </div>
            )}
          </div>
        </div>

        {/* Doctor Zone (75% - 100%) */}
        <div className="absolute right-0 top-0 bottom-0 w-[25%] bg-slate-100/30 flex flex-col justify-center gap-4 px-4">
          {servers.map((server, index) => (
            <DoctorStation
              key={server.name}
              name={server.name}
              currentTime={currentTime}
              results={results}
              isPlaying={isPlaying}
            />
          ))}
          {/* Patients currently being examined */}
          {servingPatients.map((p) => {
            const sIndex = servers.findIndex(
              (s) => s.name === p.assignedServer,
            );
            return (
              <PatientEntity
                key={p.id}
                patient={p}
                status="SERVING"
                x="20%"
                y={`${23 + sIndex * 37}%`}
                isRelative // Flag to change the container of the Absolute
              />
            );
          })}
        </div>

        {/* Arrival Zone Label */}
        <div className="absolute left-2 bottom-2 pointer-events-none">
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] select-none">
            Arrival Zone
          </span>
        </div>

        {/* Waiting Zone Label */}
        <div className="absolute left-[40%] bottom-2 pointer-events-none">
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] select-none">
            Waiting Queue
          </span>
        </div>

        {/* Doctor Zone Label */}
        <div className="absolute right-4 bottom-2 pointer-events-none">
          <span className="text-[10px] font-black text-slate-400/50 uppercase tracking-[0.2em] select-none">
            Medical Units
          </span>
        </div>

        <VisualizerLegend />
      </div>
    </div>
  );
};

export default SimulationVisualizer;
