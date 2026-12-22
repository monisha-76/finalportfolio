export const profile = {
  name: 'Monisha M',
  shortName: 'Monisha',
  initials: 'M',
  role: 'Full Stack Developer · Cloud & CI/CD · Problem Solver',
  availability: 'Open to SDE & Full Stack Opportunities · 2027 Batch',
  location: 'Chennai, India',
  email: 'monishamoorthy.16@gmail.com',
  phone: '6379941571',
  phoneFormatted: '+91 6379941571',
  githubUrl: 'https://github.com/monisha-76',
  githubLabel: 'github.com/monisha-76',
  linkedinUrl: 'https://www.linkedin.com/in/monisha-m-it',
  linkedinLabel: 'linkedin.com/in/monisha-m-it',
  photoPath: '/assets/monisha.jpeg',
  resumePath: '/assets/Monisha_M_Resume.pdf',
  resumeFilename: 'Monisha_M_Resume.pdf',
};

export const stats = [
  { value: '8.61', label: 'Current CGPA' },
  { value: '2', label: 'Full-Stack Internships' },
  { value: '3', label: 'Deployed Projects' },
  { value: '300+', label: 'Teams Beaten (SDG)' },
];

export const education = {
  degree: 'B.Tech Information Technology',
  institution: 'Chennai Institute of Technology',
  city: 'Chennai',
  period: '2023 – 2027',
  cgpa: '8.61',
  gateScore: '278 / 1000',
  gateMark: '23.83',
};

export const achievement = {
  title: 'Winner — SDG Hackathon',
  institution: 'Chennai Institute of Technology',
  description:
    'Developed an innovative solution aligned with the UN Sustainable Development Goals (SDGs), competing among more than 300 teams. Demonstrated strengths in rapid prototyping, collaboration, and impact-driven problem-solving.',
};

// Note: Add your exact LeetCode / CodeChef / CodeForces profile URLs to `url` if you want direct clickable links.
export const codingProfiles = [
  {
    id: 'leetcode',
    short: 'LC',
    platform: 'LeetCode',
    badge: 'Top 10% Globally',
    rating: '1804',
    ratingLabel: 'Contest Rating',
    progress: 90,
    statLeft: { value: '800+', label: 'DSA Problems Solved' },
    statRight: { value: 'Top 10%', label: 'Contest Percentile' },
    description:
      'Strong understanding of algorithm design, optimization, and time-space complexity analysis across Arrays, Strings, Linked Lists, Trees, Graphs, Dynamic Programming, Greedy, and Backtracking.',
    tags: ['Trees & Graphs', 'Dynamic Programming', 'Greedy', 'Backtracking'],
    accent: 'amber',
    url: '',
  },
  {
    id: 'codechef',
    short: 'CC',
    platform: 'CodeChef',
    badge: '2 ★ Coder',
    rating: '1400+',
    ratingLabel: 'Peak Rating',
    progress: 74,
    statLeft: { value: '2 ★', label: 'Coder Rating' },
    statRight: { value: '1400+', label: 'Peak Rating' },
    description:
      'Regular participant in rated contests, solving competitive programming problems involving data structures, graphs, greedy algorithms, and dynamic programming.',
    tags: ['Rated Contests', 'Data Structures', 'Graphs', 'DP'],
    accent: 'indigo',
    url: '',
  },
  {
    id: 'codeforces',
    short: 'CF',
    platform: 'CodeForces',
    badge: 'Active Participant',
    rating: '945',
    ratingLabel: 'Peak Rating',
    progress: 56,
    statLeft: { value: '945', label: 'Peak Rating' },
    statRight: { value: 'Active', label: 'Contestant' },
    description:
      'Active contest participant focused on improving problem-solving speed, implementation accuracy, and competitive programming skills under timed pressure.',
    tags: ['Speed & Accuracy', 'Problem Solving', 'Math & Logic'],
    accent: 'teal',
    url: '',
  },
];

