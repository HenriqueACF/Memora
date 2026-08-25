import { openDatabaseSync } from 'expo-sqlite';

export const db = openDatabaseSync('memora.db');

db.execSync('PRAGMA journal_mode = WAL;');
db.execSync('PRAGMA foreign_keys = ON;');
