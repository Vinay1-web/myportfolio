"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Home, Briefcase, Code, Award, FileText, GraduationCap, Mail, Menu } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ModeToggle } from "@/components/mode-toggle"
import { personalInfo } from "@/lib/data"
import { cn } from "@/lib/utils"
import { easeSmooth } from "@/lib/animationVariants"

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Projects", href: "/projects", icon: Code },
  { name: "Achievements", href: "/achievements", icon: Award },
  { name: "Certifications", href: "/certifications", icon: FileText },
  { name: "Education", href: "/education", icon: GraduationCap },
  { name: "Contact", href: "/#contact", icon: Mail },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [sheetOpen, setSheetOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    if (href === "/#contact") return false
    return pathname === href
  }

  const isReducedMotion = useReducedMotion()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/40 backdrop-blur-xl supports-[backdrop-filter]:bg-background/20">
      <div className="container flex h-16 items-center justify-between">
        <motion.div
          whileHover={isReducedMotion ? {} : { scale: 1.05 }}
          whileTap={isReducedMotion ? {} : { scale: 0.98 }}
        >
          <Link href="/" className="text-xl font-bold hover:text-primary transition-colors">
            {personalInfo.name}
          </Link>
        </motion.div>

        <div className="flex items-center gap-2">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={item.name}
                  className={cn(
                    "relative inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-300 group",
                    active
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4 z-10" />
                  <span className="hidden lg:inline z-10">{item.name}</span>
                  {active && !isReducedMotion && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-primary/10 rounded-md -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {active && isReducedMotion && (
                    <div className="absolute inset-0 bg-primary/10 rounded-md -z-0" />
                  )}
                  {/* Hover underline growing from center */}
                  {!active && (
                    <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-primary/40 transition-all duration-300 -translate-x-1/2 group-hover:w-3/4" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Mobile Navigation - Hamburger + Sheet */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden h-10 w-10 flex items-center justify-center" aria-label="Open Navigation Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader className="mb-6">
                <SheetTitle className="text-left">{personalInfo.name}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-2 mt-4">
                {navItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <motion.div
                      key={item.name}
                      whileHover={isReducedMotion ? {} : { x: 5 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setSheetOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors min-h-[44px]",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.name}
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>
            </SheetContent>
          </Sheet>

          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
