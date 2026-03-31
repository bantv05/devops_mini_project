# 📋 TodoApp - Kiểm tra giữa kỳ

> **Sinh viên:** Trịnh Văn Ban | **MSSV:** 2251220134 | **Lớp:** 22CT3

## 🚀 Tech Stack

| Tầng | Công nghệ |
|------|-----------|
| Backend | Java 17 + Spring Boot 3 + JPA |
| Frontend | Vite + ReactJS 18 |
| Database | PostgreSQL 15 |
| DevOps | Docker + Docker Compose + Nginx |

## ✨ Tính năng

- ✅ Thêm / Sửa / Xoá công việc
- ✅ Đánh dấu hoàn thành (toggle)
- ✅ Lọc: Tất cả / Đang làm / Hoàn thành
- ✅ Trang `/about` — thông tin sinh viên
- ✅ Endpoint `/health` → `{"status":"ok"}`
- ✅ Environment Variables (`.env` / `.env.example`)

---

## 🐳 Chạy với Docker (khuyến nghị)

```bash
git clone <your-repo-url>
cd todo-app
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8080 |
| Health check | http://localhost:8080/health |

---

## 💻 Chạy local (không Docker)

**Backend:**
```bash
cd backend
cp .env.example .env        # chỉnh DB_HOST=localhost
mvn spring-boot:run
```

**Frontend:**
```bash
cd frontend
cp .env.example .env        # VITE_API_URL=http://localhost:8080
npm install
npm run dev                 # → http://localhost:3000
```

> ⚠️ Vite dùng prefix `VITE_` cho env vars và `import.meta.env` để đọc.

---

## 📁 Cấu trúc project

```
todo-app/
├── backend/
│   ├── src/main/java/com/todoapp/
│   │   ├── TodoAppApplication.java
│   │   ├── controller/
│   │   │   ├── TodoController.java     ← /api/todos
│   │   │   └── SystemController.java   ← /health, /about
│   │   ├── model/Todo.java
│   │   ├── repository/TodoRepository.java
│   │   └── service/TodoService.java
│   ├── src/main/resources/application.properties
│   ├── .env / .env.example
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/  Navbar, TodoForm, TodoItem
│   │   ├── pages/       Home, About, Health
│   │   └── services/api.js
│   ├── index.html       ← Vite entry (root level, không phải /public)
│   ├── vite.config.js
│   ├── nginx.conf
│   ├── .env / .env.example
│   └── Dockerfile
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 📡 API Endpoints

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/health` | Health check → `{"status":"ok"}` |
| GET | `/api/todos` | Lấy tất cả todos |
| POST | `/api/todos` | Tạo todo mới |
| PUT | `/api/todos/:id` | Cập nhật todo |
| PATCH | `/api/todos/:id/toggle` | Toggle hoàn thành |
| DELETE | `/api/todos/:id` | Xoá todo |

---

## 🐳 Push Docker Hub

```bash
# Backend
docker build -t <username>/todo-backend:latest ./backend
docker push <username>/todo-backend:latest

# Frontend (truyền build arg cho Vite)
docker build --build-arg VITE_API_URL=http://localhost:8080 \
  -t <username>/todo-frontend:latest ./frontend
docker push <username>/todo-frontend:latest
```

---

## 📋 Checklist nộp bài

- [x] ≥ 2 API (GET + POST/PUT)
- [x] Frontend hiển thị + form tương tác
- [x] Database PostgreSQL (không hard-code)
- [x] Trang `/about` thông tin sinh viên
- [x] Endpoint `/health` → `{"status":"ok"}`
- [x] `.env` + `.env.example` (PORT, DB_HOST, APP_NAME)
- [x] Dockerfile backend + frontend
- [x] `docker-compose.yml` chạy BE + FE + DB
- [ ] Push Docker Hub
- [ ] ≥ 5 commit, message rõ ràng
- [ ] ≥ 3 branch (main, develop, feature/...)
