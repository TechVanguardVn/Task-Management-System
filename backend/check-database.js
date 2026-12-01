
const db = require('./src/config/database')

// Check database tables
const tables = db
  .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
  .all()

console.log('Database tables:')
console.log(tables)

// Check foreign key
const foreignKeys = db.pragma('foreign_keys')

console.log('Foreign keys:')
console.log(foreignKeys)

db.close()
