"use client";
import { MotionConfig } from "framer-motion";
import Header from "../components/Header";
import { IntroTile, PhotoTile } from "../components/Hero";
import { AboutTile, StackTile } from "../components/AboutSection";
import { ProjectsHeading, FeaturedProjectTile, ProjectTiles, ClientTiles } from "../components/ProjectsSection";
import { ContactTile, LinksTile } from "../components/ContactSection";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main className="mx-auto flex max-w-[1200px] flex-wrap gap-4 px-4 pt-2 pb-6 sm:px-6">
        <IntroTile />
        <PhotoTile />
        <AboutTile />
        <StackTile />
        <ProjectsHeading />
        <FeaturedProjectTile />
        <ProjectTiles />
        <ClientTiles />
        <ContactTile />
        <LinksTile />
      </main>
      <footer className="mx-auto max-w-[1200px] px-6 pt-2 pb-10 text-[13px] text-ink-3">
        © {new Date().getFullYear()} Aakash Kathait
      </footer>
    </MotionConfig>
  );
}
