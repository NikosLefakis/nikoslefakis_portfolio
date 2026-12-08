"use client";
import { motion } from "framer-motion";
import { reveal } from "@/lib/motion";
import type { ReactNode } from "react";

export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={reveal}
    >
      {children}
    </motion.div>
  );
}
