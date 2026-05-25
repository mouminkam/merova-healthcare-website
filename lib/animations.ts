import { Variants } from "framer-motion";

// Default ease for all animations
export const defaultEase = [0.16, 1, 0.3, 1];

// Fade up animation (default reveal)
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: defaultEase,
    },
  },
};

// Fade in animation
export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: defaultEase,
    },
  },
};

// Stagger container
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// Stagger item
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: defaultEase,
    },
  },
};

// Scale up animation
export const scaleUp: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: defaultEase,
    },
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: defaultEase,
    },
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -60,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: defaultEase,
    },
  },
};

// Card hover animation
export const cardHover = {
  y: -8,
  transition: {
    duration: 0.3,
    ease: defaultEase,
  },
};

// Button hover animation
export const buttonHover = {
  scale: 1.02,
  transition: {
    duration: 0.2,
    ease: defaultEase,
  },
};

// Letter drop animation for ROVA
export const letterDrop: Variants = {
  hidden: {
    opacity: 0,
    y: -100,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
    },
  },
};

// Word by word reveal
export const wordReveal: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const wordRevealItem: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: defaultEase,
    },
  },
};

// Navbar transition
export const navbarTransition: Variants = {
  transparent: {
    backgroundColor: "rgba(26, 24, 37, 0)",
    backdropFilter: "blur(0px)",
  },
  solid: {
    backgroundColor: "rgba(26, 24, 37, 0.8)",
    backdropFilter: "blur(12px)",
  },
};

// Mobile menu animation
export const mobileMenuVariants: Variants = {
  closed: {
    opacity: 0,
    y: "-100%",
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: defaultEase,
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

export const mobileMenuItemVariants: Variants = {
  closed: {
    opacity: 0,
    y: 20,
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: defaultEase,
    },
  },
};

// Viewport options for whileInView
export const viewportOptions = {
  once: true,
  margin: "-100px",
};
