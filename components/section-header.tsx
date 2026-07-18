"use client"

import { LucideIcon } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"

interface SectionHeaderProps {
  icon: LucideIcon
  title: string
}

export function SectionHeader({ icon: Icon, title }: SectionHeaderProps) {
  const isReducedMotion = useReducedMotion()

  return (
    <motion.div 
      initial={isReducedMotion ? {} : { opacity: 0, x: -20 }}
      whileInView={isReducedMotion ? {} : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-3 mb-8 group"
    >
      <motion.div
        whileHover={isReducedMotion ? {} : { rotate: 15, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300, damping: 10 }}
      >
        <Icon className="h-6 w-6 text-primary" />
      </motion.div>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
        {title}
      </h2>
    </motion.div>
  )
}


