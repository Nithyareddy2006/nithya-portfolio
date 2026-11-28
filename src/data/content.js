export const CONTENT = {
  name: 'Nithya Reddy',
  title: 'B.Tech Computer Science & Engineering Student',
  college: 'Mallareddy University',
  gradYear: '2027',
  cgpa: '8.39',
  email: 'nithyareddy0401@gmail.com',
  github: '#',
  linkedin: '#',

  intro: `I'm a B.Tech Computer Science and Engineering student at Mallareddy University (Class of 2027) with a CGPA of 8.39. I build AI-powered applications and full-stack web platforms, currently focusing on scam detection, trading systems, and intelligent task management.`,

  skills: {
    Programming: ['Python', 'Core Java'],
    Frontend: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    Database: ['MySQL', 'PostgreSQL'],
    Tools: ['Git', 'GitHub', 'Postman'],
    'AI/ML': ['Artificial Intelligence and Machine Learning fundamentals'],
  },

  projects: [
    {
      id: 'scamshield',
      title: 'ScamShield — AI Scam Analysis Assistant',
      category: 'AI / Full Stack',
      status: 'Completed',
      description:
        'Detects job scams, internship scams, phishing messages, and fraudulent advertisements using Generative AI/LLM-based risk assessments and preventive recommendations, with text and image analysis via Python, OCR, and DBMS. Delivers explainable scam-analysis results.',
      tech: ['Python', 'OCR', 'LLM', 'DBMS', 'AI'],
    },
    {
      id: 'trading',
      title: 'Trading Application',
      category: 'Full Stack',
      status: 'Completed',
      description:
        'A full-stack stock trading platform enabling users to place buy and sell orders and manage portfolios. Built with RESTful APIs using Spring Boot for order execution, portfolio tracking, and secure user authentication, with a React-based trading dashboard and MySQL database integration.',
      tech: ['Spring Boot', 'React', 'MySQL', 'REST API'],
    },
    {
      id: 'taskplanner',
      title: 'AI Task Planner',
      category: 'AI / Full Stack',
      status: 'IN PROGRESS',
      statusVariant: 'warning',
      description:
        'An AI-powered task management application that helps users organize tasks, manage priorities and deadlines, and improve productivity. Planned features include user registration and login, Google authentication, add/edit/delete tasks, AI-powered task suggestions, priority and deadline management, a dashboard with task analytics, notifications and reminders, database integration, and a responsive interface.',
      tech: ['React', 'Node.js', 'MongoDB', 'AI', 'Google Auth'],
      note:
        'This project is IN PROGRESS. Planned features are not yet completed — do not claim them as finished.',
    },
  ],

  experience: [
    {
      title: 'Google AI-ML Virtual Internship',
      org: 'Eduskills',
      type: 'Virtual Internship',
      description:
        'Learned the fundamentals of Artificial Intelligence and Machine Learning. Worked on data preprocessing, model building, and performance evaluation. Gained practical experience using Python and machine learning workflows.',
    },
    {
      title: 'GenAI Powered Data Analytics — Job Simulation',
      org: 'Forage',
      type: 'Job Simulation',
      description:
        'Worked on data analytics tasks using Generative AI tools. Applied data analysis and visualization techniques to derive insights from datasets. Gained hands-on experience with AI-powered analytics workflows.',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Mallareddy University',
      period: '2023 - 2027',
      mark: 'CGPA — 8.39',
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Vertex Junior College',
      period: '2021 - 2023',
      mark: 'Percentage — 92.4%',
    },
    {
      degree: 'Secondary Education',
      institution: 'Geetha High School',
      period: '2020 - 2021',
      mark: 'CGPA — 10',
    },
  ],

  certifications: [
    'Responsive Web Development — FreeCodeCamp',
    'Reinforcement Learning — NPTEL',
    'Cambridge B2 Level Certificate',
    'GenAI Powered Data Analytics Job Simulation — Forage',
    'Eduskills Google-AIML — Virtual Internship',
    'Eduskills Full Stack PHP Development + Project — Virtual Internship',
    'Microsoft AI Azure Fundamentals',
    'Oracle Certified Foundations Associate',
    'Google AI-ML Virtual Internship',
  ],
};
