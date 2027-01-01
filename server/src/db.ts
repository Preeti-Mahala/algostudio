import mongoose from 'mongoose';

let isConnected = false;

export function isMongoConnected(): boolean {
  return isConnected && mongoose.connection.readyState === 1;
}

export async function connectDatabase(): Promise<boolean> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.warn('[AlgoStudio DB] MONGODB_URI not set — using local file storage fallback.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    isConnected = true;
    console.log('[AlgoStudio DB] Connected to MongoDB Atlas.');
    return true;
  } catch (err) {
    isConnected = false;
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[AlgoStudio DB] MongoDB connection failed: ${msg}`);
    return false;
  }
}
