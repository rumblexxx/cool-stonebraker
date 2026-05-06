// src/components/Pagination.jsx
import React from "react";
import { colors } from "../../styles/Theme";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  from,
  to,
  totalItems,
}) {
  const btnStyle = (disabled) => ({
    padding: "4px 12px",
    border: `1px solid ${colors.border}`,
    borderRadius: 4,
    backgroundColor: disabled ? "#f3f4f6" : "white",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderTop: `1px solid #e5e7eb`,
      }}
    >
      <div style={{ fontSize: 14, color: colors.muted }}>
        View {from} - {to} of {totalItems}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          style={btnStyle(currentPage === 1)}
        >
          ‹
        </button>
        <span style={{ fontSize: 14 }}>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          style={btnStyle(currentPage === totalPages)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
