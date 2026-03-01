"use client"

import { useEffect, useState } from "react"

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"initial" | "animating" | "expanding" | "fading">("initial")

  useEffect(() => {
    const timeline = [
      { phase: "animating" as const, delay: 50 },
      { phase: "expanding" as const, delay: 1000 },
      { phase: "fading" as const, delay: 1400 },
    ]

    const timeouts = timeline.map(({ phase, delay }) =>
      setTimeout(() => setPhase(phase), delay)
    )

    const completeTimeout = setTimeout(onComplete, 1800)

    return () => {
      timeouts.forEach(clearTimeout)
      clearTimeout(completeTimeout)
    }
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0F] transition-opacity duration-500 ease-out ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle background gradient shift */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          phase === "animating" || phase === "expanding" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99, 102, 241, 0.03) 0%, transparent 70%)",
        }}
      />

      {/* Micro-particle shimmer effect */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-0.5 h-0.5 rounded-full transition-all duration-1000 ${
              phase === "animating" ? "opacity-60" : "opacity-0"
            }`}
            style={{
              left: `${45 + Math.random() * 10}%`,
              top: `${40 + Math.random() * 20}%`,
              background: `hsl(${220 + i * 8}, 80%, 70%)`,
              transitionDelay: `${i * 50}ms`,
              transform:
                phase === "animating"
                  ? `translateY(${-20 - Math.random() * 40}px)`
                  : "translateY(0)",
            }}
          />
        ))}
      </div>

      {/* Main arrow container */}
      <div
        className={`relative transition-all ease-[cubic-bezier(0.4,0,0.2,1)] ${
          phase === "initial"
            ? "translate-y-6 opacity-0"
            : phase === "animating"
              ? "translate-y-0 opacity-100"
              : phase === "expanding"
                ? "-translate-y-2 opacity-100"
                : "-translate-y-4 opacity-0"
        }`}
        style={{
          transitionDuration: phase === "initial" ? "0ms" : "800ms",
        }}
      >
        {/* Glow effect */}
        <div
          className={`absolute inset-0 blur-2xl transition-all duration-700 ${
            phase === "animating" || phase === "expanding"
              ? "opacity-60 scale-150"
              : "opacity-0 scale-100"
          }`}
          style={{
            background:
              "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 33%, #EC4899 66%, #F97316 100%)",
            width: "80px",
            height: "80px",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
          }}
        />

        {/* Arrow SVG */}
        <svg
          width="48"
          height="64"
          viewBox="0 0 48 64"
          fill="none"
          className="relative z-10"
        >
          <defs>
            <linearGradient
              id="arrowGradient"
              x1="24"
              y1="64"
              x2="24"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="35%" stopColor="#8B5CF6" />
              <stop offset="65%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <filter id="arrowGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M24 4L4 28L14 28L14 60L34 60L34 28L44 28L24 4Z"
            fill="url(#arrowGradient)"
            filter="url(#arrowGlow)"
            style={{
              fillOpacity: 0.95,
            }}
          />
        </svg>

        {/* Expanding gradient ring */}
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all ease-out ${
            phase === "expanding" || phase === "fading"
              ? "opacity-0 scale-[8]"
              : "opacity-0 scale-0"
          }`}
          style={{
            width: "100px",
            height: "100px",
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(236, 72, 153, 0.1) 40%, transparent 70%)",
            transitionDuration: "800ms",
          }}
        />
      </div>
    </div>
  )
}
