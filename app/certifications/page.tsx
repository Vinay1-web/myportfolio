"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, FileText, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { certifications } from "@/lib/data"
import { motion, useReducedMotion } from "framer-motion"
import { staggerContainer, fadeSlideUp, easeSmooth } from "@/lib/animationVariants"

export default function CertificationsPage() {
  const isReducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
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
              whileHover={isReducedMotion ? {} : { rotate: 360, scale: 1.15 }}
              transition={{ duration: 0.6 }}
              className="cursor-pointer"
            >
              <FileText className="h-8 w-8 text-primary" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">Certifications</h1>
          </div>
          <p className="text-muted-foreground text-lg">Professional certifications and credentials</p>
        </div>

        <motion.div 
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {certifications.map((certification, index) => (
            <motion.div 
              key={certification.id} 
              variants={fadeSlideUp}
              custom={index}
            >
              <motion.div 
                whileHover={isReducedMotion ? {} : { y: -6, scale: 1.03 }}
                className="glass-card dark:glass-card-dark p-4 sm:p-6 lg:p-8 rounded-2xl h-full flex flex-col hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-primary/20 relative group overflow-hidden cursor-default"
              >
                {/* Shine overlay */}
                {!isReducedMotion && (
                  <motion.div
                    className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 pointer-events-none"
                    initial={{ left: "-100%" }}
                    whileHover={{ left: "200%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                )}

                <CardHeader className="p-0 mb-4">
                  <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors duration-300">{certification.title}</CardTitle>
                    <motion.div
                      whileHover={isReducedMotion ? {} : { rotate: 15 }}
                      className="text-muted-foreground/40 group-hover:text-primary transition-colors duration-300"
                    >
                      <FileText className="h-5 w-5 shrink-0" />
                    </motion.div>
                  </div>
                  <CardDescription>{certification.issuer}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 flex-grow flex flex-col justify-between">
                  <Badge className="w-fit mb-4">{certification.date}</Badge>
                  {certification.url && (
                    <motion.div
                      whileHover={isReducedMotion ? {} : { scale: 1.02 }}
                      whileTap={isReducedMotion ? {} : { scale: 0.98 }}
                      className="w-full sm:w-auto"
                    >
                      <Button variant="outline" size="sm" asChild className="w-full sm:w-auto transition-all duration-300 hover:bg-primary hover:text-primary-foreground group/btn">
                        <a
                          href={certification.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <motion.div
                            className="inline-block"
                            whileHover={isReducedMotion ? {} : { rotate: 45 }}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </motion.div>
                          <span>View Certification</span>
                        </a>
                      </Button>
                    </motion.div>
                  )}
                </CardContent>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  )
}


