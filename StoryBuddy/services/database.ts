import * as SQLite from "expo-sqlite";

export interface Story {
  id?: number;
  childName: string;
  age: number;
  interests: string;
  storyContent: string;
  createdAt: string;
}

const database = SQLite.openDatabaseSync("stories.db");

export const initDatabase = async (): Promise<void> => {
  try {
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS stories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        childName TEXT NOT NULL,
        age INTEGER NOT NULL,
        interests TEXT NOT NULL,
        storyContent TEXT NOT NULL,
        createdAt TEXT NOT NULL
      );
    `);
  } catch (error) {
    console.error("Database initialization error:", error);
    throw error;
  }
};

export const saveStory = async (story: Story): Promise<void> => {
  try {
    await database.runAsync(
      `INSERT INTO stories (childName, age, interests, storyContent, createdAt) VALUES (?, ?, ?, ?, ?);`,
      [
        story.childName,
        story.age,
        story.interests,
        story.storyContent,
        story.createdAt,
      ]
    );
  } catch (error) {
    console.error("Save story error:", error);
    throw error;
  }
};

export const getStories = async (): Promise<Story[]> => {
  try {
    const result = await database.getAllAsync(
      `SELECT * FROM stories ORDER BY createdAt DESC;`
    );
    return result as Story[];
  } catch (error) {
    console.error("Get stories error:", error);
    throw error;
  }
};
