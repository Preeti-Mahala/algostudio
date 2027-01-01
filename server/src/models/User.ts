import mongoose, { Schema } from 'mongoose';

export interface UserDoc {
  id: string;
  name: string;
  email: string;
  passwordHash: string | null;
  avatar?: string;
  provider: 'email' | 'google' | 'github';
  createdAt: Date;
}

const userSchema = new Schema<UserDoc>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, default: null },
    avatar: { type: String },
    provider: { type: String, enum: ['email', 'google', 'github'], default: 'email' },
    createdAt: { type: Date, default: () => new Date() },
  },
  { versionKey: false }
);

export const UserModel =
  mongoose.models.User || mongoose.model<UserDoc>('User', userSchema);
