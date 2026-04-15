import { Box, Typography, Button } from "@mui/material";
import keycloak from "../services/keycloak";

export default function Unauthorized() {
    return (
        <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <Typography variant="h3" color="error" sx={{ mb: 2, fontWeight: "bold" }}>
                403 - Access Denied
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, color: "text.secondary" }}>
                Tài khoản của bạn không có quyền truy cập trang này.
            </Typography>
            <Button variant="contained" onClick={() => keycloak.logout({ redirectUri: window.location.origin })}>
                Đăng xuất và thử tài khoản khác
            </Button>
        </Box>
    );
}