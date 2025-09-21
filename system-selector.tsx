"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Monitor, Smartphone, Tablet, Laptop, Tv, Watch } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface SystemSelectorProps {
  onSystemSelect: (system: string) => void
  currentSystem: string
  theme: "light" | "dark"
}

export default function SystemSelector({ onSystemSelect, currentSystem, theme }: SystemSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  const systems = [
    { id: "desktop", name: "Desktop", icon: <Monitor className="w-5 h-5" />, description: "Full desktop experience" },
    { id: "laptop", name: "Laptop", icon: <Laptop className="w-5 h-5" />, description: "Laptop view" },
    { id: "tablet", name: "Tablet", icon: <Tablet className="w-5 h-5" />, description: "Tablet experience" },
    { id: "mobile", name: "Mobile", icon: <Smartphone className="w-5 h-5" />, description: "Mobile optimized" },
    { id: "tv", name: "Smart TV", icon: <Tv className="w-5 h-5" />, description: "Large screen view" },
    { id: "watch", name: "Watch", icon: <Watch className="w-5 h-5" />, description: "Compact view" },
  ]

  const currentSystemData = systems.find((s) => s.id === currentSystem) || systems[0]

  const themeClasses = {
    light: {
      card: "bg-white/90 border-gray-200 shadow-lg",
      text: "text-gray-900",
      textSecondary: "text-gray-600",
      hover: "hover:bg-gray-50",
    },
    dark: {
      card: "bg-black/60 border-red-900/30 shadow-xl",
      text: "text-white",
      textSecondary: "text-gray-300",
      hover: "hover:bg-black/80",
    },
  }

  const currentTheme = themeClasses[theme]

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        className={`${currentTheme.card} ${currentTheme.text} border-red-500/30 ${currentTheme.hover} transition-all duration-300 hover:scale-105 backdrop-blur-sm`}
      >
        {currentSystemData.icon}
        <span className="ml-2 hidden sm:inline">{currentSystemData.name}</span>
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 right-0 z-50"
          >
            <Card className={`${currentTheme.card} backdrop-blur-sm min-w-[280px]`}>
              <CardContent className="p-4">
                <div className="space-y-2">
                  {systems.map((system) => (
                    <motion.button
                      key={system.id}
                      onClick={() => {
                        onSystemSelect(system.id)
                        setIsOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                        currentSystem === system.id
                          ? "bg-gradient-to-r from-red-500 to-red-600 text-white"
                          : `${currentTheme.hover} ${currentTheme.text}`
                      } hover:scale-105`}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {system.icon}
                      <div className="text-left">
                        <div className="font-medium">{system.name}</div>
                        <div
                          className={`text-xs ${currentSystem === system.id ? "text-white/80" : currentTheme.textSecondary}`}
                        >
                          {system.description}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />}
    </div>
  )
}
