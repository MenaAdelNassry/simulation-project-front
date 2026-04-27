import React from 'react'
import { Trash2 } from "lucide-react";
import { calculateTotal } from "../utils/utilities";

const ServerCard = ({ server, onRemove, onUpdateRow, onAddRow, onRemoveRow }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-blue-500 relative">
    <button 
      onClick={onRemove} 
      className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
    >
      <Trash2 size={18}/>
    </button>

    <h3 className="font-bold text-lg mb-4 text-slate-800">{server.name}</h3>
    
    <div className="space-y-3">
      {server.serviceTable.map((row, rIdx) => (
        <div key={rIdx} className="flex gap-2 items-center group">
          <input 
            placeholder="Prob %" 
            value={row.prob || ""} 
            onChange={(e) => onUpdateRow(rIdx, 'prob', e.target.value)} 
            className="w-full border-gray-200 border p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
            type="number" 
          />
          <input 
            placeholder="Time" 
            value={row.value || ""} 
            onChange={(e) => onUpdateRow(rIdx, 'value', e.target.value)} 
            className="w-full border-gray-200 border p-2 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
            type="number" 
          />
          
          {server.serviceTable.length > 1 && (
            <button 
              onClick={() => onRemoveRow(rIdx)} 
              className="text-gray-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ))}

      <button 
        onClick={onAddRow} 
        className="text-xs text-blue-500 font-bold hover:text-blue-700 transition-colors"
      >
        + Add Service Row
      </button>

      <div className="text-right pt-2 border-t text-xs font-bold flex justify-between items-center">
        <span className="text-gray-400 uppercase tracking-tighter">Total Prob</span>
        <span className={calculateTotal(server.serviceTable) === 100 ? 'text-green-600' : 'text-red-500'}>
          {calculateTotal(server.serviceTable)}%
        </span>
      </div>
    </div>
  </div>
);

export default ServerCard;