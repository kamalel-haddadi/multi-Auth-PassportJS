# Multi-Auth Frontend

A modern React frontend for the multi-authentication system with PassportJS backend.

## Features

- 🔐 **Multiple Authentication Methods**:
  - Email/Password registration and login
  - Google OAuth
  - GitHub OAuth

- 🎨 **Modern UI/UX**:
  - Responsive design
  - Beautiful gradients and animations
  - Clean, professional interface
  - Mobile-friendly

- 🛡️ **Security**:
  - JWT tokens in httpOnly cookies
  - Protected routes
  - Automatic token refresh
  - Secure OAuth flows

- ⚡ **User Experience**:
  - Loading states
  - Error handling
  - Success notifications
  - Intuitive navigation

## Pages

1. **Login Page** (`/login`)
   - Email/password form
   - OAuth buttons for Google and GitHub
   - Success message display after registration

2. **Signup Page** (`/signup`)
   - Registration form with validation
   - Password confirmation
   - Optional username field

3. **Dashboard** (`/dashboard`)
   - User profile information
   - Account status indicators
   - Authentication method display
   - Quick actions panel

4. **Auth Callback** (`/auth/callback`)
   - Handles OAuth redirects
   - Automatic login completion

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   └── ProtectedRoute.jsx    # Route protection wrapper
├── contexts/
│   └── AuthContext.jsx       # Authentication state management
├── pages/
│   ├── Login.jsx             # Login page
│   ├── Signup.jsx            # Registration page
│   ├── Dashboard.jsx         # User dashboard
│   └── AuthCallback.jsx      # OAuth callback handler
├── services/
│   └── api.js                # API service layer
├── App.jsx                   # Main app component
├── App.css                   # Styles
└── main.jsx                  # App entry point
```

## Configuration

Make sure your backend is running on `http://localhost:3000` and has the following environment variables configured:

- `FRONTEND_ORIGIN=http://localhost:5173` (for OAuth redirects)
- Google OAuth credentials
- GitHub OAuth credentials
- JWT secrets

## API Endpoints Used

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user
- `POST /auth/logout` - User logout
- `GET /auth/google` - Google OAuth
- `GET /auth/github` - GitHub OAuth
- `GET /profile/api` - Get user profile

## Technologies

- **React 19** - UI framework
- **React Router Dom** - Navigation
- **Axios** - HTTP client
- **Modern CSS** - Styling with custom properties
- **Vite** - Build tool and dev server