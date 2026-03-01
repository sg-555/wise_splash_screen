"use client"

import { useState, useCallback } from "react"
import { SplashScreen } from "@/components/splash-screen"

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [contentVisible, setContentVisible] = useState(false)

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false)
    setTimeout(() => setContentVisible(true), 100)
  }, [])

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <main
        className={`min-h-screen bg-[#0B0B0F] flex flex-col items-center justify-center transition-opacity duration-700 ${
          contentVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="text-center space-y-6 px-6">
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white">
            Welcome
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-md mx-auto">
            A premium experience designed with precision and care.
          </p>
          <div className="pt-4">
            <button
              onClick={() => {
                setContentVisible(false)
                setTimeout(() => {
                  setShowSplash(true)
                }, 300)
              }}
              className="px-6 py-3 rounded-full text-sm font-medium text-white/90 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
            >
              Replay Animation
            </button>
          </div>
        </div>
      </main>
    </>
  )
}
