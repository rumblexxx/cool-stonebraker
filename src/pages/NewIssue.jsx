import React, { useState } from "react";
import { Save, Upload, CheckCircle } from "lucide-react";

// Mock dropdown options - replace with your actual config
const dropdownOptions = {
  factory: ["Factory A", "Factory B", "Factory C"],
  follower: ["John Doe", "Jane Smith", "Mike Johnson"],
  qualityRep: ["Rep 1", "Rep 2", "Rep 3"],
  status: ["Open", "In Progress", "Closed", "On Hold"],
  businessUnit: ["BU1", "BU2", "BU3"],
  region: ["North America", "Europe", "Asia Pacific"],
  globalImpact: ["High", "Medium", "Low"],
  severity: ["Critical", "High", "Medium", "Low"],
  source: ["Customer", "Internal", "Supplier"],
  category: ["Design", "Manufacturing", "Material", "Process"],
  productCategory: ["Electronics", "Mechanical", "Software", "Hardware"],
};

// Common styles
const containerStyle = {
  display: "flex",
  minHeight: "100vh",
  backgroundColor: "#f3f4f6",
};

const sidebarStyle = {
  width: "256px",
  backgroundColor: "#475569",
  color: "white",
};

const sidebarContentStyle = {
  padding: "16px",
};

const mainContentStyle = {
  flex: 1,
  padding: "24px",
};

const cardStyle = {
  backgroundColor: "white",
  borderRadius: "4px",
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
};

const cardContentStyle = {
  padding: "24px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "2rem 1rem",
  marginBottom: "24px",
};

const labelStyle = {
  display: "block",
  fontSize: "14px",
  color: "#374151",
  marginBottom: "4px",
};

const inputStyle = {
  width: "100%",
  padding: "4px 12px",
  border: "1px solid #d1d5db",
  borderRadius: "4px",
  fontSize: "14px",
};

const textareaStyle = {
  width: "100%",
  padding: "8px 12px",
  border: "1px solid #d1d5db",
  borderRadius: "4px",
  fontSize: "14px",
  resize: "vertical",
};

