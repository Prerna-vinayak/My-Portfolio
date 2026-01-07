// Portfolio data - Easy to make dynamic in the future
export const portfolioData = {
  personal: {
    name: "Your Name",
    title: "Full Stack Developer",
    bio: "Passionate developer creating amazing digital experiences. I love building innovative solutions and bringing ideas to life through code.",
    location: "Your Location",
    email: "your.email@example.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    avatar: "https://via.placeholder.com/200"
  },
  skills: [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "JavaScript", level: 85, icon: "🟨" },
    { name: "Node.js", level: 80, icon: "🟢" },
    { name: "Python", level: 75, icon: "🐍" },
    { name: "CSS/SCSS", level: 90, icon: "🎨" },
    { name: "Git", level: 85, icon: "📦" },
    { name: "MongoDB", level: 70, icon: "🍃" },
    { name: "TypeScript", level: 75, icon: "📘" }
  ],
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/yourusername/project1",
      live: "https://project1-demo.com",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates.",
      technologies: ["React", "Firebase", "Material-UI"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/yourusername/project2",
      live: "https://project2-demo.com",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Beautiful weather dashboard with location-based forecasts.",
      technologies: ["React", "OpenWeather API", "Chart.js"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/yourusername/project3",
      live: "https://project3-demo.com",
      featured: false
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "Analytics dashboard for tracking social media performance.",
      technologies: ["React", "Python", "Django", "PostgreSQL"],
      image: "https://via.placeholder.com/400x250",
      github: "https://github.com/yourusername/project4",
      live: "https://project4-demo.com",
      featured: false
    }
  ],
  experience: [
    {
      id: 1,
      role: "Senior Developer",
      company: "Tech Company",
      period: "2022 - Present",
      description: "Leading development of scalable web applications and mentoring junior developers."
    },
    {
      id: 2,
      role: "Full Stack Developer",
      company: "Startup Inc",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client projects using modern web technologies."
    }
  ],
  education: [
    {
      id: 1,
      degree: "Bachelor of Science in Computer Science",
      institution: "University Name",
      period: "2016 - 2020"
    }
  ]
};

