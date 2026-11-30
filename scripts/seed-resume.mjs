import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? 'portfolio';

if (!uri) {
  console.error('Missing MONGODB_URI in .env.local');
  process.exit(1);
}

const resume = {
  slug: 'main',
  name: 'Giovanni Sinobolli',
  location: 'Toronto, ON',
  phone: '+1 (705) 717-9085',
  email: 'sinobolligiovanni45@gmail.com',
  linkedin: 'linkedin.com/in/giovanni-sinobolli-519847282',
  pdfUrl: '/resume.pdf',
  summary:
    "Motivated IT student pursuing a Cloud Computing Ontario College Graduate Certificate (George Brown College), with a Computer Programming diploma (4.0 GPA, Dean's List) and hands-on IT experience maintaining, imaging, and troubleshooting computers, hardware, and networks for a large events company. Proficient in Windows and Microsoft 365 (Outlook, Word, Excel, Teams). Service-oriented, detail-oriented, and quick to learn, with clear written and verbal communication.",
  skills: [
    {
      label: 'Technical Support',
      items:
        'Troubleshooting (hardware, software, network), hardware maintenance, OS imaging, software updates and licensing, system testing and validation, IT documentation',
    },
    {
      label: 'Systems and Software',
      items:
        'Windows, Microsoft 365 (Outlook, Word, Excel, PowerPoint, Teams), Azure, AWS, virtual machines, networking fundamentals',
    },
    { label: 'Technical', items: 'Java, Python, JavaScript, TypeScript, C#, SQL, Git, GitHub' },
    {
      label: 'Professional',
      items:
        'Customer support, documentation, attention to detail, time management, prioritization, working independently and in teams',
    },
  ],
  experience: [
    {
      title: 'Technology Operations Analyst',
      company: 'Apple Productions',
      location: 'Brazil',
      period: 'Oct 2025 – Jan 2026',
      description:
        'Event production and equipment rental company supporting large concerts, festivals, and conventions',
      bullets: [
        'Performed QA on company laptops and computers, verifying systems were up to date and applications were fully licensed before events',
        'Imaged, configured, and prepared computers for deployment, and cleaned up and restored devices returned from events, removing unwanted software and files',
        'Performed hardware maintenance and troubleshooting on laptops and computers',
        'Maintained the network for the warehouse and office, troubleshooting technical issues across multiple configurations',
        'Documented device configurations, licensing, and maintenance work, and collaborated with technical teams on incident resolution',
      ],
    },
    {
      title: 'Game Server QA / Technical Manager',
      company: 'Counter-Strike Community Servers',
      period: 'May 2020 – Jan 2022',
      bullets: [
        'Managed server environments, configurations, updates, and plugin deployments, testing changes before release',
        'Investigated and resolved user-reported technical issues, troubleshooting performance, configuration, and compatibility problems',
      ],
    },
    {
      title: 'Sales Administrative Assistant',
      company: 'Companhia Siderúrgica Nacional',
      location: 'Brazil (Office-Based)',
      period: 'May 2022 – Feb 2023',
      bullets: [
        'Recorded and reported daily activities in a schedule shared with the manager, keeping records accurate and up to date',
        'Maintained data integrity across internal systems and resolved operational issues through structured troubleshooting',
        'Handled customer inquiries through social media and coordinated workflows across teams',
      ],
    },
  ],
  additional: [
    'Fundraiser, Public Outreach Fundraising (CAMH Campaign), Toronto, ON, Jul 2026 – Aug 2026: public engagement and communication',
    'Event and Class Assistant, SafeRun Assessoria Esportiva, Brazil, 2018 – 2023; Oct 2025 – Jan 2026: guided 25+ participants',
  ],
  projects: [
    {
      name: 'OurCalendar',
      stack: 'Next.js, TypeScript, MongoDB',
      url: 'https://our-calendar-app.vercel.app/',
      bullets: [
        'Built and deployed a full-stack scheduling web application; diagnosed, fixed, and documented four bugs with symptoms, causes, and fixes',
      ],
    },
    {
      name: 'Sleep Sync',
      stack: '.NET Core, C#, SQL, Azure',
      bullets: [
        'Full-stack app focused on reliability and data integrity; tested and validated application and database functionality',
      ],
    },
  ],
  education: [
    {
      title: 'Cloud Computing Ontario College Graduate Certificate',
      school: 'George Brown College',
      period: 'Sept 2026 – Aug 2027',
    },
    {
      title: 'Computer Programming Diploma',
      school: 'Georgian College',
      period: 'Sept 2024 – Aug 2026',
      note: "4.0 GPA, Dean's List",
    },
  ],
  languages: 'English (Fluent) | Portuguese (Fluent) | Spanish (Beginner)',
};

const client = new MongoClient(uri);

try {
  await client.connect();
  await client
    .db(dbName)
    .collection('resume')
    .replaceOne({ slug: resume.slug }, resume, { upsert: true });
  console.log(`Seeded resume into ${dbName}.resume`);
} finally {
  await client.close();
}