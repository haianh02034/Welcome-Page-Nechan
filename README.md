# Nechan - Web App Coming Soon

Website "Coming Soon" cho quán Nechan - thông báo triển khai web app đặt món online vào ngày 1/1/2026.

## 🚀 Cách Build Project

### 1. Cài đặt dependencies

```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
```

### 2. Build production

```bash
npm run build
# hoặc
yarn build
# hoặc
pnpm build
```

Sau khi build xong, thư mục `dist` sẽ được tạo ra với các file tĩnh đã được optimize.

## 📦 Deploy lên Hosting

### Hosting được khuyến nghị:

#### 1. **Vercel** (Miễn phí, dễ nhất)
```bash
# Cài Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### 2. **Netlify** (Miễn phí)
- Kéo thả thư mục `dist` vào https://app.netlify.com/drop
- Hoặc dùng Netlify CLI:
```bash
npm i -g netlify-cli
netlify deploy --prod
```

#### 3. **Firebase Hosting** (Miễn phí)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

#### 4. **Hosting thông thường (cPanel, DirectAdmin, v.v.)**
- Upload toàn bộ nội dung trong thư mục `dist` lên thư mục `public_html` của hosting
- Đảm bảo file `.htaccess` được cấu hình đúng cho SPA (Single Page Application)

## 📁 Cấu trúc thư mục sau khi build

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ...
└── ...
```

## 🔧 Cấu hình cho hosting truyền thống

Nếu bạn sử dụng hosting thông thường (Apache), hãy tạo file `.htaccess` trong thư mục `dist`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 🌐 Domain & DNS

Sau khi deploy, bạn có thể:
1. Sử dụng domain miễn phí của hosting platform
2. Trỏ domain riêng của bạn (nechan.vn chẳng hạn) về hosting

## 📱 Tính năng

- ✅ Countdown timer đến ngày 1/1/2026
- ✅ Google Maps tích hợp
- ✅ Form đăng ký nhận thông báo
- ✅ Responsive design (mobile & desktop)
- ✅ Hiệu ứng animation mượt mà
- ✅ SEO friendly

## 🎨 Tech Stack

- React 18.3.1
- TypeScript
- Vite 6.3.5
- Tailwind CSS 4.1.12
- Lucide React (icons)

## 📞 Liên hệ

**Nechan**  
📍 Chợ Hòa Lạc, Đ. Hòa Lạc, Thạch Hoà, Thạch Thất, Hà Nội  
⏰ Thứ 2 - Chủ Nhật: 7:00 - 22:00
