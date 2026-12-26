# Shantanu Sapkal — Portfolio 💻

A modern, responsive personal developer portfolio built to showcase my skills, projects, certifications, achievements, education, and experience as a Full-Stack & Backend Developer.

🔗 **Live Demo:** https://shantanuportfolio-six.vercel.app

---

## Tech Stack

| **Layer**       | **Technology**                  |
| --------------- | ------------------------------- |
| Structure       | HTML5                           |
| Styling         | CSS3                            |
| Programming     | JavaScript (ES6)                |
| Data Management | JavaScript (`data.js`)          |
| Fonts           | Google Fonts                    |
| Icons           | Inline SVG                      |
| Animations      | CSS + Intersection Observer API |
| Navigation      | JavaScript Smooth Scrolling     |
| Contact         | Mailto Integration              |
| Deployment      | Vercel                          |

---

## Features

* **Responsive Portfolio** — Fully responsive portfolio designed for desktop, tablet, and mobile devices
* **Single-Page Design** — All portfolio sections are available through smooth single-page navigation
* **Hero Section** — Personal introduction, role, bio, social links, and resume download
* **About Section** — Personal summary, education, CGPA, graduation information, and coding achievements
* **Skills Section** — Categorized technical skills with dynamically generated skill cards
* **Projects Section** — Showcase of major projects with technology stacks, descriptions, GitHub repositories, and live demos
* **Experience Section** — Timeline-based professional experience and responsibilities
* **Certifications & Achievements** — Display of technical certifications and competitive programming achievements
* **Contact Section** — Contact form with client-side validation and email integration
* **Social Links** — Direct links to GitHub, LinkedIn, LeetCode, GeeksforGeeks, and email
* **Resume Download** — Downloadable PDF resume
* **Smooth Scrolling** — Smooth navigation between portfolio sections
* **Active Navigation** — Automatically highlights the currently visible section
* **Scroll Reveal Animations** — Elements animate into view while scrolling
* **Mobile Navigation** — Hamburger menu for smaller screens
* **Data-Driven Content** — Skills, certifications, projects, experience, and personal information are managed centrally through `data.js`
* **SEO Metadata** — Description and Open Graph metadata included in the HTML
* **Accessibility** — Semantic structure, labels, alt text, and accessible navigation controls
* **Performance Focused** — Lightweight frontend without large UI frameworks or unnecessary dependencies

---

## Portfolio Sections

```text
Home
  ↓
About Me
  ↓
Skills
  ↓
Projects
  ↓
Experience
  ↓
Contact
```

### Home

The hero section introduces:

* Name
* Full-Stack & Backend Developer role
* Professional summary
* View My Work button
* Resume Download button
* GitHub
* LinkedIn
* LeetCode
* GeeksforGeeks
* Email

### About Me

Contains:

* Professional introduction
* Java and DSA fundamentals
* MERN stack experience
* Career objective
* Bachelor of Engineering in Information Technology
* PCET Nutan Maharashtra Institute of Engineering and Technology, Pune
* CGPA: 8.96 / 10.0
* Graduation year (2027)
* 520+ LeetCode problems solved & GeeksforGeeks Institute Rank 19

### Skills

Technical skills are grouped into:

| **Category**    | **Technologies**                                      |
| --------------- | ----------------------------------------------------- |
| Languages       | Java, JavaScript                                      |
| Frontend        | React.js (Basics), HTML5, CSS3                        |
| Backend         | Node.js, Express.js, REST APIs, MVC Architecture, Rate Limiting |
| Databases       | MongoDB, SQL                                          |
| Developer Tools | Git, GitHub, VS Code, Render, Vercel                  |
| Core CS         | Data Structures & Algorithms, OOP, DBMS, Computer Networks |

### Projects

The portfolio currently showcases:

* **NivasZone**
* **Bodhi AI**
* **Personal Portfolio**

Each project contains:

* Project title
* Description
* Technology stack
* Key implementation highlights
* GitHub repository
* Live demo

### Experience

**Full-Stack Developer Intern – Virtual — Codec Technologies Pvt. Ltd.** (`Dec 2025 – Jan 2026`)

The experience section highlights:

* Mentor-guided training in full-stack development (React.js, Node.js, Express.js, MongoDB)
* CRUD operations and REST API development
* User authentication
* Database integration

### Certifications & Achievements

The portfolio includes:

* Data Structures and Algorithms using Java — Apna College
* Full Stack Web Development — Apna College
* JavaScript — IBM SkillsBuild
* Git and GitHub — IBM SkillsBuild
* 520+ DSA Problems Solved — LeetCode
* Institute Rank 19 — GeeksforGeeks

---

## Project Structure

```text
Portfolio/
├── assets/
│   ├── certificates/             # Downloadable certificate PDFs
│   ├── Shantanu_Resume.pdf       # Downloadable resume
│   └── profile.jpeg              # Profile photograph
│
├── data.js                       # Central portfolio data configuration
├── index.html                    # Main portfolio page
├── script.js                     # Dynamic rendering and interactions
├── styles.css                    # Complete portfolio styling
└── README.md                     # Project documentation
```

