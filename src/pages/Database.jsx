// src/pages/Database.jsx
import React, { useState, useRef } from "react";
import * as XLSX from "xlsx";

export default function Database() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [importedData, setImportedData] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [importStatus, setImportStatus] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const fileInputRef = useRef(null);

  // Handle file processing
  const processExcelFile = async (file) => {
    setIsProcessing(true);
    setImportStatus("Processing Excel file...");

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      // Transform data to match your quality data structure
      const transformedData = jsonData.map((row, index) => ({
        // Basic Information
        id: row.id || `imported_${Date.now()}_${index}`,
        capaNumber: row.capaNumber || row["CAPA Number"] || row.capa || "",
        initialDate:
          row.initialDate ||
          row["Initial Date"] ||
          row.date ||
          new Date().toISOString().split("T")[0],
        region: row.region || row.Region || "Unknown",
        businessUnit:
          row.businessUnit || row["Business Unit"] || row.unit || "Unknown",

        // Product Information
        brand: row.brand || row.Brand || "",
        ttiModel: row.ttiModel || row["TTI Model"] || row.tti || "",
        customerModel:
          row.customerModel || row["Customer Model"] || row.model || "",
        factory: row.factory || row.Factory || "Unknown",
        jobNo: row.jobNo || row["Job No"] || row.job || "",
        modelDescription:
          row.modelDescription ||
          row["Model Description"] ||
          row.description ||
          "",

        // Status & Classification
        severity: row.severity || row.Severity || "Medium",
        status: row.status || row.Status || "Open",
        closedDate: row.closedDate || row["Closed Date"] || row.closed || "",
        durationDays:
          row.durationDays || row["Duration Days"] || row.duration || "",
        globalImpact:
          row.globalImpact || row["Global Impact"] || row.impact || "No",

        // Detection & Analysis
        detectionSource:
          row.detectionSource || row["Detection Source"] || row.detection || "",
        source: row.source || row.Source || "Unknown",
        category: row.category || row.Category || "Quality Issue",
        productCategory:
          row.productCategory ||
          row["Product Category"] ||
          row.product ||
          "Unknown",
        qualityRep:
          row.qualityRep || row["Quality Rep"] || row.rep || "Unknown",
        follower: row.follower || row.Follower || "Unknown",

        // Failure Details
        failureType:
          row.failureType || row["Failure Type"] || row.failure || "",
        process: row.process || row.Process || "",
        issueDescription:
          row.issueDescription || row["Issue Description"] || row.issue || "",
        description:
          row.description || row.Description || row.issueDescription || "",
        defectQty: row.defectQty || row["Defect Qty"] || row.defect || "",
        onHoldQty: row.onHoldQty || row["On Hold Qty"] || row.hold || "",

        // Responsibility
        responsibleDept:
          row.responsibleDept ||
          row["Responsible Dept"] ||
          row.department ||
          "",
        responsibleRep:
          row.responsibleRep || row["Responsible Rep"] || row.responsible || "",

        // Root Cause Analysis
        rootcause: row.rootcause || row["Root Cause"] || row.cause || "",
        immediateAction:
          row.immediateAction || row["Immediate Action"] || row.immediate || "",
        preventativeAction:
          row.preventativeAction ||
          row["Preventative Action"] ||
          row.preventative ||
          "",

        // 5 Why Analysis
        why1_question: row.why1_question || row["Why 1 Question"] || "",
        why1_answer: row.why1_answer || row["Why 1 Answer"] || "",
        why2_question: row.why2_question || row["Why 2 Question"] || "",
        why2_answer: row.why2_answer || row["Why 2 Answer"] || "",
        why3_question: row.why3_question || row["Why 3 Question"] || "",
        why3_answer: row.why3_answer || row["Why 3 Answer"] || "",
        why4_question: row.why4_question || row["Why 4 Question"] || "",
        why4_answer: row.why4_answer || row["Why 4 Answer"] || "",
        why5_question: row.why5_question || row["Why 5 Question"] || "",
        why5_answer: row.why5_answer || row["Why 5 Answer"] || "",

        // Additional Tracking
        lastModified:
          row.lastModified || row["Last Modified"] || row.modified || "",
        approvedBy: row.approvedBy || row["Approved By"] || row.approved || "",
        approvedDate: row.approvedDate || row["Approved Date"] || "",

        // Custom fields and any additional columns from Excel
        ...Object.keys(row).reduce((acc, key) => {
          const excludedKeys = [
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
            "globalImpact",
            "detectionSource",
            "source",
            "category",
            "productCategory",
            "qualityRep",
            "follower",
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
            "lastModified",
            "approvedBy",
            "approvedDate",
          ];

          if (
            !excludedKeys.includes(key) &&
            !excludedKeys.includes(key.toLowerCase().replace(/\s+/g, ""))
          ) {
            acc[key] = row[key];
          }
          return acc;
        }, {}),
      }));

      setImportedData(transformedData);
      setPreviewData(transformedData.slice(0, 5)); // Show first 5 rows as preview

      // Save to localStorage to persist data
      localStorage.setItem("qualityDatabase", JSON.stringify(transformedData));

      setImportStatus(
        `Successfully imported ${transformedData.length} records from ${file.name}`
      );
      setIsProcessing(false);
    } catch (error) {
      setImportStatus(`Error processing file: ${error.message}`);
      setIsProcessing(false);
    }
  };

  // Handle file selection
  const handleFileSelect = (files) => {
    const file = files[0];
    if (!file) return;

    // Check if it's an Excel file
    const validTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    if (
      !validTypes.includes(file.type) &&
      !file.name.endsWith(".xlsx") &&
      !file.name.endsWith(".xls")
    ) {
      setImportStatus("Please select a valid Excel file (.xlsx or .xls)");
      return;
    }

    setUploadedFile({
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
    });

    processExcelFile(file);
  };

  // Handle drag and drop
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  // Handle file input click
  const handleFileInputClick = () => {
    fileInputRef.current?.click();
  };

  // Clear all data
  const clearDatabase = () => {
    setUploadedFile(null);
    setImportedData([]);
    setPreviewData([]);
    setImportStatus("");
    localStorage.removeItem("qualityDatabase");
  };

  // Load existing data from localStorage on component mount
  React.useEffect(() => {
    const savedData = localStorage.getItem("qualityDatabase");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setImportedData(parsedData);
      setPreviewData(parsedData.slice(0, 5));
      setImportStatus(
        `Loaded ${parsedData.length} records from previous session`
      );
    }
  }, []);

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Download template
  const downloadTemplate = () => {
    const templateData = [
      {
        // Basic Information
        id: "QI001",
        capaNumber: "CAPA-2025-001",
        initialDate: "2025-01-15",
        region: "North America",
        businessUnit: "Electronics",

        // Product Information
        brand: "Brand Name",
        ttiModel: "TTI-MODEL-001",
        customerModel: "CUSTOMER-MODEL-001",
        factory: "Factory A",
        jobNo: "JB-2025-001234",
        modelDescription: "Heavy Duty Cordless Drill 18V with LED Light",

        // Status & Classification
        severity: "High",
        status: "Open",
        closedDate: "",
        durationDays: "",
        globalImpact: "Yes",

        // Detection & Analysis
        detectionSource: "FAI",
        source: "Customer Complaint",
        category: "Quality Issue",
        productCategory: "Consumer Electronics",
        qualityRep: "Jane Smith",
        follower: "John Doe",

        // Failure Details
        failureType: "Defect Reason",
        process: "Assembly",
        issueDescription: "Detailed description of the quality issue",
        description: "Sample quality issue description",
        defectQty: "4 pcs (2.5% defect rate)",
        onHoldQty: "130 pcs",

        // Responsibility
        responsibleDept: "Production",
        responsibleRep: "Henry Nguyen",

        // Root Cause Analysis
        rootcause: "1. Worker lack of skills\n2. Insufficient training",
        immediateAction:
          "1. Rework impacted products\n2. Additional inspection",
        preventativeAction:
          "Re-training all operators\nImproved quality detection procedures",

        // 5 Why Analysis
        why1_question: "Why did the issue happen?",
        why1_answer: "Worker unfamiliar with product type",
        why2_question: "Why was worker unfamiliar?",
        why2_answer: "New employee, insufficient training",
        why3_question: "Why was training insufficient?",
        why3_answer: "Training program needs improvement",
        why4_question: "Why does training program need improvement?",
        why4_answer: "Lack of standardized procedures",
        why5_question: "Why lack of standardized procedures?",
        why5_answer: "Management oversight needed",

        // Additional Tracking
        lastModified: "Jane.Smith",
        approvedBy: "",
        approvedDate: "",

        // Custom fields (users can add more columns as needed)
        customField1: "",
        customField2: "",
        customField3: "",
      },
    ];

    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Quality Data Template");
    XLSX.writeFile(wb, "quality_data_template.xlsx");
  };

  return (
    <div style={{ flex: 1, padding: 24 }}>
      <h1
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 24,
          color: "#1f2937",
        }}
      >
        Database Management - Import Excel Data
      </h1>

      {/* Import Section */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: 8,
          padding: 24,
          marginBottom: 24,
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <h2
            style={{
              fontSize: 18,
              fontWeight: "600",
              marginBottom: 8,
              color: "#374151",
            }}
          >
            Import Excel Database
          </h2>
          <p style={{ color: "#6b7280", marginBottom: 16 }}>
            Upload an Excel file (.xlsx or .xls) to import comprehensive quality
            data. The template includes all fields used in detailed reports
            including CAPA information, root cause analysis, 5-Why analysis, and
            more.
          </p>

          <button
            onClick={downloadTemplate}
            style={{
              backgroundColor: "#10b981",
              color: "white",
              padding: "8px 16px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              marginBottom: 16,
              fontSize: 14,
            }}
          >
            📥 Download Excel Template
          </button>
        </div>

        {/* Upload Area */}
        <div
          style={{
            border: dragActive ? "2px dashed #3b82f6" : "2px dashed #d1d5db",
            borderRadius: 8,
            padding: 40,
            textAlign: "center",
            backgroundColor: dragActive ? "#eff6ff" : "#f9fafb",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={handleFileInputClick}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
          <h3
            style={{
              fontSize: 18,
              fontWeight: "500",
              marginBottom: 8,
              color: "#374151",
            }}
          >
            Drop your Excel file here or click to browse
          </h3>
          <p style={{ color: "#6b7280", marginBottom: 16 }}>
            Supports .xlsx and .xls files up to 10MB
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={(e) => handleFileSelect(e.target.files)}
            style={{ display: "none" }}
          />
        </div>

        {/* Status Messages */}
        {importStatus && (
          <div
            style={{
              marginTop: 16,
              padding: 12,
              borderRadius: 6,
              backgroundColor: importStatus.includes("Error")
                ? "#fef2f2"
                : "#f0f9ff",
              border: importStatus.includes("Error")
                ? "1px solid #fecaca"
                : "1px solid #bae6fd",
              color: importStatus.includes("Error") ? "#dc2626" : "#0369a1",
            }}
          >
            {importStatus}
          </div>
        )}

        {/* Uploaded File Info */}
        {uploadedFile && (
          <div
            style={{
              marginTop: 16,
              padding: 16,
              backgroundColor: "#f3f4f6",
              borderRadius: 6,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: "500", color: "#374151" }}>
                {uploadedFile.name}
              </div>
              <div style={{ fontSize: 14, color: "#6b7280" }}>
                {formatFileSize(uploadedFile.size)} • {uploadedFile.type}
              </div>
            </div>
            {isProcessing && (
              <div style={{ color: "#3b82f6", fontSize: 14 }}>
                Processing...
              </div>
            )}
          </div>
        )}
      </div>

      {/* Database Status */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: 8,
          padding: 24,
          marginBottom: 24,
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginBottom: 16,
            color: "#374151",
          }}
        >
          Current Database Status
        </h2>

        <div style={{ display: "flex", gap: 24, marginBottom: 16 }}>
          <div
            style={{
              padding: 16,
              backgroundColor: "#f0f9ff",
              borderRadius: 6,
              textAlign: "center",
              flex: 1,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: "bold", color: "#0369a1" }}>
              {importedData.length}
            </div>
            <div style={{ fontSize: 14, color: "#6b7280" }}>Total Records</div>
          </div>

          <div
            style={{
              padding: 16,
              backgroundColor: "#f0fdf4",
              borderRadius: 6,
              textAlign: "center",
              flex: 1,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: "bold", color: "#059669" }}>
              {importedData.filter((item) => item.status === "Open").length}
            </div>
            <div style={{ fontSize: 14, color: "#6b7280" }}>Open Issues</div>
          </div>

          <div
            style={{
              padding: 16,
              backgroundColor: "#fef3c7",
              borderRadius: 6,
              textAlign: "center",
              flex: 1,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: "bold", color: "#d97706" }}>
              {importedData.filter((item) => item.severity === "High").length}
            </div>
            <div style={{ fontSize: 14, color: "#6b7280" }}>High Severity</div>
          </div>
        </div>

        {importedData.length > 0 && (
          <button
            onClick={clearDatabase}
            style={{
              backgroundColor: "#ef4444",
              color: "white",
              padding: "8px 16px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            🗑️ Clear Database
          </button>
        )}
      </div>

      {/* Preview Data */}
      {previewData.length > 0 && (
        <div
          style={{
            backgroundColor: "white",
            borderRadius: 8,
            padding: 24,
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2
            style={{
              fontSize: 18,
              fontWeight: "600",
              marginBottom: 16,
              color: "#374151",
            }}
          >
            Data Preview (First 5 Records)
          </h2>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 14,
              }}
            >
              <thead>
                <tr style={{ backgroundColor: "#f9fafb" }}>
                  <th
                    style={{
                      padding: 12,
                      textAlign: "left",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    ID
                  </th>
                  <th
                    style={{
                      padding: 12,
                      textAlign: "left",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Model
                  </th>
                  <th
                    style={{
                      padding: 12,
                      textAlign: "left",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Factory
                  </th>
                  <th
                    style={{
                      padding: 12,
                      textAlign: "left",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Status
                  </th>
                  <th
                    style={{
                      padding: 12,
                      textAlign: "left",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Severity
                  </th>
                  <th
                    style={{
                      padding: 12,
                      textAlign: "left",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Category
                  </th>
                </tr>
              </thead>
              <tbody>
                {previewData.map((item, index) => (
                  <tr key={index} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: 12 }}>{item.id}</td>
                    <td style={{ padding: 12 }}>{item.customerModel}</td>
                    <td style={{ padding: 12 }}>{item.factory}</td>
                    <td style={{ padding: 12 }}>
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: 4,
                          fontSize: 12,
                          backgroundColor:
                            item.status === "Open" ? "#fef2f2" : "#f0fdf4",
                          color: item.status === "Open" ? "#dc2626" : "#059669",
                        }}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: 12 }}>
                      <span
                        style={{
                          padding: "4px 8px",
                          borderRadius: 4,
                          fontSize: 12,
                          backgroundColor:
                            item.severity === "High"
                              ? "#fef2f2"
                              : item.severity === "Medium"
                              ? "#fef3c7"
                              : "#f0fdf4",
                          color:
                            item.severity === "High"
                              ? "#dc2626"
                              : item.severity === "Medium"
                              ? "#d97706"
                              : "#059669",
                        }}
                      >
                        {item.severity}
                      </span>
                    </td>
                    <td style={{ padding: 12 }}>{item.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
