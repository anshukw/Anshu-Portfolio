// All site content lives here, so copy changes never touch layout code.

export const links = {
  email: 'mailto:anshu04232@gmail.com',
  emailAddress: 'anshu04232@gmail.com',
  github: 'https://github.com/anshukw',
  linkedin: 'https://www.linkedin.com/in/anshukw',
  linkedinCerts: 'https://www.linkedin.com/in/anshukw/details/certifications/',
  instagram: 'https://www.instagram.com/anshhkw',
  cv: 'https://drive.google.com/file/d/1Qj65URYx2dhSJEDpI5Nb1ugCQiRtu8k8/view?usp=sharing',
};

export const nav = [
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'Stack', id: 'stack' },
  { label: 'Experience', id: 'experience' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' },
];

export const stats = [
  { value: '56 → 80+', label: 'Lighthouse performance on a production site' },
  { value: '36 files', label: 'migrated from SQLite to MySQL, with CI/CD' },
  { value: 'RBAC + 2FA', label: 'built into the admin dashboards I ship' },
  { value: '3 live', label: 'open-source projects with public demos' },
];

export const tools = [
  'Next.js', 'FastAPI', 'PostgreSQL', 'MySQL', 'Docker', 'GitHub Actions',
  'Cloudflare', 'AWS', 'Vercel', 'React', 'Astro', 'Flask', 'Supabase', 'Firebase',
];

export const projects = [
  {
    id: 'price',
    title: 'Real-Time E-Commerce Price Monitor',
    headline: 'Track any product, and get an email the moment its price drops.',
    description:
      'A full-stack scraping service that tracks product prices and availability in real time, with price-history trends for every tracked item.',
    features: ['Real-time price and stock tracking', 'Price-history charts', 'Email alerts on price drops', 'User data protected by Row Level Security'],
    tech: ['Next.js 14', 'Supabase', 'Cron jobs', 'Firecrawl API', 'Tailwind CSS', 'Vercel'],
    demo: 'https://shopalert.vercel.app/',
    code: 'https://github.com/anshukw/real-time-price-monitor',
  },
  {
    id: 'chat',
    title: 'Multi-User Chat Room',
    headline: 'Secure real-time messaging with private rooms.',
    description: 'Real-time messaging over WebSockets, with sign-up and login, private conversations started by email invitation, and chat history stored in Firestore.',
    features: ['Private chats started by email invite', 'Passwords hashed with PBKDF2', 'History kept in Firestore'],
    tech: ['Python', 'Flask', 'Socket.IO', 'Firestore', 'Gunicorn', 'Vercel'],
    demo: 'https://chattingroomapp.vercel.app/',
    code: 'https://github.com/anshukw/multi-user-chat-room',
  },
  {
    id: 'score',
    title: 'Scorify',
    headline: 'CGPA, SGPA and percentage, converted the Mumbai University way.',
    description: 'Converts between grading systems with official formulas and produces an instant PDF report.',
    features: ['SGPA → CGPA → percentage', 'Mumbai University formula', 'Downloadable PDF reports'],
    tech: ['Python', 'Flask', 'ReportLab', 'Vercel'],
    demo: 'https://scorifyy.vercel.app/',
    code: 'https://github.com/anshukw/academic-score-calculator',
  },
];

export const services = [
  {
    title: 'APIs & authentication',
    desc: 'REST APIs in FastAPI with OpenAPI specs, typed clients, JWT, OAuth SSO, TOTP 2FA and role-based permissions.',
    icon: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4',
  },
  {
    title: 'Admin dashboards',
    desc: 'Role-based access, audit logs, content and pricing management, and release versioning.',
    icon: 'M3 4h18v12H3zM8 20h8M12 16v4',
  },
  {
    title: 'Content pipelines',
    desc: 'Build-time API sync into static sites, with checks that protect live pages.',
    icon: 'M4 6h10M4 12h16M4 18h7M17 3l3 3-3 3',
  },
  {
    title: 'Integrations',
    desc: 'Billing, email provisioning and lead-capture APIs, plus custom WordPress plugins.',
    icon: 'M9 7H6a4 4 0 000 8h3M15 7h3a4 4 0 010 8h-3M8 11h8',
  },
  {
    title: 'Delivery',
    desc: 'Docker and GitHub Actions pipelines with tests, approval gates, backups and rollback.',
    icon: 'M12 3v12M7 10l5 5 5-5M4 21h16',
  },
];

