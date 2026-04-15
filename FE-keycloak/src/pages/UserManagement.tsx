import { 
    Box, 
    Typography, 
    Button, 
} from "@mui/material";
import Header from "../components/Header";
import UserTable from "../features/user-management/components/User-table";
import UserFormModal from "../features/user-management/components/User-form-modal";
import type { UserFormData } from "../features/user-management/components/User-form-modal";
import { useState, useEffect, useCallback } from 'react';
import { userService, type UserUpdateRequest } from "../features/user-management/services/User.services";

export default function UserManagement() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<UserFormData | null>(null);

    // Dữ liệu người dùng
    const [userData, setUserData] = useState<UserFormData[]>([]);    
    const [totalElements, setTotalElements] = useState<number>(0);
    
    // Phân trang
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const fetchUsers = useCallback(async () => {
        try {
            const data = await userService.getUsers(page, rowsPerPage);
            setUserData(data.content);
            setTotalElements(data.totalElements);
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu người dùng", error);
        }
    }, [page, rowsPerPage]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUsers();
    }, [fetchUsers]);

    const handleAddClick = () => {
        setSelectedUser(null);
        setIsModalOpen(true);
    };

    const handleEditClick = (user: UserFormData) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const handleFormSubmit = async (formData: UserFormData) => {
        try {
            let message: string | null = null;
            
            // Cờ kiểm tra: Nếu có selectedUser nghĩa là đang sửa, nếu null là đang thêm
            if (selectedUser && selectedUser.id) {
                // GỌI API SỬA: Đã thêm trường 'group' vào Payload Update
                const updatePayload: UserUpdateRequest = {
                    email: formData.email,
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    group: formData.group // Bổ sung map trường group
                };
                message = await userService.updateUser(selectedUser.id as string, updatePayload);
            } else {
                // GỌI API THÊM MỚI
                message = await userService.addUsers(formData);
            }

            // Xử lý thông báo theo chuẩn logic trả về (chuỗi hoặc null)
            if (message !== null) {
                // Thành công
                alert(message || (selectedUser ? "Cập nhật thành công!" : "Thêm mới thành công!"));
                setIsModalOpen(false);
                fetchUsers(); // Load lại data
            } else {
                // Thất bại (hàm API đã tự in lỗi ra console)
                alert("Đã xảy ra lỗi! Vui lòng mở F12 Console để xem chi tiết.");
            }
            
        } catch (error) {
            alert("Lỗi hệ thống: " + error);
        }
    };

    const handlePageChange = (_event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0); 
    };

    const handleDeleteClick = async (userId: string) => {
        const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa nhân viên này không?");
        
        if (confirmDelete) {
            try {
                const message = await userService.deleteUser(userId);
                if (message !== null) {
                    alert(message || "Xóa thành công!"); 
                    fetchUsers(); 
                } else {
                    alert("Xóa thất bại! Vui lòng mở F12 Console để xem chi tiết.");
                }
            } catch (error) {
                alert("Lỗi hệ thống: " + error);
            }
        }
    };

    return (
        <>
            <Header/>
            <Box sx={{ p: 4, maxWidth: "1200px", margin: "0 auto" }}>
                {/* Header section */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, mt: 5 }}>
                    <Typography variant="h4" sx={{ fontWeight: 500, color: "#333" }}>
                        User Management
                    </Typography>
                    <Box>
                        <Button variant="contained" color="primary" sx={{ mr: 2 }} onClick={handleAddClick}>
                            + Add User
                        </Button>
                    </Box>
                </Box>

                {/* Table section */}
                <UserTable 
                    users={userData} 
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick} 
                    totalElements={totalElements}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                />

                <UserFormModal 
                    open={isModalOpen} 
                    onClose={() => setIsModalOpen(false)} 
                    onSubmit={handleFormSubmit}
                    initialData={selectedUser} 
                />
            </Box>
        </>
    );  
}