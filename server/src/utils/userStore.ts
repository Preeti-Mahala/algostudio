import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { isMongoConnected } from '../db.js';
import { UserModel } from '../models/User.js';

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

function docToStoredUser(doc: {
  id: string;
  name: string;
  email: string;
  passwordHash: string | null;
  avatar?: string;
  provider: 'email' | 'google' | 'github';
  createdAt: Date | string;
}): StoredUser {
  return {
    id: doc.id,
    name: doc.name,
    email: doc.email,
    passwordHash: doc.passwordHash ?? null,
    avatar: doc.avatar,
    provider: doc.provider,
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(doc.createdAt),
  };
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function findUserByEmail(email: string): Promise<StoredUser | undefined> {
  const normalized = normalizeEmail(email);
  if (isMongoConnected()) {
    const doc = await UserModel.findOne({ email: normalized }).lean();
    return doc ? docToStoredUser(doc) : undefined;
  }
  return readUsers().find((u) => u.email === normalized);
}

export async function findUserById(id: string): Promise<StoredUser | undefined> {
  if (isMongoConnected()) {
    const doc = await UserModel.findOne({ id }).lean();
    return doc ? docToStoredUser(doc) : undefined;
  }
  return readUsers().find((u) => u.id === id);
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string | null;
  provider: 'email' | 'google' | 'github';
  avatar?: string;
}): Promise<StoredUser> {
  const normalizedEmail = normalizeEmail(input.email);
  const newUser: StoredUser = {
    id: `usr_${crypto.randomUUID()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: input.passwordHash,
    avatar: input.avatar,
    provider: input.provider,
    createdAt: new Date().toISOString(),
  };

  if (isMongoConnected()) {
    const doc = await UserModel.create({
      ...newUser,
      createdAt: new Date(newUser.createdAt),
    });
    return docToStoredUser(doc.toObject());
  }

  const users = readUsers();
  users.push(newUser);
  writeUsers(users);
  return newUser;
}

export function toPublicUser(user: StoredUser): PublicUser {
  const { passwordHash: _removed, ...pub } = user;
  return pub;
}
