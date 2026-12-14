import {
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Palette,
  Server,
  Smartphone,
  Terminal,
  Users,
} from "lucide-react";

import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaLinkedinIn,
  FaThreads,
} from "react-icons/fa6";

type StatType = {
  label: string;
  value: string;
};

export const highlights = [
  { icon: MapPin, text: "Bekasi, Indonesia" },
  { icon: Briefcase, text: "Open for Internship and Freelance" },
  { icon: Monitor, text: "5+ Web Projects" },
  { icon: Users, text: "10+ Organizations & Committees" },
];

export const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "rainadw49@gmail.com",
    href: "mailto:hello@johndoe.dev",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bekasi, Indonesia",
    href: "#",
  },
];

export const socialLinks = [
  { icon: FaGithub, href: "https://github.com/woori10", label: "GitHub" },
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/rainadisa",
    label: "LinkedIn",
  },
  { icon: FaThreads, href: "https://www.threads.net", label: "Threads" },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/raina_disa/",
    label: "Instagram",
  },
];

export type ExperienceItem = {
  type: "work" | "organization";
  title: string;
  organization: string;
  period: string;
  description: string;
  list?: string[];
  technologies?: string[];
  images?: string[];
};

export const workExperiences: ExperienceItem[] = [
  {
    type: "work",
    title: "Full-Stack Developer Intern",
    organization: "BRMP Agroklimat (Kementerian Pertanian)",
    period: "July - Desember 2026",
    description:
      "Developing and maintaining public service web applications (Layanan Agroklimat), implementing responsive frontend user interfaces using Next.js and Tailwind CSS, and handling backend integration and database services.",
    list: [
      "Built a 5-role public service portal for 9 services using Next.js, NestJS, Prisma, and MySQL.",
      "Implemented ticket workflows, JWT auth, equipment stock checks, Cloudinary uploads, and email alerts.",
      "Executed cross-browser QA, security hardening, and k6 load testing (200 users, 0% error rate).",
    ],
    images: ["/experiences/"],
  },
  {
    type: "work",
    title: "Teaching Assistant",
    organization: "IPB University",
    period: "January 2026 - Present",
    description:
      "Assisted students in the Information Systems Project Management course by guiding project planning, documentation, and teamwork collaboration during practical sessions.",
    list: [
      "Assisted lecturers in delivering IT Project Management for 6 months and Software Engineering practical sessions for 6 months.",
      "Guided 60 students in operating Microsoft Project and mentored teams in preparing SRS, SDD, and STD documents.",
      "Supported assignment reviews, course coordination, and academic administration across both courses.",
    ],
    images: ["/experiences/"],
  },
];

