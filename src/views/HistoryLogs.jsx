import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHistory } from '../services/api';
import { Clock, Users, ArrowRight, Calendar, Loader2, FileText } from 'lucide-react';

const HistoryLogs = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await getHistory();
        setReports(response.data.data);
      } catch (err) {
        console.error("History fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 text-blue-600">
      <Loader2 className="animate-spin mb-2" size={32} />
      <p className="font-bold">Loading simulation history...</p>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Simulation History</h2>
          <p className="text-slate-500 font-medium text-sm">Review and compare previous simulation runs</p>
        </div>
        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider">
          {reports.length} Reports Saved
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="p-6 text-xs uppercase font-black text-slate-400 tracking-widest">Report Detail</th>
              <th className="p-6 text-xs uppercase font-black text-slate-400 tracking-widest text-center">Patients</th>
              <th className="p-6 text-xs uppercase font-black text-slate-400 tracking-widest text-center">Avg Wait</th>
              <th className="p-6 text-xs uppercase font-black text-slate-400 tracking-widest">Date</th>
              <th className="p-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {reports.map((report) => (
              <tr key={report.id} className="group hover:bg-blue-50/20 transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-2xl group-hover:bg-blue-100 transition-colors">
                      <FileText className="text-slate-400 group-hover:text-blue-600" size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">{report.reportName}</div>
                      <div className="text-[10px] text-slate-400 font-mono uppercase">{report.id.slice(0,8)}</div>
                    </div>
                  </div>
                </td>
                <td className="p-6 text-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 rounded-full text-slate-600 font-bold text-xs">
                    <Users size={12} /> {report.patientCount}
                  </div>
                </td>
                <td className="p-6 text-center font-black text-orange-600">
                   {report.avgWaitTime}m
                </td>
                <td className="p-6">
                  <div className="flex flex-col text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-1"><Calendar size={12}/> {new Date(report.createdAt).toLocaleDateString()}</div>
                    <div className="flex items-center gap-1 opacity-60"><Clock size={12}/> {new Date(report.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                  </div>
                </td>
                <td className="p-6 text-right">
                  <button 
                    onClick={() => navigate(`/dashboard/${report.id}`)}
                    className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all group/btn"
                  >
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {reports.length === 0 && (
          <div className="p-20 text-center text-slate-400 font-medium">
            No simulation history found. Start by creating a new one!
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryLogs;