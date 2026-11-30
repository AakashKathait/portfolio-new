"use client";
import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  figure: motion.figure,
};

type TileProps = HTMLMotionProps<"div"> & {
  as?: keyof typeof tags;
  /** Seconds to wait before fading in, for a gentle stagger. */
  delay?: number;
  /** Lift slightly on hover. */
  lift?: boolean;
};

export const ease = [0.22, 1, 0.36, 1] as const;

/** A bento tile: fades up when it scrolls into view and lifts a little on hover. */
const Tile = ({ as = "div", delay = 0, lift = true, className = "", children, ...rest }: TileProps) => {
  const Component = tags[as] as typeof motion.div;
  return (
    <Component
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.7, delay, ease } }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={lift ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className={`min-w-0 rounded-[28px] ${lift ? "tile-hover" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Tile;
