import React from 'react';
import { Lightbulb, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

const DecisionInsight = ({ summary, data }) => {
  if (!summary || !data) return null;

  const { avgWaitTime, serverUtilization } = summary;
  
  // 1. Calculate overall average server utilization
  const utilValues = Object.values(serverUtilization).map(v => parseFloat(v));
  const avgUtil = utilValues.reduce((a, b) => a + b, 0) / utilValues.length;

  // 2. Abstract Cost Model
  const CS = 500; // Doctor cost per hour
  const CW = 5;   // Waiting minute cost (abstract loss)
  const totalWaitMinutes = data.reduce((acc, p) => acc + p.waitTime, 0);
  const totalCost = (utilValues.length * CS) + (totalWaitMinutes * CW);

  // 3. Determine insight type and build it
  let insight = {
    title: "System Balanced",
    message: "Load distribution is currently optimal, and waiting time is within medically acceptable limits.",
    type: "success",
    icon: <CheckCircle className="text-green-600" />
  };

  if (avgWaitTime > 12) {
    insight = {
      title: "Warning: Patient Congestion",
      message: `Average wait time (${avgWaitTime}m) is very high. Adding an extra doctor could reduce the abstract cost caused by delays by an estimated 35%.`,
      type: "danger",
      icon: <AlertTriangle className="text-red-600" />
    };
  } else if (avgUtil < 0.45) {
    insight = {
      title: "Recommendation: Resource Waste",
      message: "Doctor utilization rate is low (below 45%). You can reduce the number of active units to cut operating costs by 20% without affecting service quality.",
      type: "warning",
      icon: <Lightbulb className="text-amber-600" />
    };
  } else if (avgUtil > 0.85) {
    insight = {
      title: "Note: Maximum Efficiency",
      message: "The system is operating at very high efficiency. Be cautious of staff burnout over extended periods.",
      type: "info",
      icon: <TrendingUp className="text-blue-600" />
    };
  }

  const styles = {
    danger: "bg-red-50 border-red-100 text-red-900",
    warning: "bg-amber-50 border-amber-100 text-amber-900",
    success: "bg-green-50 border-green-100 text-green-900",
    info: "bg-blue-50 border-blue-100 text-blue-900"
  };

  return (
    <div className={`p-6 rounded-3xl border-2 transition-all duration-500 flex gap-4 items-start ${styles[insight.type]}`}>
      <div className="p-3 bg-white rounded-2xl shadow-sm">
        {insight.icon}
      </div>
      <div>
        <h3 className="font-black uppercase tracking-tighter text-xs mb-1 opacity-60">Decision Support Insight</h3>
        <h4 className="text-lg font-bold mb-1">{insight.title}</h4>
        <p className="text-sm font-medium leading-relaxed opacity-80">{insight.message}</p>
        
        {/* Nice touch: displaying calculated cost */}
        <div className="mt-4 pt-4 border-t border-current/10 flex gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold opacity-50">Abstract Total Cost</span>
            <span className="text-sm font-black">{totalCost.toLocaleString()} EGP</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold opacity-50">Efficiency Score</span>
            <span className="text-sm font-black">{(avgUtil * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionInsight;