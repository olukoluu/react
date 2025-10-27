import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { useNavigate, Link } from "react-router";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      navigate("/auth/login");
      return;
    }
  }, [navigate]);

  // Load tickets from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("ticketapp_tickets")) || [];
    setTickets(stored);
  }, []);

  // Delete handler
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      const updated = tickets.filter((t) => t.id !== id);
      setTickets(updated);
      localStorage.setItem("ticketapp_tickets", JSON.stringify(updated));
    }
  };

  // Status color mapping
  const statusColor = {
    Open: "bg-green-100 text-green-800",
    "In Progress": "bg-amber-100 text-amber-800",
    Closed: "bg-gray-100 text-gray-800",
  };

  // Priority color mapping
  const priorityColor = {
    Low: "bg-blue-100 text-blue-800",
    Medium: "bg-yellow-100 text-yellow-800",
    High: "bg-red-100 text-red-800",
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 p-6 flex justify-center">
          <div className="w-full max-w-[1440px]">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-semibold text-gray-800">
                  Ticket Management
                </h1>
                <p className="text-gray-500">
                  View, edit, and manage all support tickets.
                </p>
              </div>

              <button
                onClick={() => navigate("/tickets/create")}
                className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg shadow"
              >
                + Create Ticket
              </button>
            </div>

            {/* Ticket List */}
            {tickets.length === 0 ? (
              <div className="text-center py-20 bg-white border rounded-2xl">
                <p className="text-gray-500">No tickets found.</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="bg-white shadow rounded-lg p-4 border border-gray-100"
                  >
                    <h3 className="font-semibold text-gray-800 mb-2">
                      {ticket.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {ticket.description || "No description"}
                    </p>
                    <div className="flex justify-between items-center mt-3">
                      <div>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            statusColor[ticket.status]
                          }`}
                        >
                          {ticket.status}
                        </span>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            priorityColor[ticket.priority]
                          }`}
                        >
                          {ticket.priority}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(ticket.id).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between mt-4">
                      <Link
                        to={`/tickets/${ticket.id}/edit`}
                        className="text-blue-500 text-sm hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(ticket.id)}
                        className="text-red-500 text-sm hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
