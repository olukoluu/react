import React from "react";

export default function StatCard({ label, value }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border text-center">
      <p className="text-gray-500">{label}</p>
      <h2 className="text-3xl font-bold text-orange-600 mt-2">{value}</h2>
    </div>
  );
}
