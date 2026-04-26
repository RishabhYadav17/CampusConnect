// Format date to readable string
export const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Format currency in INR
export const formatCurrency = (amount) => {
  if (!amount) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

// Truncate long text
export const truncate = (str, n = 100) => {
  if (!str) return "";
  return str.length > n ? str.substring(0, n) + "..." : str;
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return "U";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Get error message from axios error
export const getError = (err) => {
  return err?.response?.data?.message || err?.message || "Something went wrong";
};
