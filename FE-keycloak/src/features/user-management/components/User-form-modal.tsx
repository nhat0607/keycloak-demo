import React, { useState, useEffect } from "react";
import { 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    Button, 
    TextField, 
    Box,
    MenuItem
} from "@mui/material";
// Nhớ import groupService từ file API của bạn. Đổi lại đường dẫn cho đúng thực tế.
import { groupService } from "../services/User.services"; 

export interface UserFormData {
    id?: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    password?: string;
    group: string; // 1. Thêm trường group vào interface
}

interface UserFormModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: UserFormData) => void;
    initialData?: UserFormData | null;
}

const defaultFormData: UserFormData = {
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    password: "",
    group: "", // 2. Thêm giá trị mặc định cho group
};

export default function UserFormModal({ open, onClose, onSubmit, initialData }: UserFormModalProps) {
    const isEditMode = Boolean(initialData);

    const [formData, setFormData] = useState<UserFormData>(defaultFormData);
    const [groups, setGroups] = useState<string[]>([]);

    // Lưu lại giá trị prop của lần render trước đó
    const [prevOpen, setPrevOpen] = useState(open);
    const [prevInitialData, setPrevInitialData] = useState(initialData);

    // Cập nhật state trực tiếp trong Render Phase 
    if (open !== prevOpen || initialData !== prevInitialData) {
        setPrevOpen(open);
        setPrevInitialData(initialData);
        
        if (open) {
            setFormData(initialData || defaultFormData);
        }
    }

    // API lấy Group vẫn dùng useEffect bình thường vì nó là kết nối ra bên ngoài 
    useEffect(() => {
        const fetchGroups = async () => {
            const data = await groupService.getAllGroups();
            setGroups(data);
        };
        fetchGroups();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        onSubmit(formData);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>{isEditMode ? "Edit User" : "Add New User"}</DialogTitle>
            <DialogContent dividers>
                <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
                    <TextField
                        label="Username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        fullWidth
                        disabled={isEditMode} // Thường username không cho phép đổi khi update
                    />
                    <TextField
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        fullWidth
                    />
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <TextField
                            label="First Name"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            fullWidth
                        />
                        <TextField
                            label="Last Name"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            fullWidth
                        />
                    </Box>

                    {/* 5. Thêm Dropdown chọn Group */}
                    <TextField
                        select
                        label="Group"
                        name="group"
                        value={formData.group}
                        onChange={handleChange}
                        fullWidth
                        required
                    >
                        {groups.length === 0 ? (
                            <MenuItem disabled value="">
                                <em>Không có dữ liệu group</em>
                            </MenuItem>
                        ) : (
                            groups.map((groupName) => (
                                <MenuItem key={groupName} value={groupName}>
                                    {groupName}
                                </MenuItem>
                            ))
                        )}
                    </TextField>

                    {!isEditMode && (
                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                            fullWidth
                        />
                    )}
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="inherit">Cancel</Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">
                    {isEditMode ? "Save Changes" : "Add User"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}