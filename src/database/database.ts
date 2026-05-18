import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase;

export async function initializeDatabase() {
  db = await SQLite.openDatabaseAsync('npc.db');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT,
      password TEXT,
      xp INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS quests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      category TEXT,
      difficulty TEXT,
      latitude REAL,
      longitude REAL,
      created_by INTEGER,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS completions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      quest_id INTEGER,
      image_uri TEXT,
      latitude REAL,
      longitude REAL,
      completed_at TEXT,
      calendar_event_id TEXT
    );
  `);

  console.log('Banco inicializado');
}

export function getDatabase() {
  return db;
}