// src/utils/helpers.js

import { colors } from "../styles/Theme";

export const getStatusColor = (status) => {
  switch (status) {
    case "Open":
      return { color: colors.danger };
    case "Monitor":
      return { color: colors.warning };
    case "Closed":
      return { color: colors.success };
    default:
      return { color: colors.muted };
  }
};

export const getSeverityColor = (severity) => {
  switch (severity) {
    case "Major":
      return { color: colors.danger, fontWeight: 600 };
    case "Minor":
      return { color: colors.warning };
    default:
      return { color: colors.muted };
  }
};
