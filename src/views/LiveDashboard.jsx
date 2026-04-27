import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  ArrowLeft,
  Users,
  Clock,
  Activity,
  ShieldCheck,
  Zap,
  Loader2,
} from "lucide-react";
import StatCard from "../components/StatCard";
import { getReportById } from "../services/api";
import SimulationVisualizer from "../components/visualizer/SimulationVisualizer";
import { playBeep } from "../utils/utilities";
import { useSimulationTimer } from "../hooks/useSimulationTimer";
import DecisionInsight from "../components/visualizer/DecisionInsight";

const LiveDashboard = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Unified State
  const [data, setData] = useState(location.state?.results || null);
  const [summary, setSummary] = useState(location.state?.summary || null);
  const [reportName, setReportName] = useState(
    location.state?.reportName || "",
  );
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);

  // 2. Effect to fetch data if missing (Refresh scenario)
  useEffect(() => {
    if (!data && id) {
      const fetchReport = async () => {
        try {
          setLoading(true);
          const response = await getReportById(id);
          setData(response.data.data);
          setSummary(response.data.summary);
          setReportName(response.data.reportName);
        } catch (err) {
          console.error("Fetch error:", err);
          setError("Report not found or server is down.");
        } finally {
          setLoading(false);
        }
      };
      fetchReport();
    }
  }, [id, data]);

  // Hook using
  const maxTime = data?.length > 0 ? data[data.length - 1].endTime : 0;
  const timer = useSimulationTimer(maxTime);
  const { currentTime, isPlaying } = timer;

  // destructing
  const { serverUtilization, avgWaitTime, maxWait, avgService } = summary || {};

  const servingPatients = isPlaying
    ? data.filter((p) => currentTime > p.startTime && currentTime < p.endTime)
    : [];

  const calculateLiveStats = () => {
    if (!data || !summary) {
      return { total: 0, avgWait: 0, maxWait: 0, avgService: 0 };
    }

    if (!isPlaying && currentTime === 0) {
      return {
        total: data.length,
        avgWait: avgWaitTime,
        maxWait: maxWait,
        avgService: avgService,
      };
    }

    const arrivedSoFar = data.filter((p) => currentTime >= p.arrivalClock);
    const startedSoFar = data.filter((p) => currentTime >= p.startTime);
    const finishedSoFar = data.filter((p) => currentTime >= p.endTime);

    const totalWait = startedSoFar.reduce((acc, p) => acc + p.waitTime, 0);
    const liveAvgWait =
      startedSoFar.length > 0
        ? (totalWait / startedSoFar.length).toFixed(1)
        : 0;

    const liveMaxWait =
      startedSoFar.length > 0
        ? Math.max(...startedSoFar.map((p) => p.waitTime))
        : 0;

    const totalService = finishedSoFar.reduce((acc, p) => acc + p.duration, 0);
    const liveAvgService =
      finishedSoFar.length > 0
        ? (totalService / finishedSoFar.length).toFixed(2)
        : 0;

    return {
      total: arrivedSoFar.length,
      avgWait: liveAvgWait,
      maxWait: liveMaxWait,
      avgService: liveAvgService,
    };
  };

  const liveStats = calculateLiveStats();

  // Play audio for customer arriving or in-service
  useEffect(() => {
    if (!isPlaying) return;

    if (data.some((p) => p.arrivalClock === currentTime)) {
      playBeep(440, 0.1);
    }

    if (data.some((p) => p.startTime === currentTime)) {
      playBeep(880, 0.05);
    }
  }, [currentTime, isPlaying, data]);

  // 3. Conditional Rendering (Handling Loading and Errors)
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50 text-blue-600">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="font-bold">Retrieving Simulation Data...</p>
      </div>
    );

  if (error || !data)
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
        <p className="text-xl text-red-500 font-bold mb-4">
          {error || "No data available"}
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-8 py-2 rounded-xl shadow-lg hover:bg-blue-700 transition-all"
        >
          Back to Setup
        </button>
      </div>
    );

  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans">
      {/* Header Section */}
      <header className="flex justify-between items-center mb-10">
        <div>
          <button
            onClick={() => navigate("/")}
            className="group flex items-center text-blue-600 font-semibold mb-2"
          >
            <ArrowLeft
              size={18}
              className="mr-2 transition-transform group-hover:-translate-x-1"
            />{" "}
            Back to Setup
          </button>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Analytics: <span className="text-blue-600">{reportName}</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => window.print()}
            className="print:hidden bg-white text-slate-700 px-4 py-2 rounded-xl border border-slate-200 shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2 font-bold text-sm"
          >
            <Activity size={18} className="text-blue-600" />
            Export PDF
          </button>

          <div className="bg-green-50 text-green-700 px-5 py-2.5 rounded-full flex items-center gap-2 border border-green-200 font-bold shadow-sm">
            <ShieldCheck size={20} /> Report #{id?.slice(0, 8)}
          </div>
        </div>
      </header>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={<Users />}
          label="Total Patients"
          value={liveStats.total}
          color="blue"
        />
        <StatCard
          icon={<Clock />}
          label="Avg. Wait"
          value={`${liveStats.avgWait}m`}
          color="orange"
        />
        <StatCard
          icon={<Activity />}
          label="Avg. Service"
          value={`${liveStats.avgService}m`}
          color="green"
        />
        <StatCard
          icon={<Clock />}
          label="Max Wait"
          value={`${liveStats.maxWait}m`}
          color="red"
        />
      </div>

      {/* Visual Simulation */}
      <section className="mb-10">
        <h2 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-widest px-1">
          Live Simulation Feed
        </h2>
        <SimulationVisualizer
          results={data}
          servers={Object.keys(serverUtilization || {}).map((name) => ({
            name,
          }))}
          timer={timer}
          servingPatients={servingPatients}
        />
      </section>

      {/* Decision Support Insight */}
      <section className="mb-10 print:block">
        <DecisionInsight summary={summary} data={data} />
      </section>

      {/* Utilization Statistics */}
      <h2 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-widest px-1">
        Doctor Utilization
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {serverUtilization &&
          Object.entries(serverUtilization).map(([name, value]) => (
            <StatCard
              key={name}
              icon={<Zap />}
              label={name}
              value={`${(parseFloat(value) * 100).toFixed(1)}%`}
              color="purple"
            />
          ))}
      </div>

      {/* Charts Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        <ChartContainer title="Waiting Time Trend">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f1f5f9"
              />
              <XAxis dataKey="id" hide />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="waitTime"
                stroke="#4f46e5"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>

        <ChartContainer title="Service Duration (First 20)">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 20)}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f1f5f9"
              />
              <XAxis dataKey="id" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip />
              <Bar dataKey="duration" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </section>

      {/* Table Section */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-800">
            Detailed Patient Logs
          </h3>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Report Data
          </span>
        </div>
        <div className="overflow-x-auto max-h-[500px]">
          <table className="w-full text-left">
            <thead className="bg-white sticky top-0 z-10 shadow-sm">
              <tr>
                {[
                  "ID",
                  "Arrival",
                  "Start",
                  "Duration",
                  "End",
                  "Wait",
                  "Doctor",
                ].map((header) => (
                  <th
                    key={header}
                    className="p-5 font-bold text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.map((p) => {
                const isCurrentlyServed = servingPatients.some(
                  (sp) => sp.id === p.id,
                );

                return (
                  <tr
                    key={p.id}
                    className={`group transition-all duration-500 ${
                      isCurrentlyServed
                        ? "bg-blue-100/50 shadow-inner scale-[1.01] z-10"
                        : "hover:bg-blue-50/30"
                    }`}
                  >
                    <td className="p-5 text-slate-900 font-bold">
                      {isCurrentlyServed && (
                        <Activity
                          size={12}
                          className="inline mr-2 text-blue-600 animate-pulse"
                        />
                      )}
                      #{p.id}
                    </td>
                    <td className="p-5 text-slate-600 font-medium">
                      {p.arrivalClock}m
                    </td>
                    <td className="p-5 text-slate-600">{p.startTime}m</td>
                    <td className="p-5 text-slate-600">{p.duration}m</td>
                    <td className="p-5 text-slate-600">{p.endTime}m</td>
                    <td className="p-5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${p.waitTime > 10 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
                      >
                        {p.waitTime} min
                      </span>
                    </td>
                    <td className="p-5 text-blue-700 font-semibold">
                      {p.assignedServer}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

// Helper Component for Chart Wrapping (Clean Code)
const ChartContainer = ({ title, children }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
    <h3 className="text-lg font-bold mb-6 text-slate-800">{title}</h3>
    <div className="h-72">{children}</div>
  </div>
);

export default LiveDashboard;
