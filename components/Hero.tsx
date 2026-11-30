"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Tile, { ease } from "./Tile";

export const IntroTile = () => (
  <Tile
    as="section"
    id="home"
    lift={false}
    className="flex min-h-[420px] flex-[2_1_620px] flex-col justify-between gap-10 bg-inverse p-8 text-inverse-ink sm:p-10"
  >
    <span className="inline-flex items-center gap-2.5 self-start rounded-full bg-inverse-field px-3.5 py-2 text-[13px] font-semibold">
      <span className="pulse-dot relative size-2 rounded-full bg-accent" aria-hidden="true" />
      Full Stack Web Developer
    </span>
    <div className="flex flex-col gap-5">
      <h1 className="font-display text-[clamp(44px,6.5vw,84px)] font-extrabold leading-[0.95] tracking-[-0.045em]">
        {["Aakash", "Kathait"].map((word, i) => (
          <span key={word} className="block overflow-hidden pb-[0.06em]">
            <motion.span
              className="block"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h1>
      <p className="max-w-[560px] text-base leading-relaxed text-inverse-ink-2 sm:text-[17px]">
        I am a passionate full stack web developer who thrives on learning and mastering new technologies. I continuously expand my skills and strive to understand every detail of the tools I use. My goal is to build robust, scalable, and user-friendly web applications that make a difference.
      </p>
      <a
        href="#projects"
        className="group inline-flex min-h-12 items-center gap-2 self-start rounded-2xl bg-accent px-6 text-[15px] font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
      >
        View My Work
        <svg className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m-6-6l6 6 6-6" />
        </svg>
      </a>
    </div>
  </Tile>
);

export const PhotoTile = () => (
  <Tile
    as="figure"
    delay={0.1}
    className="group relative m-0 min-h-[420px] flex-[1_1_300px] overflow-hidden bg-tile-muted"
  >
    <motion.div
      className="absolute inset-0"
      initial={{ scale: 1.08 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.4, ease }}
    >
      <Image
        src="/profile.jpg"
        alt="Aakash Kathait profile photo"
        fill
        priority
        sizes="(max-width: 960px) 100vw, 380px"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </motion.div>
  </Tile>
);
