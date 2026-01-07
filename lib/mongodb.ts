import { MongoClient, Db, Collection } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "notes_app";

if (!uri) {
  throw new Error("MONGODB_URI is not set in environment variables");
}

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export interface Note {
  _id: string;
  title: string;
  content: string;
  createdAt: Date;
}

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db(dbName);

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}

export async function getNotesCollection(): Promise<Collection<Note>> {
  const { db } = await connectToDatabase();
  return db.collection<Note>("notes");
}
