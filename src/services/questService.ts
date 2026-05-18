import { getDatabase } from '../database/database';

export async function createQuest(quest: any) {
  const db = getDatabase();

  await db.runAsync(
    `
    INSERT INTO quests 
    (title, description, category, difficulty, latitude, longitude, created_by, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      quest.title,
      quest.description,
      quest.category,
      quest.difficulty,
      quest.latitude,
      quest.longitude,
      quest.created_by,
      new Date().toISOString(),
    ]
  );
}

export async function getQuests() {
  const db = getDatabase();

  return await db.getAllAsync(
    `SELECT * FROM quests`
  );
}