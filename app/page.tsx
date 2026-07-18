"use client"

import { useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Briefcase, Code, Mail, Github, Linkedin, Download, Award, FileText, Wrench, MapPin, GraduationCap, MessageSquare, Phone, Zap, Bot, Workflow } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ContactForm from "@/components/contact-form"
import { NeuralBackground } from "@/components/neural-background"
import { personalInfo, contactInfo, experiences, projects, achievements, certifications, technicalSkills, softSkills, aboutSections, educations } from "@/lib/data"
import { fadeSlideUp, staggerContainer, floatAnim, rotateBorderAnim, badgeHoverAnim, buttonHoverAnim, sectionRevealAnim, easeSmooth, wordRevealItem } from "@/lib/animationVariants"

export default function Home() {
  const latestExperience = experiences[0]
  const featuredProjects = projects.slice(0, 3)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const isReducedMotion = useReducedMotion()

  const springConfig = { damping: 25, stiffness: 150 }
  const imageX = useSpring(mouseX, springConfig)
  const imageY = useSpring(mouseY, springConfig)

  useEffect(() => {
    if (isReducedMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 20
      const y = (clientY / innerHeight - 0.5) * 20
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY, isReducedMotion])

  const nameWords = personalInfo.name.split(" ")
  const bioSentences = personalInfo.bio.split(/(?<=[.!?])\s+/)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 relative overflow-hidden">
      {/* Interactive Neural Background */}
      <NeuralBackground />

      <main className="container relative z-10">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col items-center justify-center py-20 text-center relative">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="mb-8 flex flex-col items-center"
          >
            {/* Profile Image Wrap with mouse follow and float */}
            <motion.div
              style={isReducedMotion ? {} : { x: imageX, y: imageY }}
              className="relative w-36 h-36 md:w-48 md:h-48 lg:w-56 lg:h-56 mx-auto mb-6 group cursor-pointer"
              variants={fadeSlideUp}
              custom={0}
            >
              {/* Soft floating background glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 blur-xl animate-pulse" />
              
              {/* Rotating Gradient Ring */}
              <motion.div
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-violet-500 to-accent opacity-70"
                variants={isReducedMotion ? {} : rotateBorderAnim}
                animate="animate"
              />
              
              {/* Inner Image Container with float animation */}
              <motion.div 
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-2xl transition-smooth ring-4 ring-primary/10"
                variants={isReducedMotion ? {} : floatAnim}
                animate="animate"
              >
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  fill
                  className="object-cover transition-smooth group-hover:scale-105"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Name Heading (Word reveal) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 flex flex-wrap justify-center gap-x-4 overflow-hidden py-1">
              {nameWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  className="inline-block"
                  variants={wordRevealItem}
                  custom={0.1 + idx * 0.08}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground mb-3"
              variants={fadeSlideUp}
              custom={2}
            >
              {personalInfo.title}
            </motion.p>

            {/* Tech Badges */}
            <motion.div 
              className="flex flex-wrap gap-2 justify-center mb-4"
              variants={staggerContainer}
            >
              {[
                { label: "React / Next.js", icon: Code },
                { label: "FastAPI / Node.js", icon: Zap },
                { label: "Databases", icon: Bot },
                { label: "Web Security", icon: Workflow },
              ].map((badge, idx) => {
                const IconComponent = badge.icon
                return (
                  <motion.div
                    key={badge.label}
                    variants={fadeSlideUp}
                    custom={3 + idx * 0.05}
                    whileHover={isReducedMotion ? {} : badgeHoverAnim.hover}
                    className="inline-block cursor-pointer"
                  >
                    <Badge variant="outline" className="text-xs px-3 py-1 border-primary/30 text-primary transition-all duration-300 hover:shadow-[0_0_12px_rgba(var(--primary),0.2)]">
                      <IconComponent className="h-3 w-3 mr-1" /> {badge.label}
                    </Badge>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Description (Sentence reveal) */}
            <div className="text-muted-foreground max-w-2xl mx-auto mb-8 flex flex-col items-center">
              {bioSentences.map((sentence, idx) => (
                <motion.span
                  key={idx}
                  className="inline-block"
                  variants={fadeSlideUp}
                  custom={4.5 + idx * 0.1}
                >
                  {sentence}.{" "}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mb-12"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeSlideUp} custom={6} whileHover={isReducedMotion ? {} : buttonHoverAnim.hover} whileTap={isReducedMotion ? {} : buttonHoverAnim.tap} className="w-full sm:w-auto">
              <Button asChild size="lg" className="group transition-smooth w-full sm:w-auto">
                <Link href="/experience">
                  View Experience
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </motion.div>
            
            <motion.div variants={fadeSlideUp} custom={6.1} whileHover={isReducedMotion ? {} : buttonHoverAnim.hover} whileTap={isReducedMotion ? {} : buttonHoverAnim.tap} className="w-full sm:w-auto">
              <Button asChild variant="outline" size="lg" className="group glass-card dark:glass-card-dark transition-smooth hover:border-primary w-full sm:w-auto">
                <Link href="/projects">
                  <Code className="mr-2 h-4 w-4" />
                  View Projects
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeSlideUp} custom={6.2} whileHover={isReducedMotion ? {} : buttonHoverAnim.hover} whileTap={isReducedMotion ? {} : buttonHoverAnim.tap} className="w-full sm:w-auto">
              <Button asChild variant="outline" size="lg" className="group glass-card dark:glass-card-dark transition-smooth hover:border-primary w-full sm:w-auto">
                <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  My Resume
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex gap-4"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            {contactInfo.socialLinks.linkedin && (
              <motion.div variants={fadeSlideUp} custom={7.5} whileHover={isReducedMotion ? {} : buttonHoverAnim.hover} whileTap={isReducedMotion ? {} : buttonHoverAnim.tap}>
                <Button variant="ghost" size="icon" asChild className="glass-card dark:glass-card-dark">
                  <a href={contactInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
              </motion.div>
            )}
            {contactInfo.socialLinks.github && (
              <motion.div variants={fadeSlideUp} custom={7.6} whileHover={isReducedMotion ? {} : buttonHoverAnim.hover} whileTap={isReducedMotion ? {} : buttonHoverAnim.tap}>
                <Button variant="ghost" size="icon" asChild className="glass-card dark:glass-card-dark">
                  <a href={contactInfo.socialLinks.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Animated scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-2 cursor-pointer z-10 hidden md:flex"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
            <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-1">
              <motion.div
                className="w-1.5 h-1.5 bg-primary rounded-full"
                animate={{
                  y: [0, 16, 0],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <motion.section 
          id="about" 
          className="mb-20"
          variants={sectionRevealAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About Box - Left */}
            <div className="col-span-1 md:col-span-3 glass-card dark:glass-card-dark p-4 sm:p-6 lg:p-8 rounded-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">About Me</h2>
              <div className="space-y-4">
                {aboutSections.map((paragraph, index) => (
                  <p key={index} className="text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Details Box - Right */}
            <div className="glass-card dark:glass-card-dark p-4 sm:p-6 lg:p-8 rounded-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Details</h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="h-5 w-5" />
                    <span className="text-sm font-medium">Location</span>
                  </div>
                  <p className="font-medium">{personalInfo.location}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <GraduationCap className="h-5 w-5" />
                    <span className="text-sm font-medium">Education</span>
                  </div>
                  <p className="font-medium">{personalInfo.education}</p>
                </div>

                <div>
                  <div className="text-muted-foreground mb-3 text-sm font-medium">Interests</div>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.interests.map((interest) => (
                      <Badge key={interest} variant="secondary">{interest}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Quick Stats / Highlights */}
        <motion.section 
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-20"
          variants={sectionRevealAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <Link href="/experience" className="group">
            <motion.div 
              whileHover={isReducedMotion ? {} : { scale: 1.05, y: -5 }}
              whileTap={isReducedMotion ? {} : { scale: 0.98 }}
              className="glass-card dark:glass-card-dark p-6 rounded-2xl transition-all cursor-pointer h-full duration-300 hover:shadow-lg"
            >
              <Briefcase className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Experience</h3>
              <p className="text-muted-foreground text-sm mb-4">{experiences.length} positions</p>
              <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">View all</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </motion.div>
          </Link>

          <Link href="/projects" className="group">
            <motion.div 
              whileHover={isReducedMotion ? {} : { scale: 1.05, y: -5 }}
              whileTap={isReducedMotion ? {} : { scale: 0.98 }}
              className="glass-card dark:glass-card-dark p-6 rounded-2xl transition-all cursor-pointer h-full duration-300 hover:shadow-lg"
            >
              <Code className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Projects</h3>
              <p className="text-muted-foreground text-sm mb-4">{projects.length} projects</p>
              <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">View all</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </motion.div>
          </Link>

          <Link href="/achievements" className="group">
            <motion.div 
              whileHover={isReducedMotion ? {} : { scale: 1.05, y: -5 }}
              whileTap={isReducedMotion ? {} : { scale: 0.98 }}
              className="glass-card dark:glass-card-dark p-6 rounded-2xl transition-all cursor-pointer h-full duration-300 hover:shadow-lg"
            >
              <Award className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Achievements</h3>
              <p className="text-muted-foreground text-sm mb-4">{achievements.length} achievements</p>
              <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">View all</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </motion.div>
          </Link>

          <Link href="/certifications" className="group">
            <motion.div 
              whileHover={isReducedMotion ? {} : { scale: 1.05, y: -5 }}
              whileTap={isReducedMotion ? {} : { scale: 0.98 }}
              className="glass-card dark:glass-card-dark p-6 rounded-2xl transition-all cursor-pointer h-full duration-300 hover:shadow-lg"
            >
              <FileText className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Certifications</h3>
              <p className="text-muted-foreground text-sm mb-4">{certifications.length} certifications</p>
              <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform">
                <span className="text-sm font-medium">View all</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </motion.div>
          </Link>
        </motion.section>

        {/* Education Section */}
        <motion.section 
          className="mb-20"
          variants={sectionRevealAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Education</h2>
            </div>
            <p className="text-muted-foreground text-lg">Academic background and qualifications</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {educations.map((education, index) => (
              <motion.div 
                key={education.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
                whileHover={isReducedMotion ? {} : { y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="glass-card dark:glass-card-dark p-8 rounded-2xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
                      <div>
                        <h3 className="text-2xl font-semibold mb-2">{education.institution}</h3>
                        <p className="text-muted-foreground text-lg mb-1">{education.degree}</p>
                        {education.gpa && (
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <span>GPA:</span>
                            <motion.span 
                              animate={isReducedMotion ? {} : { scale: [1, 1.1, 1] }}
                              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                              className="px-2 py-0.5 rounded bg-primary/10 text-primary font-medium text-xs"
                            >
                              {education.gpa}
                            </motion.span>
                          </div>
                        )}
                      </div>
                      <Badge className="mt-2 md:mt-0 w-fit shrink-0">{education.startDate} - {education.endDate}</Badge>
                    </div>
                    <p className="text-muted-foreground">{education.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          className="mb-20"
          variants={sectionRevealAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Wrench className="h-8 w-8 text-primary" />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Skills</h2>
            </div>
            <p className="text-muted-foreground text-lg">Technical expertise and professional capabilities</p>
          </div>

          <Tabs defaultValue="technical" className="w-full">
            <TabsList className="glass-card dark:glass-card-dark mb-6">
              <TabsTrigger value="technical" className="transition-all duration-300">Technical Skills</TabsTrigger>
              <TabsTrigger value="soft" className="transition-all duration-300">Soft Skills</TabsTrigger>
            </TabsList>

            <TabsContent value="technical" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                {technicalSkills.map((skill, index) => (
                  <div key={skill.category} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="glass-card dark:glass-card-dark p-6 rounded-2xl">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl">{skill.category}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="flex flex-wrap gap-2">
                          {skill.items.map((item) => (
                            <motion.div
                              key={item}
                              whileHover={isReducedMotion ? {} : { scale: 1.08, y: -2 }}
                              whileTap={isReducedMotion ? {} : { scale: 0.95 }}
                              className="inline-block"
                            >
                              <Badge key={item} variant="outline" className="transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary cursor-pointer hover:shadow-[0_0_10px_rgba(var(--primary),0.15)]">
                                {item}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="soft" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                {softSkills.map((skill, index) => (
                  <div key={skill.title} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="glass-card dark:glass-card-dark p-6 rounded-2xl">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl">{skill.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <p className="text-muted-foreground leading-relaxed">{skill.description}</p>
                      </CardContent>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.section>

        {/* Latest Experience Preview */}
        {latestExperience && (
          <motion.section 
            className="mb-20"
            variants={sectionRevealAnim}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Latest Experience</h2>
              <Button variant="ghost" asChild>
                <Link href="/experience">
                  View all <ArrowRight className="ml-2 h-4 w-4 animate-pulse" />
                </Link>
              </Button>
            </div>
            <motion.div 
              whileHover={isReducedMotion ? {} : { y: -5, scale: 1.01 }}
              className="glass-card dark:glass-card-dark p-8 rounded-2xl transition-all duration-300 hover:shadow-xl border border-transparent hover:border-primary/20"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold mb-2">{latestExperience.title}</h3>
                  <p className="text-muted-foreground">{latestExperience.company} • {latestExperience.location}</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {latestExperience.startDate} - {latestExperience.endDate}
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">{latestExperience.description}</p>
            </motion.div>
          </motion.section>
        )}

        {/* Featured Projects Preview */}
        <motion.section 
          className="mb-20"
          variants={sectionRevealAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Featured Projects</h2>
            <Button variant="ghost" asChild>
              <Link href="/projects">
                View all <ArrowRight className="ml-2 h-4 w-4 animate-pulse" />
              </Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link key={project.id} href="/projects" className="group">
                <motion.div 
                  whileHover={isReducedMotion ? {} : { y: -8, scale: 1.03 }}
                  whileTap={isReducedMotion ? {} : { scale: 0.98 }}
                  className="glass-card dark:glass-card-dark p-6 rounded-2xl transition-all duration-300 cursor-pointer h-full flex flex-col hover:shadow-xl border border-transparent hover:border-primary/20"
                >
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">{project.description.substring(0, 100)}...</p>
                  <div className="flex items-center text-primary group-hover:translate-x-1 transition-transform duration-300">
                    <span className="text-sm font-medium">Learn more</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section 
          id="contact" 
          className="mb-20"
          variants={sectionRevealAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare className="h-8 w-8 text-primary animate-pulse" />
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Get in Touch</h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Looking to automate your business processes or need a production-grade automation system? Let's connect and discuss how I can help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="glass-card dark:glass-card-dark p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="glass-card dark:glass-card-dark p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <a href={`mailto:${contactInfo.email}`} className="font-medium hover:text-primary transition-colors">
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>

                  {contactInfo.phone && (
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Phone</p>
                        <a href={`tel:${contactInfo.phone}`} className="font-medium hover:text-primary transition-colors">
                          {contactInfo.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Location</p>
                      <p className="font-medium">{contactInfo.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-card dark:glass-card-dark p-8 rounded-2xl">
                <h3 className="text-lg font-semibold mb-4">Connect with me</h3>
                <div className="flex gap-4">
                  {contactInfo.socialLinks.linkedin && (
                    <motion.div
                      whileHover={isReducedMotion ? {} : { scale: 1.15, rotate: 8 }}
                      whileTap={isReducedMotion ? {} : { scale: 0.95 }}
                    >
                      <Button variant="outline" size="icon" asChild className="glass-card dark:glass-card-dark transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary">
                        <a href={contactInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                          <Linkedin className="h-5 w-5" />
                        </a>
                      </Button>
                    </motion.div>
                  )}
                  {contactInfo.socialLinks.github && (
                    <motion.div
                      whileHover={isReducedMotion ? {} : { scale: 1.15, rotate: -8 }}
                      whileTap={isReducedMotion ? {} : { scale: 0.95 }}
                    >
                      <Button variant="outline" size="icon" asChild className="glass-card dark:glass-card-dark transition-smooth hover:bg-primary hover:text-primary-foreground hover:border-primary">
                        <a href={contactInfo.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                          <Github className="h-5 w-5" />
                        </a>
                      </Button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/20 mt-20 py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-muted-foreground text-sm text-center md:text-left">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <div className="flex gap-4">
            {contactInfo.socialLinks.linkedin && (
              <motion.div
                whileHover={isReducedMotion ? {} : { scale: 1.2, rotate: 8 }}
                whileTap={isReducedMotion ? {} : { scale: 0.9 }}
              >
                <Button variant="ghost" size="icon" asChild className="transition-all duration-300 hover:text-primary hover:bg-primary/10">
                  <a href={contactInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            )}
            {contactInfo.socialLinks.github && (
              <motion.div
                whileHover={isReducedMotion ? {} : { scale: 1.2, rotate: -8 }}
                whileTap={isReducedMotion ? {} : { scale: 0.9 }}
              >
                <Button variant="ghost" size="icon" asChild className="transition-all duration-300 hover:text-primary hover:bg-primary/10">
                  <a href={contactInfo.socialLinks.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
