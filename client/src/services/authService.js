import axiosInstance from "../utils/axiosInstance.js";

export const registerUser = (data) =>
  axiosInstance.post("/auth/register", data);
export const registerOrganizer= (data) =>
  axiosInstance.post("/auth/register-organizer", data);
export const loginUser = (data) => axiosInstance.post("/auth/login", data);
export const forgotPassword = (data) =>
  axiosInstance.post("/auth/forgot-password", data);
export const resetPassword = (data) =>
  axiosInstance.post("/auth/reset-password", data);
export const getProfile = () => axiosInstance.get("/api/auth/me");
export const updateProfile = (data) => axiosInstance.put("/auth/me", data);

