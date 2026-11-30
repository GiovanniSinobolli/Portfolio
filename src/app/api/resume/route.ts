import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  const client = await clientPromise;
  const resume = await client
    .db(process.env.MONGODB_DB ?? 'portfolio')
    .collection('resume')
    .findOne({ slug: 'main' }, { projection: { _id: 0 } });

  if (!resume) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(resume);
}