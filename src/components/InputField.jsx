import React from 'react'

const InputField = ({ label, value, onChange, type }) => (
  <div>
    <label className="block text-xs font-bold text-gray-500 mb-1">{label}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="w-full border-gray-200 border p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
  </div>
);

export default InputField