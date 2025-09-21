"use client"

import type React from "react"

import { motion } from "framer-motion"

interface ShinyBorderProps {
  children: React.ReactNode
  className?: string
  theme: "light" | "dark"
}

export default function ShinyBorder({ children, className = "", theme }: ShinyBorderProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Animated shiny border */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          backgroundImage:
            theme === "dark"
              ? "linear-gradient(45deg, transparent 30%, rgba(239, 68, 68, 0.4) 50%, transparent 70%)"
              : "linear-gradient(45deg, transparent 30%, rgba(239, 68, 68, 0.6) 50%, transparent 70%)",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
          backgroundSize: ["200% 200%", "200% 200%", "200% 200%"],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      {/* Inner content with slight inset */}
      <div className="relative m-[2px] rounded-2xl overflow-hidden">{children}</div>
    </div>
  )
}
