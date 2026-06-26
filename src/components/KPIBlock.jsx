import React from 'react';

export default function KPIBlock({ title, value, icon: Icon, color }) {
  return (
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 flex items-center justify-between shadow-sm">
      <div class="space-y-2">
        <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
        <div class="text-2xl font-bold font-mono tracking-tight text-white">{value}</div>
      </div>
      <div class={`p-3.5 bg-gray-950 border border-gray-800 rounded-xl ${color}`}>
        <Icon size={22} />
      </div>
    </div>
  );
}