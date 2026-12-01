
const Database = require('better-sqlite3')
const path = require('path')

const dbPath = path.join(__dirname, '../../database/tasks.db')

const db = new Database(dbPath)

// Enable foreign key constraints
db.pragma('foreign_keys = ON')

// Enable WAL mode for better database performance
db.pragma('journal_mode = WAL')

module.exports = db
