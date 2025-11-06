"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import GreetingScreen from "@/components/greeting-screen"
import Hero from "@/components/sections/hero"
import About from "@/components/sections/about"
import Leadership from "@/components/sections/leadership"
import Members from "@/components/sections/members"
import Documentation from "@/components/sections/documentation"
import Footer from "@/components/footer"

export default function Home() {
  const [showGreeting, setShowGreeting] = useState(true)

  return (
    <div className="bg-white min-h-screen">
      <AnimatePresence>{showGreeting && <GreetingScreen onComplete={() => setShowGreeting(false)} />}</AnimatePresence>

      {!showGreeting && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <Hero />
          <About />
          <Leadership />
          <Members />
          <Documentation />
          <Footer />
        </motion.div>
      )}
    </div>
  )
}
