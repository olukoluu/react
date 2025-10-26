import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const stats = [
    { label: "Total Tickets", value: 120 },
    { label: "Open Tickets", value: 45 },
    { label: "Resolved Tickets", value: 75 },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 p-6 flex justify-center">
          <div className="w-full max-w-[1440px]">
            <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
