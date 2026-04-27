import React from 'react'
import { Plus, Trash2 } from "lucide-react";
import { calculateTotal } from "../utils/utilities";

const TableCard = ({ title, rows, onAdd, onUpdate, onRemove }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <h2 className="text-xl font-bold mb-4 border-b pb-2 text-slate-700">{title}</h2>
    
    <div className="space-y-3">
      {rows.map((row, index) => (
        <div key={index} className="flex gap-3 items-center group">
          <input 
            type="number" 
            placeholder="Prob %" 
            value={row.prob || ""} 
            onChange={(e) => onUpdate(index, "prob", e.target.value)} 
            className="border-gray-200 border p-2 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
          />
          <input 
            type="number" 
            placeholder="Time" 
            value={row.value || ""} 
            onChange={(e) => onUpdate(index, "value", e.target.value)} 
            className="border-gray-200 border p-2 rounded-xl w-full focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
          />
          
          {/* زرار الحذف يظهر فقط لو فيه أكثر من صف */}
          {rows.length > 1 && (
            <button 
              onClick={() => onRemove(index)} 
              className="text-gray-300 hover:text-red-500 transition-colors p-1"
            >
              <Trash2 size={18} />
            </button>
          )}
        </div>
      ))}

      <button 
        onClick={onAdd} 
        className="flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 text-sm mt-2 transition-colors"
      >
        <Plus size={16} /> Add Row
      </button>

      {/* الـ Real-time Validation Tracker */}
      <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Prob</span>
        <span className={`text-sm font-black ${calculateTotal(rows) === 100 ? 'text-green-600' : 'text-red-500'}`}>
          {calculateTotal(rows)}%
          {calculateTotal(rows) === 100 ? ' ✓' : ' ✗'}
        </span>
      </div>
    </div>
  </div>
);

export default TableCard