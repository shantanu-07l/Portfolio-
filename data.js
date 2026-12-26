const PORTFOLIO_DATA = {
  personal: {
    name: 'Shantanu Sapkal',
    role: 'Full-Stack & Backend Developer',
    eyebrow: "Hello, I'm",
    bio: 'Final-year Information Technology student (2027) with good knowledge of Data Structures and Algorithms (Java) and hands-on experience in full-stack development using the MERN stack. Skilled in building REST APIs and implementing secure authentication.',
    email: 'shantanusapkal07@gmail.com',
    phone: '+91-8080554708',
    location: 'Pimpri-Chinchwad, Pune',
    linkedin: 'https://linkedin.com/in/shantanusapkal',
    github: 'https://github.com/shantanu-07l',
    leetcode: 'https://leetcode.com/u/Shantanu00713',
    gfg: 'https://www.geeksforgeeks.org/user/shantanus7d2w/',
    portfolio: 'https://shantanuportfolio-six.vercel.app'
  },
  about: {
    paragraphs: [
      {
        text: "I'm a final-year Information Technology student (2027) with good knowledge of",
        highlights: ['Data Structures and Algorithms (Java)'],
        rest: ' and hands-on experience in full-stack development using the MERN stack.'
      },
      {
        text: 'Skilled in building',
        highlights: ['REST APIs', 'secure authentication'],
        rest: ' and developing full-stack web applications with MVC architecture, input validation, and rate limiting.'
      },
      {
        text: 'Seeking a role in',
        highlights: ['software development', 'backend development'],
        rest: ' where I can contribute to real-world systems and grow as an engineer.'
      }
    ],
    education: {
      degree: 'Bachelor of Engineering in Information Technology',
      institute: 'PCET Nutan Maharashtra Institute of Engineering and Technology',
      location: 'Pune',
      duration: 'Aug 2023 – May 2027',
      cgpa: '8.96 / 10.0'
    },
    stats: [
      { value: '8.96', label: 'CGPA / 10.0' },
      { value: '520+', label: 'LeetCode Solved' },
      { value: 'Rank 19', label: 'GFG Institute Rank' },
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
      items: ['React.js (Basics)', 'HTML5', 'CSS3']
    },
    {
      category: 'Backend',
      icon: 'server',
      items: ['Node.js', 'Express.js', 'REST APIs', 'MVC Architecture', 'Rate Limiting']
    },
    {
      category: 'Databases',
      icon: 'database',
      items: ['MongoDB', 'SQL']
    },
    {
      category: 'Developer Tools',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'Render', 'Vercel']
    },
    {
      category: 'Core CS',
      icon: 'cpu',
      items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks']
    }
  ],
  certifications: [
    {
      title: 'Data Structures and Algorithms using Java',
      issuer: 'Apna College',
      type: 'Certification',
      file: 'assets/certificates/DSA_with_Java_Apna_College.pdf',
      downloadName: 'Shantanu_Sapkal_DSA_with_Java_Certificate.pdf'
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'Apna College',
      type: 'Certification',
      file: 'assets/certificates/Full_Stack_Web_Development_Apna_College.pdf',
      downloadName: 'Shantanu_Sapkal_Full_Stack_Web_Development_Certificate.pdf'
    },
    {
      title: 'JavaScript',
      issuer: 'IBM SkillsBuild · Codecademy',
      type: 'Certification',
      file: 'assets/certificates/JavaScript_IBM_SkillsBuild.pdf',
      downloadName: 'Shantanu_Sapkal_JavaScript_IBM_SkillsBuild_Certificate.pdf'
    },
    {
      title: 'Git and GitHub',
      issuer: 'IBM SkillsBuild · IBM Developer',
      type: 'Certification',
      file: 'assets/certificates/Git_and_GitHub_IBM_SkillsBuild.pdf',
      downloadName: 'Shantanu_Sapkal_Git_and_GitHub_IBM_SkillsBuild_Certificate.pdf'
    },
    {
      title: '520+ DSA Problems Solved',
      issuer: 'LeetCode — Problem-solving and logical thinking skills',
      type: 'Achievement'
    },
    {
      title: 'Institute Rank 19',
      issuer: 'GeeksforGeeks — Consistent coding practice',
      type: 'Achievement'
    }
  ],
  projects: [
    {
      title: 'NivasZone',
      icon: 'home',
      github: 'https://github.com/shantanu-07l/nivaszone',
      live: 'https://nivaszone.onrender.com',
      date: 'Dec 2025',
      description: 'Full-stack property booking platform supporting property listings, search, category-based filtering, availability checks, bookings, reviews, and user profiles.',
      tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Mapbox API', 'Cloudinary', 'Brevo API', 'Passport.js', 'HTML', 'CSS', 'JavaScript'],
      highlights: [
        'Developed a full-stack property booking platform supporting property listings, search, category-based filtering, availability checks, bookings, reviews, and user profiles.',
        'Implemented booking date-overlap checks and a 10-minute temporary booking hold mechanism to reduce booking conflicts, with automatic price calculation, simulated payments, and booking confirmation.',
        'Designed REST APIs using MVC architecture and MongoDB, implementing session-based authentication, email-based OTP verification, ownership-based authorization, input validation, rate limiting, and centralized error handling.',
        'Integrated Mapbox geocoding and Cloudinary image storage with Multer, and deployed the application on Render with secure session management.'
      ]
    },
    {
      title: 'Bodhi AI',
      icon: 'brain',
      github: 'https://github.com/shantanu-07l/bodhi-ai',
      live: 'https://bodhi-ai-eight.vercel.app',
      date: 'Mar 2026',
      description: 'Full-stack AI conversational platform supporting text and voice input, saved chat history, thread management, and user profiles.',
      tech: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT', 'OpenRouter API', 'Sarvam AI'],
      highlights: [
        'Developed a full-stack AI conversational platform supporting text and voice input, saved chat history, thread management, and user profiles.',
        'Implemented dual-token JWT authentication with in-memory access tokens, HttpOnly refresh-token cookies, and protected routes.',
        'Integrated the OpenRouter LLM API with automatic model fallback to handle API failures, along with Sarvam AI for speech-to-text conversion and Multer for voice input and audio uploads.',
        'Designed REST APIs using MVC architecture and MongoDB. Implemented authorization middleware, bcrypt password hashing, input validation, rate limiting, CORS, and centralized error handling. Deployed the frontend on Vercel and the backend on Render.'
      ]
    },
    {
      title: 'Personal Portfolio',
      icon: 'layout',
      github: 'https://github.com/shantanu-07l/Portfolio-',
      live: 'https://shantanuportfolio-six.vercel.app',
      description: 'Responsive portfolio website showcasing technical skills, projects, education, certifications, and achievements.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
      highlights: [
        'Developed a responsive portfolio website showcasing technical skills, projects, education, certifications, and achievements.',
        'Designed a user-friendly interface with live project links, professional profiles, and contact information. Deployed the website on Vercel.'
      ]
    }
  ],
  experience: [
    {
      role: 'Full-Stack Developer Intern – Virtual',
      company: 'Codec Technologies Pvt. Ltd.',
      duration: 'Dec 2025 – Jan 2026',
      badge: 'AICTE & ICAC Approved',
      certificate: 'assets/certificates/Codec_Technologies_Internship_Certificate.pdf',
      certificateDownloadName: 'Shantanu_Sapkal_Codec_Technologies_Internship_Certificate.pdf',
      responsibilities: [
        'Completed mentor-guided training in full-stack development, covering React.js, Node.js, Express.js, and MongoDB.',
        'Gained hands-on experience in full-stack application development, including CRUD operations, REST APIs, user authentication, and database integration.'
      ]
    }
  ]
};
