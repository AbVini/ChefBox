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
    config.headers.Authorization = "Bearer "; // Adicione o token de autenticação aqui, se necessário
    //faça autenticação no swagger e coloque o token aqui
    return config;
});