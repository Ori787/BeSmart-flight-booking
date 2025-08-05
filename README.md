# BeSmart Flight Booking Platform 🚀

> **AI-Powered Flight Booking Platform with Real-time Pricing and Smart Recommendations**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Material-UI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)](https://mui.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

## 🌟 Features

### ✨ Core Features
- **Real-time Flight Search** with live pricing updates
- **AI-Powered Recommendations** based on user preferences and travel history
- **Smart Price Alerts** with instant notifications
- **Advanced Search Filters** including flexible dates, multi-city, and cabin preferences
- **Seat Selection** with interactive seat maps
- **Carbon Footprint Tracking** for eco-conscious travelers
- **Multi-language Support** with internationalization
- **Responsive Design** optimized for all devices

### 🚀 Advanced Features
- **Real-time WebSocket Updates** for flight status and pricing
- **Progressive Web App (PWA)** capabilities
- **Offline Support** with service workers
- **Push Notifications** for price drops and flight updates
- **Social Features** for sharing trips and recommendations
- **Loyalty Program Integration** with points and rewards
- **Advanced Analytics** and user behavior tracking
- **A/B Testing Framework** for feature optimization

### 🔒 Enterprise Features
- **Role-based Access Control** (User, Admin, Business)
- **Advanced Security** with JWT, rate limiting, and CSRF protection
- **Comprehensive Logging** and monitoring
- **Health Checks** and performance metrics
- **API Versioning** and documentation
- **Database Migrations** and seeding
- **Docker Support** for containerization
- **CI/CD Pipeline** ready

## 🏗️ Architecture

### Frontend Architecture
```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components
│   │   ├── layout/         # Layout components
│   │   ├── forms/          # Form components
│   │   └── charts/         # Data visualization
│   ├── hooks/              # Custom React hooks
│   │   ├── api/            # API-related hooks
│   │   └── utils/          # Utility hooks
│   ├── services/           # Business logic and API calls
│   │   ├── api/            # API services
│   │   └── storage/        # Local storage services
│   ├── store/              # State management
│   │   ├── slices/         # Redux slices
│   │   └── selectors/      # Redux selectors
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   │   ├── validation/     # Form validation
│   │   ├── formatters/     # Data formatters
│   │   └── helpers/        # Helper functions
│   └── constants/          # Application constants
```

### Backend Architecture
```
backend/
├── src/
│   ├── controllers/        # Request handlers
│   ├── services/           # Business logic
│   ├── models/             # Data models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript types
│   ├── database/           # Database configuration
│   │   ├── migrations/     # Database migrations
│   │   └── seeds/          # Database seeding
│   └── tests/              # Test files
│       ├── unit/           # Unit tests
│       ├── integration/    # Integration tests
│       └── e2e/            # End-to-end tests
```

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **Redux Toolkit** for state management
- **React Query** for server state management
- **React Router** for navigation
- **React Hook Form** for form handling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Socket.io Client** for real-time updates

### Backend
- **Node.js** with TypeScript
- **Express.js** framework
- **MongoDB** with Mongoose ODM
- **Redis** for caching and sessions
- **Socket.io** for real-time communication
- **JWT** for authentication
- **Joi/Zod** for validation
- **Winston** for logging
- **Jest** for testing

### DevOps & Tools
- **Docker** for containerization
- **ESLint** & **Prettier** for code formatting
- **Husky** for git hooks
- **Storybook** for component documentation
- **Webpack Bundle Analyzer** for optimization
- **Jest** for testing
- **Supertest** for API testing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- MongoDB 5+
- Redis 6+

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/besmart-flight-booking.git
cd besmart-flight-booking
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. **Environment Setup**
```bash
# Backend environment
cd backend
cp .env.example .env
# Edit .env with your configuration

# Frontend environment
cd ../frontend
cp .env.example .env
# Edit .env with your configuration
```

4. **Database Setup**
```bash
cd backend
npm run migrate
npm run seed
```

5. **Start Development Servers**
```bash
# Start backend (from backend directory)
npm run dev

# Start frontend (from frontend directory)
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- API Documentation: http://localhost:8080/api/docs

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - User logout

### Flight Search Endpoints
- `GET /api/v1/flights/search` - Search flights
- `GET /api/v1/flights/:id` - Get flight details
- `GET /api/v1/flights/prices` - Get price history
- `POST /api/v1/flights/compare` - Compare flights

### Booking Endpoints
- `POST /api/v1/bookings` - Create booking
- `GET /api/v1/bookings` - Get user bookings
- `PUT /api/v1/bookings/:id` - Update booking
- `DELETE /api/v1/bookings/:id` - Cancel booking

### User Management
- `GET /api/v1/users/profile` - Get user profile
- `PUT /api/v1/users/profile` - Update profile
- `POST /api/v1/users/preferences` - Update preferences

### Admin Endpoints
- `GET /api/v1/admin/users` - Get all users
- `GET /api/v1/admin/bookings` - Get all bookings
- `GET /api/v1/admin/analytics` - Get analytics data

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage
```

### Backend Testing
```bash
cd backend
npm test                   # Run all tests
npm run test:watch        # Run tests in watch mode
npm run test:e2e          # Run end-to-end tests
```

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Manual Deployment
```bash
# Build frontend
cd frontend
npm run build

# Build backend
cd backend
npm run build

# Start production server
npm start
```

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Bundle Size**: < 500KB (gzipped)
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s

## 🔒 Security

- **JWT Authentication** with refresh tokens
- **Rate Limiting** to prevent abuse
- **CORS Protection** with whitelist
- **Helmet.js** for security headers
- **Input Validation** with Joi/Zod
- **SQL Injection Protection** (MongoDB)
- **XSS Protection** with Content Security Policy
- **CSRF Protection** with tokens

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write comprehensive tests
- Use conventional commit messages
- Follow the established code style
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [https://docs.besmart.com](https://docs.besmart.com)
- **Issues**: [GitHub Issues](https://github.com/your-username/besmart-flight-booking/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/besmart-flight-booking/discussions)
- **Email**: support@besmart.com

## 🙏 Acknowledgments

- **Material-UI** for the beautiful component library
- **React Query** for excellent server state management
- **Socket.io** for real-time capabilities
- **MongoDB** for the flexible database solution
- **TypeScript** for type safety and developer experience

---

**Made with ❤️ by the BeSmart Team**

*Empowering travelers with intelligent flight booking solutions* 