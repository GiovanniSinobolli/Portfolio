import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function GET() {
  const client = await clientPromise;
  const projects = await client
    .db(process.env.MONGODB_DB ?? 'portfolio')
    .collection('projects')
    .find({}, { projection: { _id: 0 } })
    .sort({ order: 1 })
    .toArray();

  return NextResponse.json(projects);
}