// One default per layer, in the order a request travels. `trace` is what happens there to the example request.
// `usedIn` names only work on this site built with the `main` tool.
export const stack = [
  {
    layer: 'Interface',
    trace: 'Editor saves a new price',
    role: 'What people see and click',
    main: 'Next.js',
    why: 'React with routing and server rendering built in, for dashboards and public pages alike.',
    also: ['React', 'Astro', 'Tailwind CSS', 'Bootstrap'],
    usedIn: 'LeapSwitch admin dashboards, Price Monitor',
  },
  {
    layer: 'API',
    trace: 'Session and role checked',
    role: 'Auth, validation and business logic',
    main: 'FastAPI',
    why: 'Typed request validation, with OpenAPI docs generated straight from the code.',
    also: ['Flask', 'Node.js', 'WordPress'],
    usedIn: 'LeapSwitch admin dashboards',
  },
  {
    layer: 'Data',
    trace: 'Price and audit log committed',
    role: 'Schemas, queries and migrations',
    main: 'PostgreSQL',
    why: 'Constraints and transactions that keep data consistent as the product grows.',
    also: ['MySQL', 'SQLite', 'Supabase', 'Firebase'],
    usedIn: 'LeapSwitch admin dashboards',
  },
  {
    layer: 'Delivery',
    trace: 'Served by the image CI shipped',
    role: 'Build, test, ship and host',
    main: 'Docker',
    why: 'One image that runs the same on my machine, in CI and in production.',
    also: ['GitHub Actions', 'Cloudflare', 'AWS', 'Vercel', 'Linux', 'Git'],
    usedIn: 'Releases through GitHub Actions, with approval gates and rollback',
  },
];

export const languages = {
  main: ['TypeScript', 'Python'],
  also: ['JavaScript', 'Java', 'PHP', 'HTML', 'CSS'],
  data: ['NumPy', 'Pandas', 'Matplotlib'],
};

// Grouped by company, newest first. `start` (YYYY-MM) marks the current company and drives its live tenure.
export const experience = [
  {
    company: 'LeapSwitch Networks Pvt. Ltd.',
    monogram: 'LS',
    period: 'Mar 2026 – Present',
    start: '2026-03',
    roles: [
      {
        title: 'Full Stack Developer',
        type: 'Full-time',
        dates: 'Sep 2026 – Present',
        current: true,
        highlights: [
          { value: '56 → 80+', label: 'Lighthouse performance on a production site' },
          { value: '36 files', label: 'Moved from SQLite to MySQL, with CI/CD' },
          { value: '2FA + RBAC', label: 'Enforced on every admin dashboard' },
        ],
        points: [
          'Built admin dashboards with FastAPI, Next.js and PostgreSQL: RBAC, mandatory 2FA, content and pricing management, one-click website rebuilds.',
          'Moved Astro website content and pricing from WordPress and hardcoded files to build-time API sync.',
          'Raised a production site’s Lighthouse performance score from 56 to above 80.',
          'Migrated an application from SQLite to MySQL across 36 files and set up its CI/CD in GitHub Actions.',
          'Built custom WordPress plugins and integrated the HostBill and SmarterMail APIs.',
        ],
        stack: ['FastAPI', 'Next.js', 'PostgreSQL', 'MySQL', 'Astro', 'WordPress', 'GitHub Actions'],
      },
      {
        title: 'Full Stack Developer Intern',
        type: 'Internship',
        dates: 'Mar – Aug 2026',
        summary: 'Joined as an intern and moved to a full-time role in September 2026.',
        promoted: true,
      },
    ],
  },
  {
    company: 'Codec Technologies',
    monogram: 'CT',
    period: 'Jan – Apr 2026',
    roles: [
      {
        title: 'Full Stack Developer Intern',
        type: 'Internship',
        dates: 'Jan – Apr 2026',
        summary: 'Completed a 3-month AICTE-approved full-stack development internship.',
      },
    ],
  },
  {
    company: 'The Sparks Foundation',
    monogram: 'SF',
    period: 'May – Jun 2023',
    roles: [
      {
        title: 'Data Science Intern',
        type: 'Internship · Remote',
        dates: 'May – Jun 2023',
        points: [
          'Analysed real-world business datasets and turned them into recommendations.',
          'Built and tuned machine learning models in Python and R, including Iris classification and Stacked LSTM forecasting.',
          'Reported findings with Pandas and Matplotlib visualisations, working remotely with mentors.',
        ],
      },
    ],
  },
];