---

## Data-Driven Architecture

The portfolio uses a centralized `data.js` file to manage portfolio information.

```text
data.js
   │
   ├── Personal Information
   ├── About
   ├── Education
   ├── Skills
   ├── Certifications
   ├── Projects
   └── Experience
          │
          ▼
      script.js
          │
          ▼
      Dynamic HTML
          │
          ▼
       Portfolio UI
```

This makes it easy to update portfolio content without modifying the main HTML structure.

For example:

```javascript
const PORTFOLIO_DATA = {
  personal: {
    name: 'Shantanu Sapkal',
    role: 'Full Stack Developer'
  },

  skills: [
    {
      category: 'Programming Languages',
      items: ['Java', 'JavaScript', 'SQL']
    }
  ]
};
```

---

## Getting Started

### Prerequisites

No backend or database is required.

You only need:

* A modern web browser
* VS Code or another code editor
* Optional: Live Server extension for local development

### Installation

```bash
# Clone the repository
git clone https://github.com/shantanu-07l/Portfolio-.git

# Move into the project directory
cd Portfolio-
```

### Run Locally

Because this is a static frontend project, it can be opened directly:

```text
index.html
```

Or use VS Code Live Server:

```text
Right Click index.html
        ↓
Open with Live Server
```

The portfolio will run locally, for example:

```text
http://127.0.0.1:5500
```

---

## Customization

Portfolio information can be updated from:

```text
data.js
```

The file contains configuration for:

```text
Personal Information
        ↓
About
        ↓
Skills
        ↓
Certifications
        ↓
Projects
        ↓
Experience
```

### Add a New Project

A new project can be added to the `projects` array:

```javascript
{
  title: 'Project Name',
  icon: 'code',
  github: 'https://github.com/username/project',
  live: 'https://project-demo.com',
  date: '2026',
  description: 'Project description.',
  tech: ['React.js', 'Node.js', 'MongoDB'],
  highlights: [
    'Project implementation highlight',
    'Important technical feature',
    'Key development achievement'
  ]
}
```

The project card is then automatically generated by `script.js`.

---

## JavaScript Functionality

The portfolio uses vanilla JavaScript to implement:

### Dynamic Rendering

```text
PORTFOLIO_DATA
      ↓
script.js
      ↓
Generate HTML
      ↓
Display Cards
```

Dynamic sections include:

* Skills
* Certifications
* Projects
* Experience

### Smooth Scrolling

Navigation links use JavaScript to smoothly scroll to the selected section.

### Active Section Detection

`IntersectionObserver` detects the visible section and automatically updates the active navigation link.

### Scroll Reveal

Portfolio elements receive reveal animations when they enter the viewport.

### Mobile Navigation

The hamburger menu:

* Opens navigation links
* Closes when a navigation item is selected
* Closes when clicking outside the menu

### Contact Form

The contact form performs client-side validation for:

* Name
* Email
* Message

After successful validation, it generates a `mailto:` link to open the user's email client.

---

## Responsive Design

The portfolio is designed for:

```text
Desktop
   ↓
Tablet
   ↓
Mobile
```

Responsive features include:

* Mobile navigation
* Flexible layouts
* Responsive project cards
* Responsive skills grid
* Mobile-friendly contact section
* Adaptive typography
* Touch-friendly navigation

---

## SEO & Accessibility

The project includes basic SEO and accessibility improvements:

* HTML semantic structure
* Meta description
* Open Graph title
* Open Graph description
* Descriptive page title
* Image `alt` text
* ARIA labels for icon buttons
* Accessible navigation
* Keyboard-friendly links
* Responsive viewport configuration

Example metadata:

```html
<meta name="description"
      content="Portfolio of Shantanu Sapkal, Full Stack Developer">

<meta property="og:title"
      content="Shantanu Sapkal | Full Stack Developer">

<meta property="og:description"
      content="Passionate about building scalable applications with the MERN stack.">
```

---

## Deployment (Vercel)

1. Push the project to GitHub
2. Create a new project on **Vercel**
3. Import the GitHub repository
4. Select the portfolio project
5. Deploy the project

Since the project is a static website, no backend server or database configuration is required.

### Production Website

```text
https://shantanuportfolio-six.vercel.app
```

---

## Contact

**Shantanu Sapkal**

* **Email:** [shantanusapkal07@gmail.com](mailto:shantanusapkal07@gmail.com)
* **Phone:** +91-8080554708
* **LinkedIn:** https://linkedin.com/in/shantanusapkal
* **GitHub:** https://github.com/shantanu-07l
* **LeetCode:** https://leetcode.com/u/Shantanu00713
* **GeeksforGeeks:** https://www.geeksforgeeks.org/user/shantanus7d2w/

---

## License

This project is developed for personal portfolio and educational purposes.

```
```
