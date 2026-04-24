import axiosInstance from "../utils/axiosInstance.js";

//export const registerForEvent = (eventId) =>
  //axiosInstance.post(`/registrations/${eventId}`);
export const registerForEvent = (data) =>
  axiosInstance.post(`/registrations`, data);
export const getMyRegistrations = () => axiosInstance.get("/registrations/my");
export const getEventParticipants = (eventId) =>
  axiosInstance.get(`/registrations/event/${eventId}`);
export const cancelRegistration = (id) =>
  axiosInstance.delete(`/registrations/${id}`);
export const getEventRegistrations = async (eventId) => {
  const res = await axiosInstance.get(`/registrations/event/${eventId}`);
  return res;
};