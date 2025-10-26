import React from "react";
import { NavLink, useNavigate } from "react-router";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    // { to: "/tickets", label: "Tickets" },
    { to: "/settings", label: "Settings" },
  ];

  return (
    <aside className="w-64 bg-white border-r h-screen p-6 hidden md:flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-bold mb-8">TicketIn</h2>
        <nav className="space-y-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md font-medium ${
                  isActive ? "bg-orange-100 text-orange-600" : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="mt-6 w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
      >
        Logout
      </button>
    </aside>
  );
}
