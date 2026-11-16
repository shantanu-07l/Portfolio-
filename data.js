const PORTFOLIO_DATA = {
  personal: {
    name: 'Shantanu Sapkal',
    role: 'Full Stack & Backend Developer',
    eyebrow: "Hello, I'm",
    bio: 'Final-year Information Technology undergraduate (2027) with strong foundations in Data Structures & Algorithms (Java) and hands-on experience in Full Stack Development. Skilled in building REST APIs, implementing secure authentication, and developing scalable full-stack applications.',
    email: 'shantanusapkal07@gmail.com',
    phone: '+91-8080554708',
    location: 'Pimpri-Chinchwad, Pune',
    linkedin: 'https://linkedin.com/in/shantanusapkal',
    github: 'https://github.com/shantanu-07l',
    leetcode: 'https://leetcode.com/u/Shantanu00713',
    gfg: 'https://www.geeksforgeeks.org/user/shantanus7d2w/'
  },
  about: {
    paragraphs: [
      { 
        text: "I'm a final-year Information Technology undergraduate (2027) with strong foundations in", 
        highlights: ['Data Structures & Algorithms (Java)'],
        rest: " and hands-on experience in Full Stack Development."
      },
      { 
        text: "Skilled in building", 
        highlights: ['REST APIs', 'secure authentication', 'MERN stack'], 
        rest: ", and developing scalable full-stack web applications backed by clean architecture and robust security." 
      },
      { 
        text: "Seeking", 
        highlights: ['Software Development Engineer', 'Backend Developer'], 
        rest: " opportunities where I can solve challenging problems and build impactful systems." 
      }
    ],
    education: {
      degree: 'Bachelor of Engineering in Information Technology',
      institute: 'PCET Nutan Maharashtra Institute of Engineering and Technology',
      location: 'Pune, India',
      duration: 'Aug 2023 – May 2027',
      gpa: '8.96 / 10.0'
    },
    stats: [
      { value: '8.96', label: 'GPA / 10.0' },
      { value: '500+', label: 'LeetCode Problems' },
      { value: 'Rank 21', label: 'GFG Institute Rank' },
      { value: '2027', label: 'Graduation Year' }
    ]
  },
  skills: [
    { 
      category: 'Languages', 
      icon: 'code', 
      items: ['Java', 'JavaScript'] 
    },
    { 
      category: 'Frontend', 
      icon: 'layout', 
      items: ['React.js', 'HTML5', 'CSS3'] 
    },
    { 
      category: 'Backend', 
      icon: 'server', 
      items: ['Node.js', 'Express.js', 'REST APIs', 'MVC Architecture'] 
    },
    { 
      category: 'Databases', 
      icon: 'database', 
      items: ['MongoDB', 'Mongoose', 'SQL'] 
    },
    { 
      category: 'AI Technologies', 
      icon: 'brain', 
      items: ['Generative AI', 'LLMs', 'RAG (Basic)'] 
    },
    { 
      category: 'Developer Tools', 
      icon: 'wrench', 
      items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Render', 'Vercel'] 
    },
    { 
      category: 'Core CS', 
      icon: 'cpu', 
      items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems'] 
    }
  ],
  certifications: [
    { 
      title: 'Data Structures And Algorithms using Java', 
      issuer: 'Apna College', 
      type: 'Certification' 
    },
    { 
      title: 'Full Stack Web Development', 
      issuer: 'Apna College', 
      type: 'Certification' 
    },
    { 
      title: 'JavaScript Certification', 
      issuer: 'IBM SkillsBuild', 
      type: 'Certification' 
    },
    { 
      title: 'Artificial Intelligence Fundamentals', 
      issuer: 'IBM SkillsBuild', 
      type: 'Certification' 
    },
    { 
      title: '500+ DSA Problems Solved', 
      issuer: 'LeetCode (Strengthening Coding & Problem Solving)', 
      type: 'Achievement' 
    },
    { 
      title: 'Institute Rank 21', 
      issuer: 'GeeksforGeeks (Problem Solving & Coding Practice)', 
      type: 'Achievement' 
    }
  ],
  projects: [
    {
      title: 'Bodhi AI',
      icon: 'brain',
      github: 'https://github.com/shantanu-07l/bodhi-ai',
      live: 'https://bodhi-ai-eight.vercel.app',
      date: 'Mar 2026',
      description: 'A full-stack AI conversational platform featuring persistent chat history, thread management, user profile functionality, and voice interactions.',
      tech: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT', 'OpenRouter API', 'Sarvam AI'],
      highlights: [
        'Developed a full-stack AI conversational platform with persistent chat history, thread management, and user profile functionality.',
        'Implemented JWT-based authentication using in-memory access tokens and HttpOnly refresh-token cookies, with automatic token renewal and protected routes.',
        'Strengthened API security using input validation, authorization middleware, rate limiting, bcrypt password hashing, and centralized error handling.',
        'Integrated OpenRouter API for AI-generated responses and Sarvam AI Speech-to-Text, with audio uploads handled through Multer.',
        'Designed MVC-based REST APIs backed by MongoDB and deployed the frontend on Vercel and backend on Render.'
      ]
    },
    {
      title: 'NivasZone',
      icon: 'home',
      github: 'https://github.com/shantanu-07l/nivaszone',
      live: 'https://nivaszone.onrender.com',
      date: 'Dec 2025',
      description: 'An Airbnb-style property booking platform supporting property listings, bookings, payments, reviews, and interactive maps with real-time updates.',
      tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Mapbox API', 'Cloudinary', 'Passport.js', 'Socket.IO', 'HTML', 'CSS', 'JavaScript'],
      highlights: [
        'Developed an Airbnb-style property booking platform supporting property listings, bookings, Payments, reviews, and user profiles.',
        'Implemented session-based authentication, OTP verification, role-based authorization, and protected routes for users and property owners.',
        'Designed MVC architecture and REST APIs for listing management, booking and Payments workflows using MongoDB.',
        'Integrated Mapbox API for location-based listings and Cloudinary with Multer for property image uploads.',
        'Implemented input validation, rate limiting, security middleware, centralized error handling, and real-time booking notifications using Socket.IO.',
        'Deployed the application on Render with production environment variables and secure session configuration.'
      ]
    },
    {
      title: 'Personal Portfolio Website',
      icon: 'layout',
      github: 'https://github.com/shantanu-07l/Portfolio-',
      live: 'https://shantanuportfolio-six.vercel.app',
      date: 'Jul 2026',
      description: 'A sleek, code-themed personal developer portfolio built to showcase projects, technical skills, achievements, and experience.',
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'Vercel'],
      highlights: [
        'Built a high-performance responsive single-page web app with smooth navigation and scroll-reveal animations.',
        'Engineered a dynamic, data-driven structure for rapid updates to skills, experience, and project highlights.',
        'Deployed with custom production build and performance optimizations on Vercel.'
      ]
    }
  ],
  experience: [
    {
      role: 'MERN Stack Developer Intern – Virtual',
      company: 'Codec Technologies Pvt. Ltd.',
      duration: 'Dec 2025 – Jan 2026',
      badge: 'AICTE & ICAC Approved',
      responsibilities: [
        'Completed mentor-guided training in MERN stack development, covering React.js, Node.js, Express.js, and MongoDB.',
        'Practiced building full-stack applications using CRUD operations, REST APIs, authentication, and database integration.',
        'Implemented user authentication, secure backend routing, and database schema modeling.',
        'Collaborated in a virtual environment adhering to industry-standard development workflows.'
      ]
    }
  ]
};
