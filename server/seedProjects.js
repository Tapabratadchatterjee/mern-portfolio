const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project'); // Adjust path if needed

dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected for Seeding...'))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

const projects = [
  {
    title: "AI Website Monitoring Agent",
    description: "An intelligent automated agent that monitors website uptime, performance metrics, and content changes in real-time. Includes alert systems for 99.9% availability.",
    techStack: ["Python", "Automation", "AI", "Selenium"],
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80", // AI/Code Image
    liveLink: "#",
    githubLink: "https://github.com/tapabrata-chatterjee",
  },
  {
    title: "PG Management System & ERP",
    description: "Full-stack ERP system for Paying Guest management. Features automated rent tracking, tenant onboarding, and room allocation, reducing workload by 40%.",
    techStack: ["MongoDB", "Express", "React", "Node.js"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80", // Building/Management Image
    liveLink: "#",
    githubLink: "https://github.com/tapabrata-chatterjee",
  },
  {
    title: "JobShikhar.in",
    description: "Founded a job notification portal providing official recruitment updates. Achieved Google AdSense Approval and optimized robots.txt for SEO.",
    techStack: ["WordPress", "SEO", "PHP", "Analytics"],
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80", // Job/Laptop Image
    liveLink: "https://jobshikhar.in",
    githubLink: "#",
  },
  {
    title: "AgentiveTech.in",
    description: "Centralized IT services platform featuring web utilities and business tools. Designed fully responsive UI/UX for seamless functionality across devices.",
    techStack: ["React", "Tailwind", "Full Stack"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80", // Business/Tech Image
    liveLink: "https://agentivetech.in",
    githubLink: "#",
  },
  {
    title: "Physics Wallah Homepage Clone",
    description: "Pixel-perfect clone of the EdTech platform's homepage. Utilized Tailwind CSS utility classes to achieve a responsive and maintainable codebase.",
    techStack: ["HTML", "Tailwind CSS", "Frontend"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80", // Education/Study Image
    liveLink: "#",
    githubLink: "https://github.com/tapabrata-chatterjee",
  }
];

const importData = async () => {
  try {
    // Clear old data
    await Project.deleteMany();
    console.log('Old Data Destroyed...');

    // Insert new data
    await Project.insertMany(projects);
    console.log('Resume Projects Imported Successfully! 🚀');

    process.exit();
  } catch (error) {
    console.error('Error with data import:', error);
    process.exit(1);
  }
};

importData();