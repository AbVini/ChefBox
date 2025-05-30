import axios from 'axios';
import * as SecureStore from 'expo-secure-store'; // Importa o SecureStore
import { Platform } from 'react-native';

// Crie uma instância do axios
const api = axios.create({
    baseURL: Platform.OS === 'web' 
        ? 'http://localhost:5237'      // Web usa HTTPS
        : 'http://192.168.15.6:5237',   // Android usa HTTP + seu IP
});

// Função para recuperar o token do SecureStore
async function getToken() {
    try {
        const token = await SecureStore.getItemAsync('token'); // Recupera o token armazenado
        return token;
    } catch (error) {
        console.error("Erro ao recuperar o token:", error);
        return null;
    }
}

// Interceptor para adicionar o token JWT nas requisições
api.interceptors.request.use(
    async (config) => {
        api.defaults.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTAyYTM3MDYwNDgyY2IwZjcyNTdkZCIsInVuaXF1ZV9uYW1lIjoiQWJyYcOjbyBWaW5pY2l1cyBWaWNlbnRpbmkiLCJlbWFpbCI6ImFicmFhb0BjaGVmYm94LmNvbS5iciIsInJvbGUiOiJDSEVGIiwiYWRkcmVzcyI6IlJ1YSBkb3MgVHVwaXMsIDI1OCAtIENlbnRybyIsImFib3V0IjoiVEVTVEUgTUFMVUNPIFBRIE8gQ0FSQSBFIE1UTyBCT00iLCJuYmYiOjE3NDg1NjE0MjIsImV4cCI6MTc0ODY0NzgyMiwiaWF0IjoxNzQ4NTYxNDIyfQ.4EYpwnvCAe3v7SQux1JUYhzYYochQuc9xuuP__jePbw`;

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;