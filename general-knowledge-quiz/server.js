require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const path = require('path');
const { db, testConnection } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'your_secret_key_here',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true in production with HTTPS
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Authentication middleware
const requireAuth = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/login');
    }
};

const requireGuest = (req, res, next) => {
    if (!req.session.userId) {
        next();
    } else {
        res.redirect('/quiz');
    }
};

// Quiz answers (same as PHP version)
const QUIZ_ANSWERS = {
    q1: "Jupiter",
    q2: "Leonardo da Vinci",
    q3: "Canberra",
    q4: "Oxygen",
    q5: "1945",
    q6: "Vatican City",
    q7: "William Shakespeare",
    q8: "300,000 km/s",
    q9: "Pacific",
    q10: "Yen"
};

// Routes

// Home page
app.get('/', (req, res) => {
    res.render('index');
});

// Login page
app.get('/login', requireGuest, (req, res) => {
    res.render('login', { error: null });
});

app.post('/login', requireGuest, [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.render('login', { error: errors.array()[0].msg });
    }

    const { username, password } = req.body;

    try {
        const user = await db.getUserByUsername(username);
        
        if (!user || !await bcrypt.compare(password, user.password)) {
            return res.render('login', { error: 'Invalid username or password!' });
        }

        req.session.userId = user.id;
        req.session.username = user.username;
        res.redirect('/quiz');
    } catch (error) {
        console.error('Login error:', error);
        res.render('login', { error: 'Something went wrong. Please try again.' });
    }
});

// Register page
app.get('/register', requireGuest, (req, res) => {
    res.render('register', { error: null, success: null });
});

app.post('/register', requireGuest, [
    body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters long'),
    body('email').isEmail().withMessage('Please enter a valid email address'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
    body('confirm_password').custom((value, { req }) => {
        if (value !== req.body.password) {
            throw new Error('Passwords do not match');
        }
        return true;
    })
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.render('register', { error: errors.array()[0].msg, success: null });
    }

    const { username, email, password } = req.body;

    try {
        // Check if user already exists
        const userExists = await db.userExists(username, email);
        if (userExists) {
            return res.render('register', { 
                error: 'Username or email already taken! Please choose another.', 
                success: null 
            });
        }

        // Hash password and create user
        const hashedPassword = await bcrypt.hash(password, 10);
        await db.createUser(username, email, hashedPassword);

        res.render('register', { 
            error: null, 
            success: 'Registration successful! You can now login.' 
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.render('register', { 
            error: 'Something went wrong. Please try again.', 
            success: null 
        });
    }
});

// Quiz page
app.get('/quiz', requireAuth, async (req, res) => {
    try {
        // Check if user already submitted
        const existingResult = await db.getUserResult(req.session.userId);
        if (existingResult) {
            req.session.destroy();
            return res.render('already-submitted', { username: req.session.username });
        }

        res.render('quiz', { username: req.session.username });
    } catch (error) {
        console.error('Quiz page error:', error);
        res.redirect('/login');
    }
});

app.post('/quiz', requireAuth, async (req, res) => {
    try {
        // Check if user already submitted
        const existingResult = await db.getUserResult(req.session.userId);
        if (existingResult) {
            req.session.destroy();
            return res.render('already-submitted', { username: req.session.username });
        }

        let score = 0;
        const userAnswers = {};

        // Calculate score
        for (const [question, correctAnswer] of Object.entries(QUIZ_ANSWERS)) {
            const userAnswer = req.body[question] || 'Not answered';
            userAnswers[question] = userAnswer;
            
            if (userAnswer === correctAnswer) {
                score++;
            }
        }

        // Save result to database
        await db.createResult(req.session.userId, score, Object.keys(QUIZ_ANSWERS).length);

        // Calculate percentage and grade
        const percentage = Math.round((score / Object.keys(QUIZ_ANSWERS).length) * 100);
        let grade, gradeColor;

        if (percentage >= 90) {
            grade = "Excellent! 🌟";
            gradeColor = "#27ae60";
        } else if (percentage >= 80) {
            grade = "Very Good! 👍";
            gradeColor = "#2ecc71";
        } else if (percentage >= 70) {
            grade = "Good! 👌";
            gradeColor = "#f39c12";
        } else if (percentage >= 60) {
            grade = "Fair! 📚";
            gradeColor = "#e67e22";
        } else {
            grade = "Keep Learning! 💪";
            gradeColor = "#e74c3c";
        }

        // Destroy session after submission
        const username = req.session.username;
        req.session.destroy();

        res.render('result', {
            username,
            score,
            totalQuestions: Object.keys(QUIZ_ANSWERS).length,
            percentage,
            grade,
            gradeColor,
            answers: QUIZ_ANSWERS,
            userAnswers
        });
    } catch (error) {
        console.error('Quiz submission error:', error);
        res.redirect('/quiz');
    }
});

// Admin page
app.get('/admin', async (req, res) => {
    try {
        const [results, stats] = await Promise.all([
            db.getAllResults(),
            db.getStatistics()
        ]);

        res.render('admin', { results, stats });
    } catch (error) {
        console.error('Admin page error:', error);
        res.render('admin', { results: [], stats: {} });
    }
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { message: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', { message: 'Page not found!' });
});

// Start server
async function startServer() {
    try {
        await testConnection();
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📊 Admin dashboard: http://localhost:${PORT}/admin`);
            console.log(`🧠 Quiz application ready!`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error.message);
        process.exit(1);
    }
}

startServer();
