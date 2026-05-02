"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface RevealWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Translate distance in px before reveal (default 24) */
  distance?: number;
}

export default function RevealWrapper({
  children,
  className,
  delay = 0,
  distance = 24,
}: RevealWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: distance }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 0.84, 0.32, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
