# ✨ Glitzly - India's Beauty & Salon Booking Platform

A full-stack MERN booking platform similar to Fresha, built exclusively for India.

![Tech Stack](https://img.shields.io/badge/React-18-blue) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-blue)

## 🚀 Features

### Customer Side
- ✅ Register/Login with JWT authentication
- ✅ Search salons by Indian cities
- ✅ View salon details and services
- ✅ Book appointment with date & time selection
- ✅ Razorpay payment integration
- ✅ View and manage booking history

### Salon Owner Dashboard
- ✅ Register as salon owner
- ✅ Add/edit/delete services
- ✅ Set service prices and duration
- ✅ Set availability (days & hours)
- ✅ View and manage bookings
- ✅ Update booking status (confirm/complete/cancel)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT (JSON Web Tokens) |
| Payments | Razorpay |
| Deployment | Vercel (frontend) + Render (backend) |

## 📁 Project Structure

```
glitzly/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── salonController.js
│   │   ├── serviceController.js
│   │   ├── bookingController.js
│   │   └── paymentController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Salon.js
│   │   ├── Service.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── salons.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   └── payments.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SalonCard.jsx
│   │   │   └── ServiceCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── SearchResults.jsx
│   │   │   ├── SalonDetail.jsx
│   │   │   ├── BookingPage.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   └── dashboard/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── RegisterSalon.jsx
│   │   │       ├── ManageServices.jsx
│   │   │       ├── ManageBookings.jsx
│   │   │       └── SalonSettings.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## ⚡ Quick Start

### Prerequisites
- Node.js v18+ installed
- MongoDB Atlas account (free tier works)
- Razorpay account (test mode)

### 1. Clone & Setup

```bash
# Navigate to the project folder
cd "New folder"
```

### 2. Setup Backend

```bash
# Go to backend
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
copy .env.example .env

# Edit .env with your values:
# - MONGO_URI: Your MongoDB Atlas connection string
# - JWT_SECRET: Any secret string
# - RAZORPAY_KEY_ID: From Razorpay Dashboard
# - RAZORPAY_KEY_SECRET: From Razorpay Dashboard
```

### 3. Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user (username + password)
4. Get your connection string
5. Replace `<username>` and `<password>` in the connection string
6. Paste it as `MONGO_URI` in your `.env` file

### 4. Setup Razorpay

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up / Login
3. Go to Settings → API Keys
4. Generate Test API Keys
5. Copy Key ID → `RAZORPAY_KEY_ID` in backend `.env`
6. Copy Key Secret → `RAZORPAY_KEY_SECRET` in backend `.env`
7. Copy Key ID → `VITE_RAZORPAY_KEY_ID` in frontend `.env`

### 5. Seed Demo Data

```bash
# From backend folder
node seed.js
```

This creates demo salons, services, and test accounts.

### 6. Start Backend

```bash
# From backend folder
npm run dev
```

Backend runs at: http://localhost:5000

### 7. Setup Frontend

```bash
# Open new terminal, go to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit VITE_RAZORPAY_KEY_ID with your Razorpay test key
```

### 8. Start Frontend

```bash
npm run dev
```

Frontend runs at: http://localhost:5173

## 🔑 Test Accounts

After running `node seed.js`:

| Role | Email | Password |
|------|-------|----------|
| Customer | customer@glitzly.com | password123 |
| Salon Owner | priya@glitzly.com | password123 |
| Salon Owner | rahul@glitzly.com | password123 |

## 🌐 Deployment

### Frontend → Vercel

1. Push frontend code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Set root directory to `frontend`
5. Add environment variables:
   - `VITE_API_URL` = Your Render backend URL + `/api`
   - `VITE_RAZORPAY_KEY_ID` = Your Razorpay Key ID
6. Deploy!

### Backend → Render

1. Push backend code to GitHub
2. Go to [Render](https://render.com)
3. Create a new Web Service
4. Connect your repository
5. Set root directory to `backend`
6. Build command: `npm install`
7. Start command: `node server.js`
8. Add environment variables from `.env`
9. Update `CLIENT_URL` to your Vercel frontend URL
10. Deploy!

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Salons
- `GET /api/salons` - Get all salons (with filters)
- `GET /api/salons/:id` - Get salon details
- `GET /api/salons/featured/list` - Get featured salons
- `GET /api/salons/cities/list` - Get available cities
- `POST /api/salons` - Register salon (owner)
- `PUT /api/salons/:id` - Update salon (owner)

### Services
- `GET /api/services/salon/:salonId` - Get salon services
- `POST /api/services` - Add service (owner)
- `PUT /api/services/:id` - Update service (owner)
- `DELETE /api/services/:id` - Delete service (owner)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my` - Get user bookings
- `GET /api/bookings/salon/:salonId` - Get salon bookings (owner)
- `PUT /api/bookings/:id/status` - Update status (owner)
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

## 🇮🇳 Made for India

- Indian cities search
- INR (₹) pricing
- Razorpay payments
- Indian phone number validation
- Indian state/pincode support

---

Built with ❤️ for Indian beauty professionals and customers.
