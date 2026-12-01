import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? 'portfolio';

if (!uri) {
  console.error('Missing MONGODB_URI in .env.local');
  process.exit(1);
}

const socials = [
  { slug: 'github', order: 1, label: 'GitHub', icon: '/icons/github.png', url: 'https://github.com/GiovanniSinobolli' },
  {
    slug: 'linkedin',
    order: 2,
    label: 'LinkedIn',
    icon: '/icons/linkedin.png',
    url: 'https://www.linkedin.com/in/giovanni-sinobolli-519847282',
  },
  { slug: 'email', order: 3, label: 'Email', icon: '/icons/email.png', url: 'mailto:sinobolligiovanni45@gmail.com' },
];

// categories: 'Degrees & Diplomas', 'Certificates', 'Academic Awards', 'Transcripts', 'Letters of Recommendation'
// PDFs/images goes in public/docs/ and point `file` to them, e.g. file: '/docs/georgian-transcript.pdf'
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

const about = [
  {
    slug: 'main',
    order: 1,
    name: 'Giovanni Sinobolli',
    headline: 'Cloud Computing student and full-stack developer',
    photo: '/icons/me.png',
    bio: [
      "I'm a Cloud Computing Ontario College Graduate Certificate student at George Brown College, building on a Computer Programming diploma from Georgian College that I finished with a 4.0 GPA and a place on the Dean's List.",
      'Before moving into cloud, I worked hands-on in IT: imaging, configuring and troubleshooting computers, maintaining a warehouse and office network, and documenting every configuration and fix along the way. I also managed community game servers, where I tested every change before release.',
      "On the development side, I build full-stack applications with Next.js, TypeScript, MongoDB, .NET and SQL, and I'm growing my skills with Azure, AWS and virtual machines. I'm based in Toronto and fluent in English and Portuguese.",
    ],
    facts: [
      { label: 'Location', value: 'Toronto, ON' },
      { label: 'Studying', value: 'Cloud Computing, George Brown College' },
      { label: 'Graduated', value: 'Computer Programming Diploma, Georgian College' },
      { label: 'Focus', value: 'Cloud computing, AD DS Engineering, IT support' },
      { label: 'Languages', value: 'English and Portuguese (fluent), Spanish (Intermediate)' },
    ],
  },
];


const interests = [
  {
    slug: 'gaming',
    order: 1,
    label: 'Gaming',
    icon: '/icons/gaming.png',
    description:
      'I have always been around videogames ever since I was a kid, my uncle and my dad used to play and eventually I started playing to spend time with them and have fun, I tried all kinds of genres but FPS and Racing games always had my heart and as I got older, I got even more involved with the racing simulator world, being one of my main hobbies nowadays.',
  },
  {
    slug: 'cars-tuning',
    order: 2,
    label: 'Cars & Tuning',
    icon: '/icons/car.png',
    description:
      'I developed my love for cars from a young age, and thanks to my childhood memories, I carry this hobby close to my heart to this day, and before deciding my career path in the Tech world, I got really close to following to being a Mechanical Engineer, but I feed my interest in all aspects of a car to this day, learning new things about engines and cars every day. ',
  },
  {
    slug: 'web-development',
    order: 3,
    label: 'Web Development',
    icon: '</>',
    description:
      'When I first decided I was going to follow a career in the Tech world, I decided to test waters by taking a introductory course to Python, and enjoyed more than I expected so I got more and more curious about what I could do by just writting lines of code, and that led me to doing a specialized high school in Technology and take my first step towards this world.',
  },
  {
    slug: 'cloud',
    order: 4,
    label: 'Cloud Computing',
    icon: '/icons/cloud.png',
    description:
      'I always enjoyed creating things, and when I got my first job as an IT intern, I discovered networking architecture, and from that point I went into this endless rabbit hole of learning new technologies. I am learning Azure, AWS and virtual machines through my Cloud Computing program, and I want to build and deploy everything I make in the cloud.',
  },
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
  await seed(db, 'about', about);
  await seed(db, 'interests', interests);
} finally {
  await client.close();
}