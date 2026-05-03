import axiosInstance from "../utils/axiosInstance.js";

export const createOrder = (data) =>
  axiosInstance.post("/payments/create-order", data);
export const verifyPayment = (data) =>
  axiosInstance.post("/payments/verify", data);
export const getPayments = () => axiosInstance.get("/payments/my");
export const getAllPayments = () => axiosInstance.get("/payments/all");
export const refundPayment = (id, reason) =>
  axiosInstance.post(`/payments/${id}/refund`, { reason });
