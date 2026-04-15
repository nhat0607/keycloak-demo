import { useState } from 'react';
import { 
    AppBar, 
    Toolbar, 
    Typography, 
    Box, 
    IconButton, 
    Avatar, 
    Menu, 
    MenuItem, 
    Divider 
} from '@mui/material';
import keycloak from '../services/keycloak';

// Import Modal và Service (Nhớ sửa lại đường dẫn cho đúng với cấu trúc thư mục của bạn)
import UserFormModal, { type UserFormData } from '../features/user-management/components/User-form-modal';
import { userService, type UserUpdateRequest } from '../features/user-management/services/User.services';

export default function Header() {
    // State cho Dropdown Menu
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    // State cho Modal nội bộ
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [currentUserData, setCurrentUserData] = useState<UserFormData | null>(null);

    // Mở / Đóng Menu
    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);

    // Tùy chọn 1: Chuyển hướng sang Keycloak
    const handleEditKeycloak = () => {
        handleMenuClose();
        keycloak.accountManagement(); 
    };

    // Tùy chọn 2: Mở Modal nội bộ
    const handleEditInternal = () => {
        handleMenuClose();
        
        const token = keycloak.tokenParsed;
        if (token && keycloak.subject) {
            setCurrentUserData({
                id: keycloak.subject, 
                username: token.preferred_username || "",
                email: token.email || "",
                firstName: token.given_name || "",
                lastName: token.family_name || "",
                group: "" 
            });
            setIsProfileModalOpen(true);
        }
    };

    // Xử lý khi bấm nút "Save Changes" trên Modal
    const handleProfileSubmit = async (formData: UserFormData) => {
        if (!currentUserData?.id) return;

        try {
            const updatePayload: UserUpdateRequest = {
                email: formData.email,
                firstName: formData.firstName,
                lastName: formData.lastName,
                group: formData.group
            };

            const message = await userService.updateUser(currentUserData.id, updatePayload);
            
            if (message !== null) {
                alert(message || "Cập nhật thành công! Vui lòng đăng nhập lại để thấy thay đổi.");
                setIsProfileModalOpen(false);
                
                // keycloak.updateToken(0);
            } else {
                alert("Cập nhật thất bại. Vui lòng kiểm tra Console (F12).");
            }
        } catch (error) {
            alert("Lỗi hệ thống: " + error);
        }
    };

    const handleLogout = () => {
        handleMenuClose();
        keycloak.logout({ redirectUri: window.location.origin });
    };

    // Lấy thông tin hiển thị cơ bản
    const userName = keycloak.tokenParsed?.name 
                  || keycloak.tokenParsed?.preferred_username 
                  || "Người dùng";
    const isAdmin = keycloak.hasRealmRole('admin');
    const userRole = isAdmin ? "Admin" : "Nhân viên";

    return (
        <>
            <AppBar position="static" elevation={1} sx={{ backgroundColor: '#fff' }}>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#0062cc' }}>
                        IRTECH
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333' }}>
                                {userName}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                                Role: {userRole}
                            </Typography>
                        </Box>

                        <IconButton onClick={handleMenuOpen} size="small" sx={{ p: 0 }}>
                            <Avatar sx={{ bgcolor: '#0062cc', width: 42, height: 42 }}>
                                {userName.charAt(0).toUpperCase()}
                            </Avatar>
                        </IconButton>

                        <Menu
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleMenuClose}
                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                            sx={{ mt: 1 }}
                        >
                            {/* Hai tùy chọn chỉnh sửa */}
                            <MenuItem onClick={handleEditInternal}>
                                Chỉnh sửa thông tin (Popup)
                            </MenuItem>
                            <MenuItem onClick={handleEditKeycloak}>
                                Quản lý tài khoản (Keycloak)
                            </MenuItem>
                            
                            <Divider />
                            <MenuItem onClick={handleLogout} sx={{ color: 'error.main', fontWeight: 500 }}>
                                Đăng xuất
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Chèn Modal vào UI. Nó sẽ ẩn/hiện dựa trên biến isProfileModalOpen */}
            <UserFormModal 
                open={isProfileModalOpen} 
                onClose={() => setIsProfileModalOpen(false)} 
                onSubmit={handleProfileSubmit}
                initialData={currentUserData} 
            />
        </>
    );
}