"use client";
import React from "react";
import Image from "next/image";
import Tile from "./Tile";

type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image: string;
  alt: string;
};

const featured: Project = {
  title: "Vault — Beat Store",
  description: "A full-stack store where a music producer sells beats: license tiers and exclusive buy-out offers, Razorpay checkout, instant downloads with auto-generated license PDFs, a persistent audio player, and a “Studio” dashboard to manage beats, orders and coupons.",
  tech: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Razorpay"],
  demo: "https://citeop-vault.vercel.app",
  image: "/beatstore.png",
  alt: "Screenshot of the Vault beat store home page",
};

const projects: Project[] = [
  {
    title: "Royal Seoul House",
    description: "A modern restaurant website for Royal Seoul House, featuring menu, reservations, and more. Deployed live.",
    tech: ["React.js", "Next.js", "Tailwind CSS"],
    github: "https://github.com/AakashKathait/r-s-h",
    demo: "https://royalseoulhouse.com",
    image: "/royal-seoul-house.png",
    alt: "Screenshot of Royal Seoul House website UI",
  },
  {
    title: "Students List App",
    description: "A web app to manage and display a list of students. Features add, remove, and view functionalities.",
    tech: ["JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/AakashKathait/students-list-app",
    demo: "https://aakashkathait.github.io/students-list-app/",
    image: "/students-list-app.png",
    alt: "Screenshot of Students List App UI",
  },
  {
    title: "Tic-Tac-Toe",
    description: "A classic Tic-Tac-Toe game built with JavaScript. Play against a friend and enjoy a simple, interactive UI.",
    tech: ["JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/AakashKathait/Tic-Tac-Toe",
    demo: "https://aakashkathait.github.io/Tic-Tac-Toe/",
    image: "/tic-tac-toe.png",
    alt: "Screenshot of Tic-Tac-Toe project UI",
  },
];

const Arrow = () => (
  <svg
    className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M8 7h9v9" />
  </svg>
);

const Links = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-4 text-sm font-semibold">
    {project.demo && (
      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="group/link inline-flex min-h-11 items-center gap-1.5 text-ink hover:text-accent">
        Live Demo <Arrow />
      </a>
    )}
    {project.github && (
      <a href={project.github} target="_blank" rel="noopener noreferrer" className="group/link inline-flex min-h-11 items-center gap-1.5 text-ink hover:text-accent">
        GitHub <Arrow />
      </a>
    )}
  </div>
);

const Tech = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <li key={t} className="rounded-lg bg-tile-muted px-2.5 py-1 text-xs font-medium text-ink-2">
        {t}
      </li>
    ))}
  </ul>
);

const Screenshot = ({ project, sizes, className = "aspect-[16/10] w-full" }: { project: Project; sizes: string; className?: string }) => (
  <div className={`relative overflow-hidden rounded-[18px] bg-tile-muted ${className}`}>
    <Image
      src={project.image}
      alt={project.alt}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  </div>
);

export const ProjectsHeading = () => (
  <Tile as="div" lift={false} id="projects" className="flex flex-[1_1_100%] flex-wrap items-end justify-between gap-2 px-2 pt-10 pb-1">
    <h2 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold tracking-[-0.04em]">Projects</h2>
    <p className="text-[15px] text-ink-3">Here are some of the web development projects I’ve worked on recently.</p>
  </Tile>
);

export const FeaturedProjectTile = () => (
  <Tile as="article" className="group flex flex-[1_1_100%] flex-wrap items-center gap-6 bg-tile p-4">
    <Screenshot project={featured} sizes="(max-width: 960px) 100vw, 680px" className="aspect-[16/9] min-w-0 flex-[3_1_480px]" />
    <div className="flex min-w-0 flex-[2_1_320px] flex-col gap-3 px-3 pb-2 sm:pr-6">
      <h3 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em]">{featured.title}</h3>
      <p className="text-[15px] leading-relaxed text-ink-2">{featured.description}</p>
      <Tech items={featured.tech} />
      <Links project={featured} />
    </div>
  </Tile>
);

export const ProjectTiles = () => (
  <>
    {projects.map((project, i) => (
      <Tile key={project.title} as="article" delay={(i % 3) * 0.08} className="group flex flex-[1_1_300px] flex-col gap-4 bg-tile p-3.5">
        <Screenshot project={project} sizes="(max-width: 960px) 100vw, 380px" />
        <div className="flex flex-1 flex-col gap-2.5 px-2.5 pb-1.5">
          <h3 className="font-display text-[21px] font-bold tracking-[-0.02em]">{project.title}</h3>
          <p className="text-sm leading-relaxed text-ink-2">{project.description}</p>
          <Tech items={project.tech} />
          <div className="mt-auto">
            <Links project={project} />
          </div>
        </div>
      </Tile>
    ))}
  </>
);
