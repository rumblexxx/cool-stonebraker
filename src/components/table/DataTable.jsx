// src/components/table/DataTable.jsx
import React from "react";

const DataTable = ({
  paginatedData,
  selectedItems,
  onSelectAll,
  onSelectItem,
  onViewDetail, // New prop for handling detail view
  getStatusColor,
  getSeverityColor,
}) => {
  const allSelected =
    paginatedData.length > 0 && selectedItems.length === paginatedData.length;
  const someSelected =
    selectedItems.length > 0 && selectedItems.length < paginatedData.length;

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        overflow: "hidden",
        marginBottom: "16px",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f9fafb" }}>
            <th style={headerStyle}>
              <input
                type="checkbox"
                checked={allSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someSelected;
                }}
                onChange={(e) => onSelectAll(e.target.checked)}
              />
            </th>
            <th style={headerStyle}>Customer Model</th>
            <th style={headerStyle}>Factory</th>
            <th style={headerStyle}>Follower</th>
            <th style={headerStyle}>Quality Rep</th>
            <th style={headerStyle}>Status</th>
            <th style={headerStyle}>Region</th>
            <th style={headerStyle}>Severity</th>
            <th style={headerStyle}>Category</th>
            <th style={headerStyle}>Actions</th> {/* New column for actions */}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((item, index) => (
            <tr
              key={item.id}
              style={{
                backgroundColor: index % 2 === 0 ? "#ffffff" : "#f9fafb",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <td style={cellStyle}>
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={(e) => onSelectItem(item.id, e.target.checked)}
                />
              </td>
              <td style={cellStyle}>{item.customerModel}</td>
              <td style={cellStyle}>{item.factory}</td>
              <td style={cellStyle}>{item.follower}</td>
              <td style={cellStyle}>{item.qualityRep}</td>
              <td style={cellStyle}>
                <span
                  style={{
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    fontWeight: "500",
                    ...getStatusColor(item.status),
                  }}
                >
                  {item.status}
                </span>
              </td>
              <td style={cellStyle}>{item.region}</td>
              <td style={cellStyle}>
                <span
                  style={{
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    fontWeight: "500",
                    ...getSeverityColor(item.severity),
                  }}
                >
                  {item.severity}
                </span>
              </td>
              <td style={cellStyle}>{item.category}</td>
              <td style={cellStyle}>
                <button
                  onClick={() => onViewDetail(item)}
                  style={{
                    backgroundColor: "#3b82f6",
                    color: "white",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontWeight: "500",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor = "#2563eb")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "#3b82f6")
                  }
                >
                  Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {paginatedData.length === 0 && (
        <div
          style={{
            padding: "40px",
            textAlign: "center",
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          No data found matching your filters.
        </div>
      )}
    </div>
  );
};

const headerStyle = {
  padding: "12px",
  textAlign: "left",
  fontSize: "14px",
  fontWeight: "600",
  color: "#374151",
  borderRight: "1px solid #e5e7eb",
};

const cellStyle = {
  padding: "12px",
  fontSize: "14px",
  color: "#374151",
  borderRight: "1px solid #e5e7eb",
};

export default DataTable;
