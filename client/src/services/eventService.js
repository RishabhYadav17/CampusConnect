import axiosInstance from "../utils/axiosInstance.js";

export const getEvents = (params) => axiosInstance.get("/events", { params });
export const getEventById = (id) => axiosInstance.get(`/events/${id}`);
export const createEvent = (data) =>
  axiosInstance.post("/events", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateEvent = (id, data) =>
  axiosInstance.put(`/events/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteEvent = (id) => axiosInstance.delete(`/events/${id}`);
export const getMyEvents = () => axiosInstance.get("/events/organizer/my-events");
export const publishEvent = (id) =>
  axiosInstance.patch(`/events/${id}/publish`);

