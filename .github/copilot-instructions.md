# CafeFlow - Smart Cafe Ordering System

Full-stack web application untuk sistem pemesanan makanan dan minuman di cafe modern menggunakan teknologi QR code scanning, menu interaktif, dan checkout digital.

## 🎯 Project Overview

**CafeFlow** adalah aplikasi web modern yang memungkinkan pelanggan cafe untuk:

- Memindai QR code di meja mereka
- Melihat dan mefilter menu makanan/minuman
- Menambahkan item ke keranjang belanja
- Melakukan checkout dengan berbagai metode pembayaran
- Menerima konfirmasi pesanan real-time
- Melihat riwayat pesanan sebelumnya

## 🏗️ Architecture

### Frontend (React + TypeScript + Tailwind CSS)

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Home.tsx           # Halaman utama dengan QR scanner
│   │   ├── QRScanner.tsx      # QR code scanning page
│   │   ├── Menu.tsx           # Menu display & selection
│   │   ├── Cart.tsx           # Shopping cart
│   │   ├── Checkout.tsx       # Payment & checkout
│   │   ├── OrderConfirmation.tsx # Order confirmation
│   │   └── OrderHistory.tsx   # Previous orders
│   ├── services/
│   │   └── api.ts             # API service & axios config
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # React entry point
│   └── index.css              # Tailwind styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

### Backend (Node.js + Express + TypeScript)

```
backend/
├── src/
│   ├── routes/
│   │   ├── auth.ts            # Table validation
│   │   ├── menu.ts            # Menu & items API
│   │   ├── orders.ts          # Order management
│   │   └── checkout.ts        # Payment processing
│   └── index.ts               # Express server setup
├── package.json
├── tsconfig.json
└── .env.example
```

## 📋 Features

### ✨ Core Features

1. **QR Code Scanning**
   - Scan barcode di meja untuk identifikasi otomatis
   - Support multiple table IDs (T1, T2, TABLE-1, etc)
   - Visual feedback & error handling

2. **Menu System**
   - Display menu dengan gambar emoji
   - Filter by kategori (Kopi, Makanan, Minuman, Dessert)
   - Search menu items
   - Item detail modal dengan quantity control

3. **Shopping Cart**
   - Add/remove/update quantity items
   - Notes/special requests untuk setiap item
   - Real-time price calculation
   - LocalStorage persistence

4. **Checkout System**
   - Customer info (name, phone)
   - Multiple payment methods (Cash, Card, QRIS)
   - Tax calculation (10%)
   - Order summary

5. **Order Management**
   - Order confirmation dengan order ID
   - Order status tracking
   - Order history per table
   - Receipt printing

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm atau yarn
- Modern browser dengan support camera (untuk QR scanning)

### Installation

1. **Frontend Setup**

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

2. **Backend Setup** (di terminal baru)

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Server akan berjalan di:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API: http://localhost:5000/api

## 🔧 Development

### Frontend Development

- Edit React components di `frontend/src/pages/`
- Styling dengan Tailwind CSS
- Icons dari lucide-react
- Hot reload dengan Vite

### Backend Development

- Express.js server dengan TypeScript
- In-memory storage (upgrade ke MongoDB untuk production)
- RESTful API endpoints
- CORS enabled untuk frontend

### Adding New Features

1. Backend:
   - Buat route baru di `src/routes/`
   - Update package.json jika ada dependency baru

2. Frontend:
   - Buat page component di `src/pages/`
   - Update API service di `src/services/api.ts`
   - Update routing di `src/App.tsx`

## 📝 API Endpoints

### Authentication

- `POST /api/auth/validate-table` - Validate table ID

### Menu

- `GET /api/menu/categories` - Get all categories
- `GET /api/menu/items` - Get menu items (dengan filter categoryId)
- `GET /api/menu/items/:id` - Get item detail

### Orders

- `POST /api/orders` - Create new order
- `GET /api/orders/:orderId` - Get order detail
- `PUT /api/orders/:orderId` - Update order
- `GET /api/orders/table/:tableId` - Get table orders
- `POST /api/orders/:orderId/complete` - Complete order

### Checkout

- `POST /api/checkout/payment` - Process payment
- `GET /api/checkout/invoice/:orderId` - Get invoice

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first, works on all devices
- **Dark Mode Ready**: Easy to implement
- **Smooth Animations**: Slide-in, fade-in transitions
- **Loading States**: Visual feedback saat loading
- **Error Handling**: User-friendly error messages
- **Accessibility**: Semantic HTML, keyboard navigation

## 🚀 Deployment

### Frontend (Vercel/Netlify)

```bash
npm run build
```

### Backend (Heroku/Railway)

```bash
npm run build
npm start
```

## 📦 Tech Stack

**Frontend:**

- React 18
- TypeScript 5
- Tailwind CSS 3
- React Router 6
- Axios
- jsQR (QR code reading)
- Lucide React (icons)
- Vite (build tool)

**Backend:**

- Node.js
- Express.js
- TypeScript
- CORS
- dotenv

## 🔒 Security

### Implemented

- CORS configuration
- Environment variables untuk sensitive data
- Input validation

### TODO for Production

- JWT authentication
- Rate limiting
- Input sanitization
- HTTPS enforcement
- Database encryption

## 📊 Performance Considerations

- LocalStorage untuk cart persistence
- Image optimization (emoji-based untuk MVP)
- Lazy loading untuk menu items
- Gzip compression enabled
- API response caching

## 🐛 Known Issues & TODO

### Phase 1 (Current)

- [x] Basic UI/UX setup
- [x] QR scanning
- [x] Menu display
- [x] Shopping cart
- [x] Checkout flow
- [x] Order confirmation

### Phase 2 (Next)

- [ ] Real database integration (MongoDB)
- [ ] User authentication
- [ ] Admin dashboard
- [ ] Real-time order updates (WebSocket)
- [ ] Kitchen display system (KDS)
- [ ] Payment gateway integration
- [ ] Email/SMS notifications
- [ ] Analytics & reporting

### Phase 3 (Future)

- [ ] Mobile app (React Native)
- [ ] Loyalty program
- [ ] Reservation system
- [ ] Multi-language support
- [ ] AI-powered recommendations
- [ ] Table management system

## 👨‍💻 Contributing

1. Create feature branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -am 'Add new feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Create Pull Request

## 📞 Support

Untuk masalah atau saran, silakan buat issue di repository.

## 📄 License

MIT License - feel free to use this project

---

**Happy Coding! ☕💻**
