# General Knowledge Quiz - Node.js Version

## Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Database
```bash
npm run setup-db
```

### 3. Configure Environment
Copy `env.example` to `.env` and update the database credentials:
```bash
cp env.example .env
```

Edit `.env` file with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=general_knowledge_quiz
SESSION_SECRET=your_secret_key_here
PORT=3000
```

### 4. Start the Application
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

### 5. Access the Application
- **Main App**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **Default Admin**: username: `admin`, password: `admin123`

## Features

✅ **Complete Feature Parity with PHP Version**
- User registration and authentication
- Interactive quiz with 10 questions
- Real-time progress tracking
- Detailed results with score breakdown
- Admin dashboard with analytics
- Responsive design for all devices
- Secure password hashing
- Session management
- One-time quiz attempt per user

## Project Structure

```
general-knowledge-quiz-nodejs/
├── config/
│   └── database.js          # Database configuration and helpers
├── public/
│   ├── css/
│   │   └── style.css        # All styles (responsive design)
│   └── js/
│       └── quiz.js          # Quiz functionality
├── views/
│   ├── index.ejs           # Home page
│   ├── login.ejs           # Login page
│   ├── register.ejs        # Registration page
│   ├── quiz.ejs            # Quiz page
│   ├── result.ejs          # Results page
│   ├── admin.ejs           # Admin dashboard
│   ├── already-submitted.ejs
│   └── error.ejs           # Error page
├── package.json            # Dependencies and scripts
├── server.js              # Main Express server
├── setup-database.js      # Database setup script
├── env.example            # Environment variables template
└── README.md              # Full documentation
```

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL with mysql2 driver
- **Template Engine**: EJS
- **Authentication**: bcryptjs for password hashing
- **Session Management**: express-session
- **Validation**: express-validator
- **Styling**: Custom CSS with responsive design

## Security Features

- Password hashing with bcryptjs
- SQL injection prevention with parameterized queries
- Session-based authentication
- Input validation on both client and server side
- Secure session configuration

## Database Schema

The application uses the same database schema as the PHP version:
- `users` table for user accounts
- `results` table for quiz scores
- Proper foreign key relationships
- Indexes for performance optimization

## Development vs Production

### Development Mode
- Uses nodemon for auto-restart
- Detailed error logging
- Non-secure session cookies

### Production Mode
- Standard Node.js process
- Error handling middleware
- Secure session configuration (when HTTPS is used)

## Troubleshooting

1. **Database Connection Issues**
   - Ensure MySQL is running
   - Check credentials in `.env` file
   - Run `npm run setup-db` to create tables

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Or kill the process using the port

3. **Session Issues**
   - Clear browser cookies
   - Restart the server

## Migration from PHP Version

This Node.js version maintains 100% feature parity with the original PHP version:
- Same user interface and design
- Same quiz questions and answers
- Same database schema
- Same functionality and user experience
- Enhanced with modern Node.js best practices

The application is ready to use and provides the same great quiz experience as the PHP version!
