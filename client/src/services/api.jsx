import axios from "axios";
import { getToken } from "./auth.service";

const api = axios.create({
  baseURL: "http://" + process.env.REACT_APP_API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
