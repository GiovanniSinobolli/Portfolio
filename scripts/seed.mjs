import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? 'portfolio';

if (!uri) {
  console.error('Missing MONGODB_URI in .env.local');
  process.exit(1);
}

const projects = [
  {
    slug: 'linearq',
    order: 1,
    name: 'LineArq',
    summary:
    'Freelance website for a Brazilian architecture company, built with plain HTML, CSS, JavaScript and PHP, in close work with the marketing team to match the brand.',
    icon: '/icons/LOGO1nb.png',
    status: 'live',
    projectUrl: 'https://line.arq.br/',
    about:
    "A website developed for a Brazilian architecture and engineering company focused on property regularization and legalization. The platform showcases the company's services and helps property owners find technical solutions to bring their properties into compliance with municipal and registry requirements.\n\nMain features:\n• Service showcase covering property regularization, architectural projects and technical consulting\n• Documentation services, including building permits, occupancy certificates (Habite-se), licenses and ARTs\n• Registry services such as land subdivision, lot unification, condominium registration and property title amendments\n• Municipal services covering construction projects, permits and regularization certificates\n• Company presentation highlighting its team of architects and engineers\n• WhatsApp integration allowing potential clients to contact the company directly\n\nStatus: live website, designed to establish the company's online presence, showcase its services and generate client inquiries.\n\nNote: Freelance project built using plain HTML, CSS, JavaScript and PHP. I worked closely with the company's marketing team to ensure the website reflected its brand identity, colors and visual direction.",
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    gallery: [
      { src: '/icons/projectsGallery/linearqmainpage.png', caption: 'Home page' },
      { src: '/icons/projectsGallery/servicespage.png', caption: 'Service page' },
      { src: '/icons/projectsGallery/contatuspage.png', caption: 'Contact us page' },
    ],
  },
  {
    slug: 'ourcalendar',
    order: 2,
    name: 'OurCalendar',
    summary:
    'A weekend project to keep my web dev skills sharp: an app that lets couples plan and schedule their future dates.',
    icon: '/icons/projectsGallery/ourcalendarlogo.png',
    status: 'live',
    projectUrl: 'https://our-calendar-app.vercel.app/',
    githubUrl: 'https://github.com/GiovanniSinobolli/Our-Calendar-Project',
    about:
  "A web-based date planning application designed to help users organize activities and schedule time together. The platform provides a simple interface for creating, managing and viewing upcoming plans in one centralized calendar.\n\nMain features:\n• New date creation allowing users to plan upcoming activities\n• Activity selection with categories such as dining out, outdoor activities and watching movies\n• Plan management allowing users to edit existing plans\n• Calendar view providing an overview of scheduled activities and upcoming dates\n• Simple and intuitive interface designed to make organizing plans straightforward\n\nStatus: live application, built to simplify date planning and provide an organized way to manage upcoming activities.\n\nNote: A personal web development project focused on implementing interactive scheduling features, calendar management and a user-friendly planning experience.", 
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'Vercel'],
    gallery: [
      { src: '/icons/projectsGallery/mainpage.png', caption: 'Main Page' },
      { src: '/icons/projectsGallery/calendar.png', caption: 'Calendar' },
      { src: '/icons/projectsGallery/editpages.png', caption: 'Edit Date Page' },
    ],
  },
  {
    slug: 'virtualdyno',
    order: 3,
    name: 'VirtualDyno',
    summary:
    'Work in progress: a virtual dyno and tuning dashboard built on a simulated OBD-II interface, with live engine data and editable fuel maps.',
    icon: '/icons/speedo.png',
    status: 'WORK IN PROGRESS',
    githubUrl: "https://github.com/GiovanniSinobolli/virtual-dyno",
    about: `A virtual car dyno and tuning dashboard built on a simulated OBD-II interface. It's a work-in-progress web dashboard that connects to an OBD-II emulator, displays live engine data, and lets you run virtual dyno pulls and edit fuel maps for simulated cars like a Honda B16 VTEC and a Chevy LS3.

Planned features:
• Live dashboard with gauges and graphs for RPM, speed, load, coolant temperature and air-fuel ratio
• Selectable virtual cars, each with its own engine behavior (the B16's VTEC torque step vs. the LS3's broad torque curve)
• Virtual dyno: a rev sweep that charts torque and horsepower against RPM
• Editable fuel map: change a cell, re-run the dyno and compare curves before and after
• Dockerized setup, with cloud telemetry as a stretch goal

Status: in progress. I'm currently building the engine model and engine profiles, with the dashboard, dyno and map editor to follow.

Note: this is a learning and portfolio project. The engine model is a simplified approximation and isn't meant to predict real-world dyno results.`,
    stack: ['Python', 'python-OBD', 'ELM327-emulator', 'WebSockets', 'React / Next.js', 'Docker'],
    gallery: [
    ],
  },
];

const client = new MongoClient(uri);

try {
  await client.connect();
  const col = client.db(dbName).collection('projects');
  await col.bulkWrite(
    projects.map((p) => ({
      replaceOne: { filter: { slug: p.slug }, replacement: p, upsert: true },
    }))
  );
  console.log(`Seeded ${projects.length} projects into ${dbName}.projects`);
} finally {
  await client.close();
}