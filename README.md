# UniBordima.lk 🏠

A full-stack university boarding & rental platform built for Sri Lankan students to find and list accommodation near their universities.

## Tech Stack

**Frontend:** React 18, Tailwind CSS, Framer Motion, React Router v6
**Backend:** Node.js, Express.js, MongoDB (Atlas), Mongoose
**Auth:** JWT + Email OTP Verification (Nodemailer)
**Storage:** Cloudinary (image uploads)
**Deployment:** Vercel (client)

## Features

- User registration with **email OTP verification**
- JWT-based authentication & protected routes
- Browse, search & filter boarding listings
- Post & manage your own listings with image uploads
- Save / unsave listings to your profile
- Leave reviews on listings
- Admin panel for managing content
- Responsive design for mobile & desktop

## Project Structure

```
unibordima-lk/
├── client/          # React frontend (Tailwind CSS)
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       └── utils/
├── server/          # Express REST API
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── config/
└── package.json
```

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Gmail account with App Password (for OTP emails)
- Cloudinary account (for image uploads)

### Installation

```bash
# Clone the repo
git clone https://github.com/pradeepasripal/unibordima-lk.git
cd unibordima-lk

# Install all dependencies
npm run install-all
```

### Environment Variables

**`server/.env`**
```env
PORT=5037
NODE_ENV=development
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:3006
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

**`client/.env`**
```env
PORT=3006
REACT_APP_API_URL=http://localhost:5037/api
```

### Run Locally

```bash
# Run both client & server together
npm run dev

# Or separately
npm run server   # http://localhost:5037
npm run client   # http://localhost:3006
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register (sends OTP) |
| POST | `/api/auth/verify-otp` | Verify email OTP |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |
| GET | `/api/listings` | Get all listings |
| POST | `/api/listings` | Create listing |
| GET | `/api/listings/:id` | Get single listing |
| POST | `/api/reviews` | Add review |

## Gmail App Password Setup

1. Go to your Google Account → Security
2. Enable 2-Step Verification
3. Search "App Passwords" → Generate one for "Mail"
4. Use that 16-character password as `EMAIL_PASS`

## License

MIT © 2025 UniBordima.lk