const buttonStyle = {
  padding: "8px 16px",
  fontSize: "14px",
  borderRadius: "4px",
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

const secondaryButtonStyle = {
  ...buttonStyle,
  backgroundColor: "white",
  color: "#374151",
  border: "1px solid #d1d5db",
};

const disabledButtonStyle = {
  ...buttonStyle,
  backgroundColor: "#d1d5db",
  color: "#6b7280",
  cursor: "not-allowed",
};

export default function SubmitIssuePage() {
  const [formData, setFormData] = useState({
    customerModel: "",
    factory: "",
    follower: "",
    qualityRep: "",
    status: "Open",
    businessUnit: "",
    region: "",
    globalImpact: "",
    severity: "",
    initialDate: "",
    source: "",
    category: "",
    productCategory: "",
    description: "",
    rootCause: "",
    correctiveAction: "",
    preventiveAction: "",
  });

  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setAttachments((prev) => [...prev, ...files]);
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitStatus("success");
      setIsSubmitting(false);
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          customerModel: "",
          factory: "",
          follower: "",
          qualityRep: "",
          status: "Open",
          businessUnit: "",
          region: "",
          globalImpact: "",
          severity: "",
          initialDate: "",
          source: "",
          category: "",
          productCategory: "",
          description: "",
          rootCause: "",
          correctiveAction: "",
          preventiveAction: "",
        });
        setAttachments([]);
        setSubmitStatus(null);
      }, 3000);
    }, 2000);
  };

  const isFormValid =
    formData.customerModel &&
    formData.factory &&
    formData.description &&
    formData.severity;

  return (
    <div style={containerStyle}>
      {/* Main Content */}
      <div style={mainContentStyle}>
        <div style={cardStyle}>
          <div style={cardContentStyle}>
            <h1
              style={{
                fontSize: "24px",
                fontWeight: "600",
                color: "#111827",
                marginBottom: "24px",
              }}
            >
              Submit Quality Issue
            </h1>

            {/* Row 1 */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>
                  Customer Model <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.customerModel}
                  onChange={(e) =>
                    handleInputChange("customerModel", e.target.value)
                  }
                  style={inputStyle}
                  placeholder="Enter customer model"
                />
              </div>
              <div>
                <label style={labelStyle}>
                  Factory <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <select
                  value={formData.factory}
                  onChange={(e) => handleInputChange("factory", e.target.value)}
                  style={inputStyle}
                >
                  <option value="">Select Factory</option>
                  {dropdownOptions.factory.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 2 */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>Initial Date</label>
                <input
                  type="date"
                  value={formData.initialDate}
                  onChange={(e) =>
                    handleInputChange("initialDate", e.target.value)
                  }
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>
                  Severity <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <select
                  value={formData.severity}
                  onChange={(e) =>
                    handleInputChange("severity", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Severity</option>
                  {dropdownOptions.severity.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>Source</label>
                <select
                  value={formData.source}
                  onChange={(e) => handleInputChange("source", e.target.value)}
                  style={inputStyle}
                >
                  <option value="">Select Source</option>
                  {dropdownOptions.source.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Category</option>
                  {dropdownOptions.category.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 4 */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>Product Category</label>
                <select
                  value={formData.productCategory}
                  onChange={(e) =>
                    handleInputChange("productCategory", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Product Category</option>
                  {dropdownOptions.productCategory.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Follower</label>
                <select
                  value={formData.follower}
                  onChange={(e) =>
                    handleInputChange("follower", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Follower</option>
                  {dropdownOptions.follower.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 5 */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>Quality Rep</label>
                <select
                  value={formData.qualityRep}
                  onChange={(e) =>
                    handleInputChange("qualityRep", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Quality Rep</option>
                  {dropdownOptions.qualityRep.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Business Unit</label>
                <select
                  value={formData.businessUnit}
                  onChange={(e) =>
                    handleInputChange("businessUnit", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Business Unit</option>
                  {dropdownOptions.businessUnit.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 6 */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>Region</label>
                <select
                  value={formData.region}
                  onChange={(e) => handleInputChange("region", e.target.value)}
                  style={inputStyle}
                >
                  <option value="">Select Region</option>
                  {dropdownOptions.region.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Global Impact</label>
                <select
                  value={formData.globalImpact}
                  onChange={(e) =>
                    handleInputChange("globalImpact", e.target.value)
                  }
                  style={inputStyle}
                >
                  <option value="">Select Global Impact</option>
                  {dropdownOptions.globalImpact.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Issue Description - Full width */}
            <div style={{ marginBottom: "24px" }}>
              <label style={labelStyle}>
                Issue Description <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                rows={4}
                style={textareaStyle}
                placeholder="Describe the quality issue in detail..."
              />
            </div>

            {/* Analysis Section - Two columns */}
            <div style={gridStyle}>
              <div>
                <label style={labelStyle}>Root Cause Analysis</label>
                <textarea
                  value={formData.rootCause}
                  onChange={(e) =>
                    handleInputChange("rootCause", e.target.value)
                  }
                  rows={3}
                  style={textareaStyle}
                  placeholder="Identify the root cause..."
                />
              </div>
              <div>
                <label style={labelStyle}>Corrective Action</label>
                <textarea
                  value={formData.correctiveAction}
                  onChange={(e) =>
                    handleInputChange("correctiveAction", e.target.value)
                  }
                  rows={3}
                  style={textareaStyle}
                  placeholder="Immediate corrective actions..."
                />
              </div>
            </div>

            {/* Preventive Action - Full width */}
            <div style={{ marginBottom: "24px" }}>
              <label style={labelStyle}>Preventive Action</label>
              <textarea
                value={formData.preventiveAction}
                onChange={(e) =>
                  handleInputChange("preventiveAction", e.target.value)
                }
                rows={3}
                style={textareaStyle}
                placeholder="Preventive measures..."
              />
            </div>

            {/* Attachments */}
            <div style={{ marginBottom: "24px" }}>
              <label style={labelStyle}>Attachments</label>
              <div
                style={{
                  border: "2px dashed #d1d5db",
                  borderRadius: "4px",
                  padding: "16px",
                  textAlign: "center",
                }}
              >
                <Upload
                  style={{
                    margin: "0 auto 8px",
                    height: "24px",
                    width: "24px",
                    color: "#9ca3af",
                  }}
                />
                <label style={{ cursor: "pointer" }}>
                  <span style={{ fontSize: "14px", color: "#6b7280" }}>
                    Click to upload files
                  </span>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    style={{ display: "none" }}
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                  />
                </label>
              </div>

              {attachments.length > 0 && (
                <div style={{ marginTop: "8px" }}>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#6b7280",
                      marginBottom: "4px",
                    }}
                  >
                    Uploaded files:
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    {attachments.map((file, index) => (
                      <div
                        key={index}
                        style={{
                          fontSize: "12px",
                          backgroundColor: "#f9fafb",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeAttachment(index)}
                          style={{
                            background: "none",
                            border: "none",
                            color: "#ef4444",
                            cursor: "pointer",
                            fontSize: "16px",
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Submit Status */}
            {submitStatus === "success" && (
              <div
                style={{
                  marginBottom: "16px",
                  padding: "12px",
                  backgroundColor: "#f0fdf4",
                  border: "1px solid #bbf7d0",
                  borderRadius: "4px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <CheckCircle
                    style={{
                      height: "16px",
                      width: "16px",
                      color: "#16a34a",
                      marginRight: "8px",
                    }}
                  />
                  <span style={{ color: "#166534", fontSize: "14px" }}>
                    Issue submitted successfully!
                  </span>
                </div>
              </div>
            )}

            {/* Submit Buttons */}
            <div
              style={{
                marginTop: "32px",
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
              }}
            >
              <button
                type="button"
                style={secondaryButtonStyle}
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to cancel? All data will be lost."
                    )
                  ) {
                    window.history.back();
                  }
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!isFormValid || isSubmitting}
                style={
                  isFormValid && !isSubmitting
                    ? primaryButtonStyle
                    : disabledButtonStyle
                }
              >
                <Save style={{ width: "16px", height: "16px" }} />
                {isSubmitting ? "Submitting..." : "Submit Issue"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
