import { type Job } from "../types/job";

export const jobs: Job[] = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Tehran",
    type: "Full-time",
    remote: true,
    skills: ["React", "TypeScript", "CSS"],
  },

  {
    id: 2,
    title: "React Developer",
    company: "Digital Studio",
    location: "Tehran",
    type: "Full-time",
    remote: false,
    skills: ["React", "Redux", "JavaScript"],
  },

  {
    id: 3,
    title: "Junior Frontend Developer",
    company: "Startup Hub",
    location: "Remote",
    type: "Part-time",
    remote: true,
    skills: ["React", "JavaScript"],
  },

  {
    id: 4,
    title: "Frontend Intern",
    company: "Shopify",
    location: "Shiraz",
    type: "Part-time",
    remote: false,
    skills: ["HTML", "CSS"],
  },
];
