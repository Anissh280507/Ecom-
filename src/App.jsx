import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { SignIn, SignUp, UserButton, useAuth, useUser } from "@clerk/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoriesSection from "./components/CategoriesSection";
import CoursesSection from "./components/CoursesSection";
import FeaturesSection from "./components/FeaturesSection";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQSection from "./components/FAQSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import {
  BrainIcon,
  BriefcaseIcon,
  CameraIcon,
  CertificateIcon,
  ChartIcon,
  CodeIcon,
  InfinityIcon,
  PenToolIcon,
  SparklesIcon,
  UsersIcon,
} from "./components/Icons";

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const PURCHASED_COURSES_KEY = "edusphere-purchased-courses";
const COURSE_RESULTS_KEY = "edusphere-course-results";

const getPurchasedCourses = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(PURCHASED_COURSES_KEY) || "[]");
  } catch {
    return [];
  }
};

const markCoursePurchased = (slug) => {
  if (typeof window === "undefined") return;
  const purchased = new Set(getPurchasedCourses());
  purchased.add(slug);
  window.localStorage.setItem(PURCHASED_COURSES_KEY, JSON.stringify([...purchased]));
};

const getCourseResults = () => {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(COURSE_RESULTS_KEY) || "{}");
  } catch {
    return {};
  }
};

const saveCourseResult = (slug, result) => {
  if (typeof window === "undefined") return;
  const results = getCourseResults();
  results[slug] = result;
  window.localStorage.setItem(COURSE_RESULTS_KEY, JSON.stringify(results));
};

const getCourseResult = (slug) => getCourseResults()[slug] || null;

const createCertificateSvg = ({ learnerName, courseTitle, score, issuedOn }) => `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1600" height="1100" viewBox="0 0 1600 1100" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1600" height="1100" rx="40" fill="#EEF4FF"/>
  <rect x="32" y="32" width="1536" height="1036" rx="28" fill="white" stroke="#C7D2FE" stroke-width="4"/>
  <rect x="86" y="86" width="1428" height="928" rx="32" fill="url(#panel)"/>
  <circle cx="1330" cy="210" r="128" fill="url(#accentOne)" opacity="0.95"/>
  <circle cx="280" cy="900" r="150" fill="url(#accentTwo)" opacity="0.95"/>
  <text x="800" y="190" text-anchor="middle" font-family="Poppins, Inter, Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="8" fill="#4F46E5">EDUSPHERE CERTIFICATE</text>
  <text x="800" y="290" text-anchor="middle" font-family="Poppins, Inter, Arial, sans-serif" font-size="74" font-weight="800" fill="#0F172A">Certificate of Completion</text>
  <text x="800" y="390" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="30" fill="#475569">This certifies that</text>
  <text x="800" y="495" text-anchor="middle" font-family="Poppins, Inter, Arial, sans-serif" font-size="68" font-weight="800" fill="#111827">${learnerName}</text>
  <text x="800" y="585" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="30" fill="#475569">has successfully completed the assessment for</text>
  <text x="800" y="675" text-anchor="middle" font-family="Poppins, Inter, Arial, sans-serif" font-size="46" font-weight="700" fill="#312E81">${courseTitle}</text>
  <text x="800" y="745" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="28" fill="#475569">Final score: ${score}/5</text>
  <text x="800" y="795" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="24" fill="#64748B">Issued on ${issuedOn}</text>
  <line x1="250" y1="900" x2="560" y2="900" stroke="#94A3B8" stroke-width="3"/>
  <line x1="1040" y1="900" x2="1350" y2="900" stroke="#94A3B8" stroke-width="3"/>
  <text x="405" y="940" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="24" fill="#0F172A">Student Signature</text>
  <text x="1195" y="940" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="24" fill="#0F172A">EduSphere Academy</text>
  <defs>
    <linearGradient id="panel" x1="86" y1="86" x2="1514" y2="1014" gradientUnits="userSpaceOnUse">
      <stop stop-color="#F8FAFF"/>
      <stop offset="0.5" stop-color="#EEF2FF"/>
      <stop offset="1" stop-color="#E0F2FE"/>
    </linearGradient>
    <linearGradient id="accentOne" x1="1202" y1="82" x2="1458" y2="338" gradientUnits="userSpaceOnUse">
      <stop stop-color="#A78BFA"/>
      <stop offset="1" stop-color="#38BDF8"/>
    </linearGradient>
    <linearGradient id="accentTwo" x1="130" y1="750" x2="430" y2="1050" gradientUnits="userSpaceOnUse">
      <stop stop-color="#38BDF8"/>
      <stop offset="1" stop-color="#818CF8"/>
    </linearGradient>
  </defs>
</svg>`;

