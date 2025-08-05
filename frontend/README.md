# BeSmart Flight Booking - Frontend

A modern, AI-powered flight booking platform built with React 18, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Features
- **Flight Search & Booking** - Real-time flight search with Amadeus API
- **Hotel Booking** - Integrated hotel search and booking
- **User Authentication** - Secure login/register with JWT
- **Admin Dashboard** - User and destination management
- **Responsive Design** - Mobile-first approach with Tailwind CSS

### Advanced Features
- **TypeScript** - Full type safety across the application
- **Modern UI/UX** - Material-UI components with Tailwind styling
- **State Management** - Redux Toolkit for global state
- **Real-time Updates** - Socket.io integration
- **Form Validation** - Joi schema validation
- **Error Handling** - Comprehensive error boundaries
- **Performance** - React Query for data fetching and caching

## 🛠 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS + Material-UI
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query (TanStack Query)
- **Routing**: React Router v6
- **Forms**: React Hook Form
- **Validation**: Joi
- **HTTP Client**: Axios
- **Authentication**: JWT
- **Build Tool**: Create React App
- **Package Manager**: npm/pnpm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BeSmart-Git/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure your environment variables:
   ```env
   REACT_APP_SERVER_BASE_URL=http://localhost:8080
   REACT_APP_AMADEUS_CLIENT_ID=your_amadeus_client_id
   REACT_APP_AMADEUS_CLIENT_SECRET=your_amadeus_client_secret
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   pnpm start
   ```

## 🏗 Project Structure

```
src/
├── components/           # React components
│   ├── Admin Dashboard/  # Admin-specific components
│   ├── pages/           # Page components
│   ├── ui/              # Reusable UI components
│   └── layout/          # Layout components
├── hooks/               # Custom React hooks
├── store/               # Redux store and slices
├── services/            # API services and utilities
├── utils/               # Utility functions
├── types/               # TypeScript type definitions
├── constants/           # Application constants
├── Logic/               # Business logic
├── Validation/          # Form validation schemas
└── Amadeus API/         # Amadeus API integration
```

## 🎯 Key Components

### Authentication
- **Login/Register** - User authentication forms
- **Auth Guards** - Route protection
- **Token Management** - JWT token handling

### Flight Booking
- **Flight Search** - Search interface with filters
- **Flight Results** - Display flight options
- **Booking Flow** - Complete booking process

### Admin Features
- **User Management** - CRUD operations for users
- **Destination Management** - Manage destinations
- **Data Tables** - Paginated data display

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run type-check` - TypeScript type checking
- `npm run format` - Format code with Prettier

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Docker Deployment
```bash
docker build -t besmart-frontend .
docker run -p 3000:80 besmart-frontend
```

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Tailwind CSS breakpoints
- Flexible grid layouts
- Touch-friendly interfaces

## 🔒 Security Features

- JWT token authentication
- Route protection with guards
- Input validation and sanitization
- Secure API communication
- Error boundary protection

## 🎨 UI/UX Features

- **Modern Design** - Clean, professional interface
- **Dark/Light Mode** - Theme switching capability
- **Loading States** - Smooth loading indicators
- **Error Handling** - User-friendly error messages
- **Animations** - Framer Motion animations
- **Accessibility** - WCAG compliant components

## 📊 Performance

- **Code Splitting** - Lazy loading of components
- **Caching** - React Query for data caching
- **Bundle Optimization** - Tree shaking and minification
- **Image Optimization** - Optimized image loading
- **Lighthouse Score** - 90+ performance score

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**BeSmart Flight Booking** - Making travel smarter with AI-powered recommendations and real-time pricing.

