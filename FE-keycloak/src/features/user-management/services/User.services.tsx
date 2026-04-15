import axiosInstance from "../../../services/axios";
import axios from 'axios';
import type { UserFormData } from "../components/User-form-modal";

export interface UserResponse {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    group: string; 
}

export interface PageResponse<T> {
    content: T[];
    totalElements: number;
}

export interface UserUpdateRequest {
    email: string;
    firstName: string;
    lastName: string;
    group: string; 
}

// 1. Service quản lý Group
export const groupService = {
    getAllGroups: async (): Promise<string[]> => {
        try {
            const response = await axiosInstance.get<string[]>('groups'); 
            return response.data;
        } catch (error) {
            console.error("Lỗi khi fetch groups:", error);
            return []; 
        }
    }
}

// 2. Service quản lý User
export const userService = {
    
    getUsers: async (page: number, size: number): Promise<PageResponse<UserFormData>> => {
        try {
            const response = await axiosInstance.get<PageResponse<UserFormData>>('usermanagement/users', {
                params: { page, size }
            });
            return response.data;
        } catch (error) {
            console.error("Lỗi khi fetch danh sách user:", error);
            // Trả về data mặc định để bảng hiển thị "Không có dữ liệu" thay vì crash trang
            return { content: [], totalElements: 0 }; 
        }
    },

    // Thêm | null vào kiểu trả về để Component nhận biết được trạng thái lỗi
    addUsers: async (payload: UserFormData): Promise<string | null> => {
        try {
            const response = await axiosInstance.post('usermanagement/users', payload);
            return response.data; 
        } catch (error) { 
            if (axios.isAxiosError(error)) {
                console.error("Lỗi từ Server khi Add User:", error.response?.data || error.message);
            } else {
                console.error("Lỗi không xác định khi Add User:", error);
            }
            return null; 
        }   
    },

    updateUser: async (id: string, payload: UserUpdateRequest): Promise<string | null> => {
        try {
            const response = await axiosInstance.put(`/usermanagement/users/${id}`, payload);
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Lỗi từ Server khi Update User:", error.response?.data || error.message);
            } else {
                console.error("Lỗi không xác định khi Update User:", error);
            }
            return null;
        }
    },

    deleteUser: async (id: string): Promise<string | null> => {
        try {
            const response = await axiosInstance.delete(`/usermanagement/users/${id}`);
            return response.data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("Lỗi từ Server khi Delete User:", error.response?.data || error.message);
            } else {
                console.error("Lỗi không xác định khi Delete User:", error);
            }
            return null;
        }
    },
}