
const fs = require('fs')
const path = require('path')
const db = require('../config/database')

const migrationsPath = path.join(
  __dirname,
  '../../database/migrations'
)

// Create migration tracking table
db.exec(`
  CREATE TABLE IF NOT EXISTS migrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL UNIQUE,
    executed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)

// Read all migration files in order
const migrationFiles = fs
  .readdirSync(migrationsPath)
  .filter((file) => file.endsWith('.sql'))
  .sort()

for (const file of migrationFiles) {
  const alreadyExecuted = db
    .prepare('SELECT id FROM migrations WHERE filename = ?')
    .get(file)

  if (alreadyExecuted) {
    console.log(`Skipped: ${file}`)
    continue
  }

  const sql = fs.readFileSync(
    path.join(migrationsPath, file),
    'utf8'
  )

  const runMigration = db.transaction(() => {
    db.exec(sql)

    db.prepare(
      'INSERT INTO migrations (filename) VALUES (?)'
    ).run(file)
  })

  runMigration()

  console.log(`Executed: ${file}`)
}

console.log('Database migrations completed!')
db.close()
