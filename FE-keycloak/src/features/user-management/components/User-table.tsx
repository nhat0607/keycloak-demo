import React from "react";
import { Button, Paper, Chip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridPaginationModel } from "@mui/x-data-grid";
import type { UserFormData } from "./User-form-modal";

interface UserTableProps {
    users: UserFormData[];
    onEdit: (user: UserFormData) => void;
    onDelete: (userId: string) => void;
    totalElements: number;
    page: number;
    rowsPerPage: number;
    onPageChange: (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => void;
    onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function UserTable({ 
    users, onEdit, onDelete, totalElements, page, rowsPerPage, onPageChange, onRowsPerPageChange 
}: UserTableProps) {

    const columns: GridColDef<UserFormData>[] = [
        {
            field: 'fullName',
            headerName: 'Name',
            flex: 1,
            valueGetter: (_value, row) => `${row.firstName || ''} ${row.lastName || ''}`.trim(),
        },
        {
            field: 'email',
            headerName: 'Email',
            flex: 1,
        },
        {
            field: 'group',
            headerName: 'Role',
            width: 150,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params) => (
                params.value ? (
                    <Chip label={params.value as string} size="small" color="primary" variant="outlined" />
                ) : (
                    <Chip label="Chưa có" size="small" color="default" variant="outlined" />
                )
            )
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 200,
            align: 'center',
            headerAlign: 'center',
            sortable: false,
            renderCell: (params) => (
                <>
                    <Button 
                        size="small" 
                        variant="text" 
                        color="info" 
                        sx={{ mr: 1 }} 
                        onClick={() => onEdit(params.row)}
                    >
                        Edit
                    </Button>
                    <Button 
                        size="small" 
                        variant="text" 
                        color="error" 
                        onClick={() => onDelete(params.row.id as string)}
                    >
                        Delete
                    </Button>
                </>
            )
        }
    ];

    const handlePaginationModelChange = (model: GridPaginationModel) => {
        if (model.pageSize !== rowsPerPage) {
            onRowsPerPageChange({ 
                target: { value: String(model.pageSize) } 
            } as React.ChangeEvent<HTMLInputElement>);
        } else if (model.page !== page) {
            onPageChange(null, model.page);
        }
    };

    return (
        // Đã xóa height: 600 để Paper co giãn tự do
        <Paper sx={{ width: '100%', overflow: 'hidden', borderRadius: "10px" }} elevation={2}>
            <DataGrid
                rows={users}
                columns={columns}
                getRowId={(row) => row.id as string} 
                paginationMode="server" 
                rowCount={totalElements}
                paginationModel={{ page, pageSize: rowsPerPage }}
                onPaginationModelChange={handlePaginationModelChange}
                pageSizeOptions={[5, 10, 25]}
                disableRowSelectionOnClick 
                
                // --- NHỮNG ĐIỂM CHỈNH SỬA UI ---
                autoHeight // Giúp bảng tự động co rút chiều cao theo số lượng dòng (5, 10, 25)
                rowHeight={60} // Tăng nhẹ chiều cao mỗi dòng cho thoáng (mặc định 52)
                sx={{
                    border: 'none', // Xóa viền mặc định của DataGrid để Paper bao trọn đẹp hơn
                    
                    // 1. Chỉnh header nổi bật
                    '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: '#f4f6f8', // Màu nền xám nhạt
                        borderBottom: '1px solid #e0e0e0',
                    },
                    '& .MuiDataGrid-columnHeaderTitle': {
                        fontWeight: 'bold', // In đậm chữ Header
                        fontSize: '14px',
                        paddingLeft: '16px',
                        paddingRight: '16px',
                    },

                    // 2. Chỉnh khoảng cách chữ trong cột (Padding)
                    '& .MuiDataGrid-cell': {
                        paddingLeft: '16px', // Đẩy chữ cách xa mép trái
                        paddingRight: '16px',
                        fontSize: '14px',
                    },
                    
                    // 3. Tắt viền xanh khi click vào ô (UX tốt hơn)
                    '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
                        outline: 'none',
                    },
                    '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within': {
                        outline: 'none',
                    }
                }}
            />
        </Paper>
    );
}