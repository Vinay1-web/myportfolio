"use client"

import { useRef } from "react"
import Image from "next/image"
import { Github } from "lucide-react"
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Project } from "@/lib/types"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isReducedMotion = useReducedMotion()

  // 3D tilt effect variables
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { damping: 25, stiffness: 200 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { damping: 25, stiffness: 200 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card || isReducedMotion) return

    const rect = card.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    x.set(mouseX / width)
    y.set(mouseY / height)
  }

  const handleMouseLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        isReducedMotion
          ? {}
          : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              perspective: 1000,
            }
      }
      className="w-full"
    >
      <Card className="overflow-hidden transition-all duration-300 group border-none bg-transparent shadow-none hover:shadow-xl hover:bg-muted/5 p-2 rounded-xl">
        <div className="aspect-video relative bg-muted/30 overflow-hidden rounded-lg">
          <motion.div
            className="w-full h-full relative"
            whileHover={isReducedMotion ? {} : { scale: 1.1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-contain"
            />
          </motion.div>
        </div>
        <CardHeader className="bg-transparent">
          <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
          <CardDescription className="text-sm mt-1">{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 bg-transparent">
          <div>
            <h4 className="text-sm font-medium mb-2">Technologies:</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <motion.div
                  key={tech}
                  whileHover={isReducedMotion ? {} : { scale: 1.1, y: -2 }}
                  whileTap={isReducedMotion ? {} : { scale: 0.95 }}
                  className="inline-block"
                >
                  <Badge variant="outline" className="transition-smooth hover:bg-primary/10 hover:border-primary/50">
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {project.githubUrl && (
              <motion.div
                whileHover={isReducedMotion ? {} : { scale: 1.05 }}
                whileTap={isReducedMotion ? {} : { scale: 0.95 }}
              >
                <Button size="sm" variant="outline" asChild className="transition-smooth hover:bg-primary hover:text-primary-foreground">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    <Github className="h-4 w-4" />
                    <span>Code</span>
                  </a>
                </Button>
              </motion.div>
            )}
            {project.liveUrl && (
              <motion.div
                whileHover={isReducedMotion ? {} : { scale: 1.05 }}
                whileTap={isReducedMotion ? {} : { scale: 0.95 }}
              >
                <Button size="sm" variant="outline" asChild className="transition-smooth hover:bg-primary hover:text-primary-foreground">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    <span>Live Demo</span>
                  </a>
                </Button>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}