export const education = [
  {
    years: 'Sep 2024 – May 2026',
    degree: 'Master of Computer Applications',
    school: 'Pillai HOC College of Engineering & Technology',
    university: 'University of Mumbai',
  },
  {
    years: 'Aug 2021 – Mar 2024',
    degree: 'B.Sc. Computer Science',
    school: 'Pillai College of Arts, Commerce and Science, New Panvel',
    university: 'University of Mumbai',
    grade: 'CGPA 8.20',
  },
];

// Licenses & certifications, newest first. Scores and IDs are copied from the NPTEL certificates.
export const certifications = [
  {
    name: 'Cloud Computing',
    issuer: 'NPTEL',
    institute: 'IIT Kharagpur',
    date: 'Jan – Apr 2026',
    length: '12-week course',
    tier: 'Elite',
    score: 70,
    parts: [
      { label: 'Assignments', value: '25/25' },
      { label: 'Proctored exam', value: '44.68/75' },
    ],
    id: 'NPTEL26CS55S1062300606',
  },
  {
    name: 'Fundamentals of Object Oriented Programming',
    issuer: 'NPTEL',
    institute: 'IIT Roorkee',
    date: 'Jan – Apr 2025',
    length: '12-week course',
    tier: 'Elite',
    score: 75,
    parts: [
      { label: 'Assignments', value: '25/25' },
      { label: 'Proctored exam', value: '49.5/75' },
    ],
    id: 'NPTEL25CS34S552300311',
  },
];

// Courses listed on the resume without an issuer.
export const courses = ['Python Programming', 'Web Development with Node.js'];

// Answers use only facts stated elsewhere on the site and on the GitHub profile.
export const faqs = [
  {
    q: 'What kind of roles are you looking for?',
    a: 'Full-stack and backend developer roles. My strongest work is on the backend: REST APIs, data models, authentication and the pipelines that deploy them, with enough Next.js and React to ship the whole feature.',
  },
  {
    q: 'What is your main tech stack?',
    a: 'FastAPI and PostgreSQL on the backend, Next.js and React on the frontend, and Docker with GitHub Actions for delivery. I also work with MySQL, Flask, Node.js, Astro and WordPress, and deploy to Cloudflare, AWS and Vercel.',
  },
  {
    q: 'How do you handle security and access control?',
    a: 'With JWT, OAuth SSO, TOTP two-factor authentication and role-based permissions. The admin dashboards I built at LeapSwitch Networks enforce mandatory 2FA and role-based access, and keep audit logs of changes.',
  },
  {
    q: 'How do you ship code to production?',
    a: 'Applications run in Docker and deploy through GitHub Actions pipelines with tests, approval gates and rollback, backed by automated backups. A release that misbehaves can go back to the previous version.',
  },
  {
    q: 'Can you improve the performance of an existing site?',
    a: 'Yes. I raised a production site’s Lighthouse performance score from 56 to above 80 by tuning its Core Web Vitals, and set up GA4 and GTM analytics to measure the results.',
  },
  {
    q: 'Have you worked with migrations and existing codebases?',
    a: 'Yes. I migrated an application from SQLite to MySQL across 36 files and set up its CI/CD, and moved an Astro website’s content and pricing from WordPress and hardcoded files to build-time API sync.',
  },
  {
    q: 'Can I see your code?',
    a: 'Yes. All three projects on this page are open source, each with a live demo and its full source on GitHub at github.com/anshukw.',
  },
  {
    q: 'Where are you based?',
    a: 'Navi Mumbai, India. If your role is elsewhere or remote, send me the details and we can talk it through.',
  },
];
