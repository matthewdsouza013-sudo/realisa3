require('dotenv').config();
const mysql = require('mysql2/promise');

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'general_knowledge_quiz',
    charset: 'utf8'
};

// Create connection pool
const pool = mysql.createPool({
    ...dbConfig,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Database connected successfully');
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Database connection failed:', error.message);
        return false;
    }
}

// Database helper functions
const db = {
    // User operations
    async createUser(username, email, hashedPassword) {
        const [result] = await pool.execute(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );
        return result.insertId;
    },

    async getUserByUsername(username) {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );
        return rows[0];
    },

    async getUserByEmail(email) {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    },

    async getUserById(id) {
        const [rows] = await pool.execute(
            'SELECT * FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    },

    // Result operations
    async createResult(userId, score, totalQuestions) {
        const [result] = await pool.execute(
            'INSERT INTO results (user_id, score, total_questions) VALUES (?, ?, ?)',
            [userId, score, totalQuestions]
        );
        return result.insertId;
    },

    async getUserResult(userId) {
        const [rows] = await pool.execute(
            'SELECT * FROM results WHERE user_id = ?',
            [userId]
        );
        return rows[0];
    },

    async getAllResults() {
        const [rows] = await pool.execute(`
            SELECT u.username, u.email, r.score, r.total_questions, r.created_at 
            FROM results r 
            JOIN users u ON r.user_id = u.id 
            ORDER BY r.score DESC, r.created_at ASC
        `);
        return rows;
    },

    async getStatistics() {
        const [rows] = await pool.execute(`
            SELECT 
                COUNT(*) as total_attempts,
                AVG(score) as average_score,
                MAX(score) as highest_score,
                MIN(score) as lowest_score,
                COUNT(DISTINCT user_id) as unique_users
            FROM results
        `);
        return rows[0];
    },

    // Check if user exists
    async userExists(username, email) {
        const [rows] = await pool.execute(
            'SELECT id FROM users WHERE username = ? OR email = ?',
            [username, email]
        );
        return rows.length > 0;
    }
};

module.exports = {
    pool,
    db,
    testConnection,
    dbConfig
};
