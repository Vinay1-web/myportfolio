import { Variants } from "framer-motion"

export const easeSmooth = [0.16, 1, 0.3, 1] as const // Custom premium cubic-bezier easeOutExpo/Quart

export const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easeSmooth,
      delay: custom * 0.1,
    },
  }),
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

export const floatAnim = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
}

export const rotateBorderAnim = {
  animate: {
    rotate: [0, 360],
    transition: {
      duration: 18,
      repeat: Infinity,
      ease: "linear" as const,
    },
  },
}

export const badgeHoverAnim = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.08,
    y: -2,
    transition: {
      duration: 0.3,
      ease: easeSmooth,
    },
  },
}

export const buttonHoverAnim = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: {
      type: "spring" as const,
      stiffness: 400,
      damping: 15,
    },
  },
  tap: {
    scale: 0.95,
  },
}

export const sectionRevealAnim: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: easeSmooth,
    },
  },
}

export const wordRevealItem: Variants = {
  hidden: { y: "100%", opacity: 0 },
  show: (custom: number = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: easeSmooth,
      delay: custom,
    },
  }),
}
