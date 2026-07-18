"use client"

import { useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Briefcase, Linkedin, Download } from "lucide-react"
import { ExperienceCard } from "@/components/experience-card"
import { experiences, contactInfo, personalInfo } from "@/lib/data"
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function ExperiencePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  })

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      </div>

      <main className="container relative z-10 py-12">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="h-8 w-8 text-primary" />
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">Experience</h1>
          </div>
          <p className="text-muted-foreground text-lg">Internships in full stack web development and modern web applications</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Button asChild className="group transition-smooth hover:bg-primary/90">
              <a href={contactInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                View LinkedIn Profile
              </a>
            </Button>
            <Button asChild variant="outline" className="group transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary">
              <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>

        <div ref={containerRef} className="relative space-y-12 py-8 overflow-hidden">
          {/* Scroll-growing timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-muted/40 -translate-x-1/2">
            <motion.div 
              style={isReducedMotion ? { height: "100%" } : { scaleY, originY: 0 }}
              className="w-full h-full bg-primary origin-top"
            />
          </div>

          {experiences.map((experience, index) => {
            const isLeft = index % 2 === 0
            return (
              <div 
                key={experience.id} 
                className={cn(
                  "relative flex flex-col md:flex-row justify-between items-center w-full",
                  isLeft ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Empty spacer for desktop */}
                <div className="hidden md:block w-5/12" />
                
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full border-4 border-background bg-primary -translate-x-1/2 z-20 flex items-center justify-center">
                  <motion.div 
                    animate={isReducedMotion ? {} : { scale: [1, 1.25, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
                    className="w-2 h-2 bg-background rounded-full" 
                  />
                </div>
                
                {/* Card Container */}
                <motion.div 
                  className="w-full md:w-5/12 pl-10 md:pl-0"
                  initial={isReducedMotion ? {} : { opacity: 0, x: isLeft ? -35 : 35 }}
                  whileInView={isReducedMotion ? {} : { opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="glass-card dark:glass-card-dark rounded-2xl p-4 sm:p-6 lg:p-8 hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-primary/20 relative group overflow-hidden cursor-default">
                    <ExperienceCard experience={experience} />
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}


