// src/components/QualityDataPortal.jsx
import React, { useState, useMemo } from "react";
import { useData } from "../context/DataContext"; // Import the data context
import { dropdownOptions, appConfig } from "../config/config";
import { getStatusColor, getSeverityColor } from "../utils/Helpers";
import Sidebar from "../components/layouts/Sidebar";
import Filters from "../components/filters/Filters";
import DataTable from "../components/table/DataTable";
import Pagination from "../components/pagination/Pagination";
import QualityDetailModal from "./QualityDetailModal";

export default function QualityDataPortal() {
  const { qualityData, isUsingImportedData } = useData(); // Get data from context

  const [filters, setFilters] = useState({
    modelNo: "",
    factory: "ALL",
    follower: "ALL",
    qualityRep: "ALL",
    status: "ALL",
    businessUnit: "ALL",
    region: "ALL",
    globalImpact: "ALL",
    severity: "ALL",
    initialDate: "",
    source: "ALL",
    category: "ALL",
    productCategory: "ALL",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedDetailData, setSelectedDetailData] = useState(null);
  const itemsPerPage = appConfig.itemsPerPage;

  const filteredData = useMemo(
    () =>
      qualityData.filter(
        (item) =>
          (filters.modelNo === "" ||
            item.customerModel
              .toLowerCase()
              .includes(filters.modelNo.toLowerCase())) &&
          (filters.factory === "ALL" || item.factory === filters.factory) &&
          (filters.follower === "ALL" || item.follower === filters.follower) &&
          (filters.qualityRep === "ALL" ||
            item.qualityRep === filters.qualityRep) &&
          (filters.status === "ALL" || item.status === filters.status) &&
          (filters.region === "ALL" || item.region === filters.region) &&
          (filters.globalImpact === "ALL" ||
            item.globalImpact === filters.globalImpact) &&
          (filters.severity === "ALL" || item.severity === filters.severity) &&
          (filters.category === "ALL" || item.category === filters.category) &&
          (filters.productCategory === "ALL" ||
            item.productCategory === filters.productCategory)
      ),
    [filters, qualityData] // Added qualityData to dependencies
  );

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleFilterChange = (key, val) => {
    setFilters((f) => ({ ...f, [key]: val }));
    setCurrentPage(1);
  };
  const handleSearch = () => setCurrentPage(1);
  const handleReset = () =>
    setFilters({
      modelNo: "",
      factory: "ALL",
      follower: "ALL",
      qualityRep: "ALL",
      status: "ALL",
      businessUnit: "ALL",
      region: "ALL",
      globalImpact: "ALL",
      severity: "ALL",
      initialDate: "",
      source: "ALL",
      category: "ALL",
      productCategory: "ALL",
    });
  const handleSelectAll = (checked) => {
    setSelectedItems(checked ? paginatedData.map((d) => d.id) : []);
  };
  const handleSelectItem = (id, checked) => {
    setSelectedItems((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id)
    );
  };
  const exportToExcel = () => {
    alert("Export to Excel functionality would be implemented here");
  };

  const handleViewDetail = (rowData) => {
    setSelectedDetailData(rowData);
    setIsDetailModalOpen(true);
  };

  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedDetailData(null);
  };

  return (
    <div style={{ display: "flex" }}>
      <div style={{ flex: 1, padding: 24 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <h1
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: "#1f2937",
            }}
          >
            Quality Data Master List
          </h1>

          {/* Data Source Indicator */}
          <div
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: "500",
              backgroundColor: isUsingImportedData ? "#f0fdf4" : "#f3f4f6",
              color: isUsingImportedData ? "#059669" : "#6b7280",
              border: `1px solid ${
                isUsingImportedData ? "#bbf7d0" : "#d1d5db"
              }`,
            }}
          >
            {isUsingImportedData
              ? "📊 Using Imported Data"
              : "🔧 Using Default Data"}
          </div>
        </div>

        <Filters
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearch={handleSearch}
          onReset={handleReset}
          onExport={exportToExcel}
          dropdownOptions={dropdownOptions}
        />

        <DataTable
          paginatedData={paginatedData}
          selectedItems={selectedItems}
          onSelectAll={handleSelectAll}
          onSelectItem={handleSelectItem}
          onViewDetail={handleViewDetail}
          getStatusColor={getStatusColor}
          getSeverityColor={getSeverityColor}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          from={(currentPage - 1) * itemsPerPage + 1}
          to={Math.min(currentPage * itemsPerPage, filteredData.length)}
          totalItems={filteredData.length}
        />

        {/* Detail Modal */}
        <QualityDetailModal
          isOpen={isDetailModalOpen}
          onClose={closeDetailModal}
          data={selectedDetailData}
        />
      </div>
    </div>
  );
}
