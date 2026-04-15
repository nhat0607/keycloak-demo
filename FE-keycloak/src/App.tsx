import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import React from "react";

import Login from "./pages/Login"; 
import UserManagement from "./pages/UserManagement";
import Unauthorized from "./pages/Unauthorized";
import keycloak from './services/keycloak';

let isKeycloakInitialized = false;

interface PrivateRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

const PrivateRoute = ({ children, requiredRole }: PrivateRouteProps) => {
    if (!keycloak.authenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && !keycloak.hasRealmRole(requiredRole)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
};

function App() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isKeycloakInitialized) return;
    isKeycloakInitialized = true;

    keycloak.init({
      onLoad: 'check-sso', 
      checkLoginIframe: false,
      pkceMethod: 'S256'
    })
    .then((authenticated) => {
      console.log("[Keycloak] Khởi tạo thành công. Authenticated:", authenticated);
      console.log("token:", keycloak.token);
      setIsReady(true);
    })
    .catch((err) => {
      console.error("[Keycloak] Khởi tạo thất bại:", err);
      setError("Không thể kết nối với hệ thống xác thực.");
      setIsReady(true);
    });
  }, []);

  if (error) {
    return (
      <div style={{ color: 'red', textAlign: 'center', marginTop: '20vh' }}>
        <h2>{error}</h2>
        <p>Vui lòng kiểm tra kết nối mạng hoặc liên hệ Admin.</p>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20vh' }}>
        <h2>Đang kiểm tra phiên đăng nhập...</h2>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="/user_management" element={
          <PrivateRoute requiredRole="admin">
            <UserManagement />
          </PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;