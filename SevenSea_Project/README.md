# SevenSea - Modern Travel Booking Platform

## Overview
SevenSea is a comprehensive travel booking platform designed for seamless national and international travel planning. Built with modern web technologies, it offers an intuitive user experience with real-time booking capabilities across flights, hotels, and tours.

## Features

### Core Features
- **Unified Booking System**
  - Flight reservations with detailed search and filtering (using mock data)
  - Hotel bookings with room type selection
  - Tour packages with detailed itineraries
  - Intuitive date picker with modern styling across all booking types

### User Experience
- **Multi-language Support** - Seamless content translation
- **Multi-currency Support** - Real-time currency conversion with accurate exchange rates
- **Responsive Design** - Works across devices of all sizes
- **Autocomplete Search** - Smart location search for hotels and destinations
- **Interactive UI Elements** - Clean, modern interface with intuitive navigation

### Payment Integration
- **Stripe Payment Processing**:
  - Credit/Debit cards
  - Secure checkout experience
  - (Future implementation planned: Razorpay, PayPal)

### Security & Authentication
- **JWT Authentication** - Secure user sessions
- **Google OAuth** - Social login capabilities
- **Role-based Access** - Admin and user permissions

### Management
- **User Profiles** - Saved preferences and booking history
- **Streamlined Navigation** - Intuitive navbar with user account dropdown

## Technology Stack

### Frontend
- React.js with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- Context API for state management
- React-Datepicker for date selection
- React-hot-toast for notifications

### Backend
- Node.js with Express
- PostgreSQL database
- JWT for authentication
- Zod for validation
- Axios for API requests
- Custom error handling with catchAsync utility

### External APIs
- OpenExchangeRates for currency conversion
- Stripe API for payment processing

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- PostgreSQL
- Git

### Database Setup
```bash
# Install PostgreSQL if not already installed
# Download from: https://www.postgresql.org/download/windows/

# After installation, open Command Prompt as administrator and run:
psql -U postgres

# When prompted, enter your PostgreSQL password

# Create a database
CREATE DATABASE sevensea;

# Exit PostgreSQL
\q
```

### Backend Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/sevensea.git
cd sevensea

# Navigate to backend directory
cd backend

# Install dependencies
npm install --legacy-peer-deps


# Create environment file
# Copy the contents below into a new file named .env in the backend directory
# Then replace all placeholder values with your actual credentials

# Start the development server
npm run dev
```

### Frontend Setup
```bash
# Navigate to frontend directory from the root folder
cd frontend

# Install dependencies
npm install --legacy-peer-deps


# Create environment file
# Copy the contents below into a new file named .env in the frontend directory
# Then replace all placeholder values with your actual credentials

# Start the development server
npm run dev
```

## Required API Keys

### External APIs You Need:
1. **Stripe Account & API Keys**
   - Sign up at: https://stripe.com/
   - Create a test account and get your publishable and secret keys
   - Add keys to both frontend and backend .env files

2. **Google OAuth Credentials** (for social login)
   - Create a project in Google Cloud Console
   - Generate OAuth 2.0 credentials
   - Add to both frontend and backend .env files

## Environment Configuration

### Backend Environment Variables (.env)
```
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sevensea
DB_USER=postgres
DB_PASSWORD=root

# JWT Configuration
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=5d

# OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Server Configuration
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Payment Configuration
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
```

### Frontend Environment Variables (.env)
```
VITE_EXCHANGE_RATE_API_KEY=your_api_key_here
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_GOOGLE_CLIENT_SECRET=your_google_client_secret
VITE_API_URL=http://localhost:3000/api
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

## Usage

### User Features
1. **Search and Book**: Users can search for flights (mock data), hotels, and tours based on their preferences and complete bookings.
2. **Currency Conversion**: Switch between currencies for pricing display.
3. **Language Translation**: Switch between languages for content display.
4. **Account Management**: Create an account, log in, and manage profile.

### Development

For Windows users working on this project:

1. **Starting the Backend**
```bash
cd backend
npm run dev
```

2. **Starting the Frontend**
```bash
cd frontend
npm run dev
```

3. **Accessing the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api



## License
MIT License

---

For support, contact: support@sevensea.com
