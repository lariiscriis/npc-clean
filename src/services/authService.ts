import { getDatabase } from '../database/database';

export async function registerUser(
  username: string,
  password: string
) {
  const db = getDatabase();

  await db.runAsync(
    `
      INSERT INTO users (username, password)
      VALUES (?, ?)
    `,
    [username, password]
  );
}

export async function loginUser(username: string, password: string) {
    const db = getDatabase();

  const result = await db.getFirstAsync(
    `
    SELECT * FROM users
    WHERE username = ? AND password = ?
    `,
    [username, password]
  );

  return result as {
    id: number;
    username: string;
    password: string;
  } | null;
}