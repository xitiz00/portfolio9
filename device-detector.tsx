"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

export default function DeviceDetector() {
  const [showPrompt, setShowPrompt] = useState(true)
  const [deviceType, setDeviceType] = useState<string | null>(null)

  useEffect(() => {
    // Check if user has already selected a device type
    const savedDevice = localStorage.getItem("preferredDevice")
    if (savedDevice) {
      setDeviceType(savedDevice)
      setShowPrompt(false)
    }
  }, [])

  const selectDevice = (device: string) => {
    setDeviceType(device)
    localStorage.setItem("preferredDevice", device)
    setShowPrompt(false)
  }

  if (!showPrompt) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center">
      <div className="bg-blue-900/50 backdrop-blur-md p-8 rounded-lg max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Welcome to my portfolio</h2>
          <button onClick={() => setShowPrompt(false)} className="text-blue-300 hover:text-blue-100">
            <X size={24} />
          </button>
        </div>
        <p className="text-blue-100 mb-6">To optimize your experience, please select which device you're using:</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => selectDevice("desktop")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg flex-1 transition-colors"
          >
            Desktop
          </button>
          <button
            onClick={() => selectDevice("mobile")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg flex-1 transition-colors"
          >
            Mobile
          </button>
        </div>
      </div>
    </div>
  )
}
