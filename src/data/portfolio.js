/* ==========================================================================
   EDIT ME: personal information, skills, timeline and certifications.
   Projects live next door in projects.js.
   ========================================================================== */

export const profile = {
  name: 'Kalash Tyagi',
  roles: ['Full Stack Developer', 'AI Enthusiast', 'Technology Explorer'],
  headline: 'Building intelligent, interactive and impactful digital experiences.',
  photo: '/profile.webp',
  resume: '/Kalash-Tyagi-Resume.pdf',
  about: [
    "I'm an Information Technology engineering student who builds intuitive applications and draws meaningful insights from complex data.",
    'My work spans full-stack development with React, Node.js and MongoDB, and data analytics and machine learning with Python, SQL, Power BI and Tableau.',
  ],
  goal: 'My goal is to keep improving my technical skills and create useful digital solutions.',
  interests: ['Full-stack web apps', 'Data analytics', 'Machine learning', 'REST API design'],
  // Lines printed by the terminal in the About section.
  focus: [
    'Advanced React and full-stack architecture',
    'Machine learning model optimisation',
    'Data analytics and interactive dashboards',
    'Open source and continuous learning',
  ],
}

export const contact = {
  email: 'kalashtyagi23339@gmail.com',
  github: 'https://github.com/Kalash098676',
  linkedin: 'https://www.linkedin.com/in/kalash-tyagi-72a16b333/',

  // Optional: a Formspree (or similar) URL such as 'https://formspree.io/f/abcdwxyz'.
  // When empty, the contact form opens the visitor's email app with the message filled in.
  formEndpoint: '',
}

/* Six planets. `match` links a planet to projects through their `tech` list.
   colors: dark, middle, bright and highlight of the planet's surface. */
export const planets = [
  {
    name: 'Frontend',
    note: 'Responsive interfaces built from reusable components.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    match: ['React', 'HTML', 'Tailwind CSS'],
    colors: ['#12063a', '#5b21b6', '#8b5cf6', '#ddd6fe'],
  },
  {
    name: 'Backend',
    note: 'Servers and APIs with authentication, roles and validation.',
    tech: ['Node.js', 'Express.js', 'REST APIs'],
    match: ['Node.js', 'Express'],
    colors: ['#0a0b3c', '#3730a3', '#6366f1', '#c7d2fe'],
  },
  {
    name: 'Database',
    note: 'Document and relational data, from schema to query.',
    tech: ['MongoDB', 'SQL', 'MySQL'],
    match: ['MongoDB'],
    colors: ['#1d0638', '#7e22ce', '#c084fc', '#f3e8ff'],
  },
  {
    name: 'Programming and ML',
    note: 'Core languages, plus the libraries I use to explore machine learning.',
    tech: ['C', 'C++', 'Python', 'Scikit-learn', 'TensorFlow'],
    match: ['Python'],
    colors: ['#2a0530', '#a21caf', '#e879f9', '#fae8ff'],
  },
  {
    name: 'Tools and Cloud',
    note: 'Version control, design, cloud and deployment.',
    tech: ['Git', 'GitHub', 'AWS', 'Vercel', 'Render', 'Postman', 'Figma', 'VS Code'],
    match: [],
    colors: ['#07163a', '#1d4ed8', '#60a5fa', '#dbeafe'],
  },
  {
    name: 'Data Analytics',
    note: 'Turning raw tables into dashboards people can act on.',
    tech: ['Power BI', 'Tableau', 'Excel', 'DAX', 'Power Query', 'SQL', 'Pandas', 'NumPy', 'Matplotlib'],
    match: ['Power BI', 'Tableau'],
    colors: ['#1a0a3e', '#6d28d9', '#a78bfa', '#ede9fe'],
  },
]

/* icon: 'work' | 'education' */
export const timeline = [
  {
    icon: 'work',
    period: 'Jul 2026 – Aug 2026',
    title: 'Software Engineer Intern',
    place: 'True Knock Tech',
    points: [
      'Developed and shipped new features for a live production application across 4 sprint cycles, with a cross-functional engineering team.',
      'Identified and resolved 15+ functional bugs through systematic testing and debugging, cutting post-deployment defects by 20%.',
      'Conducted peer code reviews and enforced coding standards, boosting sprint velocity by 15%.',
    ],
  },
  {
    icon: 'education',
    period: '2023 – 2027',
    title: 'B.Tech in Information Technology',
    place: 'KIET Group of Institutions',
    score: '80.5% aggregate',
  },
  {
    icon: 'education',
    period: '2023',
    title: 'Higher Secondary (Class XII)',
    place: 'Fatima Convent Sr. Sec. School',
    score: '88%',
  },
  {
    icon: 'education',
    period: '2021',
    title: 'Lower Secondary (Class X)',
    place: 'Fatima Convent Sr. Sec. School',
    score: '91.12%',
  },
]

export const certifications = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { title: 'A1 Level German Certification', issuer: '160 hours of language training' },
  { title: 'Essentials of Solution Development in IT', issuer: 'NSQF Level 5' },
  { title: 'C Programming Foundations', issuer: 'LinkedIn Learning' },
  { title: 'Complete Web Development Course', issuer: 'Udemy' },
  { title: 'NoSQL Course Training', issuer: 'Infosys Springboard' },
  { title: 'INNOTECH Tech Fest Participant', issuer: 'College tech fest, 2024 and 2025' },
]
