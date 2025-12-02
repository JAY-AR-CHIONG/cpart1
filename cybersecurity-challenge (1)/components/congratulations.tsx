"use client"

import { useEffect, useState } from "react"

export default function Congratulations() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background">
      {/* Animated particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-1 h-1 bg-foreground rounded-full pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 1}s`,
          }}
        />
      ))}

      {/* Scan lines effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-foreground to-transparent opacity-5 pointer-events-none" />

      {/* Congratulations message */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-4 max-w-3xl w-full py-8">
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0) translateX(0); opacity: 1; }
            50% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
          }
          @keyframes pulse-text {
            0%, 100% { text-shadow: 0 0 10px rgba(0, 255, 65, 0.5); }
            50% { text-shadow: 0 0 20px rgba(0, 255, 65, 1), 0 0 30px rgba(0, 217, 255, 0.5); }
          }
        `}</style>

        {/* Trophy/Star decoration */}
        <div className="text-7xl md:text-8xl" style={{ animation: "pulse-text 2s ease-in-out infinite" }}>
          ★
        </div>

        {/* Main title */}
        <h1 className="text-4xl md:text-6xl font-bold text-foreground text-center text-balance">CONGRATULATIONS</h1>

        {/* Decorative line */}
        <div className="w-20 h-1 bg-gradient-to-r from-transparent via-foreground to-transparent" />

        {/* Completion message */}
        <div className="text-center space-y-3">
          <p className="text-secondary text-base md:text-lg">
            You have successfully decrypted all levels and obtained the final flag!
          </p>
          <p className="text-foreground text-lg md:text-xl font-semibold">CYBERCRYPT CHALLENGE COMPLETE</p>
        </div>

        {/* Success message */}
        <p className="text-center text-secondary text-sm md:text-base leading-relaxed">
          Mission accomplished. You have earned your hacker credentials also put the answer on the main website.
        </p>
      </div>
    </div>
  )
}