const downloadCertificate = ({ learnerName, courseTitle, score, issuedOn, slug }) => {
  const svg = createCertificateSvg({ learnerName, courseTitle, score, issuedOn });
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${slug}-certificate.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const createCourseQuiz = (course) => [
  {
    question: `What is the main goal of the "${course.title}" course?`,
    options: [
      "To replace all classroom learning with live webinars only",
      `To build practical, job-ready skills in ${course.category || course.provider || "modern digital workflows"}`,
      "To focus only on theory without projects",
      "To teach unrelated legacy tools",
    ],
    answer: 1,
  },
  {
    question: "Which learning style best matches this program?",
    options: [
      "Project-based lessons with guided exercises",
      "Random unstructured reading only",
      "One long lecture without checkpoints",
      "Offline-only workbook practice",
    ],
    answer: 0,
  },
  {
    question: `What benefit do students get after finishing ${course.title}?`,
    options: [
      "A guaranteed job offer in 24 hours",
      "Unlimited hardware upgrades",
      "A stronger portfolio and a completion certificate",
      "A permanent waiver from all future tests",
    ],
    answer: 2,
  },
  {
    question: `Which topic is most likely included in ${course.title}?`,
    options: [
      course.topics?.[0] || course.category || course.provider || "Core course concepts",
      "Agricultural land surveying",
      "Marine biology fieldwork",
      "Classical sculpture restoration",
    ],
    answer: 0,
  },
  {
    question: "What is the best way to succeed in this course?",
    options: [
      "Skip the modules and jump straight to the last page",
      "Rely only on memorizing definitions",
      "Follow the curriculum, practice consistently, and complete the assessment",
      "Ignore projects and feedback completely",
    ],
    answer: 2,
  },
];

const makeDetailData = (course, index = 0) => {
  const focus = course.provider || course.category || "EduSphere";

  return {
    ...course,
    slug: course.slug || slugify(course.title),
    heroCopy:
      course.info ||
      `${course.title} helps you build practical, portfolio-ready skills with guided lessons, real-world exercises, and premium student support.`,
    originalPrice: course.originalPrice || "Rs.4,599",
    hours: course.hours || `${14 + index} hours on-demand video`,
    articles: course.articles || `${8 + (index % 5)} articles`,
    resources: course.resources || `${4 + (index % 4)} downloadable resources`,
    language: course.language || "English",
    lastUpdated: course.lastUpdated || "April 2026",
    studentsCount: course.studentsCount || `${12 + index * 3},4${index}8`,
    featuredLabel: course.featuredLabel || "Highest Rated",
    couponCode: course.couponCode || "25BBPMXINACTIVE",
    couponStatus: course.couponStatus || "Applied!",
    outcomes: course.outcomes || [
      `Build practical projects around ${course.title.toLowerCase()} with guided structure and checkpoints.`,
      `Understand the workflows, tools, and best practices used by ${focus} teams in modern learning paths.`,
      `Create portfolio-ready deliverables and communicate your decisions with more confidence.`,
      `Move from beginner-friendly lessons into intermediate execution with reusable templates and exercises.`,
    ],
    topics: course.topics || [
      course.category || course.provider || "Career Skills",
      "Project-Based Learning",
      "Premium Certificate",
      "Career Growth",
    ],
    includes: course.includes || [
      course.hours || `${14 + index} hours on-demand video`,
      "Access on mobile and desktop",
      "Downloadable resources",
      "Certificate of completion",
    ],
    curriculum: course.curriculum || [
      {
        title: "Week 1",
        duration: "4h 20m",
        lectures: [
          `Introduction to ${course.title}`,
          "Core concepts and key frameworks",
          "Hands-on setup and guided walkthrough",
        ],
      },
      {
        title: "Week 2",
        duration: "5h 10m",
        lectures: [
          "Building the first practical project",
          "Improving workflow and problem solving",
          "Using modern tools with confidence",
        ],
      },
      {
        title: "Week 3",
        duration: "4h 45m",
        lectures: [
          "Advanced patterns and best practices",
          "Real-world case study breakdown",
          "Final capstone and completion checklist",
        ],
      },
    ],
  };
};

const categories = [
  { title: "AI & Data", copy: "Build practical AI workflows, prompt systems, and product-ready data skills.", count: "34 courses", icon: BrainIcon },
  { title: "Development", copy: "Master React, full-stack systems, and high-performance web app patterns.", count: "48 courses", icon: CodeIcon },
  { title: "Design", copy: "Learn polished UI systems, motion, brand storytelling, and product thinking.", count: "28 courses", icon: PenToolIcon },
  { title: "Marketing", copy: "Scale audience growth with content strategy, performance, and analytics.", count: "20 courses", icon: ChartIcon },
  { title: "Photography", copy: "Capture, edit, and publish striking visual stories across devices and tools.", count: "16 courses", icon: CameraIcon },
  { title: "Business", copy: "Sharpen leadership, operations, and startup execution with expert frameworks.", count: "22 courses", icon: BriefcaseIcon },
];

const courses = [
  { title: "AI Product Design Sprint", instructor: "By Aisha Karim", rating: "4.9 (1.4k reviews)", price: "$89", category: "Design + AI", badge: "Bestseller", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80" },
  { title: "Modern React from Zero to Scale", instructor: "By Daniel Cho", rating: "4.8 (2.1k reviews)", price: "$72", category: "Development", badge: "", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80" },
  { title: "Brand Storytelling for Creators", instructor: "By Sofia Mendes", rating: "4.9 (980 reviews)", price: "$64", category: "Marketing", badge: "Bestseller", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" },
  { title: "Startup Finance Essentials", instructor: "By Ethan Blake", rating: "4.7 (860 reviews)", price: "$59", category: "Business", badge: "", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80" },
].map((course, index) => makeDetailData(course, index));

const features = [
  { title: "Expert instructors", copy: "Learn directly from operators, designers, and builders with real-world credibility.", icon: UsersIcon },
  { title: "Lifetime access", copy: "Return anytime to revisit lessons, projects, and updates as your goals evolve.", icon: InfinityIcon },
  { title: "Certificates", copy: "Showcase polished completion certificates that strengthen portfolios and resumes.", icon: CertificateIcon },
  { title: "AI recommendations", copy: "Receive thoughtful course suggestions and skill paths based on your progress.", icon: SparklesIcon },
];

const testimonials = [
  { name: "Maya Thompson", role: "Product Designer at Flux", quote: "The platform feels incredibly polished. I joined for one course and ended up building an entire portfolio case study with confidence.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" },
  { name: "Arjun Patel", role: "Frontend Engineer", quote: "EduSphere made learning feel structured without being rigid. The visuals, pacing, and mentorship all felt premium from day one.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80" },
  { name: "Lena Brooks", role: "Growth Marketer", quote: "I loved how quickly I could find relevant lessons and stay motivated. The course curation feels like a startup product, not a content dump.", avatar: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80" },
];

const plans = [
  { title: "Weekly plan", description: "Perfect for students who want a short, focused sprint on one skill or topic.", price: "Rs.499", unit: "/week", cta: "Start weekly access", note: "Pause anytime", featured: false, features: ["Access curated beginner-to-intermediate lessons for 7 days", "Practice with quizzes, projects, and downloadable notes", "Earn a completion certificate for included weekly tracks"] },
  { title: "Monthly plan", description: "Complete multiple courses and build momentum with flexible monthly access.", price: "Rs.2,099", unit: "/month", cta: "Start 7-day free trial", note: "Cancel anytime after your free trial", featured: true, features: ["7-day free trial program for all premium student content", "Access 10,000+ lessons, guided paths, and specialization tracks", "Unlimited certificates after your trial ends", "AI-powered study recommendations and progress planning"] },
  { title: "Annual plan", description: "Save more and learn at your own pace with a full year of premium access.", price: "Rs.13,999", unit: "/year", cta: "Choose annual plan", note: "14-day money-back guarantee", featured: false, features: ["Everything included in the monthly plan", "Best value for long-term exam prep and career growth", "Priority access to new courses, live sessions, and premium events"] },
];

const faqs = [
  { question: "How does the 7-day free trial work?", answer: "You can explore premium courses, learning paths, and AI recommendations for 7 days at no cost. If you keep the monthly plan after the trial, billing starts automatically." },
  { question: "Can I switch between weekly, monthly, and annual plans?", answer: "Yes. Students can upgrade or change plans based on their schedule and learning goals. Your progress stays saved when you move to a different plan." },
  { question: "Do I get certificates with every plan?", answer: "Yes. Weekly plans include certificates for supported tracks, while monthly and annual plans unlock unlimited certificates across eligible premium courses." },
  { question: "Is the annual plan better for long-term learners?", answer: "Usually yes. The annual plan is designed for students who want better value, less interruption, and enough time to complete multiple programs at their own pace." },
];

const dashboardCollections = [
  {
    title: "Learn AI with Google",
    subtitle: "Industry-backed certificates and short practical tracks",
    accent: "from-cyan-600 via-sky-700 to-slate-900",
    courses: [
      { title: "Google AI Professional Certificate", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80", provider: "Google", lessons: "8 modules", level: "Beginner", rating: "4.8", learners: "18k learners", info: "Build job-ready AI foundations, prompting habits, and business use cases with guided labs." },
      { title: "AI for Brainstorming and Planning", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", provider: "Google", lessons: "3 modules", level: "Beginner", rating: "4.7", learners: "9k learners", info: "Turn ideas into outlines, roadmaps, and research plans using practical AI workflows." },
      { title: "AI for Research and Insights", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80", provider: "Google", lessons: "4 modules", level: "Intermediate", rating: "4.9", learners: "11k learners", info: "Summarize reports, compare sources, and extract strategic insights faster with structured prompts." },
      { title: "AI for Writing and Communicating", image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80", provider: "Google", lessons: "5 modules", level: "Beginner", rating: "4.8", learners: "14k learners", info: "Write clearer emails, briefs, and presentations while keeping tone, structure, and accuracy strong." },
    ],
  },
  {
    title: "What to learn next",
    subtitle: "Top courses in Artificial Intelligence",
    accent: "from-indigo-600 via-violet-600 to-fuchsia-600",
    courses: [
      { title: "The AI Engineer Starter Course", image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80", provider: "EduSphere", lessons: "12 modules", level: "Beginner", rating: "4.8", learners: "28k learners", info: "Start with prompting, APIs, evaluation, and small automation projects to become production-ready." },
      { title: "AI for Project Management", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80", provider: "Asana Labs", lessons: "6 modules", level: "Intermediate", rating: "4.7", learners: "13k learners", info: "Use AI to plan sprints, write status updates, and automate routine project coordination tasks." },
      { title: "Complete Full Stack AI Engineering", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80", provider: "Code Forge", lessons: "16 modules", level: "Advanced", rating: "4.9", learners: "19k learners", info: "Ship modern AI apps with vector search, streaming UX, auth, and evaluation loops." },
      { title: "AI Programming in C#", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80", provider: "Microsoft Learn", lessons: "7 modules", level: "Intermediate", rating: "4.6", learners: "7k learners", info: "Build AI-powered .NET apps with orchestration, APIs, and structured outputs." },
      { title: "Full-Stack AI Engineer 2026", image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80", provider: "Future Stack", lessons: "15 modules", level: "Advanced", rating: "4.9", learners: "22k learners", info: "An accelerated roadmap for engineers building scalable, production-grade AI features." },
    ],
  },
  {
    title: "Trending now",
    subtitle: "Fast-growing programs students are bookmarking",
    accent: "from-orange-500 via-pink-500 to-fuchsia-500",
    courses: [
      { title: "AI Agents Crash Track", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80", provider: "Agent Lab", lessons: "5 modules", level: "Intermediate", rating: "4.7", learners: "10k learners", info: "Understand tools, memory, and agent loops with focused experiments and demos." },
      { title: "100 Days of Code + AI", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80", provider: "Code Sprint", lessons: "100 challenges", level: "Beginner", rating: "4.8", learners: "31k learners", info: "Build consistent coding momentum with short daily challenges and AI-assisted feedback." },
      { title: "Generative AI for Beginners", image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80", provider: "Creator Hub", lessons: "8 modules", level: "Beginner", rating: "4.8", learners: "26k learners", info: "Get comfortable with image, text, and idea-generation tools without heavy technical setup." },
      { title: "AWS AI Essentials", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80", provider: "AWS", lessons: "9 modules", level: "Intermediate", rating: "4.7", learners: "16k learners", info: "Learn practical cloud deployment patterns for machine learning and generative AI workloads." },
    ],
  },
  {
    title: "Top courses in Development",
    subtitle: "Build stronger web, app, and product engineering skills",
    accent: "from-emerald-500 via-cyan-500 to-blue-600",
    courses: [
      { title: "AI Code with Vector Agents", image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=900&q=80", provider: "Dev Foundry", lessons: "10 modules", level: "Advanced", rating: "4.8", learners: "12k learners", info: "Combine RAG, agents, and frontend polish into a real production-style learning project." },
      { title: "Claude Code Practical Guide", image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80", provider: "Builder School", lessons: "4 modules", level: "Intermediate", rating: "4.7", learners: "8k learners", info: "Learn how to turn AI assistants into reliable coding partners with strong prompting habits." },
      { title: "AI Builder Starter Kit", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80", provider: "Launchpad", lessons: "11 modules", level: "Beginner", rating: "4.8", learners: "20k learners", info: "Go from idea to prototype with auth, UI, APIs, and AI-assisted shipping workflows." },
      { title: "Complete Full-Stack Web Development", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80", provider: "EduSphere", lessons: "18 modules", level: "Intermediate", rating: "4.9", learners: "35k learners", info: "Cover modern React, backend patterns, routing, data flows, and deployment in one track." },
    ],
  },
  {
    title: "Top courses in Design",
    subtitle: "Interface systems, branding, motion, and visual storytelling",
    accent: "from-pink-500 via-rose-500 to-orange-500",
    courses: [
      { title: "UI UX Design Essentials", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80", provider: "Design Hub", lessons: "9 modules", level: "Beginner", rating: "4.8", learners: "24k learners", info: "Master layout, wireframes, design systems, and usability with portfolio-ready projects." },
      { title: "Graphic Design Masterclass", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80", provider: "Creative Pro", lessons: "13 modules", level: "Intermediate", rating: "4.7", learners: "17k learners", info: "Develop strong visual language across typography, composition, color, and digital campaigns." },
      { title: "Blender Motion for Beginners", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80", provider: "Motion Lab", lessons: "7 modules", level: "Beginner", rating: "4.8", learners: "8k learners", info: "Create stylish 3D scenes, camera moves, and product visuals without a steep learning curve." },
      { title: "Advanced Figma Systems", image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=900&q=80", provider: "Figma Academy", lessons: "10 modules", level: "Advanced", rating: "4.9", learners: "14k learners", info: "Scale team workflows with components, variables, responsive patterns, and polished handoff." },
    ],
  },
  {
    title: "Top courses in Business",
    subtitle: "Leadership, startup thinking, and practical career acceleration",
    accent: "from-amber-500 via-orange-500 to-red-500",
    courses: [
      { title: "Startup Strategy and Execution", image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80", provider: "Scale School", lessons: "8 modules", level: "Intermediate", rating: "4.8", learners: "15k learners", info: "Learn prioritization, GTM thinking, and execution frameworks used by high-growth teams." },
      { title: "Product Management Foundations", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80", provider: "PM Guild", lessons: "11 modules", level: "Beginner", rating: "4.7", learners: "21k learners", info: "Build confidence in discovery, roadmaps, stakeholder communication, and product delivery." },
      { title: "Remote Leadership Playbook", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80", provider: "Lead Better", lessons: "5 modules", level: "Intermediate", rating: "4.6", learners: "9k learners", info: "Improve asynchronous collaboration, meeting culture, and high-trust team management." },
      { title: "Personal Branding for Professionals", image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80", provider: "Career Studio", lessons: "6 modules", level: "Beginner", rating: "4.8", learners: "12k learners", info: "Craft a stronger online presence, clearer positioning, and portfolio story for career growth." },
    ],
  },
  {
    title: "Photography and Video",
    subtitle: "Creative production skills for modern creators",
    accent: "from-slate-700 via-slate-800 to-black",
    courses: [
      { title: "Mobile Photography Pro", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80", provider: "Creator Academy", lessons: "4 modules", level: "Beginner", rating: "4.8", learners: "18k learners", info: "Take sharper, better-lit photos and edit them into polished content using your phone." },
      { title: "Cinematic Video Editing", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80", provider: "Edit Lab", lessons: "9 modules", level: "Intermediate", rating: "4.7", learners: "11k learners", info: "Learn pacing, transitions, color grading, sound design, and storytelling for richer edits." },
      { title: "Lighting for Portrait Shoots", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80", provider: "Photo Craft", lessons: "5 modules", level: "Intermediate", rating: "4.6", learners: "7k learners", info: "Understand light placement, mood, and skin tones for stronger portraits and studio sessions." },
      { title: "Reels and Short-form Content", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80", provider: "Social Studio", lessons: "6 modules", level: "Beginner", rating: "4.8", learners: "19k learners", info: "Plan hooks, scripts, and edits that help your short-form videos feel more polished and engaging." },
    ],
  },
].map((section, sectionIndex) => ({
  ...section,
  courses: section.courses.map((course, courseIndex) => makeDetailData(course, sectionIndex * 10 + courseIndex)),
}));

const allCourses = [...courses, ...dashboardCollections.flatMap((section) => section.courses)];
const courseMap = new Map(allCourses.map((course) => [course.slug, course]));

function usePurchasedCourse(slug) {
  const [isPurchased, setIsPurchased] = useState(() => getPurchasedCourses().includes(slug));
  useEffect(() => {
    const sync = () => setIsPurchased(getPurchasedCourses().includes(slug));
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [slug]);
  return isPurchased;
}

function FakeQrCode({ seed }) {
  const size = 21;
  const cells = [];
  const isFinderCell = (row, col, startRow, startCol) => row >= startRow && row < startRow + 7 && col >= startCol && col < startCol + 7;
  const inFinder = (row, col) => isFinderCell(row, col, 0, 0) || isFinderCell(row, col, 0, size - 7) || isFinderCell(row, col, size - 7, 0);
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      let filled = false;
      if (inFinder(row, col)) {
        const localRow = row < 7 ? row : row - (size - 7);
        const localCol = col < 7 ? col : col - (size - 7);
        const outer = localRow === 0 || localRow === 6 || localCol === 0 || localCol === 6;
        const inner = localRow >= 2 && localRow <= 4 && localCol >= 2 && localCol <= 4;
        filled = outer || inner;
      } else {
        const code = seed.charCodeAt((row * size + col) % seed.length);
        filled = ((row * 13 + col * 17 + code) % 7) < 3;
      }
      cells.push(<div key={`${row}-${col}`} className={filled ? "bg-slate-950 dark:bg-white" : "bg-transparent"} />);
    }
  }
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/70">
      <div className="grid aspect-square w-full grid-cols-[repeat(21,minmax(0,1fr))] gap-[2px] rounded-[18px] bg-white p-2 dark:bg-slate-950">{cells}</div>
      <div className="mt-4 rounded-2xl bg-slate-100 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:bg-white/5 dark:text-slate-400">Scan with any UPI app</div>
    </div>
  );
}

function DashboardCourseCard({ course, large = false }) {
  return (
    <Link to={`/course/${course.slug}`} className="block">
      <article className={`group relative overflow-hidden rounded-[26px] border border-white/60 bg-white/95 shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:border-white/10 dark:bg-slate-900/90 ${large ? "min-h-[360px]" : "min-h-[330px]"}`}>
        <div className={`${large ? "h-48" : "h-40"} overflow-hidden`}>
          <img src={course.image} alt={course.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
            <span>{course.provider}</span><span className="h-1 w-1 rounded-full bg-indigo-300" /><span>{course.level}</span>
          </div>
          <h3 className="mt-3 text-sm font-semibold leading-6 text-slate-900 dark:text-white">{course.title}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">{course.lessons}</span>
            <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[11px] font-medium text-violet-700 dark:bg-violet-500/15 dark:text-violet-200">{course.rating} rating</span>
          </div>
        </div>
        <div className="absolute inset-0 flex translate-y-5 flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-950/15 p-5 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-300">{course.learners}</p>
          <h4 className="mt-2 text-lg font-semibold text-white">{course.title}</h4>
          <p className="mt-3 text-sm leading-6 text-slate-200">{course.info}</p>
          <div className="mt-4 flex items-center gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">{course.lessons}</span>
            <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-200">{course.level}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function DashboardCollection({ section, large = false }) {
  return (
    <section className="rounded-[32px] border border-white/50 bg-white/80 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5 md:p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${section.accent}`} />
          <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">{section.title}</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{section.subtitle}</p>
        </div>
        <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">View all</button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {section.courses.map((course) => <DashboardCourseCard key={course.title} course={course} large={large} />)}
      </div>
    </section>
  );
}

function LandingPage({ darkMode, onToggleTheme }) {
  return (
    <div className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[8%] top-32 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/10" />
        <div className="absolute right-[10%] top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-500/10" />
        <div className="absolute bottom-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>
      <Navbar darkMode={darkMode} onToggleTheme={onToggleTheme} />
      <main>
        <Hero />
        <CategoriesSection categories={categories} />
        <CoursesSection courses={courses} />
        <FeaturesSection features={features} />
        <PricingSection plans={plans} />
        <TestimonialsSection testimonials={testimonials} />
        <FAQSection faqs={faqs} />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="section-shell flex min-h-screen items-center justify-center py-10">
      <div className="grid w-full max-w-6xl gap-8 overflow-hidden rounded-[40px] border border-white/50 bg-white/80 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5 lg:grid-cols-[1fr_460px] lg:p-8">
        <div className="hidden rounded-[32px] bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-10 text-white lg:block">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-200">EduSphere Access</p>
          <h1 className="mt-6 text-4xl font-bold leading-tight">{title}</h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">{subtitle}</p>
        </div>
        <div className="flex items-center justify-center rounded-[32px] bg-white/85 p-4 dark:bg-slate-950/60">{children}</div>
      </div>
    </div>
  );
}

function SignInPage() {
  return (
    <AuthLayout title="Welcome back to your learning journey" subtitle="Sign in with Clerk to continue your courses, access saved progress, and jump into your personal dashboard.">
      <SignIn path="/sign-in" routing="path" signUpUrl="/sign-up" forceRedirectUrl="/dashboard" />
    </AuthLayout>
  );
}

function SignUpPage() {
  return (
    <AuthLayout title="Create your EduSphere student account" subtitle="Sign up to unlock the 7-day free trial, premium plans, and a personalized dashboard powered by Clerk authentication.">
      <SignUp path="/sign-up" routing="path" signInUrl="/sign-in" forceRedirectUrl="/dashboard" />
    </AuthLayout>
  );
}

function DashboardPage() {
  const { user } = useUser();
  return (
    <div className="section-shell min-h-screen py-6 md:py-8">
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-4 rounded-[30px] border border-white/50 bg-white/80 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">{(user?.firstName?.[0] || "L").toUpperCase()}</div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back, {user?.firstName || "Learner"}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Pick up where you left off and explore your next best course.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">Back to home</Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        </header>

        <section className="overflow-hidden rounded-[34px] border border-white/50 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900">
          <div className="grid items-center gap-8 px-6 py-8 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-600 dark:text-violet-300">Continue your premium journey</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 dark:text-white">Subscribe to the best of EduSphere</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">With Premium Plus, you get access to 10,000+ of our top-rated courses in tech, business, and design, with guided weekly plans and certificates.</p>
            </div>
            <div className="relative min-h-[280px] overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,#c4b5fd_0%,#7dd3fc_40%,#ffffff_100%)] dark:bg-[linear-gradient(135deg,#312e81_0%,#0f766e_45%,#111827_100%)]">
              <div className="absolute -right-10 bottom-0 h-[92%] w-[62%] rounded-t-full bg-[radial-gradient(circle_at_top,#ffffff_0%,#f9a8d4_30%,#f97316_100%)] opacity-90 blur-[2px]" />
              <div className="absolute left-6 top-6 rounded-[24px] bg-white/80 p-4 shadow-lg backdrop-blur dark:bg-slate-950/50">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Monthly plan</p>
                <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">7-day free trial active</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">4 courses in progress and new picks waiting for you.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-3">
          {[{ title: "Current plan", value: "Premium Plus", copy: "Monthly plan with active free trial" }, { title: "Learning streak", value: "18 days", copy: "You are staying consistent this month" }, { title: "Saved certificates", value: "12", copy: "Shareable achievements ready to export" }].map((card) => (
            <div key={card.title} className="rounded-[26px] border border-white/50 bg-white/80 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5">
              <p className="text-sm text-slate-500 dark:text-slate-400">{card.title}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">{card.value}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{card.copy}</p>
            </div>
          ))}
        </div>

        <DashboardCollection section={dashboardCollections[0]} large />
        {dashboardCollections.slice(1).map((section) => <DashboardCollection key={section.title} section={section} />)}
      </div>
    </div>
  );
}

function CourseDetailPage() {
  const { slug } = useParams();
  const course = courseMap.get(slug);
  const isPurchased = usePurchasedCourse(slug);
  if (!course) return <Navigate to="/" replace />;

  return (
    <div className="section-shell min-h-screen py-8">
      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">
                <span>{course.category || course.provider}</span><span className="h-1 w-1 rounded-full bg-indigo-300" /><span>{course.level}</span><span className="h-1 w-1 rounded-full bg-indigo-300" /><span>{course.language}</span>
              </div>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight text-slate-900 dark:text-white md:text-5xl">{course.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">{course.heroCopy}</p>
            </div>
            <Link to="/dashboard" className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">Back to dashboard</Link>
          </div>

          <section className="overflow-hidden rounded-[32px] border border-white/50 bg-white shadow-soft dark:border-white/10 dark:bg-slate-900">
            <div className="relative h-[320px] overflow-hidden">
              <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-300">Preview this course</p>
                  <p className="mt-2 text-2xl font-bold text-white">{course.provider || "EduSphere"}</p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-slate-900 shadow-xl">▶</div>
              </div>
            </div>
          </section>

          <section className="rounded-[30px] border border-white/50 bg-white/85 p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">What you'll learn</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {course.outcomes.map((item) => (
                <div key={item} className="rounded-[22px] border border-slate-200/80 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-900/40">
                  <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[30px] border border-white/50 bg-white/85 p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Course content</h2>
            <div className="mt-6 space-y-4">
              {course.curriculum.map((section) => (
                <details key={section.title} className="rounded-[22px] border border-slate-200/80 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-900/40" open>
                  <summary className="cursor-pointer list-none text-base font-semibold text-slate-900 marker:hidden dark:text-white">
                    {section.title}
                    <span className="ml-3 text-sm font-normal text-slate-500 dark:text-slate-400">{section.duration}</span>
                  </summary>
                  <div className="mt-4 space-y-3">
                    {section.lectures.map((lecture, index) => (
                      <div key={lecture} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm dark:border-white/5 dark:bg-slate-950/60">
                        <span className="text-slate-700 dark:text-slate-300">Day {index + 1} • {lecture}</span>
                        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">Preview</span>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-[30px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">Subscribe and save</p>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">{course.price}</span>
              <span className="pb-1 text-sm text-slate-500 dark:text-slate-400">/month</span>
            </div>
            <p className="mt-2 text-sm text-slate-500 line-through dark:text-slate-400">{course.originalPrice}</p>
            {isPurchased ? (
              <Link to={`/course/${course.slug}/learn`} className="mt-6 block w-full rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-5 py-3 text-center text-sm font-semibold text-white shadow-glow">Open course</Link>
            ) : (
              <Link to={`/course/${course.slug}/checkout`} className="mt-6 block w-full rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-5 py-3 text-center text-sm font-semibold text-white shadow-glow">Start subscription</Link>
            )}
          </section>

          <section className="rounded-[30px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Apply Coupon</h3>
            </div>
            <div className="mt-5 flex gap-3">
              <input type="text" placeholder="Enter Coupon" className="min-w-0 flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/50" />
              <button className="rounded-2xl border border-violet-500 px-5 py-3 text-sm font-semibold text-violet-700 dark:text-violet-200">Apply</button>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 dark:border-emerald-400/20 dark:bg-emerald-500/10">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{course.couponCode}</span>
              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">{course.couponStatus}</span>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function CheckoutPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const course = courseMap.get(slug);
  const isPurchased = usePurchasedCourse(slug);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [transactionState, setTransactionState] = useState("idle");
  if (!course) return <Navigate to="/" replace />;
  if (isPurchased) return <Navigate to={`/course/${course.slug}/learn`} replace />;

  const completeTransaction = () => {
    setTransactionState("processing");
    window.setTimeout(() => {
      markCoursePurchased(course.slug);
      setTransactionState("success");
      window.setTimeout(() => navigate(`/course/${course.slug}/learn`), 1400);
    }, 1600);
  };

  return (
    <div className="section-shell min-h-screen py-8">
      <div className="rounded-[36px] border border-white/50 bg-white/90 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/80">
        <div className="grid gap-0 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="p-6 md:p-8 xl:p-10">
            <div className="flex items-center justify-between gap-4">
              <div><p className="text-sm font-semibold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-300">Checkout</p><h1 className="mt-3 text-4xl font-bold text-slate-900 dark:text-white">Complete your purchase</h1></div>
              <Link to={`/course/${course.slug}`} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">Back to course</Link>
            </div>
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Payment method</h2>
              <div className="mt-5 overflow-hidden rounded-[24px] border border-slate-200 dark:border-white/10">
                {["UPI", "Cards", "Net Banking", "Mobile Wallets"].map((method) => {
                  const active = paymentMethod === method;
                  return (
                    <div key={method} className="border-b border-slate-200 bg-white last:border-b-0 dark:border-white/10 dark:bg-slate-950/40">
                      <button type="button" onClick={() => setPaymentMethod(method)} className="flex w-full items-center gap-4 px-5 py-4 text-left">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${active ? "border-violet-500 text-violet-600" : "border-slate-400 text-transparent"}`}>•</span>
                        <p className="text-xl font-semibold text-slate-900 dark:text-white">{method}</p>
                      </button>
                      {active && method === "UPI" ? (
                        <div className="border-t border-slate-200 px-5 py-5 dark:border-white/10">
                          <div className="grid gap-5 rounded-[22px] border border-violet-200 bg-violet-50/80 p-5 dark:border-violet-400/20 dark:bg-violet-500/10 md:grid-cols-[180px_1fr]">
                            <FakeQrCode seed={`${course.slug}-upi-payment`} />
                            <div className="text-sm text-slate-600 dark:text-slate-300">
                              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">UPI transaction</p>
                              <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">Fake QR payment ready</p>
                              <p className="mt-2">Scan this generated QR with any UPI app, or just press proceed to simulate a successful payment.</p>
                            </div>
                          </div>
                        </div>
                      ) : null}
                      {active && method === "Cards" ? (
                        <div className="grid gap-4 border-t border-slate-200 px-5 py-5 md:grid-cols-2 dark:border-white/10">
                          <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/40" placeholder="Card number" />
                          <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/40" placeholder="Name on card" />
                          <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/40" placeholder="MM / YY" />
                          <input className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-950/40" placeholder="CVV" />
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="border-t border-slate-200 bg-slate-50/80 p-6 dark:border-white/10 dark:bg-slate-950/60 xl:border-l xl:border-t-0 xl:p-10">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Order summary</h2>
            <div className="mt-6 text-3xl font-bold text-slate-900 dark:text-white">{course.price}</div>
            {transactionState === "success" ? (
              <div className="mt-6 rounded-[26px] border border-emerald-200 bg-emerald-50 p-5 text-center dark:border-emerald-400/20 dark:bg-emerald-500/10">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">Payment successful</p>
                <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">{paymentMethod} transaction completed</p>
              </div>
            ) : (
              <button type="button" onClick={completeTransaction} disabled={transactionState === "processing"} className="mt-6 w-full rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-5 py-4 text-lg font-semibold text-white shadow-glow disabled:opacity-80">
                {transactionState === "processing" ? `Processing ${paymentMethod} transaction...` : "Proceed"}
              </button>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

function CoursePlayerPage() {
  const { slug } = useParams();
  const course = courseMap.get(slug);
  const isPurchased = usePurchasedCourse(slug);
  const result = getCourseResult(slug);
  if (!course) return <Navigate to="/" replace />;
  if (!isPurchased) return <Navigate to={`/course/${course.slug}`} replace />;
  return (
    <div className="section-shell min-h-screen py-8">
      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[34px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">Course unlocked</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900 dark:text-white">{course.title}</h1>
          <div className="mt-6 overflow-hidden rounded-[28px] bg-slate-950">
            <div className="relative h-[360px]">
              <img src={course.image} alt={course.title} className="h-full w-full object-cover opacity-45" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-2xl font-bold text-slate-900 shadow-xl">▶</div>
                <p className="mt-5 text-2xl font-bold">Now playing</p>
                <p className="mt-2 text-sm text-slate-200">Lesson 1 • Introduction to {course.title}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link to={`/course/${course.slug}/test`} className="rounded-2xl bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:scale-[1.02]">
              {result ? "Retake final test" : "Take final test"}
            </Link>
            {result ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/90 px-5 py-3 text-sm text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-200">
                Latest score: <span className="font-semibold">{result.score}/5</span> on {result.completedAt}
              </div>
            ) : null}
          </div>
        </div>
        <aside className="rounded-[34px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Course content</h2>
          <div className="mt-5 space-y-4">
            {course.curriculum.map((section) => (
              <div key={section.title} className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-950/50">
                <p className="font-semibold text-slate-900 dark:text-white">{section.title}</p>
                <div className="mt-3 space-y-2">
                  {section.lectures.map((lecture, index) => (
                    <div key={lecture} className={`rounded-2xl px-4 py-3 text-sm ${index === 0 ? "bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 text-white" : "bg-white text-slate-700 dark:bg-slate-900 dark:text-slate-300"}`}>
                      Lesson {index + 1} • {lecture}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

function CourseTestPage() {
  const { slug } = useParams();
  const { user } = useUser();
  const course = courseMap.get(slug);
  const isPurchased = usePurchasedCourse(slug);
  const quiz = course ? createCourseQuiz(course) : [];
  const existingResult = getCourseResult(slug);
  const [answers, setAnswers] = useState(Array(quiz.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(300);
  const [submitted, setSubmitted] = useState(Boolean(existingResult));
  const [result, setResult] = useState(existingResult);

  useEffect(() => {
    if (!course || submitted) return undefined;
    if (timeLeft <= 0) {
      const score = answers.reduce((total, answer, index) => total + (answer === quiz[index].answer ? 1 : 0), 0);
      const completedAt = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
      const nextResult = { score, total: quiz.length, completedAt };
      saveCourseResult(slug, nextResult);
      setResult(nextResult);
      setSubmitted(true);
      return undefined;
    }

    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [answers, course, quiz, slug, submitted, timeLeft]);

  if (!course) return <Navigate to="/" replace />;
  if (!isPurchased) return <Navigate to={`/course/${course.slug}`} replace />;

  const learnerName = user?.fullName || user?.firstName || "Anish Tawade";
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  const submitTest = () => {
    const score = answers.reduce((total, answer, index) => total + (answer === quiz[index].answer ? 1 : 0), 0);
    const completedAt = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    const nextResult = { score, total: quiz.length, completedAt };
    saveCourseResult(slug, nextResult);
    setResult(nextResult);
    setSubmitted(true);
  };

  const retryTest = () => {
    setAnswers(Array(quiz.length).fill(null));
    setTimeLeft(300);
    setSubmitted(false);
    setResult(null);
  };

  return (
    <div className="section-shell min-h-screen py-8">
      <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <div className="rounded-[34px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">Final assessment</p>
                <h1 className="mt-3 text-4xl font-bold text-slate-900 dark:text-white">5-question test for {course.title}</h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">Complete the assessment within 5 minutes to generate your certificate. Your score will be shown immediately after submission.</p>
              </div>
              <div className="rounded-[24px] border border-violet-200 bg-violet-50 px-5 py-4 text-center dark:border-violet-400/20 dark:bg-violet-500/10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">Timer</p>
                <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{minutes}:{seconds}</p>
              </div>
            </div>
          </div>

          {!submitted ? (
            <div className="space-y-5">
              {quiz.map((item, questionIndex) => (
                <section key={item.question} className="rounded-[30px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-300">Question {questionIndex + 1}</p>
                  <h2 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{item.question}</h2>
                  <div className="mt-5 grid gap-3">
                    {item.options.map((option, optionIndex) => {
                      const selected = answers[questionIndex] === optionIndex;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setAnswers((current) => current.map((value, index) => (index === questionIndex ? optionIndex : value)))}
                          className={`rounded-2xl border px-4 py-4 text-left text-sm transition-all duration-300 ${
                            selected
                              ? "border-violet-500 bg-gradient-to-r from-violet-500/10 to-sky-500/10 text-slate-900 shadow-md dark:text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-300 hover:bg-violet-50 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:bg-white/10"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}

              <div className="flex flex-wrap gap-4">
                <button type="button" onClick={submitTest} className="rounded-2xl bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-glow">
                  Submit test
                </button>
                <Link to={`/course/${course.slug}/learn`} className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                  Back to course
                </Link>
              </div>
            </div>
          ) : (
            <section className="rounded-[34px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">Assessment complete</p>
              <h2 className="mt-3 text-4xl font-bold text-slate-900 dark:text-white">Your score: {result?.score}/{result?.total}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Nice work, {learnerName}. Your certificate for {course.title} is ready to download.</p>

              <div className="mt-8 overflow-hidden rounded-[32px] border border-indigo-100 bg-[linear-gradient(135deg,#f8fbff_0%,#eef2ff_50%,#e0f2fe_100%)] p-8 shadow-inner dark:border-indigo-400/15 dark:bg-[linear-gradient(135deg,#111827_0%,#1e1b4b_55%,#0f172a_100%)]">
                <p className="text-center text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-300">EduSphere Certificate</p>
                <h3 className="mt-4 text-center text-3xl font-bold text-slate-900 dark:text-white">Certificate of Completion</h3>
                <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">Presented to</p>
                <p className="mt-3 text-center text-4xl font-bold text-slate-900 dark:text-white">{learnerName}</p>
                <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">for successfully completing</p>
                <p className="mt-3 text-center text-2xl font-semibold text-indigo-700 dark:text-indigo-300">{course.title}</p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-600 dark:text-slate-300">
                  <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 dark:border-white/10 dark:bg-white/5">Learner: {learnerName}</span>
                  <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 dark:border-white/10 dark:bg-white/5">Score: {result?.score}/{result?.total}</span>
                  <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 dark:border-white/10 dark:bg-white/5">Issued: {result?.completedAt}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() =>
                    downloadCertificate({
                      learnerName,
                      courseTitle: course.title,
                      score: result?.score,
                      issuedOn: result?.completedAt,
                      slug: course.slug,
                    })
                  }
                  className="rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-glow"
                >
                  Download certificate
                </button>
                <button type="button" onClick={retryTest} className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                  Retake test
                </button>
                <Link to={`/course/${course.slug}/learn`} className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                  Back to course
                </Link>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <section className="rounded-[34px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Test guidelines</h2>
            <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              <p>1. You have 5 minutes to answer all 5 questions.</p>
              <p>2. Each question carries 1 mark.</p>
              <p>3. Your score is revealed instantly once you submit or the timer ends.</p>
              <p>4. A downloadable certificate is generated at the end with your name and the course title.</p>
            </div>
          </section>
          <section className="rounded-[34px] border border-white/50 bg-white/90 p-6 shadow-soft dark:border-white/10 dark:bg-slate-900/70">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Assessment details</h2>
            <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/50">Course: {course.title}</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/50">Student: {learnerName}</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/50">Questions: {quiz.length}</div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/50">Duration: 5 minutes</div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function ProtectedDashboard() {
  const { isLoaded, isSignedIn } = useAuth();
  if (!isLoaded) return null;
  if (!isSignedIn) return <Navigate to="/sign-in" replace />;
  return <DashboardPage />;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <Routes>
      <Route path="/" element={<LandingPage darkMode={darkMode} onToggleTheme={() => setDarkMode((value) => !value)} />} />
      <Route path="/course/:slug" element={<CourseDetailPage />} />
      <Route path="/course/:slug/checkout" element={<CheckoutPage />} />
      <Route path="/course/:slug/learn" element={<CoursePlayerPage />} />
      <Route path="/course/:slug/test" element={<CourseTestPage />} />
      <Route path="/sign-in/*" element={<SignInPage />} />
      <Route path="/sign-up/*" element={<SignUpPage />} />
      <Route path="/dashboard" element={<ProtectedDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
