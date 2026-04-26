import axiosInstance from "../utils/axiosInstance.js";

/* ───────── GET RESULT BY EVENT ───────── */
export const getResultByEvent = async (eventId) => {
  const res = await axiosInstance.get(`/results/event/${eventId}`);
  return res.data.result; // ✅ clean + consistent
};

/* ───────── DECLARE RESULT ───────── */
export const declareResult = async (eventId, entries) => {
  const res = await axiosInstance.post(`/results`, {
    eventId,
    entries,
  });
  return res.data;
};

/* ───────── UPDATE RESULT ───────── */
export const updateResult = async (resultId, entries) => {
  const res = await axiosInstance.put(`/results/${resultId}`, {
    entries,
  });
  return res.data;
};

/* ───────── DELETE RESULT ───────── */
export const deleteResult = async (resultId) => {
  const res = await axiosInstance.delete(`/results/${resultId}`);
  return res.data;
};