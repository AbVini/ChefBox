import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5237/api", // URL base do backend local
  timeout: 5000, // Tempo limite para requisições (opcional)
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

api.interceptors.request.use((config) => {
  const jwt = sessionStorage.getItem("jwt");

  if (jwt) {
    config.headers.Authorization = "Bearer " + jwt;
  }
  return config;
});
