"use client"

import { useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, GraduationCap, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { educations } from "@/lib/data"
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

export default function EducationPage() {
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
        <div className="absolute top-40 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <main className="container relative z-10 py-12">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              animate={isReducedMotion ? {} : { y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <GraduationCap className="h-8 w-8 text-primary" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">Education</h1>
          </div>
          <p className="text-muted-foreground text-lg">Academic background and qualifications</p>
        </div>

        <div ref={containerRef} className="relative space-y-12 py-8 overflow-hidden">
          {/* Scroll timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-muted/40 -translate-x-1/2">
            <motion.div 
              style={isReducedMotion ? { height: "100%" } : { scaleY, originY: 0 }}
              className="w-full h-full bg-primary origin-top"
            />
          </div>

          {educations.map((education, index) => {
            const isLeft = index % 2 === 0
            return (
              <div 
                key={education.id} 
                className={cn(
                  "relative flex flex-col md:flex-row justify-between items-center w-full",
                  isLeft ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Desktop Spacer */}
                <div className="hidden md:block w-5/12" />

                {/* Timeline center dot */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full border-4 border-background bg-primary -translate-x-1/2 z-20 flex items-center justify-center">
                  <motion.div 
                    animate={isReducedMotion ? {} : { scale: [1, 1.25, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
                    className="w-2 h-2 bg-background rounded-full" 
                  />
                </div>

                {/* Card Wrapper */}
                <motion.div
                  className="w-full md:w-5/12 pl-10 md:pl-0"
                  initial={isReducedMotion ? {} : { opacity: 0, x: isLeft ? -35 : 35 }}
                  whileInView={isReducedMotion ? {} : { opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div 
                    whileHover={isReducedMotion ? {} : { y: -6, scale: 1.02 }}
                    className="glass-card dark:glass-card-dark p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl border border-transparent hover:border-primary/20 cursor-default"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
                      <div>
                        <h3 className="text-2xl font-semibold mb-2">{education.institution}</h3>
                        <p className="text-muted-foreground text-lg mb-1">{education.degree}</p>
                        {education.gpa && (
                          <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <span>GPA:</span>
                            <motion.span 
                              animate={isReducedMotion ? {} : { scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
                              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                              className="px-2 py-0.5 rounded bg-primary/10 text-primary font-medium text-xs border border-primary/20"
                            >
                              {education.gpa}
                            </motion.span>
                          </div>
                        )}
                      </div>
                      <Badge className="mt-2 md:mt-0 w-fit shrink-0">{education.startDate} - {education.endDate}</Badge>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                      <MapPin className="h-4 w-4 text-primary/75" />
                      <span>{education.location}</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}


