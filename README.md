# FE-Keycloak - Hướng Dẫn Cài Đặt và Chạy Dự Án

Dự án Full-Stack kết hợp **Frontend (React Vite)**, **Backend (Spring Boot)**, **Keycloak (IAM)**, **PostgreSQL** và **Nginx** được quản lý bằng Docker Compose.

## 📋 Yêu Cầu Hệ Thống

- **Docker**: v20.10+
- **Docker Compose**: v2.0+
- **Git**: để clone repository
- **Node.js**: v18+ (nếu chạy frontend ngoài Docker)
- **Java JDK**: 21+ (nếu chạy backend ngoài Docker)

Kiểm tra cài đặt:
```bash
docker --version
docker compose version
git --version
```

## 📁 Cấu Trúc Dự Án

```
FE-keycloak/
├── compose.yaml              # Docker Compose configuration
├── gateaway.conf             # Nginx configuration
├── demo/                     # Backend (Spring Boot)
│   ├── dockerfile
│   ├── pom.xml
│   └── src/
├── FE-keycloak/              # Frontend (React Vite)
│   ├── dockerfile
│   ├── package.json
│   ├── vite.config.ts
│   ├── nginx.conf
│   └── src/
└── README.md
```

## 🚀 Hướng Dẫn Cài Đặt

### 1. Clone Repository

```bash
git clone <repository-url>
cd FE-keycloak
```

### 2. Cái Đặt Và Chạy Với Docker Compose

#### Chạy toàn bộ ứng dụng (tất cả services)

```bash
docker compose up -d --build
```

Lệnh này sẽ:
- Build Docker image cho frontend và backend
- Start PostgreSQL database
- Start Keycloak server
- Start Spring Boot backend
- Start React frontend
- Start Nginx gateway

#### Kiểm tra trạng thái services

```bash
docker compose ps
```

#### Xem logs

```bash
# Xem logs tất cả services
docker compose logs -f

# Xem logs của một service cụ thể
docker compose logs -f keycloak
docker compose logs -f my-backend
docker compose logs -f my-frontend
```

#### Dừng toàn bộ services

```bash
docker compose down
```

#### Dừng và xóa volumes (dữ liệu)

```bash
docker compose down -v
```

## 📍 Truy Cập Ứng Dụng

Sau khi tất cả services chạy thành công (khoảng 30-60 giây), bạn có thể truy cập:

| Service | URL | Mô Tả |
|---------|-----|-------|
| **Frontend** | http://localhost | Ứng dụng chính (React) |
| **Keycloak Admin** | http://localhost:8080 | Quản trị Keycloak |
| **Backend API** | http://localhost/api | API Gateway (thông qua Nginx) |
| **Nginx Gateway** | http://localhost | Load balancer/Reverse proxy |

## 🔐 Thông Tin Đăng Nhập

### Keycloak Admin Console

- **URL**: http://localhost:8080
- **Username**: `admin`
- **Password**: `admin`

### Database PostgreSQL

- **Host**: localhost (hoặc `postgres` trong Docker network)
- **Port**: `5432`
- **Database**: `keycloak`
- **Username**: `keycloak`
- **Password**: `password`

### Realm Keycloak

- **Realm**: `irtech2`
- **Client ID**: `irtech-app`

## ⚙️ Cấu Hình Biến Môi Trường (Configuration)

Dự án này quản lý cấu hình tập trung tại `compose.yaml`. Bạn **không cần** tạo file `.env` thủ công vì các biến đã được đóng gói sẵn để dự án có thể chạy ngay sau khi clone.

### 1. Frontend (Build-time Args)
Biến môi trường của Frontend được nhúng trực tiếp vào code trong quá trình build Docker image thông qua `args`. 

**Lưu ý quan trọng**: Nếu bạn thay đổi các giá trị này trong `compose.yaml`, bạn **phải** chạy lệnh build lại: `docker compose up -d --build my-frontend`.

