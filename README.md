# Campus Thrift 👕

A student-first thrift fashion marketplace built with the MERN stack. Buy and sell pre-owned clothing on campus — fast, free, and sustainable.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Images | Cloudinary |
| Hosting | Vercel (frontend) + Render (backend) |

---

## Features

- User registration, login, JWT auth
- Create, edit, delete product listings (with images)
- Browse, search, filter, sort all listings
- Save items to favorites / wishlist
- Contact seller via email (no chat needed)
- Mark items as sold
- User profile with edit capability
- Public seller profile page
- Admin dashboard (stats, manage users & listings)

---

## Project Structure

```
thrift_project/
├── backend/
│   ├── config/          # DB + Cloudinary setup
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth, error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── seed/            # Sample data
│   └── server.js        # Entry point
└── frontend/
    └── src/
        ├── components/  # Reusable UI components
        ├── context/     # Auth state
        ├── pages/       # All page components
        └── services/    # Axios API calls
```

---

## Setup Instructions

### 1. Clone or download the project

### 2. Create accounts (all free)

| Service | URL | What for |
|---------|-----|---------|
| MongoDB Atlas | https://www.mongodb.com/cloud/atlas | Database |
| Cloudinary | https://cloudinary.com | Image uploads |

### 3. Set up the Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/campus-thrift
JWT_SECRET=any_random_secret_string_here
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:
```bash
npm run dev
```

### 4. Seed sample data (optional but recommended)

```bash
npm run seed
```

This creates 4 users and 8 sample listings.

**Demo credentials after seeding:**
- Admin: `admin@thrift.com` / `admin123`
- Seller/Buyer: `priya@example.com` / `test1234`
- Seller/Buyer: `arjun@example.com` / `test1234`

### 5. Set up the Frontend

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get logged-in user |

### Products
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/products | Get all (with filters) |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Create listing |
| PUT | /api/products/:id | Update listing |
| DELETE | /api/products/:id | Delete listing |
| PUT | /api/products/:id/sold | Mark as sold |
| GET | /api/products/my-listings | My listings |

### Users
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/users/profile | My profile |
| PUT | /api/users/profile | Update profile |
| GET | /api/users/:id | Seller public profile |

### Favorites
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/favorites | My favorites |
| POST | /api/favorites/:productId | Toggle favorite |
| GET | /api/favorites/:productId/check | Check if favorited |

### Admin (requires admin account)
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/admin/stats | Platform stats |
| GET | /api/admin/users | All users |
| DELETE | /api/admin/users/:id | Delete user |
| GET | /api/admin/products | All listings |
| DELETE | /api/admin/products/:id | Delete listing |

---

## Deployment (Free)

### Backend → Render
1. Push code to GitHub
2. Create new Web Service on render.com → connect your repo
3. Set Root Directory to `backend`
4. Build command: `npm install`
5. Start command: `node server.js`
6. Add all `.env` variables in Render dashboard

### Frontend → Vercel
1. Create new project on vercel.com → connect your repo
2. Set Root Directory to `frontend`
3. Add environment variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
4. Deploy

### Database → MongoDB Atlas (already in cloud)
No extra step — just use the Atlas connection string in Render.

---

## Future Improvements

- In-app chat between buyers and sellers
- Push notifications
- Seller ratings and reviews
- Campus verification (university email required)
- Payment integration (Razorpay)
- AI-generated product descriptions
- PWA support for mobile app-like experience

---

## Demo Credentials

After running `npm run seed` in the backend:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@thrift.com | admin123 |
| User | priya@example.com | test1234 |
| User | arjun@example.com | test1234 |
