require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'general_knowledge_quiz',
    charset: 'utf8'
};

async function setupDatabase() {
    let connection;
    
    try {
        // Connect without specifying database first
        connection = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password,
            charset: 'utf8'
        });

        console.log('🔗 Connected to MySQL server');

        // Create database if it doesn't exist
        await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database}`);
        console.log(`✅ Database '${dbConfig.database}' created/verified`);

        // Use the database
        await connection.execute(`USE ${dbConfig.database}`);

        // Create users table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                email VARCHAR(100),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Users table created/verified');

        // Create results table
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS results (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                score INT NOT NULL,
                total_questions INT DEFAULT 10,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);
        console.log('✅ Results table created/verified');

        // Create indexes for better performance
        try {
            await connection.execute('CREATE INDEX idx_user_id ON results(user_id)');
            await connection.execute('CREATE INDEX idx_score ON results(score)');
            await connection.execute('CREATE INDEX idx_created_at ON results(created_at)');
            console.log('✅ Database indexes created/verified');
        } catch (error) {
            // Indexes might already exist, which is fine
            console.log('ℹ️  Database indexes already exist');
        }

        // Check if admin user exists
        const [adminRows] = await connection.execute(
            'SELECT id FROM users WHERE username = ?',
            ['admin']
        );

        if (adminRows.length === 0) {
            // Create admin user (password: admin123)
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await connection.execute(
                'INSERT INTO users (username, password, email) VALUES (?, ?, ?)',
                ['admin', hashedPassword, 'admin@quiz.com']
            );
            console.log('✅ Admin user created (username: admin, password: admin123)');
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        console.log('\n🎉 Database setup completed successfully!');
        console.log('\n📋 Database Information:');
        console.log(`   Host: ${dbConfig.host}`);
        console.log(`   Database: ${dbConfig.database}`);
        console.log(`   Admin Username: admin`);
        console.log(`   Admin Password: admin123`);

    } catch (error) {
        console.error('❌ Database setup failed:', error.message);
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run setup if this file is executed directly
if (require.main === module) {
    setupDatabase();
}

module.exports = setupDatabase;
