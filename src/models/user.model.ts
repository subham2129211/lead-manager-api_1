import { db } from '../config/db';
import bcrypt from 'bcryptjs';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  created_at: Date;
}

export interface CreateUserData {
  username: string;
  email: string;
  password: string;
}

export const createUser = async (userData: CreateUserData): Promise<User> => {
  const { username, email, password } = userData;
  const hashedPassword = await bcrypt.hash(password, 12);
  
  const [result] = await db.query(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword]
  );
  
  const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [(result as any).insertId]);
  return (rows as User[])[0];
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  return (rows as User[])[0] || null;
};

export const getUserById = async (id: number): Promise<User | null> => {
  const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
  return (rows as User[])[0] || null;
};

export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};
