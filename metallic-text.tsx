"use client"

import { useEffect, useRef } from "react"
import "./metallic-text.css"

interface MetallicTextProps {
  text: string
  className?: string
  fontSize?: string
  letterSpacing?: string
}

export default function MetallicText({
  text,
  className = "",
  fontSize = "5rem",
  letterSpacing = "2px",
}: MetallicTextProps) {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!textRef.current) return

      const { left, top, width, height } = textRef.current.getBoundingClientRect()
      const x = (e.clientX - left) / width
      const y = (e.clientY - top) / height

      // Update the CSS variables for the gradient angle based on mouse position
      textRef.current.style.setProperty("--x-pos", `${x * 100}%`)
      textRef.current.style.setProperty("--y-pos", `${y * 100}%`)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={textRef}
      className={`metallic-text ${className}`}
      style={{
        fontSize,
        letterSpacing,
      }}
      data-text={text}
    >
      {text}
    </div>
  )
}
