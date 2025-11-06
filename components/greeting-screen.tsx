"use client"

import { motion } from "framer-motion"
import { useEffect } from "react"

interface GreetingScreenProps {
  onComplete: () => void
}

export default function GreetingScreen({ onComplete }: GreetingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4500)
    return () => clearTimeout(timer)
  }, [onComplete])

  const floatingOrbs = [
    { id: 1, x: "10%", y: "20%", duration: 6, delay: 0 },
    { id: 2, x: "80%", y: "70%", duration: 8, delay: 1 },
    { id: 3, x: "60%", y: "10%", duration: 7, delay: 0.5 },
    { id: 4, x: "20%", y: "80%", duration: 9, delay: 1.5 },
  ]

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-[#0a1f3f] via-[#1d3a7a] to-[#2d5bb8] flex items-center justify-center z-50 overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated background orbs */}
      {floatingOrbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-3xl opacity-30"
          style={{
            width: orb.id % 2 === 0 ? "300px" : "400px",
            height: orb.id % 2 === 0 ? "300px" : "400px",
            left: orb.x,
            top: orb.y,
            background:
              orb.id % 2 === 0
                ? "radial-gradient(circle, rgba(100,200,255,0.8) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(150,100,255,0.8) 0%, transparent 70%)",
          }}
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -100, 50, 0],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="text-center relative z-10">
        {/* Main title */}
        <motion.div
          initial={{ scale: 0.3, opacity: 0, rotateZ: -20 }}
          animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-6xl sm:text-8xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent mb-2 drop-shadow-lg">
            TI 2025
          </h1>
        </motion.div>

        {/* Subtitle KIP P3 */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <p className="text-3xl sm:text-4xl font-bold text-cyan-300 mb-1">KIP P3</p>
        </motion.div>

        {/* Institution and tagline */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="space-y-1"
        >
          <p className="text-lg sm:text-xl text-blue-200 font-light">Teknik Informatika STMIK IKMI Cirebon</p>
          <p className="text-xl sm:text-2xl text-purple-300 font-semibold">Pemuda Pelopor Perubahan</p>
        </motion.div>

        {/* Animated icons/dots */}
        <motion.div
          className="flex justify-center gap-3 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.4, 1, 0.4],
                y: [0, -10, 0],
              }}
              transition={{
                duration: 1.2,
                delay: i * 0.15,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
