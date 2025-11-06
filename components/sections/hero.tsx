"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-900 to-slate-900 flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full blur-3xl opacity-30"
          animate={{ y: [0, 50, 0], x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        ></motion.div>
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-300 rounded-full blur-3xl opacity-25"
          animate={{ y: [0, -50, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
        ></motion.div>
        <motion.div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-green-400 to-teal-500 rounded-full blur-3xl opacity-20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY }}
        ></motion.div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-6">
            <motion.div
              className="text-sm font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 mb-2"
              animate={{ backgroundPosition: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            >
              Selamat Datang di Kelas Terbaik
            </motion.div>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white mb-4 leading-tight font-sans drop-shadow-lg">
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 text-transparent bg-clip-text">
              TI 2025
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-orange-300 to-yellow-200">
              KIP P3
            </span>
          </h1>
        </motion.div>

        <motion.div
          className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto my-8 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        ></motion.div>

        <motion.p
          className="text-lg sm:text-2xl text-white font-bold mb-4 font-sans"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Pemuda</span>
          {" · "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Pelopor</span>
          {" · "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Perubahan</span>
        </motion.p>

        <motion.p
          className="text-sm sm:text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Kelas yang aktif, reaktif, kreatif, dan kolaboratif. Bergabunglah dengan kami dalam perjalanan inovasi dan
          pencapaian luar biasa.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Link
            href="https://instagram.com"
            target="_blank"
            className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Kunjungi Instagram
          </Link>
          <Link
            href="#tentang"
            className="group px-8 py-4 border-2 border-gradient-to-r from-purple-400 to-pink-500 text-white font-bold rounded-lg hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 backdrop-blur-sm bg-white/10"
          >
            Pelajari Lebih Lanjut
          </Link>
        </motion.div>

        <motion.p
          className="text-xs sm:text-sm text-slate-400 mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          ↓ Scroll untuk melihat lebih banyak ↓
        </motion.p>
      </div>
    </section>
  )
}
