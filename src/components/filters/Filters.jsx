// src/components/Filters.jsx
import React from "react";
import { Search, Download } from "lucide-react";
import { colors } from "../../styles/Theme";

export default function Filters({
  filters,
  onFilterChange,
  onSearch,
  onReset,
  onExport,
  dropdownOptions,
}) {
  const inputStyle = {
    width: "100%",
    padding: 8,
    border: `1px solid ${colors.border}`,
    borderRadius: 4,
    fontSize: 14,
  };

  const labelStyle = {
    display: "block",
    fontSize: 14,
    fontWeight: 500,
    color: colors.primary,
    marginBottom: 4,
  };

  const gridRow = {
    display: "grid",
    gridTemplateColumns: "repeat(5,1fr)",
    gap: 16,
    marginBottom: 16,
  };

  return (
    <div
      style={{
        backgroundColor: colors.white,
        padding: 24,
        borderRadius: 8,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        marginBottom: 24,
      }}
    >
      {/* Row 1 */}
      <div style={gridRow}>
        {/* Model No */}
        <div>
          <label style={labelStyle}>Model No:</label>
          <input
            type="text"
            value={filters.modelNo}
            onChange={(e) => onFilterChange("modelNo", e.target.value)}
            style={inputStyle}
            placeholder="Search model..."
          />
        </div>
        {/* Factory */}
        <div>
          <label style={labelStyle}>Factory:</label>
          <select
            value={filters.factory}
            onChange={(e) => onFilterChange("factory", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.factory.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        {/* Follower */}
        <div>
          <label style={labelStyle}>Follower:</label>
          <select
            value={filters.follower}
            onChange={(e) => onFilterChange("follower", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.follower.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        {/* Quality Rep */}
        <div>
          <label style={labelStyle}>Quality Rep:</label>
          <select
            value={filters.qualityRep}
            onChange={(e) => onFilterChange("qualityRep", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.qualityRep.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        {/* Status */}
        <div>
          <label style={labelStyle}>Status:</label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange("status", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.status.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 2 */}
      <div style={gridRow}>
        {/* Business Unit */}
        <div>
          <label style={labelStyle}>Business Unit:</label>
          <select
            value={filters.businessUnit}
            onChange={(e) => onFilterChange("businessUnit", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.businessUnit.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        {/* Region */}
        <div>
          <label style={labelStyle}>Region:</label>
          <select
            value={filters.region}
            onChange={(e) => onFilterChange("region", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.region.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        {/* Global Impact */}
        <div>
          <label style={labelStyle}>Global Impact:</label>
          <select
            value={filters.globalImpact}
            onChange={(e) => onFilterChange("globalImpact", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.globalImpact.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        {/* Severity */}
        <div>
          <label style={labelStyle}>Severity:</label>
          <select
            value={filters.severity}
            onChange={(e) => onFilterChange("severity", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.severity.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        {/* Initial Date */}
        <div>
          <label style={labelStyle}>Initial Date:</label>
          <input
            type="date"
            value={filters.initialDate}
            onChange={(e) => onFilterChange("initialDate", e.target.value)}
            style={inputStyle}
          />
        </div>
      </div>

      {/* Row 3 */}
      <div style={gridRow}>
        {/* Source */}
        <div>
          <label style={labelStyle}>Source:</label>
          <select
            value={filters.source}
            onChange={(e) => onFilterChange("source", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.source.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        {/* Category */}
        <div>
          <label style={labelStyle}>Master Category:</label>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange("category", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.category.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        {/* Product Category */}
        <div>
          <label style={labelStyle}>Product Categories:</label>
          <select
            value={filters.productCategory}
            onChange={(e) => onFilterChange("productCategory", e.target.value)}
            style={inputStyle}
          >
            <option value="ALL">--ALL--</option>
            {dropdownOptions.productCategory.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        {/* Search */}
        <div style={{ display: "flex", alignItems: "end" }}>
          <button
            onClick={onSearch}
            style={{
              width: "100%",
              backgroundColor: colors.primary,
              color: colors.white,
              padding: "8px 16px",
              borderRadius: 4,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Search size={16} /> Search
          </button>
        </div>
        {/* Export */}
        <div style={{ display: "flex", alignItems: "end" }}>
          <button
            onClick={onExport}
            style={{
              width: "100%",
              backgroundColor: colors.danger,
              color: colors.white,
              padding: "8px 16px",
              borderRadius: 4,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Download size={16} /> Export to Excel
          </button>
        </div>
      </div>

      {/* Reset */}
      <div style={{ textAlign: "right" }}>
        <button
          onClick={onReset}
          style={{
            color: colors.primary,
            textDecoration: "underline",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
