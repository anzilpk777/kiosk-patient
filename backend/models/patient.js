const db = require('../src/database');

db.run(
    `CREATE TABLE IF NOT EXISTS patients(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER NOT NULL,
        gender TEXT NOT NULL,
        mobile TEXT NOT NULL,
        address TEXT NOT NULL,
        department TEXT NOT NULL,
        token TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    (err) => {
        if (err) {
            console.error('Error creating patients table:', err.message);
        } else {
            console.log('Patients table created successfully');
        }
    }
);

module.exports = db;
