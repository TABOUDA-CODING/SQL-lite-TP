import * as SQLite from 'expo-sqlite';

let db = null;

// Ouvrir la base
export const openDB = async () => {
  db = await SQLite.openDatabaseAsync('notes.db');
};

// Initialiser la table
export const initDB = async () => {
  if (!db) await openDB();
  
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT
    );
  `);
};

// Ajouter une note
export const addNote = async (text) => {
  await db.runAsync(
    'INSERT INTO notes (text) VALUES (?);',
    [text]
  );
};

// Récupérer toutes les notes
export const getNotes = async () => {
  const result = await db.getAllAsync(
    'SELECT * FROM notes;'
  );
  return result;
};

// Modifier une note
export const updateNote = async (id, newText) => {
  await db.runAsync(
    'UPDATE notes SET text = ? WHERE id = ?;',
    [newText, id]
  );
};

// Supprimer une note
export const deleteNote = async (id) => {
  await db.runAsync(
    'DELETE FROM notes WHERE id = ?;',
    [id]
  );
};
