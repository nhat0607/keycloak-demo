import {Typography, } from "@mui/material";
import keycloak from "../services/keycloak";
// Giả sử bạn dùng icon từ MUI hoặc thay bằng icon của IRTECH
import LoginIcon from '@mui/icons-material/Login'; 
import AuthLayout from "../features/auth/components/auth-layout";
import BrandLogo from "../components/brand-logo";
import SSOLoginButton from "../features/auth/components/sso-login-button";

export default function Login() {
    
    const handleLogin = () => {
        keycloak.login({
            redirectUri: `${window.location.origin}/user_management`
        });
    };

    return (
        <AuthLayout>
            <BrandLogo/>

            <Typography 
                variant="h4" 
                sx={{ 
                    mb: 3, 
                    fontWeight: 500, 
                    color: "#000",
                    fontSize: "1.8rem" 
                }}
            >
                Login to IRTECH
            </Typography>

            <SSOLoginButton 
                onClick={handleLogin}
                label="Continue with Irtech SSO"
                icon={<LoginIcon />} 
            />


            {/* <Typography 
                variant="body2" 
                sx={{ 
                    mt: 3, 
                    color: "text.secondary",
                    fontSize: "0.9rem" 
                }}
            >
                You signed in with IRTech SSO last time.
            </Typography> */}
        </AuthLayout>
    );
}