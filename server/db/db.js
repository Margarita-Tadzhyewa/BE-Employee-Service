import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const dbDir = path.resolve('db')
const dbPath = path.join(dbDir, 'database.sqlite')

if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir)
}
export const db = new Database(dbPath)

db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.prepare(
    `
    CREATE TABLE IF NOT EXISTS users (
        _id TEXT PRIMARY KEY,

        -- basic
        first_name TEXT,
        last_name TEXT,
        email TEXT UNIQUE NOT NULL,
        passwordHash TEXT NOT NULL,
        role TEXT,

        -- profile
        user_avatar TEXT,
        phone TEXT,
        skype TEXT,
        cnumber TEXT,
        citizenship TEXT,
        isRemoteWork BOOLEAN,

        -- work info
        department TEXT,
        building TEXT,
        room TEXT,
        desk_number INTEGER,

        -- native names
        first_native_name TEXT,
        last_native_name TEXT,
        middle_native_name TEXT,

        -- complex data as JSON
        date_birth INTEGER,
        manager INTEGER,
        visa INTEGER
    )
`
).run()

export default db
