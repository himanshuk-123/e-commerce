import axios from "axios";

const backendBaseUrl = import.meta.env.VITE_BACK_END_URL
    ? `${import.meta.env.VITE_BACK_END_URL.replace(/\/$/, "")}/api`
    : "http://localhost:5000/api";

const api = axios.create({
    baseURL: backendBaseUrl,
    withCredentials: true,
});

export default api;