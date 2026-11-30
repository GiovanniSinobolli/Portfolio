import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  // honeypot: real users never fill this hidden field
  if (String(body.website ?? '')) return NextResponse.json({ ok: true });

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (
    !name ||
    name.length > 100 ||
    !EMAIL_RE.test(email) ||
    email.length > 200 ||
    !message ||
    message.length > 2000
  ) {
    return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });
  }

  const client = await clientPromise;
  await client
    .db(process.env.MONGODB_DB ?? 'portfolio')
    .collection('messages')
    .insertOne({ name, email, message, createdAt: new Date() });

  return NextResponse.json({ ok: true }, { status: 201 });
}