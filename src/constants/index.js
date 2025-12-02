import {
  novalearn,
  ponggame,
  portfolio,
  backend,
  creator,
  coursera,
  hr,
  cp,
  fcc,
  mobile,
  web,
  ideas,
  concepts,
  designs,
  code,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievement",
    title: "Achievement",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Developer",
    icon: web,
  },
  {
    title: "Web Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Full Stack Web Developer",
    icon: creator,
  },
];

const achievements = [
  {
    title: ["Certifications"],
    company_name: "CodeHelp",
    icon: fcc,
    iconBg: "#383E56",
    date: "May 2024",
    points: ["MERN STACK BOOTCAMP", "DSA BOOTCAMP"],
    credential: [
      "https://github.com/vedantghorpade1/certificate/blob/main/1723097691106-certificate%20(3).png",
      "https://github.com/vedantghorpade1/certificate/blob/main/1723097691106-certificate%20(3).png",
    ],
  },
  {
    title: ["LEETCODE"],
    company_name: "leetcode",
    icon: hr,
    iconBg: "#E6DEDD",
    date: "Nov 2024",
    points: [
      " Compatative Programing",
      "LeetCode 50 Days Badge",
      "LeetCode Weakly Challange Certification",
     
    ],
    credential: [
      "https://leetcode.com/u/vedantghorpade50/",
      "https://leetcode.com/medal/?showImg=0&id=8181527&isLevel=false",
      "https://leetcode.com/u/vedantghorpade50/",
 
    ],
  },
  {
    title: [" Virtual Internship"],
    company_name: "NinjaByte Internship",
    icon: cp,
    iconBg: "#383E56",
    date: "Apr 2024",
    points: [" NinjaBytes Internship Certificate "],
    credential: [
      "https://github.com/vedantghorpade1/NinjaBytes-Certifiacte/blob/main/internship.jpg",
      
    ],
  },
  {
    title: ["Paid Internship (10k)"],
    company_name: "BackTick Labs",
    icon: coursera,
    iconBg: "#0056d2",
    date: "Oct-2025-Ongoing",
    points: ["Full Stack Devloper At BackTick Labs"],
    credential: ["https://github.com/vedantghorpade1/Back-Ticks-Offer/blob/main/Vedant_Offer_Letter.pdf"],
  },
];

const testimonials = [
  {
    testimonial:
      "Vedant transformed our platform with clean, scalable, and high-performance code. His work exceeded expectations.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Backtick Labs",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "Vedant is extremely reliable and truly cares about delivering impactful results. His full-stack expertise made a huge difference in our project.",
    name: "Chris Brown",
    designation: "COO",
    company: "NinjaBytes Tech Solutions",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Vedant optimized our system performance and improved efficiency across our workflows. His technical depth is impressive!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "Freelance Client",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "The Pune Caters",
    description:
     "A high-performance catering platform built using Next.js App Router and Bun. Features a secure booking backend, optimized routing, and a fully responsive UI.",
    tags: [
      {
        name: "node",
        color: "blue-text-gradient",
      },
      {
        name: "bun",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "violet-text-gradient",
      },
      {
        name: "nextjs",
        color: "orange-text-gradient",
      },
    ],
    image:ponggame,
    source_code_link: "https://nova-learn-jayant.vercel.app/",
  },
  {
    name: "AI Voice Agent Platform",
    description:
      "An enterprise-grade AI voice agent platform with real-time sentiment analysis, call logs, dashboards, and CRM sync capabilities.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "bun",
        color: "green-text-gradient",
      },
      {
        name: "TypeScript",
        color: "pink-text-gradient",
      },
    ],
    image:  novalearn ,
    source_code_link: "https://github.com/Jayant-1/Multiplayer_Pong_Game",
  },
  {
    name: "Justice Support Now",
    description:
       "A legal-tech lead generation platform with automated case evaluation workflows and Google Ads tracking integration for ROI monitoring.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "framer-motion",
        color: "pink-text-gradient",
      },
      {
        name: "nextjs",
        color: "orange-text-gradient",
      },
      {
        name: "nodejs",
        color: "violet-text-gradient",
      },
    ],
    image: portfolio,
    source_code_link: "https://jayantpotdar.vercel.app/",
  },
  
];

const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  {
    text: "Concepts",
    imgPath: concepts,
    font: "'Courier New', Courier, monospace",
  },
  {
    text: "Designs",
    imgPath: designs,
    font: "'Times New Roman', Times, serif",
  },
  { text: "Code", imgPath: code, font: "'Fira Mono', monospace" },
  {
    text: "Ideas",
    imgPath: ideas,
    font: "'Comic Sans MS', cursive, sans-serif",
  },
  { text: "Concepts", imgPath: concepts, font: "'Roboto', sans-serif" },
  { text: "Designs", imgPath: designs, font: "'Georgia', serif" },
  { text: "Code", imgPath: code, font: "'Source Code Pro', monospace" },
];

export { achievements, projects, services, testimonials, words };
