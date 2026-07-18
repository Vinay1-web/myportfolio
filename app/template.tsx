"use client"

import { motion, useReducedMotion } from "framer-motion"

export default function Template({ children }: { children: React.ReactNode }) {
  const isReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={isReducedMotion ? {} : { opacity: 0, y: 12 }}
      animate={isReducedMotion ? {} : { opacity: 1, y: 0 }}
      transition={{ ease: "easeInOut", duration: 0.4 }}
    >
      {children}
    </motion.div>
  )
}
