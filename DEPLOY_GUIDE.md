# 📦 Hướng Dẫn Deploy Website Nechan

## 🚀 Các bước chuẩn bị

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Build project
```bash
npm run build
```

Sau khi build xong, bạn sẽ có thư mục `dist` chứa toàn bộ file production.

---

## 🌐 Các lựa chọn Deploy

### ✨ OPTION 1: VERCEL (Khuyến nghị - Miễn phí & Dễ nhất)

**Cách 1: Deploy qua Website (Không cần code)**
1. Truy cập https://vercel.com
2. Đăng nhập bằng GitHub/GitLab/Bitbucket
3. Click "Add New Project"
4. Import repository của bạn
5. Vercel sẽ tự động detect Vite và deploy
6. Xong! Website sẽ online trong vài giây

**Cách 2: Deploy bằng CLI**
```bash
# Cài Vercel CLI
npm install -g vercel

# Deploy
vercel

# Hoặc deploy production ngay
vercel --prod
```

**Custom Domain trên Vercel:**
1. Vào project → Settings → Domains
2. Thêm domain của bạn (vd: nechan.vn)
3. Cấu hình DNS theo hướng dẫn

---

### 🎯 OPTION 2: NETLIFY (Miễn phí)

**Cách 1: Drag & Drop**
1. Build project: `npm run build`
2. Truy cập https://app.netlify.com/drop
3. Kéo thả thư mục `dist` vào
4. Xong!

**Cách 2: Deploy tự động từ Git**
1. Truy cập https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Chọn Git provider (GitHub, GitLab, Bitbucket)
4. Chọn repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

**Cách 3: CLI**
```bash
# Cài Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

### 🔥 OPTION 3: FIREBASE HOSTING (Miễn phí)

```bash
# Cài Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Khởi tạo project
firebase init hosting

# Chọn:
# - Use an existing project hoặc tạo mới
# - Public directory: dist
# - Single-page app: Yes
# - Automatic builds: No

# Build
npm run build

# Deploy
firebase deploy --only hosting
```

---

### 💻 OPTION 4: HOSTING TRUYỀN THỐNG (cPanel, DirectAdmin, v.v.)

#### Bước 1: Build project
```bash
npm run build
```

#### Bước 2: Upload lên hosting
1. Nén thư mục `dist` thành file `dist.zip`
2. Upload file zip lên hosting qua FTP hoặc File Manager
3. Giải nén vào thư mục `public_html` (hoặc `www`, `htdocs`)
4. Copy file `.htaccess` từ thư mục `public` vào `public_html`

#### Bước 3: Cấu hình .htaccess
Đảm bảo file `.htaccess` có nội dung:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

#### Cấu trúc thư mục trên hosting:
```
public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ...
└── favicon.svg
```

---

### 🐙 OPTION 5: GITHUB PAGES (Miễn phí)

#### Cách 1: Sử dụng gh-pages
```bash
# Cài package gh-pages
npm install --save-dev gh-pages

# Thêm vào package.json:
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}

# Deploy
npm run deploy
```

#### Cách 2: GitHub Actions (Tự động deploy khi push)
Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm install
        
      - name: Build
        run: npm run build
        
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Sau đó:
1. Push code lên GitHub
2. Vào Settings → Pages
3. Source: gh-pages branch
4. Xong! Website sẽ có URL: `https://[username].github.io/[repo-name]`

---

## 🌍 Cấu hình Custom Domain

### Trên Vercel/Netlify:
1. Vào project settings → Domains
2. Add domain của bạn
3. Cấu hình DNS theo hướng dẫn

### DNS Records cần thêm:
```
Type: A
Name: @
Value: [IP của hosting platform]

Type: CNAME
Name: www
Value: [domain của platform hoặc @]
```

### Ví dụ cho Vercel:
```
A Record:
@ → 76.76.21.21

CNAME:
www → cname.vercel-dns.com
```

---

## ✅ Checklist sau khi deploy

- [ ] Website load được trang chủ
- [ ] Countdown timer hoạt động
- [ ] Google Maps hiển thị đúng
- [ ] Form đăng ký hoạt động
- [ ] Responsive trên mobile
- [ ] Tất cả hình ảnh hiển thị
- [ ] Favicon hiển thị
- [ ] Meta tags cho SEO đầy đủ
- [ ] Custom domain hoạt động (nếu có)
- [ ] HTTPS đã được enable

---

## 🔧 Troubleshooting

### Lỗi: Blank page sau khi deploy
**Nguyên nhân:** Base URL không đúng

**Giải pháp:** Thêm vào `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/', // hoặc '/tên-repository/' nếu deploy trên GitHub Pages
  // ... config khác
})
```

### Lỗi: 404 khi refresh trang
**Nguyên nhân:** Server không redirect về index.html

**Giải pháp:** 
- Hosting truyền thống: Dùng file `.htaccess` đã cung cấp
- Vercel/Netlify: Đã có sẵn config trong `vercel.json` / `netlify.toml`

### Lỗi: Hình ảnh không hiển thị
**Nguyên nhân:** Đường dẫn hình ảnh không đúng

**Giải pháp:** Đảm bảo hình ảnh được import đúng cách trong code

---

## 📊 Performance Tips

### 1. Enable compression trên hosting
File `.htaccess` đã có config sẵn cho gzip compression

### 2. CDN
Vercel và Netlify tự động có CDN global

### 3. Cache
Config cache đã được setup trong `.htaccess`, `vercel.json`, `netlify.toml`

---

## 🎉 Kết luận

Khuyến nghị cho người mới:
1. **Vercel** - Dễ nhất, miễn phí, tự động deploy
2. **Netlify** - Tương tự Vercel, interface thân thiện
3. **Firebase** - Nếu bạn đã quen với Google Cloud

Khuyến nghị cho hosting Việt Nam:
- Upload thư mục `dist` lên hosting truyền thống qua FTP
- Dùng `.htaccess` đã cung cấp

---

## 📞 Cần hỗ trợ?

Nếu gặp vấn đề khi deploy, hãy kiểm tra:
1. Node.js version >= 18
2. npm install chạy thành công
3. npm run build không có lỗi
4. Thư mục `dist` được tạo ra

Good luck! 🚀
