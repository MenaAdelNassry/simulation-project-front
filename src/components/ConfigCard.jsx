import React from 'react'

const ConfigCard = ({ label, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
    <h3 className="font-bold text-gray-400 uppercase text-xs tracking-widest">{label}</h3>
    {children}
  </div>
);

export default ConfigCard