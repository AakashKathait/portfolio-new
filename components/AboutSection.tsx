"use client";
import React from "react";
import { motion } from "framer-motion";
import Tile from "./Tile";

const skills = [
  "Full Stack Development",
  "Responsive Design",
  "REST APIs",
  "Database Management",
  "UI/UX Principles",
  "Version Control (Git)",
  "Problem Solving",
  "Team Collaboration",
];

const techStack = [
  "HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS", // Frontend
  "Node.js", "Express.js", "npm", // Backend
  "MongoDB", "Mongoose", "PostgreSQL", "Prisma", "Supabase", // Database & ORM
];

const chipList = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } },
};
const chip = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const Chips = ({ items, label }: { items: string[]; label: string }) => (
  <motion.ul
    aria-label={label}
    variants={chipList}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    className="flex flex-wrap gap-2"
  >
    {items.map((item) => (
      <motion.li
        key={item}
        variants={chip}
        className="rounded-[10px] bg-tile-muted px-3 py-2 text-sm font-medium text-ink"
      >
        {item}
      </motion.li>
    ))}
  </motion.ul>
);

export const AboutTile = () => (
  <Tile as="section" id="about" className="flex flex-[2_1_620px] flex-col gap-6 bg-tile p-8 sm:p-9">
    <h2 className="font-display text-xl font-bold">About Me</h2>
    <p className="font-display text-[clamp(20px,2.2vw,26px)] font-semibold leading-snug tracking-[-0.02em]">
      Hi! I’m Aakash Kathait, a full stack web developer passionate about building robust, scalable, and user-friendly web applications. I love learning new technologies, solving complex problems, and collaborating with others to create impactful digital experiences.
    </p>
    <div className="mt-auto flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-ink-3">Key Skills</h3>
      <Chips items={skills} label="Key Skills" />
    </div>
  </Tile>
);

export const StackTile = () => (
  <Tile as="section" aria-label="Tech stack" delay={0.1} className="flex flex-[1_1_300px] flex-col justify-center gap-4 bg-tile p-7">
    <Chips items={techStack} label="Tech stack" />
  </Tile>
);
