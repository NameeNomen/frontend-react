import axios from "axios";

const api = axios.create({
  baseURL: "https://laravel-api-main-zkgn5i.free.laravel.cloud/api",
  headers: {
    "Content-Type": "application/json",
    'Accept': 'application/json',
    "ngrok-skip-browser-warning": "true",
  },
});
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
// export const BASE_ASSET_URL = 'https://laravel-api-main-zkgn5i.free.laravel.cloud/storage/';
export default api;