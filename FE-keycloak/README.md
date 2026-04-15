# FE-Keycloak - Ứng dụng Frontend với xác thực SSO

Ứng dụng React + TypeScript sử dụng **Keycloak** cho xác thực SSO và quản lý người dùng. Dự án được xây dựng với **Vite**, **Material-UI (MUI)** và **React Router**.

## 🌟 Tính năng chính

- 🔐 **Xác thực SSO** với Keycloak  
- 👥 **Quản lý người dùng** với danh sách và form tạo/cập nhật  
- 🛡️ **Kiểm soát truy cập dựa trên vai trò (RBAC)** với admin role  
- 🎨 **Giao diện đẹp** với Material-UI  
- ⚡ **Hot Module Replacement (HMR)** trong phát triển  
- 📱 **TypeScript** hỗ trợ type-safe  

---

## 📋 Yêu cầu hệ thống

Trước khi bắt đầu, cài đặt:

- **Node.js** >= 18.x
- **npm** >= 9.x (hoặc **yarn**, **pnpm**)
- **Docker** & **Docker Compose** (cho Keycloak + PostgreSQL)
- **Git**

---

## 📁 Cấu trúc dự án

```
FE-keycloak/
├── src/
│   ├── components/          # Component chung
│   ├── features/
│   │   ├── auth/           # Keycloak, SSO
│   │   └── user-management/ # User management
│   ├── pages/              # Pages
│   ├── services/           # Services
│   └── App.tsx
├── public/
└── package.json

irtech-infra/
├── compose.yaml
├── nginx/
└── keycloak-data/
```

---

## 🚀 Hướng dẫn cài đặt

### Bước 1: Clone & Dependencies

```bash
git clone <repository-url>
cd FE-keycloak
npm install
```

### Bước 2: Docker - Setup Keycloak + PostgreSQL

Đảm bảo Docker Desktop đang chạy:

```bash
cd ../irtech-infra
docker-compose up -d
```

Services chạy:
- Keycloak: http://localhost:8080
- PostgreSQL: localhost:5432

### Bước 3: Cấu hình Keycloak

1. Truy cập: http://localhost:8080 → **Administration Console**
2. Đăng nhập: **admin** / **admin**
3. Tạo Realm **irtech2**
4. Tạo Client **irtech-app**:
   - Client type: Public (SPA)
   - Valid Redirect URIs: `http://localhost:5173/*`
   - Web Origins: `http://localhost:5173`
5. Tạo Role **admin**
6. Tạo User test & gán role **admin**
7. Set password cho user

### Bước 4: Chạy React

```bash
cd ../FE-keycloak
npm run dev
```

App: http://localhost:5173

---

## 📦 Build Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Lệnh hữu ích

| Lệnh | Mô tả |
|------|-------|
| `npm run dev` | Dev server (HMR) |
| `npm run build` | Build production |
| `npm run preview` | Preview |
| `npm run lint` | Lint code |

---

## 🐳 Docker Commands

```bash
cd irtech-infra

docker-compose up -d          # Start
docker-compose ps             # Status
docker-compose logs keycloak  # Logs
docker-compose down           # Stop
docker-compose down -v        # Reset
```

---

## 🔧 Environment Variables

Tạo `.env.local`:

```env
VITE_KEYCLOAK_URL=http://localhost:8080
VITE_KEYCLOAK_REALM=irtech2
VITE_KEYCLOAK_CLIENT_ID=irtech-app
```

---

## 🐛 Troubleshooting

### CORS Errors
- Cấu hình Web Origins trong Keycloak Client Settings

### Keycloak Init Failed  
- Kiểm tra Docker services: `docker-compose ps`
- Kiểm tra URL trong `src/services/keycloak.ts`

### Port đã sử dụng
- Sửa config trong `vite.config.ts` hoặc `compose.yaml`

---

## 📚 References

- [Keycloak Docs](https://www.keycloak.org/documentation.html)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Router](https://reactrouter.com/)
- [Material-UI](https://mui.com/)

---

## ⚠️ Security (Production)

- Thay đổi Keycloak admin password
- Thay đổi PostgreSQL password
- Cấu hình HTTPS/SSL
- Giới hạn CORS

---
