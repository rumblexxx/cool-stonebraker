// data.js - Quality Data Storage
export const qualityData = [
  {
    id: "QD1531",
    initialDate: "08/07/2025",
    region: "US",
    customerModel: "011197045",
    globalImpact: "No",
    category: "Defect",
    productCategory: "Drill Driver",
    description: "New operator not having WI directly in front. ",
    factory: "GP 2F",
    severity: "Major",
    follower: "Alice Chen",
    durationDays: 12,
    status: "Open",
    lastModified: "Alice.Chen",
  },
  {
    id: "QD1210",
    initialDate: "24/06/2025",
    region: "VN-US",
    customerModel: "Galaxy S24",
    globalImpact: "No",
    category: "Process",
    productCategory: "Electronics",
    description: "Battery calibration process deviation",
    factory: "Samsung VN",
    severity: "Major",
    follower: "Bob Liu",
    durationDays: 45,
    status: "Monitor",
    lastModified: "Bob.Liu",
  },
  {
    id: "QD0950",
    initialDate: "22/08/2025",
    region: "VN-US",
    customerModel: "MacBook Pro",
    globalImpact: "Yes",
    category: "Material",
    productCategory: "Electronics",
    description: "Keyboard key sticking issue",
    factory: "Pegatron",
    severity: "Minor",
    follower: "Carol Wang",
    durationDays: 8,
    status: "Closed",
    lastModified: "Carol.Wang",
  },
  {
    id: "QD0745",
    initialDate: "16/02/2025",
    region: "VN-US",
    customerModel: "iPad Air",
    globalImpact: "No",
    category: "Assembly",
    productCategory: "Electronics",
    description: "Touch screen sensitivity variation",
    factory: "Foxconn",
    severity: "Major",
    follower: "David Kim",
    durationDays: 30,
    status: "Closed",
    lastModified: "David.Kim",
  },
  {
    id: "QD0716",
    initialDate: "01/02/2025",
    region: "VN-US",
    customerModel: "AirPods Pro",
    globalImpact: "No",
    category: "Testing",
    productCategory: "Electronics",
    description: "Audio quality inconsistency",
    factory: "Luxshare",
    severity: "Minor",
    follower: "Eva Martinez",
    durationDays: 18,
    status: "Closed",
    lastModified: "Eva.Martinez",
  },
];

// Function to add new quality data entry
export const addQualityData = (newEntry) => {
  qualityData.push({
    ...newEntry,
    id: `QD${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`,
  });
};

// Function to update existing quality data entry
export const updateQualityData = (id, updatedEntry) => {
  const index = qualityData.findIndex((item) => item.id === id);
  if (index !== -1) {
    qualityData[index] = { ...qualityData[index], ...updatedEntry };
  }
};

// Function to delete quality data entry
export const deleteQualityData = (id) => {
  const index = qualityData.findIndex((item) => item.id === id);
  if (index !== -1) {
    qualityData.splice(index, 1);
  }
};
