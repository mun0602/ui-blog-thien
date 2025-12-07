# Deploy đơn giản như Railway trên Dokploy

## 🎯 Mục tiêu: Deploy chỉ với Git push, không cần nhiều cấu hình

## So sánh Railway vs Dokploy

| Tính năng | Railway | Dokploy |
|-----------|---------|---------|
| Kết nối Git | ✅ Chỉ cần kết nối repo | ✅ Cần cấu hình 1 lần |
| Auto-deploy | ✅ Tự động mỗi lần push | ✅ Có thể bật auto-deploy |
| Build tự động | ✅ Railpack tự nhận diện | ✅ Cần Dockerfile hoặc buildpack |
| Setup ban đầu | ⚡ Rất nhanh (vài click) | ⚙️ Cần setup 1 lần (Dockerfile) |

## ✅ Đã chuẩn bị

- ✅ Tạo Dockerfile (tối ưu cho Next.js)
- ✅ Cấu hình Next.js với `output: 'standalone'`
- ✅ Tạo `.dockerignore`

## 🚀 Các bước deploy (giống Railway)

### Bước 1: Push code lên Git (BẮT BUỘC)

```bash
# Commit Dockerfile
git add .
git commit -m "Add Dockerfile for deployment"
git push origin main
```

### Bước 2: Tạo Application trong Dokploy UI

1. **Vào Dokploy Dashboard** → Project "ui-blog-thien"
2. **Click "Create Application"**
3. **Cấu hình đơn giản:**

   **Tab General:**
   - **Name**: `blog-thien`
   - **Source Type**: `Git Repository`
   - **Repository URL**: `https://github.com/YOUR_USER/ui-blog-thien.git` (hoặc SSH)
   - **Branch**: `main`
   - **Build Type**: `Dockerfile`
   - **Dockerfile Path**: `./Dockerfile` (mặc định)
   - **Port**: `3000`

   **Tab Environment:**
   - Thêm biến môi trường nếu cần:
     - `NODE_ENV=production`
     - `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (nếu cần)

   **Tab Domains:**
   - Thêm domain hoặc dùng domain tự động của Dokploy

4. **Bật Auto Deploy:**
   - Trong tab "General" → Bật **"Auto Deploy"**
   - Hoặc thêm webhook vào GitHub repo

5. **Click "Create"**

### Bước 3: Deploy lần đầu

Sau khi tạo application, Dokploy sẽ tự động:
- Pull code từ Git
- Build Docker image
- Deploy container
- Expose qua domain

**Hoặc deploy thủ công bằng CLI:**
```bash
dokploy app deploy
# Chọn project và application
```

### Bước 4: Từ giờ chỉ cần push code!

```bash
git add .
git commit -m "Update"
git push
```

**Dokploy sẽ tự động:**
- ✅ Nhận webhook từ Git
- ✅ Pull code mới
- ✅ Build lại Docker image
- ✅ Deploy version mới
- ✅ Thay thế version cũ (zero downtime)

## 🎉 Kết quả

Sau khi setup xong, workflow giống hệt Railway:

1. **Code** → Push lên Git
2. **Dokploy** → Tự động build & deploy
3. **App** → Chạy ngay!

## 📝 Lưu ý

### Nếu không có Dockerfile:
Dokploy cũng hỗ trợ **Buildpack** (giống Railway):
- Chọn **Build Type**: `Buildpack`
- Chọn **Stack**: `Node.js` hoặc `Next.js`
- Dokploy sẽ tự nhận diện và build

### Auto-deploy không hoạt động?
1. Kiểm tra webhook trong GitHub/GitLab settings
2. Đảm bảo webhook URL đúng
3. Kiểm tra logs trong Dokploy UI

### Cần thay đổi cấu hình?
- Vào Application → Tab tương ứng
- Thay đổi → Click "Save"
- Deploy lại: `dokploy app deploy` hoặc click "Deploy" trong UI

## 🔄 So sánh workflow

### Railway:
```
Git Push → Railway tự build → Deploy → Done
```

### Dokploy (sau khi setup):
```
Git Push → Dokploy tự build (Dockerfile) → Deploy → Done
```

**Kết luận:** Sau khi setup Dockerfile 1 lần, Dokploy hoạt động **gần như Railway**! 🎯

