import bcrypt from 'bcryptjs';
import db from './db';

export interface User {
  id: number;
  email: string;
  created_at: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function createUser(email: string, passwordHash: string): User {
  const stmt = db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)');
  const result = stmt.run(email, passwordHash);
  return getUserById(result.lastInsertRowid as number)!;
}

export function getUserByEmail(email: string): User | null {
  const stmt = db.prepare('SELECT id, email, created_at FROM users WHERE email = ?');
  const user = stmt.get(email) as User | undefined;
  return user || null;
}

export function getUserById(id: number): User | null {
  const stmt = db.prepare('SELECT id, email, created_at FROM users WHERE id = ?');
  const user = stmt.get(id) as User | undefined;
  return user || null;
}

export function getUserPasswordHash(email: string): string | null {
  const stmt = db.prepare('SELECT password_hash FROM users WHERE email = ?');
  const result = stmt.get(email) as { password_hash: string } | undefined;
  return result?.password_hash || null;
}
