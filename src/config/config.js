// src/config/config.js

export const dropdownOptions = {
  factory: ["Foxconn", "Samsung VN", "Pegatron", "Luxshare"],
  follower: [
    "Alice Chen",
    "Bob Liu",
    "Carol Wang",
    "David Kim",
    "Eva Martinez",
  ],
  qualityRep: ["John Smith", "Mary Johnson", "Mike Wilson"],
  status: ["Open", "Monitor", "Closed"],
  businessUnit: ["Consumer Electronics", "Industrial", "Automotive"],
  region: ["VN‑US", "CN‑EU"],
  globalImpact: ["Yes", "No"],
  severity: ["Major", "Minor"],
  source: ["Customer", "Internal", "Supplier", "Audit"],
  category: ["Defect", "Process", "Material", "Assembly", "Testing"],
  productCategory: ["Electronics", "Automotive", "Industrial"],
};

export const appConfig = {
  version: "V1.0(2025-07-16)",
  itemsPerPage: 10,
};
