"use client"

import { useEffect, useRef } from "react"
import { motion, useInView, useAnimation } from "framer-motion"

interface ScrollRevealTextProps {
  text: string
  className?: string
  delay?: number
  duration?: number
  direction?: "up" | "down" | "left" | "right"
}

export default function ScrollRevealText({
  text,
  className = "",
  delay = 0,
  duration = 0.6,
  direction = "up",
}: ScrollRevealTextProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const controls = useAnimation()

  const getInitialPosition = () => {
    switch (direction) {
      case "up":
        return { y: 50, opacity: 0 }
      case "down":
        return { y: -50, opacity: 0 }
      case "left":
        return { x: 50, opacity: 0 }
      case "right":
        return { x: -50, opacity: 0 }
      default:
        return { y: 50, opacity: 0 }
    }
  }

  useEffect(() => {
    if (isInView) {
      controls.start({
        x: 0,
        y: 0,
        opacity: 1,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.25, 0.25, 0.75],
        },
      })
    }
  }, [isInView, controls, delay, duration])

  return (
    <motion.div ref={ref} initial={getInitialPosition()} animate={controls} className={className}>
      {text}
    </motion.div>
  )
}
