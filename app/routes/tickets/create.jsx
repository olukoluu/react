import React, { useState, useEffect } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import { useNavigate } from "react-router";

export default function CreateTicket() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Low",
    status: "open",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      navigate("/auth/login");
      return;
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.title.trim()) {
      return setError("Title is required.");
    }
    if (!["open", "in_progress", "closed"].includes(formData.status)) {
      return setError("Invalid status value.");
    }

    const existingTickets =
      JSON.parse(localStorage.getItem("ticketapp_tickets")) || [];

    const newTicket = {
      id: Date.now(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      status: formData.status,
    };

    const updatedTickets = [...existingTickets, newTicket];
    localStorage.setItem("ticketapp_tickets", JSON.stringify(updatedTickets));

    setSuccess("Ticket created successfully!");
    setFormData({
      title: "",
      description: "",
      priority: "Low",
      status: "open",
    });

    setTimeout(() => navigate("/tickets"), 1000);
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="flex-1 p-6 flex justify-center">
          <div className="w-full max-w-[1440px]">
            <section className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-800">
                  Create New Ticket
                </h1>
                <p className="text-gray-500">
                  Fill in the details below to add a new ticket.
                </p>
              </div>
            </section>

            <section className="bg-white border rounded-2xl shadow-sm p-6 max-w-2xl">
              {error && (
                <div className="mb-4 bg-red-50 text-red-700 px-4 py-2 rounded-md">
                  {error}
                </div>
              )}
              {success && (
                <div className="mb-4 bg-green-50 text-green-700 px-4 py-2 rounded-md">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    data-testid="test-ticket-title"
                    className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                    placeholder="Enter ticket title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    data-testid="test-ticket-description"
                    rows="4"
                    className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                    placeholder="Enter ticket description"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Priority
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      data-testid="test-ticket-priority"
                      className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      data-testid="test-ticket-status"
                      className="w-full border rounded-lg p-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end mt-6">
                  <button
                    type="button"
                    onClick={() => navigate("/tickets")}
                    data-testid="test-submit-button"
                    className="mr-3 px-5 py-2.5 rounded-lg border text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-lg shadow"
                  >
                    Save Ticket
                  </button>
                </div>
              </form>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