export const organizationExperiences: ExperienceItem[] = [
  {
    type: "organization",
    title: "General Treasurer I",
    organization: "Himavo Micro IT 2024/2025",
    period: "Nov 2024 - Nov 2025",
    description:
      "Managed finances for a student association representing three study programs within the Vocational School:  Digital Communication Media, Computer Engineering Technology, and Software Engineering Technology.",
    images: ["/experiences/bendahara_umum.png"],
  },
  {
    type: "organization",
    title: "Head of Event Division",
    organization: "Pemilihan Raya Himavo Micro IT 2024/2025",
    period: "Agustus - Oktober 2024",
    description:
      "Led end-to-end execution of the annual organizational election of the Chairman and Vice Chairman.",
    technologies: ["Research", "AI/ML", "Distributed Systems"],
    images: ["/experiences/ketua_divisi_acara.jpg"],
  },
  {
    type: "organization",
    title: "Head of Documentation Division",
    organization: "IT Festival 2024",
    period: "April - September 2024",
    description:
      "Led documentation for a hackathon event organized by Himavo Micro IT.",
    technologies: ["Computer Science", "Mathematics", "Problem Solving"],
    images: ["/experiences/ketua_divisi_dokumentasi-1.png"],
  },
  {
    type: "organization",
    title: "Volunteer Staff Event Division",
    organization: "POMN Himavo Micro IT 2024",
    period: "Juli - November 2024",
    description:
      "Contributed to POMN 2024 (Program Ormawa Membangun Negeri), a community service program conducted in Leuwiliang Village, Bogor Regency.",
    technologies: ["JavaScript", "PHP", "MySQL", "WordPress"],
    images: [
      "/experiences/volunteer_pomn-1.png",
      "/experiences/volunteer_pomn-2.png",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  ...workExperiences,
  ...organizationExperiences,
];

export const footerSocialLinks = [
  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaThreads, href: "https://www.threads.net", label: "Threads" },
  { icon: Mail, href: "mailto:hello@example.com", label: "Email" },
];

export type ProjectItem = {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: ProjectItem[] = [
  {
    title: "Portal Layanan Agroklimat",
    description:
      "A full-stack web development internship focused on building and maintaining an integrated public service portal to digitalize agroclimate service requests, verification workflows, and state-revenue (e-billing) tracking.",
    image: "/images/project_3.png",
    techStack: ["Next.Js", "TypeScript", "Tailwind", "MySQL"],
    githubUrl: "https://github.com/AbabilPusano/kircompro",
    liveUrl: "https://layanan.agroklimat.id/",
  },
  {
    title: "Tools Management App",
    description:
      "A web development project focused on building an equipment and tools management system to streamline inventory tracking, availability monitoring, and organized record keeping.",
    image: "/images/project_2.jpeg",
    techStack: ["React", "JavaSCript", "Tailwind", "phpMyAdmin"],
    githubUrl: "https://github.com/woori10/project-simipanar",
  },
  {
    title: "Task Management App",
    description:
      "A responsive web development project built with Next.js and Supabase, focused on managing class schedules and college assignments through clean CRUD functionality for daily academic tracking.",
    image: "/images/project_3.jpeg",
    techStack: ["Next.Js", "TypeScript", "Tailwind", "Supabase"],
    githubUrl: "https://github.com/woori10/jadwal-tugas-smst6",
    liveUrl: "https://jadwal-tugas-smst6.vercel.app/dashboard",
  },
  {
    title: "PINTAR (Peminjaman Ruangan)",
    description:
      "A web-based room reservation application built with Google Apps Script, focused on monitoring real-time room availability and streamlining borrowing workflows with user-specific conditional booking rules.",
    image: "/images/project_7.png",
    techStack: ["Google Apps Script", "HTML, CSS, JS"],
    githubUrl: "https://github.com/woori10/website-viskom",
    liveUrl: "https://script.google.com/a/macros/apps.ipb.ac.id/s/AKfycbwTvcbRKPxAu3p8UUfxJRr-iNCKOS7rgn7lSbgeJh3AQh4uJvygmUcoE4M9bbaaHmrRUA/exec",
  },
  {
    title: "Web KIR SMAN 10 Kota Bogor",
    description:
      "A profile website built with Next.js, TypeScript, and Tailwind CSS, focused on presenting the organizational profile, activities, and initiatives of the KIR (Youth Scientific Research) club at SMAN 10 Kota Bogor.",
    image: "/images/project_6.jpeg",
    techStack: ["Next.Js", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/AbabilPusano/kircompro",
  },
  {
    title: "KataHira Learn",
    description:
      "A responsive Next.js web application for learning Japanese, featuring an integrated dictionary and study tools alongside interactive air-writing practice with instant result verification.",
    image: "/images/project_5.jpeg",
    techStack: ["Next.Js", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/woori10/website-viskom",
    liveUrl: "https://katahira-learn.vercel.app/",
  },
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: Code2 },
      { name: "Next.js", icon: Globe },
      { name: "TypeScript", icon: Terminal },
      { name: "Tailwind CSS", icon: Palette },
      { name: "React Native", icon: Smartphone },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Supabase", icon: Server },
      { name: "Express", icon: Layers },
      { name: "MongoDB", icon: Database },
      { name: "PostgreSQL", icon: Database },
      { name: "GraphQL", icon: Cpu },
      { name: "REST APIs", icon: Cloud },
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "Docker", icon: Server },
      { name: "AWS", icon: Cloud },
      { name: "Linux", icon: Terminal },
      { name: "Figma", icon: Palette },
      { name: "CI/CD", icon: Cpu },
    ],
  },
];
