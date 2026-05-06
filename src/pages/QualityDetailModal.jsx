// src/components/QualityDetailModal.jsx
import React from "react";

const QualityDetailModal = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "90%",
          maxWidth: "800px",
          maxHeight: "90%",
          overflow: "auto",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 20px",
            borderBottom: "1px solid #e5e7eb",
            backgroundColor: "#f9fafb",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "18px",
              fontWeight: "bold",
              color: "#1f2937",
            }}
          >
            Quality Defect Report - {data.id}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "24px",
              cursor: "pointer",
              color: "#6b7280",
            }}
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: "20px" }}>
          {/* Quality Department Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
              fontSize: "14px",
            }}
          >
            <div>
              <strong>Quality Department</strong>
              <br />
              <span style={{ color: "#6b7280" }}>
                Approved by: {data.approvedBy || "Pending"}
              </span>
            </div>
            <div>
              <span style={{ color: "#6b7280" }}>
                Approved Date: {data.approvedDate || "Pending"}
              </span>
            </div>
          </div>

          {/* Incident Information Section */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                backgroundColor: "#e5e7eb",
                margin: "0 0 0 0",
                padding: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#1f2937",
                border: "1px solid #d1d5db",
              }}
            >
              Incident Information
            </h3>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "12px",
              }}
            >
              <tbody>
                <tr>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>CAPA#</div>
                    <div style={valueTextStyle}>{data.capaNumber || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Initial Date</div>
                    <div style={valueTextStyle}>
                      {data.initialDate || "N/A"}
                    </div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Region</div>
                    <div style={valueTextStyle}>{data.region || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>BU</div>
                    <div style={valueTextStyle}>
                      {data.businessUnit || "N/A"}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Brand</div>
                    <div style={valueTextStyle}>{data.brand || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>TTI Model</div>
                    <div style={valueTextStyle}>{data.ttiModel || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Customer Model</div>
                    <div style={valueTextStyle}>
                      {data.customerModel || "N/A"}
                    </div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Factory</div>
                    <div style={valueTextStyle}>{data.factory || "N/A"}</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }} colSpan="2">
                    <div style={headerTextStyle}>Job No</div>
                    <div style={valueTextStyle}>{data.jobNo || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle} colSpan="2">
                    <div style={headerTextStyle}>Model Description</div>
                    <div style={valueTextStyle}>
                      {data.modelDescription || "N/A"}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Severity</div>
                    <div style={valueTextStyle}>{data.severity || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Status</div>
                    <div style={valueTextStyle}>{data.status || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Closed Date</div>
                    <div style={valueTextStyle}>{data.closedDate || "N/A"}</div>
                  </td>
                  <td style={mergedCellStyle}>
                    <div style={headerTextStyle}>Duration Days</div>
                    <div style={valueTextStyle}>
                      {data.durationDays || "N/A"}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Failure and Analysis Information */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                backgroundColor: "#e5e7eb",
                margin: "0 0 0 0",
                padding: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#1f2937",
                border: "1px solid #d1d5db",
              }}
            >
              Failure and Analysis Information
            </h3>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "12px",
              }}
            >
              <tbody>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Detection Source</div>
                    <div style={valueTextStyle}>
                      {data.detectionSource || "N/A"}
                    </div>
                  </td>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Quality Rep.</div>
                    <div style={valueTextStyle}>{data.qualityRep || "N/A"}</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Failure Type</div>
                    <div style={valueTextStyle}>
                      {data.failureType || "N/A"}
                    </div>
                  </td>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Process</div>
                    <div style={valueTextStyle}>{data.process || "N/A"}</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }} rowSpan="2">
                    <div style={headerTextStyle}>Issue Description</div>
                    <div style={valueTextStyle}>
                      {data.issueDescription || data.description || "N/A"}
                    </div>
                  </td>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Defect Qty</div>
                    <div style={valueTextStyle}>{data.defectQty || "N/A"}</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>On Hold Qty</div>
                    <div style={valueTextStyle}>{data.onHoldQty || "N/A"}</div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Responsible Dept.</div>
                    <div style={valueTextStyle}>
                      {data.responsibleDept || "N/A"}
                    </div>
                  </td>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Responsible Rep.</div>
                    <div style={valueTextStyle}>
                      {data.responsibleRep || "N/A"}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>Root Cause</div>
                    <div style={valueTextStyle}>{data.rootcause || "N/A"}</div>
                  </td>
                  <td style={{ ...mergedCellStyle, width: "50%" }}>
                    <div style={headerTextStyle}>
                      Immediate Corrective Action
                    </div>
                    <div style={valueTextStyle}>
                      {data.immediateAction || "N/A"}
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 5 Why's Analysis */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                backgroundColor: "#e5e7eb",
                margin: "0 0 0 0",
                padding: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#1f2937",
                border: "1px solid #d1d5db",
              }}
            >
              5 Why's Analysis
            </h3>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "12px",
              }}
            >
              <tbody>
                {[1, 2, 3, 4, 5].map((num) => {
                  const questionField = `why${num}_question`;
                  const answerField = `why${num}_answer`;

                  return (
                    <tr key={num}>
                      <td style={{ ...mergedCellStyle, width: "10%" }}>
                        <div style={headerTextStyle}>Why {num}</div>
                      </td>
                      <td style={{ ...mergedCellStyle, width: "45%" }}>
                        <div style={headerTextStyle}>Question:</div>
                        <div style={valueTextStyle}>
                          {data[questionField] || "N/A"}
                        </div>
                      </td>
                      <td style={{ ...mergedCellStyle, width: "45%" }}>
                        <div style={headerTextStyle}>Answer:</div>
                        <div style={valueTextStyle}>
                          {data[answerField] || "N/A"}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Long-term Preventative Action */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                backgroundColor: "#e5e7eb",
                margin: "0 0 0 0",
                padding: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#1f2937",
                border: "1px solid #d1d5db",
              }}
            >
              Long-term Preventative Action
            </h3>
            <div
              style={{
                border: "1px solid #d1d5db",
                borderTop: "none",
                padding: "10px",
                fontSize: "12px",
                minHeight: "60px",
                whiteSpace: "pre-line",
              }}
            >
              {data.preventativeAction || "N/A"}
            </div>
          </div>

          {/* Additional Information Section (for any extra fields) */}
          {Object.keys(data).some(
            (key) =>
              ![
                "id",
                "capaNumber",
                "initialDate",
                "region",
                "businessUnit",
                "brand",
                "ttiModel",
                "customerModel",
                "factory",
                "jobNo",
                "modelDescription",
                "severity",
                "status",
                "closedDate",
                "durationDays",
                "detectionSource",
                "qualityRep",
                "failureType",
                "process",
                "issueDescription",
                "description",
                "defectQty",
                "onHoldQty",
                "responsibleDept",
                "responsibleRep",
                "rootcause",
                "immediateAction",
                "preventativeAction",
                "approvedBy",
                "approvedDate",
                "lastModified",
                "why1_question",
                "why1_answer",
                "why2_question",
                "why2_answer",
                "why3_question",
                "why3_answer",
                "why4_question",
                "why4_answer",
                "why5_question",
                "why5_answer",
                "follower",
                "globalImpact",
                "source",
                "category",
                "productCategory",
              ].includes(key) && data[key]
          ) && (
            <div style={{ marginBottom: "20px" }}>
              <h3
                style={{
                  backgroundColor: "#e5e7eb",
                  margin: "0 0 0 0",
                  padding: "8px",
                  fontSize: "14px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  border: "1px solid #d1d5db",
                }}
              >
                Additional Information
              </h3>
              <div
                style={{
                  border: "1px solid #d1d5db",
                  borderTop: "none",
                  padding: "10px",
                }}
              >
                {Object.entries(data)
                  .filter(
                    ([key, value]) =>
                      ![
                        "id",
                        "capaNumber",
                        "initialDate",
                        "region",
                        "businessUnit",
                        "brand",
                        "ttiModel",
                        "customerModel",
                        "factory",
                        "jobNo",
                        "modelDescription",
                        "severity",
                        "status",
                        "closedDate",
                        "durationDays",
                        "detectionSource",
                        "qualityRep",
                        "failureType",
                        "process",
                        "issueDescription",
                        "description",
                        "defectQty",
                        "onHoldQty",
                        "responsibleDept",
                        "responsibleRep",
                        "rootcause",
                        "immediateAction",
                        "preventativeAction",
                        "approvedBy",
                        "approvedDate",
                        "lastModified",
                        "why1_question",
                        "why1_answer",
                        "why2_question",
                        "why2_answer",
                        "why3_question",
                        "why3_answer",
                        "why4_question",
                        "why4_answer",
                        "why5_question",
                        "why5_answer",
                        "follower",
                        "globalImpact",
                        "source",
                        "category",
                        "productCategory",
                      ].includes(key) && value
                  )
                  .map(([key, value]) => (
                    <div
                      key={key}
                      style={{ marginBottom: "8px", fontSize: "12px" }}
                    >
                      <strong>
                        {key
                          .replace(/([A-Z])/g, " $1")
                          .replace(/^./, (str) => str.toUpperCase())}
                        :
                      </strong>{" "}
                      {value}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Picture Sections */}
          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                backgroundColor: "#e5e7eb",
                margin: "0 0 0 0",
                padding: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#1f2937",
                border: "1px solid #d1d5db",
              }}
            >
              Defect Picture
            </h3>
            <div
              style={{
                border: "1px solid #d1d5db",
                borderTop: "none",
                minHeight: "100px",
                backgroundColor: "#f9fafb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              {data.defectPicture ? (
                <img
                  src={data.defectPicture}
                  alt="Defect"
                  style={{ maxWidth: "100%", maxHeight: "200px" }}
                />
              ) : (
                "No defect picture available"
              )}
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <h3
              style={{
                backgroundColor: "#e5e7eb",
                margin: "0 0 0 0",
                padding: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                color: "#1f2937",
                border: "1px solid #d1d5db",
              }}
            >
              Corrective & Preventative Actions Picture
            </h3>
            <div
              style={{
                border: "1px solid #d1d5db",
                borderTop: "none",
                minHeight: "100px",
                backgroundColor: "#f9fafb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              {data.actionPicture ? (
                <img
                  src={data.actionPicture}
                  alt="Actions"
                  style={{ maxWidth: "100%", maxHeight: "200px" }}
                />
              ) : (
                "No action picture available"
              )}
            </div>
          </div>

          {/* Metadata */}
          <div
            style={{
              marginTop: "20px",
              paddingTop: "16px",
              borderTop: "1px solid #e5e7eb",
              fontSize: "12px",
              color: "#6b7280",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div>Last Modified: {data.lastModified || "N/A"}</div>
            <div>Follower: {data.follower || "N/A"}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const mergedCellStyle = {
  border: "1px solid #000000",
  padding: "4px 8px",
  backgroundColor: "#ffffff",
  fontSize: "12px",
  verticalAlign: "top",
  color: "#000000",
};

const headerTextStyle = {
  fontWeight: "bold",
  marginBottom: "2px",
  fontSize: "12px",
};

const valueTextStyle = {
  fontWeight: "normal",
  fontSize: "12px",
  whiteSpace: "pre-line",
};

export default QualityDetailModal;
