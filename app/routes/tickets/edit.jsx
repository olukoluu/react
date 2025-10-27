import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";

export default function EditTicket() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState({
    title: "",
    description: "",
    status: "Open",
    priority: "Low",
  });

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
    const ticketToEdit = storedTickets.find((t) => t.id.toString() === id);

    if (ticketToEdit) {
      setTicket(ticketToEdit);
    } else {
      alert("Ticket not found");
      navigate("/tickets");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedTickets =
      JSON.parse(localStorage.getItem("ticketapp_tickets")) || [];
    const updatedTickets = storedTickets.map((t) =>
      t.id.toString() === id ? { ...t, ...ticket } : t
    );
    localStorage.setItem("ticketapp_tickets", JSON.stringify(updatedTickets));
    alert("Ticket updated successfully!");
    navigate("/tickets");
  };

  return (
    <main className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <section className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Edit Ticket
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={ticket.title}
              onChange={handleChange}
              data-testid="test-ticket-title"
              required
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={ticket.description}
              onChange={handleChange}
              data-testid="test-ticket-description"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 outline-none"
              rows="4"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={ticket.status}
                onChange={handleChange}
                data-testid="test-ticket-status"
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                name="priority"
                value={ticket.priority}
                onChange={handleChange}
                data-testid="test-ticket-priority"
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            data-testid="test-submit-button"
            className="w-full bg-orange-600 text-white py-2 rounded-md font-semibold hover:bg-orange-700 transition"
          >
            Save Changes
          </button>
        </form>
      </section>
    </main>
  );
}
