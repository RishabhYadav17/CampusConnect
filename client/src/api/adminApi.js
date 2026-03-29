const BASE_URL = "http://localhost:5000/api";

export const adminApi = {
  getStats: async () => {
    const res = await fetch(`${BASE_URL}/stats`, {
      credentials: "include",
    });
    const data = await res.json();
    return data.stats;
  },

  getEvents: async (filters = {}) => {
    const query = new URLSearchParams(filters).toString();

    const res = await fetch(`${BASE_URL}/events?${query}`, {
      credentials: "include",
    });

    const data = await res.json();
    return data.events;
  },

  approveEvent: async (id) => {
    await fetch(`${BASE_URL}/events/${id}/approve`, {
      method: "PUT",
      credentials: "include",
    });
  },

  rejectEvent: async (id) => {
    await fetch(`${BASE_URL}/events/${id}/reject`, {
      method: "PUT",
      credentials: "include",
    });
  },
};
