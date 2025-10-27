import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import TicketList from "../components/TicketList";
import SummaryCard from "../components/SummaryCard";

export default function Dashboard() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      navigate("/auth/login");
      return;
    }
  }, [navigate]);

  useEffect(() => {
    const storedTickets =
      JSON.parse(localStorage.getItem("ticketapp_tickets")) || [];
    // Sort newest first (assuming each ticket has `createdAt`)
    const recent = storedTickets
      .sort((a, b) => new Date(b.id) - new Date(a.id))
      .slice(0, 3);
    setTickets(recent);
  }, []);

  const summary = [
    {
      label: "Total Tickets",
      value: tickets.length,
      sub: "All tickets in the system",
      icon: "⏱️",
    },
    {
      label: "Open Tickets",
      value: tickets.filter((t) => t.status === "Open").length,
      sub: "Awaiting assignment",
      icon: "⚠️",
    },
    {
      label: "In Progress",
      value: tickets.filter((t) => t.status === "In Progress").length,
      sub: "Currently being worked on",
      icon: "🔄",
    },
    {
      label: "Closed Tickets",
      value: tickets.filter((t) => t.status === "Closed").length,
      sub: "Completed and closed",
      icon: "✅",
    },
  ];

  const badgeColors = {
    High: "bg-red-100 text-red-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Low: "bg-blue-100 text-blue-800",
    Open: "bg-green-100 text-green-800",
    "In Progress": "bg-amber-100 text-amber-800",
    Closed: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 p-6 flex justify-center">
          <div className="w-full max-w-[1440px]">
            <div className="mb-8">
              <h4 className="text-gray-700">
                Overview of your ticket management system
              </h4>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {summary.map((item) => (
                <SummaryCard key={item.label} item={item} />
              ))}
            </div>

            {/* Recent Tickets */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Recent Tickets</h2>
              {tickets.length === 0 ? (
                <p className="text-gray-500">No recent tickets found.</p>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tickets.map((ticket) => (
                    <TicketList key={ticket.id} ticket={ticket} badgeColors={badgeColors} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
