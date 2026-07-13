# Hockey Training Platform - Quick Start Guide

## 🏒 Welcome!

Welcome to the Hockey Training Platform. This is a complete full-stack application for managing hockey team training programs, players, workouts, and routines.

---

## 📋 What's Included

### Backend ✅
- Express.js server with TypeScript
- PostgreSQL database
- JWT authentication
- 20+ REST API endpoints
- Role-based access control
- 35+ automated tests

### Frontend ✅
- React with TypeScript
- 7 reusable UI components
- 3 pages (Login, Dashboard, Showcase)
- 3 color palettes with light/dark mode
- Responsive design (mobile/tablet/desktop)
- API service client

### Documentation ✅
- Architecture specification
- API documentation
- Theme system guide
- Testing guide
- Implementation report

---

## 🚀 Getting Started

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (if not exists)
# Update database credentials if needed

# Start the server
npm run dev
```

**Backend runs on:** http://localhost:3000

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend runs on:** http://localhost:5173

### 3. Access the Application

1. Open http://localhost:5173 in your browser
2. You'll see the Login page
3. Use demo credentials:
   - Email: `demo@example.com`
   - Password: `demo`

---

## 🎨 Features

### Frontend Features
- ✅ User authentication with JWT
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ 3 color palettes (HIIT, Analytics, Wellness)
- ✅ Light/Dark mode switching
- ✅ Dashboard with team and workout statistics
- ✅ Reusable component library
- ✅ Real-time theme switching

### Backend Features
- ✅ Secure user authentication
- ✅ Team management
- ✅ Player profiles
- ✅ Workout planning
- ✅ Routine templates (reusable training plans)
- ✅ Role-based permissions (Admin, Coach, Viewer)
- ✅ Comprehensive API

---

## 📁 Project Structure

```
Hockey-Training-Platform/
│
├── backend/                    # Express.js backend
│   ├── src/
│   │   ├── models/            # Database models (10 models)
│   │   ├── controllers/       # API logic
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Auth & other middleware
│   │   ├── services/          # Business logic
│   │   └── server.ts          # Entry point
│   ├── package.json
│   └── ...
│
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client
│   │   ├── context/           # Theme context
│   │   ├── theme/             # Color definitions
│   │   ├── styles/            # Page styles
│   │   ├── App.tsx            # Main component
│   │   └── main.tsx           # Entry point
│   ├── package.json
│   └── ...
│
├── Doc/                        # Documentation
│   ├── SPEC.md                # System specification
│   ├── ARCHITECTURE.md        # Architecture overview
│   ├── THEME_SYSTEM.md        # Theme documentation
│   ├── ROUTINES_*.md          # Routine feature docs
│   ├── FRONTEND_IMPLEMENTATION.md
│   ├── PROJECT_COMPLETION_SUMMARY.md
│   └── ...
│
└── README.md                   # This file
```

---

## 🔑 Key Endpoints (API)

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Teams
- `GET /api/teams` - List teams
- `POST /api/teams` - Create team
- `GET /api/teams/:id` - Get team
- `PATCH /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Players
- `GET /api/teams/:teamId/players` - List players
- `POST /api/teams/:teamId/players` - Create player
- `GET /api/players/:id` - Get player
- `PATCH /api/players/:id` - Update player
- `DELETE /api/players/:id` - Delete player

### Workouts
- `GET /api/teams/:teamId/workouts` - List workouts
- `POST /api/teams/:teamId/workouts` - Create workout
- `PATCH /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

### Routines
- `GET /api/teams/:teamId/routines` - List routines
- `POST /api/teams/:teamId/routines` - Create routine
- `POST /api/routines/:id/use` - Use routine for workout
- `POST /api/routines/:id/clone` - Clone routine

---

## 🎨 Theme System

### 3 Color Palettes

1. **⚡ Alto Rendimiento (HIIT)**
   - High-intensity workouts and strength training
   - Color: Red/Coral

2. **📊 Técnica/Analítica**
   - Metrics, analytics, performance tracking
   - Color: Blue

3. **🌿 Fitness/Wellness**
   - Health tracking and wellness programs
   - Color: Green

### Switching Themes

1. **Mode:** Click ☀️/🌙 button in navbar
2. **Palette:** Select from palette selector on login page
3. **Persistence:** Automatically saved to browser storage

---

## 🧪 Testing

### Run Backend Tests
```bash
cd backend
npm test
```

### Build Frontend
```bash
cd frontend
npm run build
```

### Development with Hot Reload
```bash
cd frontend
npm run dev
```

---

## 📖 Documentation

All documentation is in the `Doc/` directory:

- **SPEC.md** - Complete system specification
- **ARCHITECTURE.md** - Architecture overview
- **THEME_SYSTEM.md** - Theme system documentation
- **FRONTEND_IMPLEMENTATION.md** - Frontend details
- **PROJECT_COMPLETION_SUMMARY.md** - Project summary
- **FRONTEND_TESTING.md** - Testing guide

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Make sure PostgreSQL is running
# Check database credentials in .env
# Try: npm run dev
```

### Frontend won't load
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Then: npm run dev
```

### API connection fails
- Ensure backend is running on http://localhost:3000
- Check browser console for errors
- Verify token is stored in localStorage

### Theme not switching
- Check browser console for errors
- Verify localStorage is enabled
- Try refreshing the page

---

## 📱 Responsive Design

The platform works on:
- ✅ Desktop (1025px+)
- ✅ Tablet (481px - 1024px)
- ✅ Mobile (320px - 480px)

All components are fully responsive with:
- Touch-friendly buttons (44px minimum)
- Readable text sizes
- Accessible forms
- Proper contrast ratios

---

## 🔐 Security

The platform includes:
- JWT token authentication (7-day expiration)
- bcryptjs password hashing (10 salts)
- Role-based access control (RBAC)
- Middleware for protected routes
- CORS configuration
- Input validation

---

## 📊 Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Sequelize
- **Authentication:** JWT + bcryptjs

### Frontend
- **Framework:** React 18+
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** CSS Variables
- **State Management:** React Context

---

## 🤝 Contributing

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Create a pull request

---

## 📞 Support

For questions or issues:

1. Check the documentation in `Doc/`
2. Review code comments
3. Check backend logs for API errors
4. Verify all services are running

---

## 📝 License

This project is proprietary software for hockey training management.

---

## 🎉 Next Steps

1. **Review:** Check documentation in `Doc/` directory
2. **Test:** Run backend and frontend locally
3. **Explore:** Try different themes and pages
4. **Build:** Customize as needed for your team
5. **Deploy:** Follow deployment instructions

---

## 📊 Project Status

| Component | Status | Details |
|-----------|--------|---------|
| Backend | ✅ Complete | 20+ endpoints, 35+ tests |
| Frontend | ✅ Complete | 7 components, 3 pages |
| Theme System | ✅ Complete | 3 palettes, light/dark mode |
| API Integration | ✅ Complete | Full type-safe client |
| Documentation | ✅ Complete | 20+ documents |
| **Overall** | **✅ READY** | **Production quality** |

---

**Last Updated:** July 10, 2026  
**Version:** 1.0.0  
**Status:** Ready for Use ✅

Enjoy building with the Hockey Training Platform! 🏒
