import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string | null;
  avatar?: string;
  provider: 'email' | 'google' | 'github';
  createdAt: string;
}

export type PublicUser = Omit<StoredUser, 'passwordHash'>;

function ensureStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), 'utf8');
  }
}

function readUsers(): StoredUser[] {
  ensureStore();
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]): void {
  ensureStore();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function findUserByEmail(email: string): StoredUser | undefined {
  const normalized = normalizeEmail(email);
  return readUsers().find((u) => u.email === normalized);
}

export function findUserById(id: string): StoredUser | undefined {
  return readUsers().find((u) => u.id === id);
}

export function createUser(input: {
  name: string;
  email: string;
  passwordHash: string | null;
  provider: 'email' | 'google' | 'github';
  avatar?: string;
}): StoredUser {
  const users = readUsers();
  const normalizedEmail = normalizeEmail(input.email);

  const user: StoredUser = {
    id: `usr_${crypto.randomUUID()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: input.passwordHash,
    avatar: input.avatar,
    provider: input.provider,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  writeUsers(users);
  return user;
}

export function toPublicUser(user: StoredUser): PublicUser {
  const { passwordHash: _removed, ...pub } = user;
  return pub;
}
