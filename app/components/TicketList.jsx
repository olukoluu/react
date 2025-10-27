import React from "react";

const TicketList = ({ ticket, badgeColors }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 border border-gray-100">
      <h3 className="font-semibold text-gray-800 mb-2">{ticket.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {ticket.description || "No description provided"}
      </p>
      <div className="flex justify-between items-center mt-3">
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${
            badgeColors[ticket.status]
          }`}
        >
          {ticket.status}
        </span>
        <span className="text-xs text-gray-400">
          {new Date(ticket.id).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default TicketList;
