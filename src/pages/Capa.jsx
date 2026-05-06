import React, { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Calendar,
  Building,
  User,
  AlertCircle,
  X,
  Save,
  Trash2,
  BarChart3,
  Clock,
  AlertTriangle,
} from "lucide-react";

// Mock CAPA requests data
const mockCapaRequests = [
  {
    id: "CAPA-2025-001",
    title: "Circuit Board Manufacturing Defect",
    department: "Electronics",
    requestedBy: "John Smith",
    requestDate: "2025-07-28",
    dueDate: "2025-08-15",
    priority: "High",
    status: "Open",
    description:
      "Multiple circuit boards showing soldering defects in production line A",
  },
  {
    id: "CAPA-2025-002",
    title: "Material Quality Issue",
    department: "Manufacturing",
    requestedBy: "Sarah Johnson",
    requestDate: "2025-07-25",
    dueDate: "2025-08-10",
    priority: "Critical",
    status: "In Progress",
    description: "Raw material batch showing inconsistent quality parameters",
  },
  {
    id: "CAPA-2025-003",
    title: "Process Calibration Required",
    department: "Quality Control",
    requestedBy: "Mike Davis",
    requestDate: "2025-07-22",
    dueDate: "2025-08-05",
    priority: "Medium",
    status: "Under Review",
    description:
      "Temperature control system requires recalibration after maintenance",
  },
  {
    id: "CAPA-2025-004",
    title: "Packaging Alignment Issue",
    department: "Packaging",
    requestedBy: "Lisa Wong",
    requestDate: "2025-07-20",
    dueDate: "2025-08-01",
    priority: "Low",
    status: "Completed",
    description:
      "Automated packaging line misaligning products during high-speed operation",
  },
  {
    id: "CAPA-2025-005",
    title: "Safety Protocol Update",
    department: "Safety",
    requestedBy: "Robert Chen",
    requestDate: "2025-07-18",
    dueDate: "2025-07-30",
    priority: "High",
    status: "Open",
    description:
      "Update safety protocols following new regulatory requirements",
  },
];

// Dropdown options for new CAPA request
const dropdownOptions = {
  department: [
    "Electronics",
    "Manufacturing",
    "Quality Control",
    "Packaging",
    "Safety",
    "Engineering",
  ],
  priority: ["Critical", "High", "Medium", "Low"],
  requestedBy: [
    "John Smith",
    "Sarah Johnson",
    "Mike Davis",
    "Lisa Wong",
    "Robert Chen",
    "Jane Doe",
  ],
};

// Common styles
const containerStyle = {
  minHeight: "100vh",
  backgroundColor: "#f3f4f6",
  padding: "24px",
};

const cardStyle = {
  backgroundColor: "white",
  borderRadius: "8px",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  marginBottom: "24px",
};

const cardHeaderStyle = {
  padding: "24px",
  borderBottom: "1px solid #e5e7eb",
};

const cardContentStyle = {
  padding: "24px",
};

const filterRowStyle = {
  display: "flex",
  gap: "16px",
  alignItems: "center",
  marginBottom: "24px",
  flexWrap: "wrap",
};

const inputStyle = {
  padding: "8px 12px",
  border: "1px solid #d1d5db",
  borderRadius: "6px",
  fontSize: "14px",
  minWidth: "200px",
};

const selectStyle = {
  padding: "8px 12px",
  border: "1px solid #d1d5db",
  borderRadius: "6px",
  fontSize: "14px",
  minWidth: "150px",
  backgroundColor: "white",
};

const buttonStyle = {
  padding: "8px 16px",
  fontSize: "14px",
  borderRadius: "6px",
  cursor: "pointer",
  border: "none",
  fontWeight: "500",
  display: "flex",
  alignItems: "center",
  gap: "8px",
};

const primaryButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#2563eb",
  color: "white",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
};

const thStyle = {
  padding: "12px",
  textAlign: "left",
  borderBottom: "2px solid #e5e7eb",
  fontWeight: "600",
  color: "#374151",
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #e5e7eb",
  color: "#6b7280",
};

const statusBadgeStyle = {
  padding: "4px 8px",
  borderRadius: "12px",
  fontSize: "12px",
  fontWeight: "500",
};

const priorityBadgeStyle = {
  padding: "4px 8px",
  borderRadius: "12px",
  fontSize: "12px",
  fontWeight: "500",
};