```yaml
# Trong compose.yaml
args:
  - VITE_KEYCLOAK_URL=http://localhost
  - VITE_KEYCLOAK_REALM=irtech2
  - VITE_KEYCLOAK_CLIENT_ID=irtech-app
  - VITE_API_BASE_URL=/api
  - VITE_API_TIMEOUT=10000
```

### 2. Backend & Keycloak (Runtime Env)
Các biến của Backend và Keycloak được truyền vào container lúc khởi chạy. Thay đổi các giá trị này chỉ cần restart lại container.

```yaml
# Ví dụ cấu hình Backend kết nối Keycloak
SPRING_SECURITY_OAUTH2_RESOURCESERVER_JWT_ISSUERURI=http://localhost/realms/irtech2
SPRING_KEYCLOAK_SERVER_URL=http://keycloak:8080
```

## 🔧 Quản Lý Services Riêng Lẻ

### Khởi động một service cụ thể

```bash
# Frontend
docker compose up -d my-frontend

# Backend
docker compose up -d my-backend

# Keycloak
docker compose up -d keycloak

# Database
docker compose up -d postgres
```

### Rebuild một service

```bash
docker compose up -d --build my-frontend
```

### Truy cập container

```bash
docker compose exec my-frontend sh
docker compose exec my-backend bash
docker compose exec postgres psql -U keycloak -d keycloak
```

## 📝 Phát Triển Cục Bộ (Local Development)

### Chạy Frontend riêng (Hot Reload)

```bash
cd FE-keycloak
npm install
npm run dev
```

Frontend sẽ chạy trên `http://localhost:5173`

### Chạy Backend riêng (Maven)

```bash
cd demo
mvn spring-boot:run
```

Backend sẽ chạy trên `http://localhost:8081`

### Cấu hình Keycloak Realm

1. Truy cập **Keycloak Admin Console**: http://localhost:8080
2. Đăng nhập với `admin/admin`
3. Tạo mới một Realm tên là `irtech2`.
4. Tạo 2 Client trong Realm `irtech2`:
   - **irtech-app**: Dành cho Frontend (Access Type: `public`).
   - **Backend-keycloak-connect**: Dành cho Backend (Access Type: `confidential` hoặc bật `Client authentication`).
5. Cấu hình Client **Backend-keycloak-connect**:
   - Sau khi tạo, vào tab **Credentials**.
   - Copy giá trị **Client Secret**.
   - Map toàn bộ client roles vào cho backend.
6. Cập nhật Client Secret vào file `compose.yaml` hoặc biến môi trường của Backend:
   ```env
   SPRING_KEYCLOAK_CLIENT_SECRET=your_client_secret_here
   ```
7. Cấu hình Client Scopes và Roles nếu cần.

## 🐛 Troubleshooting

### Port bị chiếm dụng

```bash
# Kiểm tra process sử dụng port
netstat -ano | findstr :80      # Windows
lsof -i :80                     # macOS/Linux

# Thay đổi port trong compose.yaml nếu cần
```

### Keycloak không kôi nối với Database

```bash
# Kiểm tra logs
docker compose logs keycloak

# Đảm bảo postgres đã chạy
docker compose logs postgres
```

### Frontend không kết nối API

- Kiểm tra VITE_API_BASE_URL trong compose.yaml
- Đảm bảo backend đã start thành công
- Kiểm tra Nginx configuration (`gateaway.conf`)

### Xóa toàn bộ dữ liệu và khởi động lại

```bash
docker compose down -v
docker system prune -a
docker compose up -d --build
```

## 🔗 Tài Liệu Liên Quan

- [Keycloak Documentation](https://www.keycloak.org/documentation)
- [Spring Security OAuth2](https://spring.io/projects/spring-security-oauth2-resource-server)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)

## 📧 Support

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra logs: `docker compose logs -f`
2. Kiểm tra cấu hình trong `compose.yaml`
3. Đảm bảo tất cả services đã chạy: `docker compose ps`
4. Xóa containers và rebuild: `docker compose down -v && docker compose up -d --build`

---

**Cập nhật**: 15/04/2026
