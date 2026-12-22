import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";
const api = axios.create({ baseURL, withCredentials: true });
const refreshClient = axios.create({ baseURL, withCredentials: true });
let refreshPromise;

api.interceptors.response.use(
  response => response,
  async error => {
    const original = error.config;
    const url = original?.url || "";
    if (error.response?.status === 401 && original && !original._retry &&
        !url.includes("/users/login") && !url.includes("/users/register") &&
        !url.includes("/users/refresh-token")) {
      original._retry = true;
      try {
        if (!refreshPromise) refreshPromise = refreshClient.post("/users/refresh-token").finally(() => { refreshPromise = null; });
        await refreshPromise;
        return api(original);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);
export default api;