const checkboxStyle = {
  width: "16px",
  height: "16px",
  cursor: "pointer",
};

const deleteButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#dc2626",
  color: "white",
};

const statsCardStyle = {
  ...cardStyle,
  marginBottom: "16px",
};

const statItemStyle = {
  textAlign: "center",
  padding: "16px",
};

const statNumberStyle = {
  fontSize: "24px",
  fontWeight: "700",
  marginBottom: "4px",
};

const statLabelStyle = {
  fontSize: "12px",
  color: "#6b7280",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

// Modal styles
const modalOverlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalContentStyle = {
  backgroundColor: "white",
  borderRadius: "8px",
  width: "90%",
  maxWidth: "800px",
  maxHeight: "90vh",
  overflow: "auto",
  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
};

const modalHeaderStyle = {
  padding: "24px",
  borderBottom: "1px solid #e5e7eb",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "1rem",
  marginBottom: "16px",
};

const labelStyle = {
  display: "block",
  fontSize: "14px",
  color: "#374151",
  marginBottom: "4px",
  fontWeight: "500",
};

const textareaStyle = {
  width: "100%",
  padding: "8px 12px",
  border: "1px solid #d1d5db",
  borderRadius: "6px",
  fontSize: "14px",
  resize: "vertical",
};

export default function CapaDashboard() {
  const [capaRequests, setCapaRequests] = useState(mockCapaRequests);
  const [filteredRequests, setFilteredRequests] = useState(mockCapaRequests);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedRequests, setSelectedRequests] = useState(new Set());
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [dateFromFilter, setDateFromFilter] = useState("");
  const [dateToFilter, setDateToFilter] = useState("");

  // New CAPA request form data
  const [newCapaData, setNewCapaData] = useState({
    title: "",
    department: "",
    requestedBy: "",
    priority: "",
    dueDate: "",
    description: "",
    rootCause: "",
    proposedAction: "",
  });

  // Calculate statistics
  const statistics = React.useMemo(() => {
    return {
      total: capaRequests.length,
      open: capaRequests.filter((r) => r.status === "Open").length,
      inProgress: capaRequests.filter((r) => r.status === "In Progress").length,
      underReview: capaRequests.filter((r) => r.status === "Under Review")
        .length,
      completed: capaRequests.filter((r) => r.status === "Completed").length,
      critical: capaRequests.filter((r) => r.priority === "Critical").length,
      high: capaRequests.filter((r) => r.priority === "High").length,
      overdue: capaRequests.filter((r) => {
        const today = new Date().toISOString().split("T")[0];
        return r.dueDate < today && r.status !== "Completed";
      }).length,
    };
  }, [capaRequests]);

  // Selection handlers
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRequests(new Set(filteredRequests.map((r) => r.id)));
    } else {
      setSelectedRequests(new Set());
    }
  };

  const handleSelectRequest = (requestId, checked) => {
    const newSelected = new Set(selectedRequests);
    if (checked) {
      newSelected.add(requestId);
    } else {
      newSelected.delete(requestId);
    }
    setSelectedRequests(newSelected);
  };

  const handleDeleteSelected = () => {
    setCapaRequests((prev) => prev.filter((r) => !selectedRequests.has(r.id)));
    setSelectedRequests(new Set());
    setShowDeleteConfirm(false);
  };

  const isAllSelected =
    filteredRequests.length > 0 &&
    filteredRequests.every((r) => selectedRequests.has(r.id));
  const isPartiallySelected = selectedRequests.size > 0 && !isAllSelected;
  React.useEffect(() => {
    let filtered = capaRequests;

    if (searchTerm) {
      filtered = filtered.filter(
        (request) =>
          request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (departmentFilter) {
      filtered = filtered.filter(
        (request) => request.department === departmentFilter
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((request) => request.status === statusFilter);
    }

    if (priorityFilter) {
      filtered = filtered.filter(
        (request) => request.priority === priorityFilter
      );
    }

    if (dateFromFilter) {
      filtered = filtered.filter(
        (request) => request.requestDate >= dateFromFilter
      );
    }

    if (dateToFilter) {
      filtered = filtered.filter(
        (request) => request.requestDate <= dateToFilter
      );
    }

    setFilteredRequests(filtered);
  }, [
    searchTerm,
    departmentFilter,
    statusFilter,
    priorityFilter,
    dateFromFilter,
    dateToFilter,
    capaRequests,
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return { backgroundColor: "#fef3c7", color: "#92400e" };
      case "In Progress":
        return { backgroundColor: "#dbeafe", color: "#1e40af" };
      case "Under Review":
        return { backgroundColor: "#e0e7ff", color: "#3730a3" };
      case "Completed":
        return { backgroundColor: "#d1fae5", color: "#065f46" };
      default:
        return { backgroundColor: "#f3f4f6", color: "#374151" };
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical":
        return { backgroundColor: "#fee2e2", color: "#991b1b" };
      case "High":
        return { backgroundColor: "#fed7aa", color: "#9a3412" };
      case "Medium":
        return { backgroundColor: "#fef3c7", color: "#92400e" };
      case "Low":
        return { backgroundColor: "#d1fae5", color: "#065f46" };
      default:
        return { backgroundColor: "#f3f4f6", color: "#374151" };
    }
  };

  const handleNewCapaChange = (field, value) => {
    setNewCapaData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitNewCapa = () => {
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const newRequest = {
        id: `CAPA-2025-${String(capaRequests.length + 1).padStart(3, "0")}`,
        title: newCapaData.title,
        department: newCapaData.department,
        requestedBy: newCapaData.requestedBy,
        requestDate: new Date().toISOString().split("T")[0],
        dueDate: newCapaData.dueDate,
        priority: newCapaData.priority,
        status: "Open",
        description: newCapaData.description,
      };

      setCapaRequests((prev) => [newRequest, ...prev]);
      setNewCapaData({
        title: "",
        department: "",
        requestedBy: "",
        priority: "",
        dueDate: "",
        description: "",
        rootCause: "",
        proposedAction: "",
      });
      setIsSubmitting(false);
      setShowModal(false);
    }, 1500);
  };

  const isFormValid =
    newCapaData.title &&
    newCapaData.department &&
    newCapaData.priority &&
    newCapaData.description;

  return (
    <div style={containerStyle}>
      {/* Statistics Cards */}
      <div style={statsCardStyle}>
        <div style={{ padding: "16px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "0",
            }}
          >
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#2563eb" }}>
                <BarChart3
                  style={{
                    width: "16px",
                    height: "16px",
                    display: "inline",
                    marginRight: "4px",
                  }}
                />
                {statistics.total}
              </div>
              <div style={statLabelStyle}>Total CAPAs</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#dc2626" }}>
                {statistics.open}
              </div>
              <div style={statLabelStyle}>Open</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#2563eb" }}>
                {statistics.inProgress}
              </div>
              <div style={statLabelStyle}>In Progress</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#7c3aed" }}>
                {statistics.underReview}
              </div>
              <div style={statLabelStyle}>Under Review</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#16a34a" }}>
                {statistics.completed}
              </div>
              <div style={statLabelStyle}>Completed</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#dc2626" }}>
                <AlertTriangle
                  style={{
                    width: "16px",
                    height: "16px",
                    display: "inline",
                    marginRight: "4px",
                  }}
                />
                {statistics.critical}
              </div>
              <div style={statLabelStyle}>Critical</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#ea580c" }}>
                {statistics.high}
              </div>
              <div style={statLabelStyle}>High Priority</div>
            </div>
            <div style={statItemStyle}>
              <div style={{ ...statNumberStyle, color: "#dc2626" }}>
                <Clock
                  style={{
                    width: "16px",
                    height: "16px",
                    display: "inline",
                    marginRight: "4px",
                  }}
                />
                {statistics.overdue}
              </div>
              <div style={statLabelStyle}>Overdue</div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={cardStyle}>
        <div style={cardHeaderStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#111827",
                  margin: 0,
                }}
              >
                CAPA Dashboard
              </h1>
              <p
                style={{
                  color: "#6b7280",
                  margin: "4px 0 0 0",
                  fontSize: "14px",
                }}
              >
                Corrective and Preventive Action Requests
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              style={primaryButtonStyle}
            >
              <Plus style={{ width: "16px", height: "16px" }} />
              Request CAPA
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={cardStyle}>
        <div style={cardContentStyle}>
          <div style={filterRowStyle}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Search
                style={{ width: "16px", height: "16px", color: "#6b7280" }}
              />
              <input
                type="text"
                placeholder="Search CAPA requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={inputStyle}
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              style={selectStyle}
            >
              <option value="">All Departments</option>
              {dropdownOptions.department.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={selectStyle}
            >
              <option value="">All Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Under Review">Under Review</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              style={selectStyle}
            >
              <option value="">All Priorities</option>
              {dropdownOptions.priority.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>

            <input
              type="date"
              placeholder="From Date"
              value={dateFromFilter}
              onChange={(e) => setDateFromFilter(e.target.value)}
              style={{ ...inputStyle, minWidth: "140px" }}
            />

            <input
              type="date"
              placeholder="To Date"
              value={dateToFilter}
              onChange={(e) => setDateToFilter(e.target.value)}
              style={{ ...inputStyle, minWidth: "140px" }}
            />
          </div>
        </div>
      </div>

      {/* Results Summary and Actions */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <div style={{ color: "#6b7280", fontSize: "14px" }}>
          Showing {filteredRequests.length} of {capaRequests.length} CAPA
          requests
          {selectedRequests.size > 0 && (
            <span
              style={{
                marginLeft: "16px",
                color: "#2563eb",
                fontWeight: "500",
              }}
            >
              {selectedRequests.size} selected
            </span>
          )}
        </div>

        {selectedRequests.size > 0 && (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            style={deleteButtonStyle}
          >
            <Trash2 style={{ width: "16px", height: "16px" }} />
            Delete Selected ({selectedRequests.size})
          </button>
        )}
      </div>

      {/* CAPA Requests Table */}
      <div style={cardStyle}>
        <div style={{ overflow: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={(checkbox) => {
                      if (checkbox)
                        checkbox.indeterminate = isPartiallySelected;
                    }}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    style={checkboxStyle}
                  />
                </th>
                <th style={thStyle}>CAPA ID</th>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Department</th>
                <th style={thStyle}>Requested By</th>
                <th style={thStyle}>Request Date</th>
                <th style={thStyle}>Due Date</th>
                <th style={thStyle}>Priority</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Description</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr
                  key={request.id}
                  style={{ ":hover": { backgroundColor: "#f9fafb" } }}
                >
                  <td style={tdStyle}>
                    <input
                      type="checkbox"
                      checked={selectedRequests.has(request.id)}
                      onChange={(e) =>
                        handleSelectRequest(request.id, e.target.checked)
                      }
                      style={checkboxStyle}
                    />
                  </td>
                  <td
                    style={{ ...tdStyle, fontWeight: "600", color: "#2563eb" }}
                  >
                    {request.id}
                  </td>
                  <td
                    style={{ ...tdStyle, fontWeight: "500", color: "#111827" }}
                  >
                    {request.title}
                  </td>
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Building style={{ width: "14px", height: "14px" }} />
                      {request.department}
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <User style={{ width: "14px", height: "14px" }} />
                      {request.requestedBy}
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Calendar style={{ width: "14px", height: "14px" }} />
                      {request.requestDate}
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        color: (() => {
                          const today = new Date().toISOString().split("T")[0];
                          return request.dueDate < today &&
                            request.status !== "Completed"
                            ? "#dc2626"
                            : "#6b7280";
                        })(),
                      }}
                    >
                      {(() => {
                        const today = new Date().toISOString().split("T")[0];
                        return (
                          request.dueDate < today &&
                          request.status !== "Completed" && (
                            <AlertTriangle
                              style={{ width: "14px", height: "14px" }}
                            />
                          )
                        );
                      })()}
                      {request.dueDate}
                    </div>
                  </td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        ...priorityBadgeStyle,
                        ...getPriorityColor(request.priority),
                      }}
                    >
                      {request.priority}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        ...statusBadgeStyle,
                        ...getStatusColor(request.status),
                      }}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, maxWidth: "300px" }}>
                    <div
                      style={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {request.description}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div
          style={modalOverlayStyle}
          onClick={(e) =>
            e.target === e.currentTarget && setShowDeleteConfirm(false)
          }
        >
          <div style={{ ...modalContentStyle, maxWidth: "400px" }}>
            <div style={modalHeaderStyle}>
              <h2 style={{ fontSize: "18px", fontWeight: "600", margin: 0 }}>
                Confirm Delete
              </h2>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                }}
              >
                <X
                  style={{ width: "20px", height: "20px", color: "#6b7280" }}
                />
              </button>
            </div>

            <div style={{ padding: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#fee2e2",
                    borderRadius: "50%",
                    padding: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AlertTriangle
                    style={{ width: "20px", height: "20px", color: "#dc2626" }}
                  />
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: "500", color: "#111827" }}>
                    Delete {selectedRequests.size} CAPA request
                    {selectedRequests.size > 1 ? "s" : ""}?
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0 0",
                      fontSize: "14px",
                      color: "#6b7280",
                    }}
                  >
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "12px",
                }}
              >
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  style={{
                    ...buttonStyle,
                    backgroundColor: "white",
                    color: "#374151",
                    border: "1px solid #d1d5db",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteSelected}
                  style={deleteButtonStyle}
                >
                  <Trash2 style={{ width: "16px", height: "16px" }} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New CAPA Request Modal */}
      {showModal && (
        <div
          style={modalOverlayStyle}
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div style={modalContentStyle}>
            <div style={modalHeaderStyle}>
              <h2 style={{ fontSize: "20px", fontWeight: "600", margin: 0 }}>
                Request New CAPA
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                }}
              >
                <X
                  style={{ width: "20px", height: "20px", color: "#6b7280" }}
                />
              </button>
            </div>

            <div style={cardContentStyle}>
              {/* Basic Information */}
              <div style={gridStyle}>
                <div>
                  <label style={labelStyle}>
                    TTI Model <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={newCapaData.title}
                    onChange={(e) =>
                      handleNewCapaChange("title", e.target.value)
                    }
                    style={inputStyle}
                    placeholder="Enter TTI Model"
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Department <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <select
                    value={newCapaData.department}
                    onChange={(e) =>
                      handleNewCapaChange("department", e.target.value)
                    }
                    style={selectStyle}
                  >
                    <option value="">Select Department</option>
                    {dropdownOptions.department.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={gridStyle}>
                <div>
                  <label style={labelStyle}>
                    Requested By <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <select
                    value={newCapaData.requestedBy}
                    onChange={(e) =>
                      handleNewCapaChange("requestedBy", e.target.value)
                    }
                    style={selectStyle}
                  >
                    <option value="">Select Person</option>
                    {dropdownOptions.requestedBy.map((person) => (
                      <option key={person} value={person}>
                        {person}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>
                    Priority <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <select
                    value={newCapaData.priority}
                    onChange={(e) =>
                      handleNewCapaChange("priority", e.target.value)
                    }
                    style={selectStyle}
                  >
                    <option value="">Select Priority</option>
                    {dropdownOptions.priority.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>Due Date</label>
                <input
                  type="date"
                  value={newCapaData.dueDate}
                  onChange={(e) =>
                    handleNewCapaChange("dueDate", e.target.value)
                  }
                  style={inputStyle}
                />
              </div>

              {/* Description */}
              <div style={{ marginBottom: "16px" }}>
                <label style={labelStyle}>
                  Problem Description{" "}
                  <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <textarea
                  value={newCapaData.description}
                  onChange={(e) =>
                    handleNewCapaChange("description", e.target.value)
                  }
                  rows={4}
                  style={textareaStyle}
                  placeholder="Describe the problem requiring CAPA..."
                />
              </div>

              {/* Analysis */}
              <div style={gridStyle}>
                <div>
                  <label style={labelStyle}>Root Cause Analysis</label>
                  <textarea
                    value={newCapaData.rootCause}
                    onChange={(e) =>
                      handleNewCapaChange("rootCause", e.target.value)
                    }
                    rows={3}
                    style={textareaStyle}
                    placeholder="Initial root cause analysis..."
                  />
                </div>
                <div>
                  <label style={labelStyle}>Proposed Action</label>
                  <textarea
                    value={newCapaData.proposedAction}
                    onChange={(e) =>
                      handleNewCapaChange("proposedAction", e.target.value)
                    }
                    rows={3}
                    style={textareaStyle}
                    placeholder="Proposed corrective/preventive actions..."
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div
                style={{
                  marginTop: "24px",
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "12px",
                }}
              >
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    ...buttonStyle,
                    backgroundColor: "white",
                    color: "#374151",
                    border: "1px solid #d1d5db",
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitNewCapa}
                  disabled={!isFormValid || isSubmitting}
                  style={
                    isFormValid && !isSubmitting
                      ? primaryButtonStyle
                      : {
                          ...buttonStyle,
                          backgroundColor: "#d1d5db",
                          color: "#6b7280",
                          cursor: "not-allowed",
                        }
                  }
                >
                  <Save style={{ width: "16px", height: "16px" }} />
                  {isSubmitting ? "Submitting..." : "Submit CAPA Request"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
