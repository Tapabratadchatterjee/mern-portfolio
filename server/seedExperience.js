const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Experience = require('./models/Experience');
const Education = require('./models/Education');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const experienceData = [
  {
    role: "Web Development Intern",
    company: "Teachnook (IIT Bhubaneswar Collaboration)",
    date: "June 2024 - July 2024",
    description: "Collaborated on advanced web development projects, translating UI/UX designs into functional code. Optimized frontend components for maximum speed and scalability.",
    tech: ["React", "Frontend", "UI/UX"]
  },
  {
    role: "Web Development Intern",
    company: "Prodigy Infotech",
    date: "June 2023 - July 2023",
    description: "Completed a one-month intensive internship focused on full-cycle web development. Assisted in debugging and refining codebases to improve overall site stability.",
    tech: ["HTML/CSS", "JavaScript", "Debugging"]
  }
];

const educationData = [
  {
    degree: "B.Tech in Electronics & Communication (ECE)",
    school: "Jaypee Institute of Information Technology (JIIT)",
    date: "2022 - 2026",
    grade: "Noida, UP"
  },
  {
    degree: "Higher Secondary (Class XII)",
    school: "Ramakrishna Mission Vidyapith (RKMV)",
    date: "2020 - 2021",
    grade: "90.4%"
  }
];

const importData = async () => {
  try {
    // Clear existing data to avoid duplicates
    await Experience.deleteMany();
    await Education.deleteMany();

    // Insert new data
    await Experience.insertMany(experienceData);
    await Education.insertMany(educationData);

    console.log('✅ Experience & Education Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();