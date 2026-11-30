import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('Missing MONGODB_URI in .env.local');

const globalForMongo = globalThis as unknown as {
  _mongoClient?: Promise<MongoClient>;
};

const clientPromise = (globalForMongo._mongoClient ??= new MongoClient(uri).connect());

export default clientPromise;