import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? 'portfolio';

if (!uri) {
  console.error('Missing MONGODB_URI in .env.local');
  process.exit(1);
}

// icon: text for now. Later use a logo path, e.g. '/icons/github.svg'
const socials = [
  { slug: 'github', order: 1, label: 'GitHub', icon: 'GH', url: 'https://github.com/GiovanniSinobolli' },
  {
    slug: 'linkedin',
    order: 2,
    label: 'LinkedIn',
    icon: 'in',
    url: 'https://www.linkedin.com/in/giovanni-sinobolli-519847282',
  },
  { slug: 'email', order: 3, label: 'Email', icon: '@', url: 'mailto:sinobolligiovanni45@gmail.com' },
];

// categories: 'Degrees & Diplomas', 'Certificates', 'Academic Awards', 'Transcripts', 'Letters of Recommendation'
// put PDFs/images in public/docs/ and point `file` to them, e.g. file: '/docs/georgian-transcript.pdf'
const education = [
  {
    slug: 'george-brown-cloud',
    category: 'Degrees & Diplomas',
    order: 1,
    title: 'Cloud Computing Ontario College Graduate Certificate',
    institution: 'George Brown College',
    period: 'Sept 2026 – Aug 2027',
    note: 'In progress',
  },
  {
    slug: 'georgian-programming',
    category: 'Degrees & Diplomas',
    order: 2,
    title: 'Computer Programming Diploma',
    institution: 'Georgian College',
    period: 'Sept 2024 – Aug 2026',
    note: '4.0 GPA',
  },
  {
    slug: 'georgian-deans-list',
    category: 'Academic Awards',
    order: 3,
    title: "Dean's List",
    institution: 'Georgian College',
    note: '4.0 GPA',
  },
  // {
  //   slug: 'georgian-transcript',
  //   category: 'Transcripts',
  //   order: 4,
  //   title: 'Unofficial Transcript',
  //   institution: 'Georgian College',
  //   file: '/docs/georgian-transcript.pdf',
  // },
];

async function seed(db, name, docs) {
  const col = db.collection(name);
  await col.bulkWrite(
    docs.map((d) => ({ replaceOne: { filter: { slug: d.slug }, replacement: d, upsert: true } }))
  );
  await col.deleteMany({ slug: { $nin: docs.map((d) => d.slug) } });
  console.log(`Seeded ${docs.length} documents into ${dbName}.${name}`);
}

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db(dbName);
  await seed(db, 'socials', socials);
  await seed(db, 'education', education);
} finally {
  await client.close();
}