import React from "react";

export default function SummaryCard({item}) {
  return (
    <div
      key={item.id}
      className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-gray-800 font-medium">{item.label}</h3>
        <span className="text-gray-400">{item.icon}</span>
      </div>
      <h2 className="text-3xl font-bold text-gray-900">{item.value}</h2>
      <p className="text-sm text-gray-500 mt-1">{item.sub}</p>
    </div>
  );
}
