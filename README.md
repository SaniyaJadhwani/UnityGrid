# Local Resolve Board

A full-stack web application for community issue reporting and resolution, built with React, Express.js, and MongoDB.

## Features

- **User Authentication**: Secure login/registration with JWT
- **Issue Reporting**: Report community issues with images and location data
- **Real-time Updates**: WebSocket integration for live issue updates
- **Admin Dashboard**: Administrative controls for managing issues
- **Responsive Design**: Mobile-friendly interface with Shadcn/UI components

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Redux Toolkit for state management
- React Query for API calls
- Shadcn/UI components
- Tailwind CSS for styling

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT authentication
- WebSocket support
- Rate limiting and security middleware

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB database
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/PremAhuja21/FSD.git
cd local-resolve-board
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:8080
PORT=5001
```

4. Start the development server:
```bash
npm run dev
```

This will start both the frontend (port 8080) and backend (port 5001) concurrently.

## Available Scripts

- `npm run dev` - Start development servers (frontend + backend)
- `npm run server` - Start backend server only
- `npm run build` - Build frontend for production
- `npm run build:dev` - Build frontend for development
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```
├── src/                    # Frontend source code
│   ├── components/         # Reusable UI components
│   ├── pages/             # Page components
│   ├── hooks/             # Custom React hooks
│   ├── store/             # Redux store and slices
│   └── utils/             # Utility functions
├── server.js              # Backend server
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Issues
- `GET /api/issues` - Get all issues
- `POST /api/issues` - Create new issue (authenticated)
- `DELETE /api/issues/:id` - Delete issue (admin only)

### Feedback
- `GET /api/feedback` - Get all feedback
- `POST /api/feedback` - Submit feedback
- `DELETE /api/feedback/:id` - Delete feedback (admin only)

### Admin
- `POST /api/announcements` - Send admin announcement

## Deployment

The application is configured for deployment to:
- **Frontend**: Vercel (static hosting)
- **Backend**: Render (Node.js hosting)

CI/CD pipeline is set up with GitHub Actions for automated deployment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
