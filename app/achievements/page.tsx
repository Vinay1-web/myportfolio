"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Award, ExternalLink, FileText } from "lucide-react"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { achievements } from "@/lib/data"
import { motion, useMotionValue, useTransform, animate, useReducedMotion } from "framer-motion"
import { staggerContainer, fadeSlideUp, easeSmooth } from "@/lib/animationVariants"

// Reusable animated counter component
function Counter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest: number) => Math.round(latest))
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const controls = animate(count, value, { duration, ease: "easeOut" })
    return rounded.on("change", (latest: number) => {
      if (ref.current) {
        ref.current.textContent = latest.toString()
      }
    })
  }, [value, count, rounded, duration])

  return <span ref={ref}>0</span>
}

export default function AchievementsPage() {
  const isReducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <main className="container relative z-10 py-12">
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                whileHover={isReducedMotion ? {} : { rotate: 360, scale: 1.15 }}
                transition={{ duration: 0.6 }}
                className="cursor-pointer"
              >
                <Award className="h-8 w-8 text-primary" />
              </motion.div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">Achievements & Awards</h1>
            </div>
            <p className="text-muted-foreground text-lg">Recognition and notable accomplishments</p>
          </div>

          {/* Quick Counter Stats */}
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <div className="glass-card dark:glass-card-dark px-6 py-3 rounded-xl border border-primary/20 text-center min-w-[120px] flex-1 sm:flex-initial">
              <div className="text-3xl font-bold text-primary">
                <Counter value={achievements.length} />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Awards</div>
            </div>
            <div className="glass-card dark:glass-card-dark px-6 py-3 rounded-xl border border-primary/20 text-center min-w-[120px] flex-1 sm:flex-initial">
              <div className="text-3xl font-bold text-primary">
                <Counter value={1} />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Hackathon Win</div>
            </div>
          </div>
        </div>

        <motion.div 
          className="grid gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {achievements.map((achievement, index) => (
            <motion.div 
              key={achievement.id} 
              variants={fadeSlideUp}
              custom={index}
              className="h-full"
            >
              <div className="glass-card dark:glass-card-dark p-6 rounded-2xl h-full flex flex-col hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-primary/20 relative overflow-hidden group cursor-default">
                {/* Shine Sweep Overlay */}
                {!isReducedMotion && (
                  <motion.div
                    className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 pointer-events-none"
                    initial={{ left: "-100%" }}
                    whileHover={{ left: "200%" }}
                    transition={{ duration: 1.0, ease: "easeOut" }}
                  />
                )}

                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors duration-300">{achievement.title}</CardTitle>
                  <CardDescription>{achievement.organization}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-grow flex flex-col justify-between">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {achievement.description.split(/(\*\*.*?\*\*)/).map((part, i) =>
                      part.startsWith("**") && part.endsWith("**") ? (
                        <span key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</span>
                      ) : (
                        <span key={i}>{part}</span>
                      )
                    )}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {achievement.link && (
                      <motion.div whileHover={isReducedMotion ? {} : { scale: 1.05 }} whileTap={isReducedMotion ? {} : { scale: 0.95 }}>
                        <Button size="sm" variant="outline" asChild className="transition-smooth hover:bg-primary hover:text-primary-foreground">
                          <a
                            href={achievement.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1"
                          >
                            <ExternalLink className="h-4 w-4" />
                            <span>{achievement.linkText || "View"}</span>
                          </a>
                        </Button>
                      </motion.div>
                    )}
                    {achievement.links?.map((link, linkIndex) => {
                      const isRecommendation = link.text.toLowerCase().includes("recommendation")
                      return (
                        <motion.div key={linkIndex} whileHover={isReducedMotion ? {} : { scale: 1.05 }} whileTap={isReducedMotion ? {} : { scale: 0.95 }}>
                          <Button size="sm" variant="outline" asChild className="transition-smooth hover:bg-primary hover:text-primary-foreground">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1"
                            >
                              {isRecommendation ? (
                                <FileText className="h-4 w-4" />
                              ) : (
                                <ExternalLink className="h-4 w-4" />
                              )}
                              <span>{link.text}</span>
                            </a>
                          </Button>
                        </motion.div>
                      )
                    })}
                  </div>
                </CardContent>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}


