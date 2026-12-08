import axios from "axios";

const api = axios.create({
    baseURL: "https://localhost:7073/api"
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

let unauthorizedHandler = null;
export const setUnauthorizedHandler = (handler) => {unauthorizedHandler = handler;
};

api.interceptors.response.use((response) => response,(error) => {
        if (error.response?.status === 401 && unauthorizedHandler) {
            unauthorizedHandler();
        }
        return Promise.reject(error);
    }
);

export default api;