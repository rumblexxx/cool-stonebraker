// src/context/DataContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { qualityData as defaultData } from "../data/Data"; // Your original static data

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [qualityData, setQualityData] = useState(defaultData);
  const [isUsingImportedData, setIsUsingImportedData] = useState(false);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem("qualityDatabase");
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        if (parsedData && parsedData.length > 0) {
          setQualityData(parsedData);
          setIsUsingImportedData(true);
        }
      } catch (error) {
        console.error("Error loading saved data:", error);
      }
    }
  }, []);

  // Listen for storage changes (when data is updated from Database page)
  useEffect(() => {
    const handleStorageChange = () => {
      const savedData = localStorage.getItem("qualityDatabase");
      if (savedData) {
        try {
          const parsedData = JSON.parse(savedData);
          if (parsedData && parsedData.length > 0) {
            setQualityData(parsedData);
            setIsUsingImportedData(true);
          }
        } catch (error) {
          console.error("Error loading updated data:", error);
        }
      } else {
        // If localStorage is cleared, revert to default data
        setQualityData(defaultData);
        setIsUsingImportedData(false);
      }
    };

    // Listen for storage events
    window.addEventListener("storage", handleStorageChange);

    // Also listen for custom events from within the same tab
    window.addEventListener("qualityDataUpdated", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("qualityDataUpdated", handleStorageChange);
    };
  }, []);

  // Function to update data (can be called from anywhere in the app)
  const updateQualityData = (newData) => {
    setQualityData(newData);
    setIsUsingImportedData(true);
    localStorage.setItem("qualityDatabase", JSON.stringify(newData));

    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event("qualityDataUpdated"));
  };

  // Function to clear imported data and revert to default
  const clearImportedData = () => {
    setQualityData(defaultData);
    setIsUsingImportedData(false);
    localStorage.removeItem("qualityDatabase");

    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event("qualityDataUpdated"));
  };

  // Function to add new record
  const addQualityRecord = (newRecord) => {
    const updatedData = [
      ...qualityData,
      { ...newRecord, id: `new_${Date.now()}` },
    ];
    updateQualityData(updatedData);
  };

  // Function to update existing record
  const updateQualityRecord = (id, updatedRecord) => {
    const updatedData = qualityData.map((record) =>
      record.id === id ? { ...record, ...updatedRecord } : record
    );
    updateQualityData(updatedData);
  };

  // Function to delete record
  const deleteQualityRecord = (id) => {
    const updatedData = qualityData.filter((record) => record.id !== id);
    updateQualityData(updatedData);
  };

  const value = {
    qualityData,
    isUsingImportedData,
    updateQualityData,
    clearImportedData,
    addQualityRecord,
    updateQualityRecord,
    deleteQualityRecord,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
