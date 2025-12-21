# UniBordima.lk - University Boarding Rental System

A modern, full-stack MERN application for university students to find and manage boarding accommodations with integrated Google Maps, WhatsApp contact, and review systems.

## 🚀 Features

### Student Portal
- ✅ Search & filter boarding places by price, location, and amenities
- ✅ Detailed listing pages with photo galleries
- ✅ Google Maps integration with location markers
- ✅ WhatsApp instant contact
- ✅ Review & rating system
- ✅ Responsive design with modern animations

### Admin Management
- ✅ Secure authentication system
- ✅ Add/Edit/Delete listings
- ✅ Image upload with Cloudinary
- ✅ Dashboard with analytics
- ✅ Review moderation

### Technical Features
- ✅ JWT Authentication
- ✅ MongoDB database
- ✅ RESTful API
- ✅ Image optimization
- ✅ Geospatial queries
- ✅ Modern UI with Framer Motion animations
- ✅ Tailwind CSS styling

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Cloudinary account (for image uploads)
- Google Maps API key
- VS Code or any code editor

## 🛠️ Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd unibordima-lk
```

### 2. Install dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 3. Environment Setup

#### Server (.env)
Create a `.env` file in the `server` directory:

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/unibordima
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/unibordima

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Frontend URL
CLIENT_URL=http://localhost:3000

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

#### Client (.env)
Create a `.env` file in the `client` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 4. Get Required API Keys

#### MongoDB Atlas (Free)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get your connection string

#### Cloudinary (Free)
1. Go to https://cloudinary.com
2. Sign up for a free account
3. Get your cloud_name, api_key, and api_secret from dashboard

#### Google Maps API (Free tier available)
1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable Maps JavaScript API
4. Create credentials (API key)

### 5. Run the Application

#### Development Mode (runs both servers)
```bash
# From root directory
npm run dev
```

#### Run servers separately
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

The application will open at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 📁 Project Structure

```
unibordima-lk/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions
│   │   └── styles/        # CSS files
│   └── package.json
│
├── server/                # Node.js Backend
│   ├── config/           # Configuration files
│   ├── models/           # MongoDB models
│   ├── routes/           # Express routes
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── utils/            # Utility functions
│   └── server.js         # Entry point
│
└── README.md
```

## 🎯 Sprint Development Plan

### Sprint 1 (Weeks 1-2): Core Data Management
- Admin authentication
- Listing CRUD operations
- Image upload system
- Basic student view

**Deliverable**: Admin can manage listings; students can view details

### Sprint 2 (Weeks 3-4): Discovery & Location
- Search & filter functionality
- Google Maps integration
- WhatsApp contact integration
- Admin dashboard

**Deliverable**: Fully functional search platform with maps

### Sprint 3 (Weeks 5-6): Community & Polish
- Review & rating system
- Review moderation (admin)
- "List With Us" & "About" pages
- Final testing & deployment

**Deliverable**: Complete production-ready application

## 🎨 Design Features

### Modern UI/UX
- Glassmorphism effects
- Smooth page transitions
- Skeleton loading states
- Hover animations
- Gradient backgrounds
- Responsive design

### Animations (Framer Motion)
- Page transitions
- Card hover effects
- Stagger animations
- Scroll animations
- Loading animations

## 🔐 Security Features

- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- Helmet.js security headers
- Input validation
- XSS protection
- CORS configuration

## 📱 API Endpoints

### Authentication
```
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # Login user
GET    /api/auth/me            # Get current user
PUT    /api/auth/profile       # Update profile
PUT    /api/auth/change-password # Change password
```

### Listings
```
GET    /api/listings           # Get all listings (with filters)
GET    /api/listings/:id       # Get single listing
POST   /api/listings           # Create listing (Admin)
PUT    /api/listings/:id       # Update listing (Admin)
DELETE /api/listings/:id       # Delete listing (Admin)
GET    /api/listings/nearby    # Get nearby listings
GET    /api/listings/stats     # Get statistics (Admin)
```

### Reviews
```
GET    /api/reviews/listing/:id  # Get reviews for listing
POST   /api/reviews              # Create review
PUT    /api/reviews/:id          # Update review
DELETE /api/reviews/:id          # Delete review (Admin/Owner)
```

## 🧪 Testing

```bash
# Run backend tests
cd server
npm test

# Run frontend tests
cd client
npm test
```

## 🚀 Deployment

### Backend (Render/Railway/Heroku)
1. Create account on deployment platform
2. Connect GitHub repository
3. Add environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables
5. Deploy

### Database (MongoDB Atlas)
- Already configured in development
- Use the same connection string in production

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Team

- SLIIT IT Project - Year 2, Semester 2, 2025

## 🐛 Known Issues

- None currently

## 📞 Support

For support, email your.email@example.com or create an issue in the repository.

## 🎓 Academic Context

This project is developed as part of IT2080 - IT PROJECT course at SLIIT for the academic year 2025.

---

Built with ❤️ by UniBordima Team
