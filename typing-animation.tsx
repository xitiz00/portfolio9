"use client"

import { useEffect, useState, useRef } from "react"
import { useInView } from "framer-motion"

interface TypingAnimationProps {
  text: string
  className?: string
  delay?: number
  speed?: number
  once?: boolean
}

export default function TypingAnimation({
  text,
  className = "",
  delay = 0,
  speed = 50,
  once = true,
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [isComplete, setIsComplete] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      const timeout = setTimeout(() => {
        let currentIndex = 0
        const interval = setInterval(() => {
          if (currentIndex <= text.length) {
            setDisplayedText(text.substring(0, currentIndex))
            currentIndex++
          } else {
            clearInterval(interval)
            setIsComplete(true)
            setHasAnimated(true)
          }
        }, speed)

        return () => clearInterval(interval)
      }, delay)

      return () => clearTimeout(timeout)
    }
  }, [isInView, text, delay, speed, hasAnimated])

  return (
    <span ref={ref} className={className}>
      {displayedText}
      {!isComplete && <span className="animate-pulse">|</span>}
    </span>
  )
}
