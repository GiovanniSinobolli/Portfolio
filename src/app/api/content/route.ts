import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

const ALLOWED = ['socials', 'education', 'about', 'interests'];

export async function GET(request: Request) {
  const collection = new URL(request.url).searchParams.get('c') ?? '';

  if (!ALLOWED.includes(collection)) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const client = await clientPromise;
  const docs = await client
    .db(process.env.MONGODB_DB ?? 'portfolio')
    .collection(collection)
    .find({}, { projection: { _id: 0 } })
    .sort({ order: 1 })
    .toArray();

  return NextResponse.json(docs);
}