export const skillCategories = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages & Web' },
  { id: 'frameworks', label: 'Frameworks & Backend' },
  { id: 'data-testing', label: 'Databases & Testing' },
  { id: 'devops', label: 'DevOps & Cloud' },
  { id: 'core', label: 'System Design & CS' },
];

export const skillGroups = [
  {
    category: 'languages',
    title: 'Languages & Web',
    icon: 'Code2',
    items: ['C++', 'Java', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'frameworks',
    title: 'Frameworks & Libraries',
    icon: 'Layers',
    items: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
  },
  {
    category: 'frameworks',
    title: 'Backend & Real-Time',
    icon: 'ShieldCheck',
    items: [
      'REST APIs',
      'JWT Authentication',
      'RBAC',
      'WebSocket',
      'BCrypt',
      'Node-Cron',
      'Nodemailer',
    ],
  },
  {
    category: 'data-testing',
    title: 'Databases',
    icon: 'Database',
    items: ['MongoDB', 'SQL', 'Firebase'],
  },
  {
    category: 'data-testing',
    title: 'Testing & API Tools',
    icon: 'FlaskConical',
    items: ['Postman', 'Jest', 'Supertest', 'Selenium WebDriver'],
  },
  {
    category: 'devops',
    title: 'DevOps & Cloud',
    icon: 'Cloud',
    items: [
      'Docker',
      'Docker Compose',
      'GitHub Actions (CI/CD)',
      'AWS EC2',
      'AWS ECR',
      'AWS Elastic Beanstalk',
      'Vercel',
      'Render',
    ],
  },
  {
    category: 'devops',
    title: 'Developer Tools',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'Linux', 'VS Code', 'Figma'],
  },
  {
    category: 'core',
    title: 'System Design',
    icon: 'Network',
    items: [
      'Low-Level Design (LLD)',
      'High-Level Design (HLD)',
      'REST API Design',
      'Database Design',
      'Caching',
      'Load Balancing',
      'Scalability',
      'Microservices (Basics)',
    ],
  },
  {
    category: 'core',
    title: 'CS Fundamentals',
    icon: 'BookOpen',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const experiences = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Arwin Networks',
    period: '2025',
    bullets: [
      'Built a full-stack real estate platform using the MERN stack with secure admin access and dynamic property management.',
      'Designed responsive UI layouts, integrated REST APIs, and deployed the application on AWS Elastic Beanstalk.',
      'Gained hands-on experience in SEO optimization, HTTPS configuration, and real-world web application architecture.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'AWS Elastic Beanstalk', 'SEO & HTTPS'],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Shiash Info Solutions',
    period: '2024',
    bullets: [
      'Engineered a full-stack Stock Security Management System supporting 4 user roles (Admin, Seller, Buyer, Owner) with JWT authentication and RBAC, reducing unauthorized access risks.',
      'Built and integrated 15 RESTful APIs for inventory management, billing, authentication, and real-time purchase workflows.',
      'Architected and executed 50 automated API test cases using Jest and Supertest, validating critical workflows and improving reliability.',
      'Containerized the application with Docker and Docker Compose, deployed on AWS EC2 with AWS ECR integration, and automated releases via GitHub Actions CI/CD pipelines.',
    ],
    stack: ['MERN Stack', 'JWT & RBAC', 'Jest & Supertest', 'Docker', 'AWS EC2 / ECR', 'GitHub Actions'],
  },
];

export const projects = [
  {
    id: 'jeevansetu',
    index: '01 · Featured',
    featured: true,
    category: 'Healthcare · Full Stack Platform',
    shortTitle: 'JeevanSetu',
    bannerCaption: 'Real-time Donor Matching · WebSocket · Cron Escalation',
    bannerTheme: 'from-rose-950 via-rose-800 to-slate-950',
    flowSteps: ['Patient', 'Match', 'Notify', 'Transfuse'],
    title: 'JeevanSetu – Blood Transfusion Management System',
    summary:
      'A comprehensive blood transfusion management platform designed to streamline blood procurement, donor coordination, and transfusion workflows for patients. Automates donor matching, blood availability tracking, continuous donor search, transfusion scheduling, and emergency blood request escalation through social media integration — with RBAC and real-time communication across patients, doctors, donors, and blood banks.',
    highlights: [
      'Automated donor matching engine and real-time blood availability tracking to ensure timely patient access.',
      'Implemented automated donor notifications, continuous background donor search with Node-Cron, and transfusion scheduling.',
      'Added emergency blood request escalation through social media integration for urgent cases.',
      'Secured multi-stakeholder access with JWT authentication, BCrypt password hashing, and Role-Based Access Control.',
      'Enabled real-time coordination between patients, doctors, donors, and blood banks using WebSocket and Nodemailer alerts.',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'BCrypt',
      'WebSocket',
      'Node-Cron',
      'Nodemailer',
    ],
    liveUrl: 'https://blood-transfusion-7qxc.vercel.app/',
  },
  {
    id: 'stock-security',
    index: '02 · DevOps & Security',
    featured: false,
    category: 'MERN · Testing & CI/CD',
    shortTitle: 'Stock Security',
    bannerCaption: '15 REST APIs · 50 Tests · Docker · AWS CI/CD',
    bannerTheme: 'from-teal-950 via-teal-700 to-slate-950',
    flowSteps: ['JWT + RBAC', 'REST APIs', 'Jest', 'CI/CD'],
    title: 'Stock Security System with Testing & CI/CD Automation',
    summary:
      'Full-stack stock security and inventory management system featuring JWT authentication & RBAC for four distinct roles (Admin, Seller, Buyer, Owner), 15 RESTful APIs, automated Jest & Supertest suites, Docker containerization, AWS EC2/ECR deployment, and GitHub Actions CI/CD.',
    highlights: [
      'Implemented JWT authentication and RBAC for Admin, Seller, Buyer, and Owner roles to prevent unauthorized access.',
      'Built and integrated 15 RESTful APIs for inventory management, billing, authentication, and transaction processing.',
      'Executed computerized backend testing with Jest and Supertest covering authentication, inventory, and purchasing workflows.',
      'Containerized the stack with Docker and Docker Compose, deployed to AWS EC2 with AWS ECR integration.',
      'Established automated GitHub Actions CI/CD pipelines to improve deployment efficiency and release reliability.',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Docker',
      'AWS',
      'GitHub Actions',
      'Jest',
      'Supertest',
    ],
    liveUrl: 'https://stock-management-omega-vert.vercel.app/',
  },
  {
    id: 'event-management',
    index: '03 · Next.js & E2E QA',
    featured: false,
    category: 'Next.js · Full Stack & QA',
    shortTitle: 'Event Management',
    bannerCaption: 'Bookings · Email Alerts · Selenium E2E',
    bannerTheme: 'from-indigo-950 via-indigo-700 to-slate-950',
    flowSteps: ['Create Event', 'Reserve', 'Notify', 'E2E Test'],
    title: 'Event Management System',
    summary:
      'Full-stack event creation, management, and ticket reservation platform built with Next.js, Node.js, Express.js, and MongoDB. Features JWT & RBAC security, optimized database schemas, automated email confirmations, and Selenium WebDriver end-to-end test automation.',
    highlights: [
      'Developed full event creation, management, and ticket reservation workflows with Next.js and Node.js.',
      'Implemented JWT-based authentication and Role-Based Access Control for secure user categories.',
      'Designed scalable RESTful APIs and optimized MongoDB schemas for efficient event and booking operations.',
      'Integrated automated email notifications for booking confirmations and event updates.',
      'Automated end-to-end testing using Selenium WebDriver to validate critical user workflows and reduce manual QA effort.',
    ],
    stack: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT & RBAC', 'Selenium'],
    liveUrl: 'https://event-management-two-green.vercel.app/',
  },
];
