# General Knowledge Quiz - Node.js Version

A modern, responsive web-based quiz application built with Node.js, Express, MySQL, and EJS. Test your general knowledge across various topics including science, history, geography, literature, and more!

## 🚀 Features

- **User Authentication**: Secure registration and login system
- **Interactive Quiz**: 10 challenging general knowledge questions
- **Real-time Progress**: Visual progress bar and smooth scrolling
- **Instant Results**: Detailed score breakdown with correct/incorrect answers
- **Admin Dashboard**: Comprehensive analytics and leaderboard
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient backgrounds and smooth animations
- **Security**: Password hashing, SQL injection prevention, session management

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

1. Start your MySQL server
2. Create a database named `general_knowledge_quiz`
3. Run the database setup script:
   ```bash
   npm run setup-db
   ```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=general_knowledge_quiz
SESSION_SECRET=your_secret_key_here
PORT=3000
```

### 4. Start the Application

For development:
```bash
npm run dev
```

For production:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 🎯 Usage

### For Users

1. **Access the Application**: Navigate to `http://localhost:3000/`
2. **Register**: Create a new account with username, email, and password
3. **Login**: Sign in with your credentials
4. **Take Quiz**: Answer 10 general knowledge questions
5. **View Results**: Get instant feedback with detailed score breakdown

### For Administrators

1. **Admin Dashboard**: Access `http://localhost:3000/admin`
2. **View Statistics**: See total attempts, average scores, and user count
3. **Leaderboard**: Monitor top performers and all quiz attempts
4. **Analytics**: Track user engagement and performance trends

## 📊 Database Schema

### Users Table
- `id` (Primary Key)
- `username` (Unique)
- `email`
- `password` (Hashed)
- `created_at` (Timestamp)

### Results Table
- `id` (Primary Key)
- `user_id` (Foreign Key)
- `score` (Integer)
- `total_questions` (Integer)
- `created_at` (Timestamp)

## 🎨 Design Features

- **Modern UI**: Clean, professional design with gradient backgrounds
- **Responsive Layout**: Adapts to all screen sizes
- **Interactive Elements**: Hover effects, smooth transitions, and animations
- **Progress Tracking**: Visual progress bar during quiz
- **Color-coded Results**: Different colors for different performance levels
- **Mobile-friendly**: Touch-optimized interface for mobile devices

## 🔒 Security Features

- **Password Hashing**: Uses bcryptjs for secure password hashing
- **SQL Injection Prevention**: Parameterized queries for all database operations
- **Session Management**: Secure session handling with express-session
- **Input Validation**: Both client-side and server-side validation
- **One-time Quiz**: Users can only attempt the quiz once per session

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## 🚀 Future Enhancements

Potential improvements for future versions:
- Multiple quiz categories
- Timer functionality
- Social sharing of results
- Email notifications
- Advanced analytics
- Quiz creation tools for admins
- Multi-language support

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check database credentials in `.env` file
   - Verify database `general_knowledge_quiz` exists

2. **Port Already in Use**
   - Change the PORT in `.env` file
   - Or kill the process using the port

3. **Session Issues**
   - Clear browser cookies and cache
   - Restart the Node.js server

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Created as a full-stack web development project demonstrating modern Node.js practices, responsive design, and database integration.

---

**Enjoy testing your general knowledge! 🧠✨**