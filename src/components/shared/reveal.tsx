"use client";

import type { ReactNode } from "react";
import { m, type Variants } from "framer-motion";

/** Triggers once, slightly before the element is fully visible. Transform and opacity only. */
const viewport = { once: true, amount: 0.15, margin: "0px 0px -6% 0px" } as const;
const ease = [0.2, 0.7, 0.2, 1] as const;

const hidden = { opacity: 0, y: 14 };

const itemVariants: Variants = {
  hidden,
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{
        hidden,
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease, delay } },
      }}
    >
      {children}
    </m.div>
  );
}

interface GroupProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
}

/** Parent that staggers its <RevealItem> children when it scrolls into view. */
export function RevealGroup({ children, className, as = "div" }: GroupProps) {
  const Tag = as === "ul" ? m.ul : m.div;
  return (
    <Tag
      data-reveal
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={groupVariants}
    >
      {children}
    </Tag>
  );
}

interface ItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}

export function RevealItem({ children, className, as = "div" }: ItemProps) {
  const Tag = as === "li" ? m.li : m.div;
  return (
    <Tag className={className} variants={itemVariants}>
      {children}
    </Tag>
  );
}

/** Image wrapper: fades in with a very small scale settle. */
export function RevealMedia({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, scale: 1.03 }}
      whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.7, ease } }}
      viewport={viewport}
    >
      {children}
    </m.div>
  );
}
