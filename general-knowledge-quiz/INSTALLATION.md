# General Knowledge Quiz - Node.js Version

## Installation Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Database Setup
1. Start your MySQL server
2. Create a database named `general_knowledge_quiz` (or use the setup script)
3. Run the database setup script:
```bash
npm run setup-db
```

### Step 3: Environment Configuration
1. Copy the environment template:
```bash
cp env.example .env
```

2. Edit the `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=general_knowledge_quiz
SESSION_SECRET=your_secret_key_here_change_this_in_production
PORT=3000
NODE_ENV=development
```

### Step 4: Start the Application

For development (with auto-restart):
```bash
npm run dev
```

For production:
```bash
npm start
```

### Step 5: Access the Application
- **Main Application**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **Default Admin Credentials**: 
  - Username: `admin`
  - Password: `admin123`

## Features

This Node.js version provides complete feature parity with the original PHP version:

- ✅ User registration and authentication
- ✅ Interactive quiz with 10 general knowledge questions
- ✅ Real-time progress tracking with visual progress bar
- ✅ Detailed results with score breakdown
- ✅ Admin dashboard with comprehensive analytics
- ✅ Responsive design for desktop, tablet, and mobile
- ✅ Secure password hashing with bcryptjs
- ✅ Session-based authentication
- ✅ Input validation on both client and server side
- ✅ One-time quiz attempt per user
- ✅ Modern UI with gradient backgrounds and smooth animations

## Project Structure

```
general-knowledge-quiz-nodejs/
├── config/
│   └── database.js          # Database configuration and helper functions
├── public/
│   ├── css/
│   │   └── style.css        # Complete responsive CSS
│   └── js/
│       └── quiz.js          # Quiz interaction JavaScript
├── views/
│   ├── index.ejs           # Home page template
│   ├── login.ejs           # Login page template
│   ├── register.ejs        # Registration page template
│   ├── quiz.ejs            # Quiz page template
│   ├── result.ejs          # Results page template
│   ├── admin.ejs           # Admin dashboard template
│   ├── already-submitted.ejs # Already submitted page
│   └── error.ejs           # Error page template
├── package.json            # Project dependencies and scripts
├── server.js              # Main Express.js server
├── setup-database.js      # Database setup script
├── env.example            # Environment variables template
├── README.md              # Full documentation
└── QUICKSTART.md          # Quick start guide
```

## Technology Stack

- **Backend**: Node.js with Express.js framework
- **Database**: MySQL with mysql2 driver for connection pooling
- **Template Engine**: EJS for server-side rendering
- **Authentication**: bcryptjs for secure password hashing
- **Session Management**: express-session for user sessions
- **Validation**: express-validator for input validation
- **Styling**: Custom CSS with responsive design and modern animations

## Security Features

- **Password Security**: Uses bcryptjs for secure password hashing
- **SQL Injection Prevention**: All database queries use parameterized statements
- **Session Security**: Secure session configuration with proper cookie settings
- **Input Validation**: Both client-side and server-side validation
- **Authentication Middleware**: Protects routes requiring user authentication

## Database Schema

The application uses the same database schema as the PHP version:

### Users Table
- `id` (Primary Key, Auto Increment)
- `username` (Unique, Not Null)
- `email` (VARCHAR)
- `password` (Hashed, Not Null)
- `created_at` (Timestamp)

### Results Table
- `id` (Primary Key, Auto Increment)
- `user_id` (Foreign Key to users.id)
- `score` (Integer)
- `total_questions` (Integer, Default 10)
- `created_at` (Timestamp)

## API Endpoints

- `GET /` - Home page
- `GET /login` - Login page
- `POST /login` - Process login
- `GET /register` - Registration page
- `POST /register` - Process registration
- `GET /quiz` - Quiz page (requires authentication)
- `POST /quiz` - Submit quiz answers
- `GET /admin` - Admin dashboard
- `GET /logout` - Logout user

## Development vs Production

### Development Mode
- Uses nodemon for automatic server restart on file changes
- Detailed error logging and stack traces
- Non-secure session cookies for local development

### Production Mode
- Standard Node.js process without auto-restart
- Error handling middleware for graceful error responses
- Secure session configuration (requires HTTPS)

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL server is running
   - Verify database credentials in `.env` file
   - Check if database `general_knowledge_quiz` exists
   - Run `npm run setup-db` to create tables and admin user

2. **Port Already in Use**
   - Change the PORT value in `.env` file
   - Or kill the process using the port: `lsof -ti:3000 | xargs kill`

3. **Session Issues**
   - Clear browser cookies and cache
   - Restart the Node.js server
   - Check SESSION_SECRET in `.env` file

4. **Module Not Found Errors**
   - Run `npm install` to install all dependencies
   - Check Node.js version (requires v14 or higher)

## Migration from PHP Version

This Node.js version maintains 100% feature parity with the original PHP version:

- **Same User Interface**: Identical design and user experience
- **Same Quiz Content**: All 10 questions and answers are identical
- **Same Database Schema**: Uses the same table structure
- **Same Functionality**: All features work exactly the same way
- **Enhanced Security**: Modern Node.js security practices
- **Better Performance**: Connection pooling and optimized queries
- **Modern Architecture**: Clean separation of concerns with MVC pattern

## Contributing

This is a complete, production-ready Node.js application that can be deployed immediately. The code follows modern Node.js best practices and includes comprehensive error handling and security measures.

## License

This project is open source and available under the MIT License.
