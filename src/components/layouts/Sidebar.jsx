// src/components/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Quality Issues", to: "/" },
  { label: "CAPA Status", to: "/capa-main" },
  { label: "Upload", to: "/data-base" },
  // …add more here, e.g.:
  // { label: "Request CAPA",      to: "/request-capa" },
  // { label: "Process Issues",    to: "/process-issues" },
  // etc.
];

export default function Sidebar() {
  return (
    <div
      style={{
        backgroundColor: "#374151",
        color: "white",
        width: 256,
        minHeight: "100vh",
        padding: "14px",
      }}
    >
      <div style={{ fontSize: 14, color: "#d1d5db", marginBottom: 16 }}>
        Navigation
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {navItems.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end
            style={({ isActive }) => ({
              padding: "8px 30px",
              borderRadius: 2,
              textDecoration: "none",
              color: isActive ? "#fff" : "#d1d5db",
              backgroundColor: isActive ? "#4b5563" : "transparent",
            })}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
