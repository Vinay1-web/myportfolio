"use client"

import { Braces, Code, FileText } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import type { Experience } from "@/lib/types"

interface ExperienceCardProps {
    experience: Experience
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
    const isReducedMotion = useReducedMotion()

    return (
        <Card className="border-none shadow-none transition-smooth bg-transparent">
            <CardHeader className="p-0 pb-4">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-4">
                    <div>
                        <CardTitle className="transition-colors hover:text-primary text-xl md:text-2xl">{experience.title}</CardTitle>
                        <CardDescription className="text-sm mt-1">
                            {experience.company} ({experience.location})
                        </CardDescription>
                    </div>
                    <div className="flex flex-col items-start md:items-end shrink-0 mt-1 md:mt-0">
                        <Badge className="transition-smooth hover:bg-primary/10">{experience.startDate} - {experience.endDate}</Badge>
                        <span className="text-xs text-muted-foreground mt-1 md:mr-1">
                            {experience.duration}
                        </span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6 p-0">
                <div>
                    <p className="text-muted-foreground leading-relaxed">{experience.description}</p>
                    <div className="w-full h-[1px] min-h-[1px] bg-gradient-to-r from-transparent via-border to-transparent my-4 shrink-0" role="separator" aria-hidden="true" />
                    <ul className="list-disc list-inside text-muted-foreground space-y-1.5 pl-2">
                        {experience.achievements.map((achievement, index) => (
                            <li key={index} className="leading-relaxed">{achievement}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium text-sm uppercase tracking-wide text-primary mb-3">
                        Tools & Technologies
                    </h4>
                    <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {experience.tools.map((tool) => (
                            <motion.li 
                              key={tool} 
                              whileHover={isReducedMotion ? {} : { x: 4 }}
                              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-default"
                            >
                                <motion.div
                                  whileHover={isReducedMotion ? {} : { rotate: 360 }}
                                  transition={{ duration: 0.5 }}
                                >
                                  <Braces className="h-4 w-4 text-primary" />
                                </motion.div>
                                <span className="text-sm">{tool}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium text-sm uppercase tracking-wide text-primary mb-3">
                        Programming Languages
                    </h4>
                    <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {experience.languages.map((lang) => (
                            <motion.li 
                              key={lang} 
                              whileHover={isReducedMotion ? {} : { x: 4 }}
                              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-default"
                            >
                                <motion.div
                                  whileHover={isReducedMotion ? {} : { rotate: 360 }}
                                  transition={{ duration: 0.5 }}
                                >
                                  <Code className="h-4 w-4 text-primary" />
                                </motion.div>
                                <span className="text-sm">{lang}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>

                {experience.recommendationLetterUrl && (
                    <div className="pt-2">
                        <motion.div
                          whileHover={isReducedMotion ? {} : { scale: 1.03 }}
                          whileTap={isReducedMotion ? {} : { scale: 0.97 }}
                          className="inline-block"
                        >
                            <Button variant="outline" size="sm" asChild className="transition-smooth hover:bg-primary hover:text-primary-foreground">
                                <a
                                    href={experience.recommendationLetterUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2"
                                >
                                    <FileText className="h-4 w-4" />
                                    <span>View Recommendation Letter</span>
                                </a>
                            </Button>
                        </motion.div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}


