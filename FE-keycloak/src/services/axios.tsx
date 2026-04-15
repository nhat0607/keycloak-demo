import axios from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import keycloak from './keycloak';

const axiosInstance: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '10000'),
    headers: {
        'Content-type': 'application/json',
    },
})

axiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        if (keycloak.authenticated) {
            try {
                await keycloak.updateToken(20);
                
                // Đính kèm token "tươi" nhất vào header
                config.headers.Authorization = `Bearer ${keycloak.token}`;
            } catch (error) {
                console.error("Lỗi lấy lại Token, hãy đăng nhập lại!", error);
                keycloak.login();
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.error("Token hết hạn hoặc không hợp lệ!");
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;